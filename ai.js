// ===== IA : économie, armée, diplomatie =====
const VAL0 = { f: 1, b: 2, p: 2.5, o: 3 };
{
const B = G.BUILDINGS, U = G.UNITS;
G.findSpot = (P, type, near, maxR = 18) => spot(P, type, near, Math.min(maxR, 14), true) || spot(P, type, near, maxR, false);
const spot = (P, type, near, maxR, noTrees) => { const S = G.S, s = B[type].size, m = B[type].field || B[type].wall ? 0 : 1;
  const comp = G.comp(P.id), zone = {}; let home = 0; for (const e of S.movs.values()) if (e.owner === P.id && e.type === 'villageois') { const c = comp[Math.floor(e.y) * S.W + Math.floor(e.x)]; if (c) { zone[c] = (zone[c] || 0) + 1; if (!home || zone[c] > zone[home]) home = c; } }
  const reach = (x, y) => { if (!home) return true; for (let j = -1; j <= s; j++) for (let i = -1; i <= s; i++) { if (i >= 0 && j >= 0 && i < s && j < s) continue; const xx = x + i, yy = y + j; if (xx >= 0 && yy >= 0 && xx < S.W && yy < S.H && comp[yy * S.W + xx] === home) return true; } return false; };
  for (let r = 2; r < maxR; r++) for (let k = 0; k < 24; k++) { const a = S.rand() * 6.283, x = Math.round(near.x + Math.cos(a) * r - s / 2), y = Math.round(near.y + Math.sin(a) * r - s / 2);
    if (!G.canPlace(type, P.id, x, y, noTrees)) continue; let ok = true;
    for (let j = -m; j < s + m && ok; j++) for (let i = -m; i < s + m; i++) { const xx = x + i, yy = y + j; if (xx < 1 || yy < 1 || xx >= S.W - 1 || yy >= S.H - 1) { ok = false; break; }
      const o = S.occ[yy * S.W + xx], e = o && S.ents.get(o); if (e && e.cat === 'b' && !(B[type].field && B[e.type].field)) { ok = false; break; } }
    if (ok && reach(x, y)) return { x, y }; } return null; };
const unitsFor = (P, b) => (B[b.type].train || []).map(k => k === 'UNIQUE' ? G.CIVS[P.civ].unique : k === 'TIR' ? (P.region === 'andes' ? 'frondeur' : 'archer') : k).filter(k => (!U[k].age || P.age >= U[k].age) && (!U[k].tech || P.techs.has(U[k].tech)));
G.unitsFor = unitsFor;

// un peuple proche de la victoire inquiète tous les autres
G.closeToWin = P => { const v = G.S.victory; return ((v === 'toutes' || v === 'economique') && P.res.o > G.GOLD_WIN * .65) || ((v === 'toutes' || v === 'territoriale') && (P.terrPct || 0) > G.TERR_WIN * .85); };
function diplomacy(P, S) { P.dipT = (P.dipT || 0) - 1; if (P.dipT > 0) return; P.dipT = 12;
  const mine = [...S.movs.values()].filter(e => e.owner === P.id && e.cat === 'u' && G.ucat(e) === 'soldat').length;
  for (const O of S.players) { if (O.id === P.id || !O.alive || !G.hasMet(P.id, O.id)) continue; const r = S.rel[P.id][O.id];
    // dérive : l'agressivité grandit avec le temps et la difficulté
    S.att[P.id][O.id] += (S.rand() - .5) * 6 - (O.id === 0 ? [.3, 1, 1.8][S.diff] : .25) + (r === 'commerce' ? 2 : r === 'allie' ? 1.5 : 0) + (P.posture === 'commerciale' ? 1 : 0) + (O.posture === 'commerciale' ? .8 : 0) - (P.posture === 'agressive' ? .8 : 0) + (P.posture === 'defensive' ? .4 : 0) + (P.posture !== 'agressive' && O.posture !== 'agressive' ? .8 : 0)
      - (P.posture !== 'commerciale' && G.closeToWin(O) ? 4 : 0);
    S.att[P.id][O.id] = Math.max(-100, Math.min(100, S.att[P.id][O.id])); const a = S.att[P.id][O.id];
    const firstAt = [960, 720, 480][S.diff] * (P.posture === 'agressive' ? .7 : 1), warAt = P.posture === 'defensive' ? -80 : P.posture === 'agressive' ? -25 : -35, tradeAt = P.posture === 'commerciale' || O.posture === 'commerciale' ? 5 : P.posture === 'agressive' ? 30 : 15;
    if (r !== 'guerre' && a < warAt && S.time > firstAt && mine >= 5) { G.setRel(P.id, O.id, 'guerre'); if (O.id === 0) G.msg('Les ' + G.CIVS[P.civ].name + ' nous déclarent la guerre !', 'alert'); }
    else if (r === 'guerre' && a > 10 && O.ai) G.setRel(P.id, O.id, 'neutre');
    else if (r === 'guerre' && a > 15 && O.id === 0) { G.setRel(P.id, 0, 'neutre'); G.msg('Les ' + G.CIVS[P.civ].name + ' proposent la paix… et l’acceptent.', 'ok'); }
    else if (r === 'commerce' && !(P.dipA > S.time) && G.wantsAlly(P, O) && S.rand() < .4) { P.dipA = S.time + 90; if (O.ai || O.autoCiv) G.setRel(P.id, O.id, 'allie'); else if (!S.offer) { S.offer = { from: P.id, t: S.time, kind: 'allie' }; G.msg('Les ' + G.CIVS[P.civ].name + ' proposent une alliance (voir Diplomatie).', 'info'); } }
    else if (r === 'neutre' && a > tradeAt) { const both = [P, O].every(X => [...S.blds.values()].some(e => e.owner === X.id && e.type === 'marche' && e.built));
      if (both) { if (O.ai || O.autoCiv) G.setRel(P.id, O.id, 'commerce'); else if (!S.offer) { S.offer = { from: P.id, t: S.time }; G.msg('Les ' + G.CIVS[P.civ].name + ' proposent un accord commercial (voir Diplomatie).', 'info'); } } } } }

// les guerriers défendent leur cité : tout intrus armé près des bâtiments est repoussé
function defendCity(P, S) { G.assignPatrols(P); const mine = [...S.blds.values()].filter(e => e.owner === P.id && e.cat === 'b' && e.built && !G.BUILDINGS[e.type].field);
  let threat = null; for (const b of mine) { const t = G.nearU(G.center(b), e => e.cat === 'u' && G.hostile(P.id, e.owner) && G.ucat(e) === 'soldat', 9); if (t) { threat = t; break; } }
  if (!threat) return; P.alarm = S.time; G.manTowers(P, threat);
  for (const u of S.movs.values()) if (u.owner === P.id && u.cat === 'u' && G.ucat(u) === 'soldat' && u.auto && !u.ordered && u.state !== 'attack' && u.state !== 'abri' && !(u.fallback > S.time) && u.stance !== 'offensif' && G.dist(u, threat) < 28) { u.state = 'attack'; u.target = threat.id; u.defending = S.time; } }
G.defendCity = defendCity;
// le meilleur point juste au-delà de la frontière : là où une tour gagne le plus de terres libres
const frontier = (P, home) => { const S = G.S, W = S.W, T = S.terr, c = G.comp(P.id); if (!T) return null; const own = c[Math.floor(home.y + 2) * W + Math.floor(home.x)]; let best = null, bs = 40;
  for (let k = 0; k < 140; k++) { const x = 4 + Math.floor(S.rand() * (W - 8)), y = 4 + Math.floor(S.rand() * (S.H - 8)), i = y * W + x; if ((T[i] && T[i] !== P.id + 1) || S.tiles[i] === 1 || S.tiles[i] === 2 || (own && c[i] !== own)) continue;
    const b = G.nearB({ x, y }, e => e.owner === P.id && e.built, 9); if (!b) continue; let g = 0; for (let yy = -7; yy <= 7; yy += 2) for (let xx = -7; xx <= 7; xx += 2) { const n = (y + yy) * W + x + xx; if (x + xx > 0 && y + yy > 0 && x + xx < W && y + yy < S.H && !T[n] && S.tiles[n] !== 1 && S.tiles[n] !== 2) g += 4; }
    if (g > bs) { bs = g; best = { x, y }; } } return best; };
const seaOf = b => { const S = G.S, r = new Set(); for (let j = -1; j <= 2; j++) for (let i = -1; i <= 2; i++) { const c = S.compW[(b.y + j) * S.W + b.x + i]; if (c) r.add(c); } return r; };
G.sameSea = (a, b) => { const x = seaOf(a); for (const c of seaOf(b)) if (x.has(c) && G.S.seaSize[c] >= 20) return true; return false; };
// meilleure rive pour un embarcadère : proche du village, accessible à pied, avec du poisson
G.findPort = (P, home) => { const S = G.S, c = G.comp(P.id), own = c[Math.floor(home.y + 2) * S.W + Math.floor(home.x)]; let best = null, bs = 1e9;
  for (let y = Math.max(2, Math.floor(home.y - 28)); y < Math.min(S.H - 4, home.y + 28); y++) for (let x = Math.max(2, Math.floor(home.x - 28)); x < Math.min(S.W - 4, home.x + 28); x++) { const d = Math.hypot(x - home.x, y - home.y); if (d > 28 || d >= bs || !G.canPlace('embarcadere', P.id, x, y)) continue;
    let ok = false; for (let j = -1; j <= 2 && !ok; j++) for (let i = -1; i <= 2; i++) if (c[(y + j) * S.W + x + i] === own) { ok = true; break; } if (!ok || !G.nearN({ x, y }, e => e.type === 'poisson', 16)) continue; bs = d; best = { x, y }; } return best; };
G.aiStep = (P, dt) => { const S = G.S; P.aiT = (P.aiT || 0) - dt; if (P.aiT > 0) return; P.aiT = 1;
  if (P.ai) diplomacy(P, S); else if (S.offer) { G.setRel(0, S.offer.from, S.offer.kind || 'commerce'); S.offer = null; }
  defendCity(P, S); G.sendToEtape(P, [...S.movs.values()].filter(e => e.owner === P.id && e.cat === 'u' && G.ucat(e) === 'soldat'));
  const mine = [...S.blds.values(), ...S.movs.values()].filter(e => e.owner === P.id);
  const vills = mine.filter(e => e.type === 'villageois'), men = vills.filter(v => v.sex === 'h'), army = mine.filter(e => e.cat === 'u' && G.ucat(e) === 'soldat' && e.type !== 'eclaireur');
  const bl = t => mine.filter(e => e.cat === 'b' && e.type === t), centre = bl('centre')[0], home = centre ? G.center(centre) : { x: P.start[0], y: P.start[1] };
  const troops = army.filter(e => e.type !== 'eclaireur'); G.allyHelp(P, troops);
  const diff = S.diff, vTarget = [22, 32, 42][diff], saving = P.age === 1 && vills.length >= 14 && !P.researching.has('age2');
  // chantiers inaccessibles : on les abandonne (et on récupère les ressources)
  for (const b of mine) if (b.cat === 'b' && !b.built && b.unr && S.time - (b.unr[P.id] ?? -99) < 5 && b.prog < .1) { if (b.paid) G.refund(P, b.paid); G.remove(b); }
  const pending = t => mine.some(e => e.cat === 'b' && e.type === t && !e.built && !e.dead);
  P.wish = saving || (P.age === 1 && vills.length >= 12) ? G.techCost(G.TECHS.age2) : P.age >= 2 && !bl('temple').length ? { p: 220, o: 60 } : P.age >= 2 ? { o: 300, p: 150 } : null;
  const goal = G.goalOf(P), war = S.players.some(O => O.alive && G.hostile(P.id, O.id)), hoard = goal === 'economique' && P.age >= 2 && P.res.o > 500, hasMk = bl('marche').some(b => b.built);
  // surplus de nourriture : une fête, puis des échanges au marché
  if (P.res.f > 1000 + P.pop * 4 && !(P.feastCd > 0) && !saving) G.feast(P);
  P.exT = (P.exT || 0) - 1; if (hasMk && P.exT <= 0) { P.exT = 5; const low = ['b', 'p', 'o'].sort((x, y) => P.res[x] - P.res[y])[0];
    if (P.res.f > 700 + P.pop * 3) { if (P.res[low] < 250) G.exchange(P, 'f', low); else if (goal === 'economique') { if (G.quote(P, 'f', 'o') >= 12) G.exchange(P, 'f', 'o'); } else if (goal === 'territoriale') G.exchange(P, 'f', 'p'); }
    const vaut = (a, b) => G.quote(P, a, b) >= 100 * VAL0[a] / VAL0[b] * .42; if (goal !== 'economique' && P.res.o > 900) { const r = P.res.f < 150 ? 'f' : low === 'o' ? 'b' : low; if (P.res[r] < 250 && vaut('o', r)) G.exchange(P, 'o', r); } else if (P.res.f < 60 && P.res.o > 200) G.exchange(P, 'o', 'f');
    for (const r of ['b', 'p']) if (P.res[r] > 900 && vaut(r, goal === 'economique' ? 'o' : low === r ? 'o' : low)) G.exchange(P, r, goal === 'economique' ? 'o' : low === r ? 'o' : low); }
  const build = (type, near) => { if (!G.canPay(P, G.cost(P, B[type]))) return false; const sp = G.findSpot(P, type, near || home) || (near ? null : G.findSpot(P, type, home, 32)); if (!sp) return false;
    const w = men.filter(v => v.state !== 'build').sort((a, b) => Math.hypot(a.x - sp.x, a.y - sp.y) - Math.hypot(b.x - sp.x, b.y - sp.y)).slice(0, type === 'maison' || type === 'champ' ? 1 : 2);
    if (!w.length) return false; return !!G.placeBuilding(P, type, sp.x, sp.y, w); };
  if (!centre && !P.hasCentre) { P.wish = { b: 300, p: 150 }; if (!pending('centre')) build('centre', home); }
  // économie (les villageois sont autonomes : l'IA décide seulement quoi former et bâtir)
  if (centre && vills.length < vTarget && centre.queue.length < (saving ? 0 : 2)) G.train(centre, 'villageois', men.length < vills.length * .6 ? 'h' : 'f');
  if (P.cap - P.pop < 4 + P.pop / 8 && P.cap < G.POPMAX && !pending('maison')) { const f = goal === 'territoriale' && P.age >= 2 && !war && frontier(P, home); if (!(f && build('maison', f))) build('maison'); }
  if (vills.length >= 5 && !bl('entrepot').length) { const t = G.nearN(home, e => e.type === 'arbre', 22); if (t) build('entrepot', G.center(t)); }
  if (vills.length >= 6 && !bl('grenier').length) build('grenier');
  const women = vills.length - men.length, fields = bl('champ');
  if (fields.length < Math.min(women + 1, 22) && !pending('champ') && P.res.b > 70) build('champ', bl('grenier')[0] ? G.center(bl('grenier')[0]) : home);
  if (vills.length >= 9 && !bl('caserne').length) build('caserne');
  if (P.posture === 'commerciale' && vills.length >= 12 && !bl('marche').length && !pending('marche') && P.res.b > 200) build('marche');
  // pêche et navigation
  const ports = bl('embarcadere'); P.portT = (P.portT || 0) - 1;
  if (vills.length >= 11 && !ports.length && P.res.b > 150 && P.portT <= 0) { P.portT = 45; const s = G.findPort(P, home); if (s) { const w = men.filter(v => v.state !== 'build').sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y)).slice(0, 2); if (w.length) G.placeBuilding(P, 'embarcadere', s.x, s.y, w); } }
  for (const p of ports) if (p.built && !p.queue.length && !saving) { const nb = t => mine.filter(e => e.type === t).length; if (nb('pecheur') < 4 && P.res.b > 110 && P.res.f < 2500) G.train(p, 'pecheur', 'h');
    else if (nb('pirogue') < 2 && P.res.b > 220 && [...S.blds.values()].some(e => e.type === 'embarcadere' && e.built && e.owner !== P.id && G.trades(P.id, e.owner) && G.sameSea(p, e))) G.train(p, 'pirogue', 'h'); }
  if (vills.length >= 12 && !bl('soins').length) build('soins');
  if (P.techs.has('mouture') && vills.length >= 10 && bl('moulin').length < (P.pop > 90 ? 2 : 1) && !pending('moulin') && P.res.b > 100) build('moulin', bl('grenier')[0] ? G.center(bl('grenier')[0]) : home);
  if (vills.length >= 13 && !bl('place').length && !pending('place') && P.res.b > 130 && !saving) build('place');
  if (centre && vills.length >= 7 && S.time < 900 && !P.scouted && P.res.f > 90 && !centre.queue.some(q => q.key === 'eclaireur')) { if (G.train(centre, 'eclaireur', 'h')) P.scouted = true; }
  // la forêt recule : un entrepôt près des arbres encore debout
  if (vills.length >= 14 && bl('entrepot').length < 5 && !pending('entrepot') && P.res.b > 90) { const drops = bl('entrepot').concat(bl('centre')).filter(b => b.built), t = G.nearN(home, e => e.type === 'arbre' && G.ok(e, { owner: P.id }), 60);
    if (t && drops.every(d => G.dist(t, d) > 12)) build('entrepot', G.center(t)); }
  if (vills.length >= 16 && bl('entrepot').length < 2) { const g = G.nearN(home, e => e.type === 'or', 45); if (g) build('entrepot', G.center(g)); }
  if (P.age === 1 && vills.length >= 14 && centre && !P.researching.has('age2')) G.train(centre, 'age2');
  // troisième âge : une fois la cité solide
  const third = P.age === 2 && bl('temple').some(b => b.built) && vills.length >= 18 && S.time > 780 && !P.researching.has('age3');
  if (third && centre && !centre.queue.some(q => q.tech)) { if (!G.canPay(P, G.techCost(G.TECHS.age3))) P.wish3 = true; else { P.wish3 = false; G.train(centre, 'age3'); } }
  if (P.age >= 2) { if (goal === 'territoriale' || goal === 'economique') P.wish = goal === 'territoriale' ? { p: 180, b: 180 } : { o: 700 }; if (third) P.wish = G.techCost(G.TECHS.age3);
    if (!bl('temple').length && !pending('temple')) build('temple');
    if (!bl('marche').length && !pending('marche') && P.res.b > 220) build('marche');
    // expansion du territoire : tours aux frontières, puis un second centre
    P.expT = (P.expT || 0) - 1; const maxT = goal === 'territoriale' ? 22 : P.posture === 'defensive' ? 8 : 5;
    if (P.expT <= 0 && P.res.p >= 130 && P.res.b >= 50 && bl('tour').length < maxT && !pending('tour')) { P.expT = goal === 'territoriale' ? 30 : 60; const f = frontier(P, home); if (f) build('tour', f); }
    if (S.time > 900 && bl('centre').length < (goal === 'territoriale' ? 4 : 2) && P.res.b > 320 && P.res.p > 170 && !pending('centre')) { const a = S.rand() * 6.283, p = { x: home.x + Math.cos(a) * 22, y: home.y + Math.sin(a) * 22 };
      if (p.x > 5 && p.y > 5 && p.x < S.W - 6 && p.y < S.H - 6 && !(S.terr && S.terr[Math.floor(p.y) * S.W + Math.floor(p.x)] && S.terr[Math.floor(p.y) * S.W + Math.floor(p.x)] !== P.id + 1)) build('centre', p); }
    if (P.techs.has('quipu') && bl('savoirs').length < 1 + (vills.length > 30) && !pending('savoirs') && P.res.b > 160) build('savoirs');
    if ((diff > 0 || P.posture === 'agressive') && bl('caserne').length < 2 && P.res.b > 260) build('caserne');
    if (diff === 2 && bl('tour').length < 2 && P.res.p > 200) build('tour', { x: home.x + (S.W / 2 - home.x) * .2, y: home.y + (S.H / 2 - home.y) * .2 }); }
  if (!saving) for (const b of mine.filter(e => e.cat === 'b' && e.built)) for (const t of B[b.type].techs || []) if (!G.TECHS[t].mil && !G.TECHS[t].up && t !== 'age2' && t !== 'age3' && !P.techs.has(t) && G.canPay(P, G.techCost(G.TECHS[t])) && P.res.f > 300) G.train(b, t);
  G.upAI(P, mine, saving, hoard);
  // armée, santé, religion, commerce
  // la caserne améliore les guerriers, une amélioration à la fois, sans vider les réserves
  if (!saving && army.length >= 5 && !(P.milT > S.time)) { const cas = bl('caserne').find(b => b.built && !b.queue.some(q => q.tech) && b.queue.length < 3); if (cas) { const L = B.caserne.techs.filter(t => { const d = G.TECHS[t], dc = G.techCost(d); return !P.techs.has(t) && !P.researching.has(t) && (!d.prev || P.techs.has(d.prev)) && (!d.age || P.age >= d.age) && !(hoard && !war && d.cost.o) && Object.keys(dc).every(r => P.res[r] >= dc[r] * (war ? 1.25 : 1.7)); }); if (L.length && G.train(cas, L[Math.floor(S.rand() * L.length)])) P.milT = S.time + 45; } }
  if (!saving) { for (const b of bl('caserne')) if (b.built && b.queue.length < 2 && vills.length >= 10 && army.length < Math.max(8, vills.length * (goal === 'militaire' ? 1.2 : war ? 1 : P.posture === 'defensive' ? .65 : .45))) { const o = unitsFor(P, b).filter(k => !hoard || !U[k].cost.o || (war && army.length < 15)), k = o[Math.floor(S.rand() * o.length)]; if (k && G.canPay(P, G.cost(P, U[k]))) G.train(b, k); }
    const heal = bl('soins')[0]; if (heal && heal.built && P.cats.sante < 1 + army.length / 8 && !heal.queue.length) G.train(heal, 'guerisseur');
    const tem = bl('temple')[0]; if (tem && tem.built && P.cats.religieux < 1 + army.length / 10 && !tem.queue.length) G.train(tem, 'pretre');
    const mk = bl('marche')[0]; if (mk && mk.built && P.cats.commerce < (goal === 'economique' ? 8 : 4) && S.players.some(O => G.trades(P.id, O.id)) && !mk.queue.length) G.train(mk, 'caravane'); }
  // attaque contre un ennemi en guerre (en autonomie totale, l'offensive reste au joueur)
  if (!P.ai && P.posture !== 'agressive') return; if (P.posture === 'defensive' && goal !== 'militaire') return;
  const force = O => { let n = 1; for (const e of S.movs.values()) if (e.owner === O.id && G.ucat(e) === 'soldat') n++; return n + O.pop * .15; };
  // un conquérant finit par choisir une proie : le voisin le plus faible avec qui il ne commerce pas
  if (P.ai && goal === 'militaire' && !war && army.length >= 14 && S.time > [1200, 900, 700][diff]) { const o = S.players.filter(O => O.alive && O !== P && !G.trades(P.id, O.id)).sort((x, y) => force(x) - force(y))[0]; if (o) { G.setRel(P.id, o.id, 'guerre'); if (o.id === 0) G.msg('Les ' + G.CIVS[P.civ].name + ' nous déclarent la guerre !', 'alert'); } }
  // le chef lance l'assaut dans la matinée ; sans chef, l'armée se rassemble moins bien
  const hk = G.dayK(); if (P.leader && hk > .45 && hk < .9) return;
  P.wave = P.wave || (P.posture === 'agressive' ? [6, 8, 9] : [8, 9, 10])[diff];
  const idle = army.filter(a => a.state === 'idle' || a.state === 'patrol' || (a.state === 'move' && !a.ordered));
  const foes = S.players.filter(O => O.alive && G.hostile(P.id, O.id));
  if (foes.length && idle.length >= P.wave * (P.leader ? 1 : 1.3)) { let foe = foes.find(o => o.id === P.foe); if (!foe) { foe = foes.sort((x, y) => force(x) - force(y))[0]; P.foe = foe.id; }
    if (army.length < force(foe) * .8 && army.length < 60) return; const all = army.filter(a => a.hp > U[a.type].hp * .5 && !(a.ordered && !P.ai) && a.state !== 'attack'), go = all.slice(0, Math.ceil(all.length * .85));
    const near = go[0], tgt = G.nearB(near, e => e.owner === foe.id && e.type === 'centre') || G.nearB(near, e => e.owner === foe.id) || G.nearU(near, e => e.owner === foe.id);
    if (tgt) { const c = G.center(tgt); G.orderMove(go, c.x, c.y, true); for (const a of go) { a.ordered = false; a.stance = 'offensif'; }
      const sup = mine.filter(e => e.cat === 'u' && (G.ucat(e) === 'sante' || G.ucat(e) === 'religieux')).slice(0, 4); if (sup.length) { G.orderMove(sup, c.x, c.y); for (const s of sup) s.ordered = false; }
      P.wave = Math.min(40, P.wave + [2, 3, 4][diff]); if (foe.id === 0) G.msg('Une armée ' + G.CIVS[P.civ].name + ' marche sur ta cité !', 'alert'); else if (P.id === 0) G.msg('Posture agressive : ton armée part à l’assaut des ' + G.CIVS[foe.civ].name + ' (' + go.length + ' soldats).', 'info'); } }
};
}
