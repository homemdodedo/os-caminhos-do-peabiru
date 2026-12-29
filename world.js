// ===== Monde : postures des civilisations, rondes, territoire, conditions de victoire =====
{
G.POSTURES = {
  defensive: { name: 'Défensive', desc: 'Rondes nombreuses, tours aux frontières ; vise le territoire et n’attaque pas la première.' },
  agressive: { name: 'Agressive', desc: 'Armée nombreuse ; en autonomie, lance elle-même des attaques contre les peuples en guerre ; vise la conquête.' },
  commerciale: { name: 'Commerciale', desc: 'Marché et caravanes tôt, épargne son or ; recherche les accords commerciaux ; les autres peuples l’apprécient davantage.' }
};
G.VICTORIES = { toutes: 'Toutes', militaire: 'Militaire', economique: 'Économique', territoriale: 'Territoriale' };
G.GOLD_WIN = 13000; G.TERR_WIN = .45; G.TERR_HOLD = 240;
G.GOALS = { militaire: 'Conquête', economique: 'Trésor', territoriale: 'Territoire' };
// but poursuivi par un peuple : la victoire choisie, sinon celle qui va avec sa posture
G.goalOf = P => { const v = G.S.victory; return v !== 'toutes' ? v : { agressive: 'militaire', commerciale: 'economique', defensive: 'territoriale' }[P.posture]; };

// ---------- vivres : chacun mange, les soldats davantage ----------
G.foodUse = P => ((P.pop - P.cats.soldat) * .012 + P.cats.soldat * .04) * (P.diet ? .72 : 1) * (P.siege ? 1.6 : 1);
G.economy = (P, dt) => { const S = G.S; P.ecoT = (P.ecoT || 0) - dt; if (P.ecoT > 0) return; P.ecoT = 1; P.feast = Math.max(0, (P.feast || 0) - 1); P.feastCd = Math.max(0, (P.feastCd || 0) - 1);
  G.eat(P); P.res.f = Math.max(0, P.res.f - G.foodUse(P)); const h = P.res.f < 1 && P.pop > 15; if (h && !P.hungry && P.id === 0) G.msg('Les greniers sont vides : tout le monde travaille moins vite.', 'alert'); P.hungry = h;
  // artisanat : quand les greniers débordent, une partie des femmes tisse ou façonne des céramiques
  P.wantCraft = P.wantCraft || 0; if (S.time % 3 < 1) { if (P.res.f > 500 + P.pop * 5) P.wantCraft = Math.min(Math.floor(P.vw * .55), P.wantCraft + 1); else if (P.res.f < 250 + P.pop * 2) P.wantCraft = Math.max(0, P.wantCraft - 1); } };
G.FEAST = { f: 400 };
G.feast = P => { if (P.feastCd > 0) { if (P.id === 0) G.msg('Prochaine fête possible dans ' + Math.ceil(P.feastCd) + ' s.', 'warn'); return false; } if (!G.canPay(P, G.FEAST)) { if (P.id === 0) G.msg('Pas assez de nourriture pour une fête.', 'warn'); return false; }
  G.pay(P, G.FEAST); P.feast = 60; P.feastCd = 180; if (P.id === 0) { G.msg('Grande fête au village : travail +15 % et naissances doublées pendant 1 minute.', 'ok'); const c = [...G.S.blds.values()].find(e => e.owner === 0 && e.type === 'centre'); if (c) G.S.fx.push({ kind: 'txt', x: c.x + 1.5, y: c.y + 1.5, t: 0, life: 3, txt: 'Fête !' }); } return true; };
// ---------- rondes : un anneau de points autour du village ----------
G.patrolRoute = P => { const S = G.S; if (P.route && S.time - P.routeT < 30) return P.route; P.routeT = S.time;
  const bs = [...S.blds.values()].filter(e => e.owner === P.id && e.cat === 'b' && e.built && !G.BUILDINGS[e.type].field && !G.BUILDINGS[e.type].wall); if (!bs.length) return P.route = null;
  const centre = bs.find(b => b.type === 'centre') || bs[0], c = G.center(centre); let r = 6; for (const b of bs) r = Math.max(r, Math.min(16, G.dist(c, b) + 3));
  const pts = []; for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; let best = null;
    for (let rr = r; rr > 3 && !best; rr -= 1) for (let j = -1; j <= 1 && !best; j++) for (let i = -1; i <= 1 && !best; i++) { const x = Math.floor(c.x + Math.cos(a) * rr) + i, y = Math.floor(c.y + Math.sin(a) * rr) + j; if (G.walk(x, y)) best = { x: x + .5, y: y + .5 }; }
    if (best) pts.push(best); }
  return P.route = pts.length >= 3 ? pts : null; };
