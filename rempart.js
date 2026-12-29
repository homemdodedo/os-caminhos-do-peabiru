// ===== Palissades et portes : tracé, passage des siens, brèche des ennemis ; occupations de ceux qui n'ont rien à faire =====
{
const B = G.BUILDINGS, U = G.UNITS;
B.porte = { name: 'Porte', size: 1, hp: 260, cost: { b: 15 }, time: 6, sight: 2, military: true, wall: true, desc: 'S’ouvre pour ton peuple et ceux avec qui tu n’es pas en guerre, reste fermée aux ennemis. Se place seule ou sur une palissade.' };
G.isWall = e => !!e && e.cat === 'b' && !!B[e.type].wall;
G.wallAt = (x, y) => { const S = G.S; if (x < 0 || y < 0 || x >= S.W || y >= S.H) return null; const id = S.block[y * S.W + x]; if (!(id > 0)) return null; const e = S.blds.get(id); return e && B[e.type].wall ? e : null; };

// ---------- portes : le terrain praticable dépend du peuple ----------
let gS = null, gates = new Map();
const scan = () => { const S = G.S; if (gS === S.blds) return; gS = S.blds; gates = new Map(); for (const e of S.blds.values()) if (e.type === 'porte' && e.built) gates.set(e.y * S.W + e.x, e); };
const open = (e, o) => e.owner === o || (o >= 0 && G.S.rel[o][e.owner] !== 'guerre');
const PF = new Map();
G.passFor = o => { scan(); if (!gates.size || !(o >= 0)) return G.walk; let f = PF.get(o); if (!f) PF.set(o, f = (x, y) => { if (G.walk(x, y)) return true; if (x < 0 || y < 0 || x >= G.S.W) return false; const e = gates.get(y * G.S.W + x); return !!e && open(e, o); }); return f; };
G.passOf = u => G.isBoat(u) ? G.sail : u.cat === 'u' ? G.passFor(u.owner) : G.walk;
G.compOf = u => G.isBoat(u) ? G.S.compW : G.comp(u.cat === 'u' ? u.owner : undefined);
const comp0 = G.comp, CC = new Map();
G.comp = o => { const c = comp0(); scan(); if (!gates.size || !(o >= 0)) return c; const S = G.S, m = CC.get(o); if (m && m.c === c && m.n === gates.size && S.time - m.t < 1 && S.time >= m.t) return m.r; const W = S.W, up = S.compN.map((_, i) => i), N = S.compN.slice(), f = i => { while (up[i] !== i) i = up[i]; return i; }, own = new Map();
  for (const [i, e] of gates) { if (!open(e, o)) continue; let r = up.length; up.push(r); N.push(1); own.set(i, r); for (const k of [i - 1, i + 1, i - W, i + W]) { const l = own.has(k) ? own.get(k) : c[k]; if (!l) continue; const a = f(l), b = f(r); if (a !== b) { up[b] = a; N[a] += N[b]; } } }
  const r = new Int32Array(c.length); for (let i = 0; i < r.length; i++) if (c[i]) r[i] = f(c[i]); for (const [i, l] of own) r[i] = f(l); r.N = N; CC.set(o, { c, r, n: gates.size, t: S.time }); return r; };
G.compSz = c => c.N || G.S.compN;

// ---------- chantiers : un tracé ne bloque le passage qu'une fois bâti, et se paie morceau par morceau ----------
const ab0 = G.addBuilding; G.addBuilding = (type, owner, x, y, done) => { const e = ab0(type, owner, x, y, done), S = G.S; if (B[type].wall) { if (!done) S.block[y * S.W + x] = 0; else if (type === 'porte') { scan(); gates.set(y * S.W + x, e); } } return e; };
const rm0 = G.remove; G.remove = e => { if (e.type === 'porte' && !e.dead) { scan(); gates.delete(e.y * G.S.W + e.x); } const w = e.cat === 'b' && B[e.type].wall && e.built && !e.dead; rm0(e); if (w) fresh(); };
const fresh = () => { G.S.compD = true; G.S.compT = -9; };
// un mur terminé qui coupe le terrain en deux devient une porte : personne ne reste enfermé
G.wallUp = b => { const S = G.S, i = b.y * S.W + b.x; S.block[i] = b.id; scan(); if (b.type === 'porte') gates.set(i, b); fresh(); if (b.type === 'porte') return; const c = G.comp(b.owner), N = G.compSz(c), seen = new Set(); for (const k of [i - 1, i + 1, i - S.W, i + S.W]) if (c[k] && N[c[k]] > 6) seen.add(c[k]);
  if (seen.size > 1) { b.type = 'porte'; b.hp = G.bmaxhp(b); gates.set(i, b); fresh(); if (b.owner === 0) G.msg('L’enceinte est fermée : une porte a été ajoutée pour ton peuple.', 'ok'); } };
G.wallToGate = b => { const S = G.S; b.type = 'porte'; b.hp = Math.min(b.hp, G.bmaxhp(b)); if (b.built) { scan(); gates.set(b.y * S.W + b.x, b); fresh(); } };
const cp0 = G.canPlace; G.canPlace = (type, owner, x, y, nt) => { if (type === 'porte') { const S = G.S, i = y * S.W + x, o = S.ents.get(S.occ[i]); if (o && o.type === 'palissade' && o.owner === owner) return true; if (S.road && S.road[i] && !o && G.walk(x, y)) return owner !== 0 || !!S.explored[i]; } return cp0(type, owner, x, y, nt); };
const pb0 = G.placeBuilding; G.placeBuilding = (P, type, x, y, w) => { if (type === 'porte') { const S = G.S, o = S.ents.get(S.occ[y * S.W + x]); if (o && o.type === 'palissade' && o.owner === P.id) { if (!G.canPay(P, B.porte.cost)) { if (!P.ai) G.msg('Pas assez de ressources.', 'warn'); return null; } G.pay(P, B.porte.cost); G.wallToGate(o); if (!o.built) { o.due = null; G.orderTarget(w.filter(u => G.canDo(u, 'construire')), o); } return o; } } return pb0(P, type, x, y, w); };
G.wallLine = (a, b) => { const L = [], n = Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y)); for (let k = 0; k <= n; k++) L.push({ x: Math.round(a.x + (b.x - a.x) * k / (n || 1)), y: Math.round(a.y + (b.y - a.y) * k / (n || 1)) }); return L; };
// ce que donnera un tracé : palissade, porte (sur le grand chemin) ou rien (eau, rocher, bâtiment)
G.wallPlan = (o, T) => { const S = G.S, seen = new Set(), L = []; if (T.length > 8) { const a = T[0], z = T[T.length - 1], d = Math.max(Math.abs(a.x - z.x), Math.abs(a.y - z.y)); if (d > 0 && d <= 3) T = T.concat(G.wallLine(z, a)); }
  // un tracé à main levée fait des marches d'escalier : on garde la diagonale, tout aussi étanche
  { const Q = []; for (const t of T) { const n = Q.length; if (n && Q[n - 1].x === t.x && Q[n - 1].y === t.y) continue; if (n > 1 && Math.abs(Q[n - 2].x - t.x) === 1 && Math.abs(Q[n - 2].y - t.y) === 1) Q.pop(); Q.push(t); } T = Q; }
  for (const { x, y } of T) { const i = y * S.W + x; if (seen.has(i) || x < 0 || y < 0 || x >= S.W || y >= S.H) continue; seen.add(i); const type = S.road && S.road[i] ? 'porte' : 'palissade', has = S.ents.get(S.occ[i]); if (G.isWall(has) && has.owner === o) continue; L.push({ x, y, type, ok: G.canPlace(type, o, x, y) }); } return L; };
