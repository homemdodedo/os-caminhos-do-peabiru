// ===== Le Peabirú : grand chemin d'ouest en est, étapes à tenir, événements naturels =====
{
const NAMES = ['Vallée de Cusco', 'Altiplano', 'Vallées de Cochabamba', 'Chaco', 'Gué du Paraná', 'Serra do Mar'], N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
G.AGES = ['', 'Âge des villages', 'Âge des cités', 'Âge des confédérations'];
// tracé : la traversée la moins coûteuse, de la cordillère à l'océan, puis une bretelle depuis chaque village
G.makeRoad = () => { const S = G.S, W = S.W, H = S.H, road = S.road = new Uint8Array(W * H), hs = (x, y) => S.players.reduce((m, P) => Math.min(m, Math.hypot(x - P.start[0], y - P.start[1])), 99);
  const cost = i => { const b = S.block[i], t = S.tiles[i], x = i % W, y = (i / W) | 0, e = b && S.ents.get(b); if (b && !(e && e.type === 'arbre')) return 0; if (t === 1) return S.region[i] ? 16 : 0; const d = hs(x, y); return (t === 2 ? 14 : S.trail[i] ? 2 : 4) + (d < 9 ? 14 : 0) + Math.floor(Math.abs(y - H / 2) / 16); };
  const search = (srcs, done) => { const D = new Int32Array(W * H).fill(1e9), from = new Int32Array(W * H).fill(-1), bk = [[]]; for (const s of srcs) { D[s] = 0; bk[0].push(s); }
    for (let d = 0; d < bk.length; d++) for (const i of bk[d] || []) { if (D[i] !== d) continue; if (done(i)) { const p = []; for (let k = i; k !== -1; k = from[k]) p.push(k); return p.reverse(); } const x = i % W, y = (i / W) | 0;
      for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (nx < 2 || ny < 2 || nx >= W - 2 || ny >= H - 2) continue; const n = ny * W + nx, c = cost(n); if (!c || d + c >= D[n]) continue; D[n] = d + c; from[n] = i; (bk[d + c] = bk[d + c] || []).push(n); } } return []; };
  const pave = (path, w, keep) => { for (const i of path) { const x = i % W, y = (i / W) | 0; if (keep && hs(x, y) < 7) continue; for (let b = 0; b <= w; b++) for (let a = 0; a <= w; a++) { const xx = x + a - (w > 1 ? 1 : 0), yy = y + b - (w > 1 ? 1 : 0), n = yy * W + xx; if (xx < 2 || yy < 2 || xx >= W - 2 || yy >= H - 2) continue; const o = S.occ[n] && S.ents.get(S.occ[n]); if (o && o.cat === 'n' && (o.type === 'arbre' || o.type === 'baies')) G.remove(o); if (S.block[n] || (S.tiles[n] === 1 && !S.region[n])) continue;
      if (S.tiles[n] === 1) { S.tiles[n] = 4; (S.ford = S.ford || []).push(n); } else if (S.tiles[n] === 2) S.tiles[n] = S.region[n] ? 4 : 3; if (!road[n]) road[n] = w > 1 ? 1 : 3; } if (w > 1) road[i] = 2; } };
  const west = []; for (let y = 12; y < H - 12; y++) if (cost(y * W + 2)) west.push(y * W + 2); const main = search(west, i => i % W >= W - 4); pave(main, 2); S.roadC = main;
  for (const P of S.players) { const s = P.start[1] * W + P.start[0]; let src = []; for (let r = 2; r < 5 && !src.length; r++) for (let j = -r; j <= r; j++) for (let k = -r; k <= r; k++) { const n = s + j * W + k; if (G.walk(P.start[0] + k, P.start[1] + j) && cost(n)) src.push(n); } const p = search(src, i => road[i] > 0); pave(p, 1, true); }
  // étapes : des haltes régulières au bord du chemin
  const free = (x, y) => { for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const n = (y + j) * W + x + i; if (x + i < 3 || y + j < 3 || x + i > W - 4 || y + j > H - 4 || road[n] || S.block[n] || S.tiles[n] === 1 || S.tiles[n] === 2) return false; } return hs(x, y) > 11 && S.sites.every(s => Math.hypot(s.x - x, s.y - y) > 3); };
  NAMES.forEach((name, k) => { const at = Math.floor(main.length * (k + .6) / (NAMES.length + .2)); let best = null, bd = 1e9; for (let q = -9; q <= 9; q++) { const c = main[at + q]; if (c === undefined) continue; for (let j = -4; j <= 3; j++) for (let i = -4; i <= 3; i++) { const x = c % W + i, y = ((c / W) | 0) + j, d = Math.abs(q) + Math.hypot(i + .5, j + .5) * 2; if (d < bd && free(x, y)) { bd = d; best = [x, y]; } } }
    if (!best) return; const [x, y] = best; for (let j = -1; j < 3; j++) for (let i = -1; i < 3; i++) { const n = (y + j) * W + x + i, o = S.occ[n] && S.ents.get(S.occ[n]); if (o && o.type === 'arbre') G.remove(o); } for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) S.block[(y + j) * W + x + i] = -1; S.sites.push({ id: 's' + S.sites.length, kind: 'etape', name, x, y, reg: S.region[y * W + x], owner: -1, cap: 0, who: -1 }); });
  S.compD = true; };