// quelques soldats autonomes font des rondes, d'autant plus en posture défensive
G.assignPatrols = P => { const S = G.S, sol = [...S.movs.values()].filter(u => u.owner === P.id && u.cat === 'u' && G.ucat(u) === 'soldat' && u.auto);
  const share = (G.plan(P) === 'defense' ? .15 : 0) + (P.posture === 'defensive' ? .35 : P.posture === 'agressive' ? .15 : .25), want = sol.length < 3 ? 0 : Math.min(8, Math.ceil(sol.length * share)); let have = sol.filter(u => u.stance === 'ronde').length;
  for (const u of sol) { if (have >= want) break; if (u.stance === 'defensif' && !u.ordered && (G.isFree(u) || (u.state === 'move' && !u.ordered))) { u.stance = 'ronde'; u.state = 'patrol'; u.path = []; u.pi = undefined; have++; } } };

// ---------- territoire ----------
const RAD = { centre: 12, tour: 9, monument: 9, temple: 7, caserne: 6, marche: 6, savoirs: 6, place: 5, moulin: 4, champ: 3, palissade: 2 };
G.updTerritory = () => { const S = G.S, W = S.W, H = S.H; const best = new Float32Array(W * H), terr = S.terr = S.terr || new Uint8Array(W * H); terr.fill(0);
  for (const b of S.blds.values()) { if (b.cat !== 'b' || !b.built || b.owner < 0) continue; const r = RAD[b.type] || 5, c = G.center(b);
    const x0 = Math.max(0, Math.floor(c.x - r)), x1 = Math.min(W - 1, Math.ceil(c.x + r)), y0 = Math.max(0, Math.floor(c.y - r)), y1 = Math.min(H - 1, Math.ceil(c.y + r));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const inf = r - Math.hypot(x + .5 - c.x, y + .5 - c.y); if (inf <= 0) continue; const i = y * W + x; if (inf > best[i]) { best[i] = inf; terr[i] = b.owner + 1; } } }
  for (const e of G.etapes()) if (e.owner >= 0) for (let y = Math.max(0, e.y - 5); y < Math.min(H, e.y + 7); y++) for (let x = Math.max(0, e.x - 5); x < Math.min(W, e.x + 7); x++) { const inf = 6 - Math.hypot(x + .5 - e.x - 1, y + .5 - e.y - 1), i = y * W + x; if (inf > best[i]) { best[i] = inf; terr[i] = e.owner + 1; } }
  if (!S.land) { S.land = 0; for (let i = 0; i < W * H; i++) if (S.tiles[i] !== 1 && S.tiles[i] !== 2) S.land++; }
  for (const P of S.players) P.terr = 0; for (let i = 0; i < W * H; i++) if (terr[i] && S.tiles[i] !== 1 && S.tiles[i] !== 2) S.players[terr[i] - 1].terr++;
  for (const P of S.players) P.terrPct = P.terr / S.land; S.terrV = (S.terrV || 0) + 1; };