G.traceWall = (P, T, sel) => { const S = G.S, L = G.wallPlan(P.id, T).filter(t => t.ok), R = []; if (!L.length) { if (!P.ai) G.msg('Impossible de construire ici.', 'warn'); return R; } let cost = 0;
  for (const t of L) { const tr = G.treeAt(t.x, t.y); if (tr) { G.remove(tr); P.res.b += 10; } const b = G.addBuilding(t.type, P.id, t.x, t.y, false); b.due = G.cost(P, B[t.type]); cost += b.due.b || 0; R.push(b); }
  let w = sel.filter(u => u.cat === 'u' && G.canDo(u, 'construire')); if (!w.length) { const m = R[R.length >> 1]; w = [...S.movs.values()].filter(u => u.owner === P.id && u.type === 'villageois' && u.auto && !u.ordered && G.canDo(u, 'construire') && ['idle', 'corvee', 'loisir', 'gather'].includes(u.state)).sort((a, b) => G.dist(a, m) + (a.state === 'gather' ? 8 : 0) - G.dist(b, m) - (b.state === 'gather' ? 8 : 0)).slice(0, Math.min(5, 1 + Math.ceil(R.length / 8))); }
  w.forEach((u, k) => G.orderTarget([u], R[Math.floor(k * R.length / w.length)])); if (!P.ai) G.msg('Palissade tracée : ' + R.length + ' morceaux, ' + cost + ' bois en tout.', w.length ? 'ok' : 'warn'); return R; };