G.onRoad = (x, y) => G.S.road ? G.S.road[Math.floor(y) * G.S.W + Math.floor(x)] : 0;
// allure : plus vite sur le chemin, plus lent les pieds dans la crue
G.pace = u => { if (u.cat !== 'u' || G.isBoat(u)) return 1; const S = G.S, r = G.onRoad(u.x, u.y); let k = r ? (S.players[u.owner].techs.has('tambos') ? 1.5 : 1.35) : 1; if (u.form && (u.state === 'move' || u.state === 'amove')) k *= (u.gk || 1) * (u.form === 'colonne' ? 1.12 : 1); if (S.ev && S.ev.key === 'crue' && G.flooded(u.x, u.y)) k *= .7; return k; };
G.flooded = (x, y) => { const S = G.S, W = S.W, i = Math.floor(y) * W + Math.floor(x); if (!S.region[i]) return false; if (!S.floodM) { S.floodM = new Uint8Array(W * S.H); for (let n = 0; n < W * S.H; n++) if (S.tiles[n] === 1 && S.region[n]) { const X = n % W, Y = (n / W) | 0; for (let b = -3; b <= 3; b++) for (let a = -3; a <= 3; a++) if (X + a >= 0 && Y + b >= 0 && X + a < W && Y + b < S.H) S.floodM[(Y + b) * W + X + a] = 1; } } return !!S.floodM[i]; };

// ---------- étapes : on les tient en y laissant du monde ----------
G.etapes = () => (G.S.sites || []).filter(s => s.kind === 'etape');
G.updEtapes = dt => { const S = G.S; S.etT = (S.etT || 0) - dt; if (S.etT > 0) return; S.etT = 1; for (const P of S.players) P.etapes = 0;
  for (const s of G.etapes()) { if (s.owner >= 0 && !S.players[s.owner].alive) s.owner = -1; const n = new Map(); for (const u of S.movs.values()) if (u.cat === 'u' && u.type !== 'enfant' && !G.isBoat(u) && Math.hypot(u.x - s.x - 1, u.y - s.y - 1) < 4) n.set(u.owner, (n.get(u.owner) || 0) + (G.ucat(u) === 'soldat' ? 2 : 1));
    const held = s.owner >= 0 && n.has(s.owner), cand = [...n].filter(([o]) => o !== s.owner && (s.owner < 0 || G.hostile(o, s.owner))).sort((a, b) => b[1] - a[1])[0];
    if (cand && !held && !(n.size > 1 && [...n.keys()].some(o => o !== cand[0] && G.hostile(o, cand[0])))) { if (s.who !== cand[0]) { s.who = cand[0]; s.cap = 0; } s.cap += Math.min(2, .7 + cand[1] * .15);
      if (s.cap >= 12) { const old = s.owner, P = S.players[s.who]; s.owner = s.who; s.cap = 0; s.who = -1; if (s.owner === 0) { G.msg('Étape du Peabirú tenue : ' + s.name + '. Or, savoir et commerce en profitent.', 'ok'); S.fx.push({ kind: 'txt', x: s.x + 1, y: s.y + 1, t: 0, life: 2.5, txt: 'Étape tenue !' }); } else if (old === 0) { G.msg('Les ' + G.CIVS[P.civ].name + ' nous ont pris l’étape : ' + s.name + '.', 'alert'); S.alertAt = { x: s.x + 1, y: s.y + 1 }; } else if (S.explored[s.y * S.W + s.x]) G.msg('Les ' + G.CIVS[P.civ].name + ' tiennent l’étape : ' + s.name + '.', 'info'); } }
    else if (s.cap > 0) { s.cap = Math.max(0, s.cap - 1); if (!s.cap) s.who = -1; }
    if (s.owner >= 0) { const P = S.players[s.owner], k = P.techs.has('tambos') ? 1.6 : 1; P.etapes++; P.res.o += .22 * k; P.sci += .2 * k; } } };