// ---------- victoire ----------
G.checkVictory = dt => { const S = G.S; S.vicT = (S.vicT || 0) - dt; if (S.vicT > 0 || S.over) return; S.vicT = 1; S.terrT = (S.terrT || 0) - 1; if (S.terrT <= 0) { S.terrT = 2; G.updTerritory(); } if (S.free) return;
  const v = S.victory || 'toutes', eco = v === 'toutes' || v === 'economique', ter = v === 'toutes' || v === 'territoriale';
  for (const P of S.players) { if (!P.alive) continue; const n = P.id === 0 ? 'Ton peuple' : 'Les ' + G.CIVS[P.civ].name;
    if (eco && P.res.o >= G.GOLD_WIN) { G.endGame(P.id === 0 ? 'win' : 'lose', n + (P.id === 0 ? ' a' : ' ont') + ' réuni un trésor de ' + G.GOLD_WIN + ' or : victoire économique.'); return; }
    if (ter) { if (P.terrPct >= G.TERR_WIN) { P.terrHold = (P.terrHold || 0) + 1; if (P.terrHold === 1 && P.id !== 0) G.msg('Les ' + G.CIVS[P.civ].name + ' dominent ' + Math.round(G.TERR_WIN * 100) + ' % des terres : victoire territoriale dans 4 minutes !', 'alert'); else if (P.terrHold === 1) G.msg('Tu contrôles ' + Math.round(G.TERR_WIN * 100) + ' % des terres : tiens 4 minutes pour gagner !', 'ok');
        if (P.terrHold >= G.TERR_HOLD) { G.endGame(P.id === 0 ? 'win' : 'lose', n + (P.id === 0 ? ' a' : ' ont') + ' dominé ' + Math.round(G.TERR_WIN * 100) + ' % des terres pendant 4 minutes : victoire territoriale.'); return; } } else P.terrHold = 0; } } };
}
{
// ---------- peuplement : les nouvelles espèces s'ajoutent sans modifier le reste de la carte ----------
const PEUPLE = [['guanaco', 3, 4], ['alpaga', 3, 3], ['viscache', 5, 3], ['renard', 4, 1], ['suri', 3, 3], ['ours', 2, 1], ['puma', 2, 1, 22], ['flamant', 3, 6, 9, 1], ['capybara', 4, 4, 11, 1], ['agouti', 5, 2], ['tatou', 4, 1], ['fourmilier', 3, 1], ['jaguar', 2, 1, 22], ['caiman', 4, 1, 16, 1]];
G.placeFauna = seed => { const S = G.S, W = S.W, H = S.H, r = G.rng((seed || 1) * 7 + 13), keep = S.rand; S.rand = r; const eau = (x, y) => { for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (S.tiles[(y + j) * W + x + i] === 1) return true; return false; }, pres = (x, y, d) => S.players.some(P => Math.hypot(P.start[0] - x, P.start[1] - y) < d);
  for (const [t, n, size, d = 13, shore] of PEUPLE) { const reg = G.FAUNA[t].region === 'andes' ? 0 : 1; for (let k = 0; k < n; k++) for (let tr = 0; tr < (shore ? 1200 : 120); tr++) { const x = 4 + Math.floor(r() * (W - 8)), y = 4 + Math.floor(r() * (H - 8)); if (S.region[y * W + x] !== reg || !G.freeTile(x, y) || !G.walk(x, y) || pres(x, y, d) || (shore && !eau(x, y))) continue; let m = 0; for (let q = 0; q < size * 8 && m < size; q++) { const a = x + (q ? Math.round((r() - .5) * 5) : 0), b = y + (q ? Math.round((r() - .5) * 5) : 0); if (a < 2 || b < 2 || a > W - 3 || b > H - 3 || !G.walk(a, b) || (shore && !eau(a, b) && r() < .7)) continue; G.addAnimal(t, a + .3 + r() * .4, b + .3 + r() * .4); m++; } break; } } S.rand = keep; };
}