// le morceau se paie quand un travailleur l'attaque ; sans bois, le chantier attend
G.payDue = (P, b) => { if (!b.due) return true; if (!G.canPay(P, b.due)) { if (P.id === 0 && G.S.time - (P.noWood || -99) > 25) { P.noWood = G.S.time; G.msg('La palissade attend du bois.', 'warn'); } return false; } G.pay(P, b.due); b.paid = b.due; b.due = null; return true; };
G.canStart = (b, P) => !b.due || G.canPay(P, b.due);
G.nextWall = u => { const S = G.S, P = S.players[u.owner], taken = new Set(); for (const v of S.movs.values()) if (v !== u && v.owner === u.owner && v.state === 'build') taken.add(v.target); const ok = e => G.ok(e, u) && e.owner === u.owner && !e.built && G.canStart(e, P); return G.nearB(u, e => ok(e) && !taken.has(e.id), 14) || G.nearB(u, ok, 8); };

// un tracé inachevé rappelle quelques travailleurs, même partis loin chercher du bois
G.wallJob = (u, P) => { const S = G.S; if (!(S.time < P.wjT) || P.wjT > S.time + 4) { P.wjT = S.time + 4; P.wjN = 0; for (const b of S.blds.values()) if (b.owner === P.id && !b.built && B[b.type].wall) P.wjN++; } if (!P.wjN) return null; let n = 0; for (const v of S.movs.values()) if (v.owner === P.id && v.state === 'build') n++; if (n >= Math.min(4, 1 + Math.ceil(P.wjN / 10))) return null; return G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && !e.built && B[e.type].wall && G.canStart(e, P), 90); };

// ---------- brèche : des soldats arrêtés par une palissade ennemie s'en prennent au mur ----------
G.breach = (u, e) => { if (G.isBoat(u) || G.ucat(u) !== 'soldat') return null; const p = G.passFor(u.owner), P = G.breachPath(u, (x, y) => { if (p(x, y)) return true; const w = G.wallAt(x, y); return !!w && G.hostile(u.owner, w.owner); }, e); if (!P) return null; let cx = Math.floor(u.x), cy = Math.floor(u.y); for (const q of P) { const x = Math.floor(q.x), y = Math.floor(q.y); if (x !== cx && y !== cy) for (const [i, j] of [[x, cy], [cx, y]]) if (!p(i, j)) return G.wallAt(i, j); if (!p(x, y)) return G.wallAt(x, y); cx = x; cy = y; } return null; };

// ---------- rien à faire : danser, jouer, ou rendre service ----------
G.CHORES = { balai: 'Balaie devant la maison', eau: 'Arrose les cultures', fagot: 'Ramasse du bois mort', entretien: 'Entretient un bâtiment', entraine: 'S’entraîne au combat', priere: 'Prie pour le village', herbes: 'Prépare des remèdes' };
G.isFree = u => u.state === 'idle' || u.state === 'corvee';
const around = (u, c, r0, r1) => { const S = G.S, ps = G.passFor(u.owner); for (let k = 0; k < 14; k++) { const a = S.rand() * 6.283, r = r0 + S.rand() * (r1 - r0), x = c.x + Math.cos(a) * r, y = c.y + Math.sin(a) * r; if (ps(Math.floor(x), Math.floor(y)) && !S.occ[Math.floor(y) * S.W + Math.floor(x)]) return { x, y }; } return null; };
const start = (u, k, p, t, b) => { if (!p) return false; u.state = 'corvee'; u.ch = { k, t, x: p.x, y: p.y, b: b ? b.id : 0, go: 16 }; u.target = null; u.task = null; G.pathTo(u, p.x, p.y); return true; };
const chore = (u, P, cat) => { const S = G.S, mine = b => b.owner === u.owner && b.built && !(b.fire > 0) && G.ok(b, u), r = S.rand(), near = (f, R) => { const L = [...S.blds.values()].filter(b => mine(b) && f(b) && G.dist(u, b) < R); return L[Math.floor(S.rand() * L.length)]; };
  if (cat === 'soldat') return start(u, 'entraine', u.home ? around(u, u.home, .1, 1.2) : { x: u.x, y: u.y }, 9 + r * 5);
  if (cat === 'religieux') { const b = near(b => ['temple', 'place', 'centre'].includes(b.type), 22); return !!b && start(u, 'priere', around(u, G.center(b), G.size(b) / 2 + .5, G.size(b) / 2 + 1.3), 11, b); }
  if (cat === 'sante') { const b = near(b => ['soins', 'maison', 'centre'].includes(b.type), 22); return !!b && start(u, 'herbes', around(u, G.center(b), G.size(b) / 2 + .4, G.size(b) / 2 + 1), 11, b); }
  const f = near(b => B[b.type].field && b.fstate === 'pousse', 20); if (f && r < .4) return start(u, 'eau', around(u, G.center(f), 0, .9) || G.center(f), 9, f);
  if (r < .65) { const t = G.nearN(u, e => e.type === 'arbre' && G.ok(e, u) && G.reach(u, e), 16); if (t && start(u, 'fagot', around(u, G.center(t), .8, 1.6), 8)) return true; }
  const b = near(b => !B[b.type].field && !B[b.type].wall, 20); if (!b) return false; const s = G.size(b) / 2; return start(u, r > .82 && G.canDo(u, 'construire') ? 'entretien' : 'balai', around(u, G.center(b), s + .35, s + 1), 9, b); };