// envoyer quelques soldats libres vers une étape sans maître, ou tenue par un ennemi
G.sendToEtape = (P, army) => { const S = G.S; P.etSend = (P.etSend || 0) - 1; if (P.etSend > 0 || S.time < 150) return; P.etSend = 15; const war = o => G.hostile(P.id, o), idle = army.filter(u => u.type !== 'eclaireur' && G.clsOf(u.type) !== 'siege' && u.auto && !u.ordered && u.stance !== 'ronde' && (G.isFree(u) || u.state === 'patrol') && !u.post); if (idle.length < (P.age === 1 ? 2 : 3)) return; const c = G.comp(), W = S.W;
  const home = { x: P.start[0], y: P.start[1] }, t = G.etapes().filter(s => s.owner !== P.id && (s.owner < 0 || (P.ai && war(s.owner))) && !(s.sent && s.sent[P.id] > S.time)).sort((a, b) => Math.hypot(a.x - home.x, a.y - home.y) - Math.hypot(b.x - home.x, b.y - home.y))[0]; if (!t || Math.hypot(t.x - home.x, t.y - home.y) > (P.posture === 'defensive' ? 50 : 75)) return;
  const go = idle.sort((a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y)).slice(0, t.owner < 0 ? 2 : Math.min(6, idle.length - 1)); t.sent = t.sent || {}; t.sent[P.id] = S.time + 70; G.orderMove(go, t.x + 1, t.y + 2.6, true); for (const u of go) { u.ordered = false; u.home = { x: t.x + 1, y: t.y + 2.6 }; } };

// ---------- événements ----------
G.EVENTS = {
  secheresse: { name: 'Sécheresse', dur: 80, kind: 'alert', desc: 'Les champs poussent deux fois moins vite. Champs surélevés et terra preta protègent les cultures.' },
  crue: { name: 'Grande crue', dur: 60, kind: 'alert', desc: 'Le fleuve déborde : on marche plus lentement près des rives. Ensuite, le limon fait pousser les champs d’Amazonie plus vite.' },
  nino: { name: 'El Niño', dur: 90, kind: 'alert', desc: 'Pluies violentes : le poisson se fait rare et les champs des Andes souffrent.' },
  solstice: { name: 'Fête du solstice', dur: 60, kind: 'ok', desc: 'Tous les peuples célèbrent le Soleil : travail +15 %, naissances doublées, relations meilleures.' },
  etoile: { name: 'Étoile nouvelle', dur: 60, kind: 'ok', desc: 'Une étoile brille en plein jour, comme en l’an 1006 : le savoir avance deux fois plus vite.' } };
G.evIs = k => { const e = G.S.ev; return !!e && e.key === k; };
G.startEvent = k => { const S = G.S, E = G.EVENTS[k]; S.ev = { key: k, t: E.dur }; S.evLast = k; G.msg(E.name + ' !', E.kind); if (k === 'solstice') for (const P of S.players) { P.feast = Math.max(P.feast || 0, 60); for (const O of S.players) if (O !== P) S.att[P.id][O.id] = Math.min(100, S.att[P.id][O.id] + 8); } };
G.updEvents = dt => { const S = G.S; if (S.noEv) return; if (S.evNext === undefined) S.evNext = 260 + S.rand() * 80; if (S.silt > 0) S.silt -= dt;
  if (S.ev) { S.ev.t -= dt; if (S.ev.t <= 0) { const k = S.ev.key; S.ev = null; S.evNext = S.time + 170 + S.rand() * 110; if (k === 'crue') { S.silt = 120; G.msg('L’eau se retire : le limon enrichit les champs d’Amazonie pendant 2 minutes.', 'ok'); } else G.msg(G.EVENTS[k].name + ' : c’est fini.', 'info'); } return; }
  if (S.time >= S.evNext) { const ks = Object.keys(G.EVENTS).filter(k => k !== S.evLast); G.startEvent(ks[Math.floor(S.rand() * ks.length)]); } };
// pousse des champs selon le temps qu'il fait
G.growK = P => { const S = G.S, safe = P.techs.has('hydraulique') || P.techs.has('terrapreta'); let k = 1; if (G.evIs('secheresse')) k *= safe ? .85 : .5; if (G.evIs('nino') && P.region === 'andes') k *= safe ? .9 : .6; if (S.silt > 0 && P.region === 'amazonie') k *= 1.4; return k; };
// sable aurifère : on lave les paillettes au bord de l'eau
G.placePlacers = () => { const S = G.S, W = S.W; let n = 0; for (let t = 0; t < 4000 && n < 9; t++) { const x = 3 + Math.floor(S.rand() * (W - 6)), y = 3 + Math.floor(S.rand() * (S.H - 6)); if (!G.freeTile(x, y) || !N4.some(([a, b]) => S.tiles[(y + b) * W + x + a] === 1) || G.nearN({ x, y }, e => e.type === 'paillettes', 9)) continue; G.addNode('paillettes', x, y); n++; } };
}