G.pastime = (u, P, cat) => { const S = G.S; if (u.state !== 'idle' || !u.auto || u.ordered || (u.idleT || 0) < 2.5 || P.siege || P.alarm > S.time - 20 || G.isBoat(u) || cat === 'enfant' || cat === 'dirigeant' || cat === 'commerce' || u.type === 'belier' || u.type === 'eclaireur' || u.type === 'cacique' || u.post) return false;
  if (cat === 'soldat') { if (u.stance === 'offensif') return false; const c = G.nearB(u, b => b.owner === u.owner && b.type === 'centre' && b.built, 26); if (!c) return false; }
  const r = S.rand(); if (r < (cat === 'soldat' ? .25 : .5) && (P.danse || 0) < 3 + P.pop * .15 && G.goFun(u)) { u.fun = r < .08 ? 1 : 0; u.danse = true; P.danse = (P.danse || 0) + 1; return true; }
  if (cat === 'soldat' && r > .75) { u.idleT = -5; return false; } return !!chore(u, P, cat); };
const ws0 = G.warState; G.warState = (u, st, P, tgt, dt) => { if (u.state !== 'corvee') return ws0(u, st, P, tgt, dt); const S = G.S, { moveAlong, goIdle } = G.mv, c = u.ch, cat = G.ucat(u); if (!c) { goIdle(u); return; }
  if (cat === 'soldat') { u.scan = (u.scan || 0) - dt; if (u.scan <= 0) { u.scan = .5; const e = G.seekEnemy(u, st.sight); if (e) { u.state = 'attack'; u.target = e.id; u.ch = null; return; } } }
  if (c.go > 0) { c.go -= dt; if (!moveAlong(u, st, dt)) { if (c.go <= 0) { u.ch = null; goIdle(u); } return; } c.go = 0; } u.path = []; u.working = .2; c.t -= dt; const b = c.b && S.ents.get(c.b);
  if (c.k === 'entraine') { let m = null; G.forNear(u.x, u.y, 3, v => { if (v !== u && v.owner === u.owner && v.state === 'corvee' && v.ch && v.ch.k === 'entraine' && !(v.ch.go > 0)) m = v; }); if (m) u.face = Math.atan2(m.x - u.x, m.y - u.y); } else if (b) { const q = G.center(b); if (c.k !== 'balai') u.face = Math.atan2(q.x - u.x, q.y - u.y); }
  if (c.t > 0) return; const max = b && G.bmaxhp(b);
  if (c.k === 'fagot') P.res.b += 3; else if (c.k === 'eau') { if (b && b.fstate === 'pousse') b.grow += 5; } else if (c.k === 'entretien') { if (b) b.hp = Math.min(max, b.hp + max * .06); } else if (c.k === 'entraine') u.zeal = Math.max(u.zeal || 0, 45);
  else { const k = c.k === 'herbes' ? 9 : 4; G.forNear(u.x, u.y, 6, v => { if (v.cat === 'u' && v.owner === u.owner) { v.hp = Math.min(G.stat(v).hp, v.hp + k); v.fat = Math.max(0, (v.fat || 0) - 12); if (c.k === 'priere') v.zeal = Math.max(v.zeal || 0, 30); } }); }
  u.ch = null; goIdle(u); };
}
