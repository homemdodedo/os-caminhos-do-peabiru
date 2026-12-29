// ===== Reddition des villageois encerclés, et bateaux armés =====
{
const U = G.UNITS, RAY = 5, MIN = 6;
const chiefLike = u => u.type === 'cacique' || u.type === 'chef';
const civil = u => u.cat === 'u' && (u.type === 'villageois' || u.type === 'enfant');
G.isChief = chiefLike;
// un captif n'est plus une cible pour ceux qui l'ont encerclé
const en0 = G.enemy; G.enemy = (a, b) => !(b.capt && b.capt.by === a.owner) && en0(a, b);

// les bêtes laissent les captifs tranquilles, bien gardés
const hit0 = G.hit; G.hit = (a, t, d, p) => { if (t.capt && a && a.cat === 'a') { a.state = 'idle'; a.foe = null; return; } hit0(a, t, d, p); };

// changer de peuple (conversion d'un religieux ou reddition devant un chef)
G.turn = (t, owner) => { const S = G.S; t.owner = owner; t.capt = null; t.cvT = -9; t.cvP = 0; t.stance = 'defensif'; t.ordered = false; t.auto = true; t.house = null; t.resumeJob = null; t.carry = null; t.goods = null; t.selling = false; t.flee = 0; t.pi = undefined; t.state = 'idle'; t.target = null; t.task = null; t.path = []; t.home = { x: t.x, y: t.y }; S.fx.push({ kind: 'bless', x: t.x, y: t.y, t: 0, life: 1.5 }); };

// qui entoure ce villageois ? renvoie le peuple qui l'encercle : nombre d'ennemis et côtés occupés
const ring = u => { const n = new Map(); let def = 0; G.forNear(u.x, u.y, RAY, e => { if (e.cat !== 'u' || e.inside || G.isBoat(e)) return; const sol = G.ucat(e) === 'soldat' || e.type === 'cacique'; if (!sol || Math.hypot(e.x - u.x, e.y - u.y) > RAY) return; if (e.owner === u.owner) { def++; return; } if (!G.hostile(e.owner, u.owner)) return; const r = n.get(e.owner) || { n: 0, q: 0 }; r.n++; r.q |= 1 << ((e.x > u.x ? 1 : 0) + (e.y > u.y ? 2 : 0)); n.set(e.owner, r); });
  let best = null; for (const [o, r] of n) if (!best || r.n > best.n) best = { by: o, n: r.n, sides: [1, 2, 4, 8].filter(b => r.q & b).length }; if (best) best.def = def; return best; };
G.ring = ring;
const free = u => { u.capt = null; u.cvT = -9; u.cvP = 0; u.noCapt = G.S.time + 20; u.state = 'idle'; u.path = []; u.target = null; u.flee = 4; };
let acc = 0;
G.captStep = dt => { const S = G.S; acc += dt; if (acc < .5) return; const h = acc; acc = 0; S.capN = (S.capN || 0) + 1; const war = S.players.map(P => P.alive && S.players.some(O => O.alive && G.hostile(P.id, O.id))), L = [];
  for (const u of S.movs.values()) { if (!civil(u) || !war[u.owner]) { if (u.capt) free(u); continue; } if (u.inside) continue;
    if (u.capt) { const r = ring(u), c = u.capt; c.t += h; if (!r || r.by !== c.by || r.n < 3 || r.def >= r.n || c.t > 60) { const o = u.owner; free(u); if (o === 0) G.msg('Un des nôtres a échappé à ses gardiens.', 'ok'); continue; } L.push(u); continue; }
    if ((u.id + S.capN) % 2 || (u.noCapt || 0) > S.time) continue; const r = ring(u); if (!r || r.n < MIN || r.sides < 3 || r.n < r.def * 3) continue;
    u.capt = { by: r.by, t: 0, k: 0 }; u.state = 'soumis'; u.path = []; u.task = null; u.target = null; u.flee = 0; u.carry = null; u.goods = null; u.slip = null; L.push(u);
    if (r.by === 0 && !(S.capMsg > S.time)) { S.capMsg = S.time + 25; G.msg('Des villageois ennemis encerclés se rendent : ton chef peut les rallier (clic droit sur eux).', 'ok'); } else if (u.owner === 0 && !(S.capMsg2 > S.time)) { S.capMsg2 = S.time + 25; G.msg('Des nôtres sont encerclés et se rendent : libère-les avant l’arrivée du chef ennemi !', 'alert'); S.alertAt = { x: u.x, y: u.y }; } }
  if (!L.length) return;
  // quelques guerriers gardent les captifs
  for (const u of L) { let w = 0; const c = []; G.forNear(u.x, u.y, RAY, e => { if (e.cat !== 'u' || e.owner !== u.capt.by || G.ucat(e) !== 'soldat' || chiefLike(e)) return; const d = Math.hypot(e.x - u.x, e.y - u.y); if (d > RAY) return; if (e.watch > S.time + h) w++; else if (!e.ordered && !(e.hurt > 0)) c.push([d, e]); }); c.sort((a, b) => a[0] - b[0]); for (const [, e] of c) { if (w >= 4) break; e.watch = S.time + 1.2; e.watchId = u.id; w++; } if (w && w < 4) for (const e of S.movs.values()) if (e.watchId === u.id && e.watch > S.time) e.watch = S.time + 1.2; }
  // le chef le plus proche vient de lui-même
  const by = new Map(); for (const u of L) { if (!by.has(u.capt.by)) by.set(u.capt.by, []); by.get(u.capt.by).push(u); }
  for (const [o, l] of by) { const ch = [...S.movs.values()].filter(u => u.owner === o && chiefLike(u) && !u.inside);
    if (!ch.some(c => c.state === 'submit')) { let b = null, bd = 1e9; for (const c of ch) if (c.auto && !c.ordered && c.hp > G.stat(c).hp * .4) for (const u of l) { const d = Math.hypot(c.x - u.x, c.y - u.y); if (d < bd && d < (c.type === 'chef' ? 25 : l.length > 1 ? 50 : 22)) { bd = d; b = [c, u]; } } if (b) { const [c, u] = b; c.state = 'submit'; c.target = u.id; c.task = null; c.path = []; } }
    for (const u of l) { const c = ch.find(c => c.state === 'submit' && Math.hypot(c.x - u.x, c.y - u.y) < 4.5); if (!c) continue; u.capt.t = Math.min(u.capt.t, 30); u.capt.k += h / (u.type === 'enfant' ? 4 : 6); u.cvP = u.capt.k; u.cvT = S.time; u.face = Math.atan2(c.x - u.x, c.y - u.y); if (S.rand() < .5) S.fx.push({ kind: 'conv', x0: c.x, y0: c.y, x: u.x, y: u.y, t: 0, life: .6 });
      if (u.capt.k >= 1) { const old = u.owner, P = S.players[o]; G.turn(u, o); u.noCapt = S.time + 40; P.rallied = (P.rallied || 0) + 1; const ct = G.nearB(u, b => b.owner === o && b.built && b.type === 'centre', 1e9); if (ct) { const q = G.center(ct); u.state = 'move'; G.pathTo(u, q.x + (S.rand() - .5) * 3, q.y + 2.2); }
        if (o === 0) G.msg(G.unitName(u.type, u.sex, P.civ) + ' : se soumet à notre chef et rejoint le village.', 'ok'); else if (old === 0) G.msg('Le chef ennemi a soumis un des nôtres.', 'alert'); } } } };
const rs0 = G.rythmeStep; G.rythmeStep = dt => { rs0(dt); G.captStep(dt); };

// captif : à genoux, il attend. Gardien : il surveille son captif.
G.held = (u, dt) => { if (u.capt) { u.state = 'soumis'; u.path = []; u.ordered = false; return true; } if (u.watch > G.S.time) { if (u.hurt > 0 || u.ordered) { u.watch = 0; return false; } const c = G.S.ents.get(u.watchId); if (!c || !c.capt) { u.watch = 0; return false; } const d = Math.hypot(c.x - u.x, c.y - u.y); if (d > 2.4) { if (!u.path.length || u.pathFor !== c.id) G.pathToEnt(u, c, 2); G.mv.moveAlong(u, G.stat(u), dt); } else { u.path = []; u.face = Math.atan2(c.x - u.x, c.y - u.y); } return true; } return false; };

// ---------- bateaux : tir depuis l'eau ----------
// ceux qui tirent : le pêcheur, et chaque tireur embarqué
G.shooters = b => [...(U[b.type].atk ? [b] : []), ...(b.cargo || []).filter(c => U[c.type].ranged && G.ucat(c) === 'soldat')];
const reachOf = c => G.stat(c).range;
G.boatRange = b => Math.max(0, ...G.shooters(b).map(reachOf));
G.boatFire = (b, dt) => { const S = G.S; b.fT = (b.fT || 0) - dt; if (b.fT > 0) return; b.fT = .2; const sh = G.shooters(b); if (!sh.length || !S.players.some(O => O.alive && G.hostile(b.owner, O.id))) return;
  const aim = b.state === 'abord' && S.ents.get(b.target); let near;
  for (const c of sh) { if ((c.bcd || 0) > S.time) continue; const r = reachOf(c); let t = aim && G.enemy(b, aim) && G.dist(b, aim) <= r + .25 ? aim : null; if (!t) { if (near === undefined) near = G.nearU(b, e => e.cat === 'u' && G.enemy(b, e), G.boatRange(b)); if (near && G.dist(b, near) <= r + .25) t = near; } if (!t) { c.bcd = S.time + .4; continue; }
    c.bcd = S.time + (c === b ? 2 : 1.6) + S.rand() * .3; b.swing = .3; const q = G.center(t); b.aimF = Math.atan2(q.x - b.x, q.y - b.y); G.mv.strike(b, t, { atk: G.stat(c).atk, range: r, ranged: true, poison: G.stat(c).poison }); } };
// case d'eau d'où la cible est à portée
G.fireCell = (b, e, r) => { const S = G.S, c = S.compW, W = S.W, k = c[Math.floor(b.y) * W + Math.floor(b.x)], m = G.center(e), R = Math.ceil(r + G.size(e)); let best = null, bd = 1e9; if (!k) return null; for (let y = Math.max(0, Math.floor(m.y) - R); y <= Math.min(S.H - 1, m.y + R); y++) for (let x = Math.max(0, Math.floor(m.x) - R); x <= Math.min(W - 1, m.x + R); x++) { if (c[y * W + x] !== k || !G.sail(x, y) || G.dist({ x: x + .5, y: y + .5 }, e) > r - .2) continue; const d = Math.hypot(x + .5 - b.x, y + .5 - b.y); if (d < bd) { bd = d; best = { x: x + .5, y: y + .5 }; } } return best; };

const ws1 = G.warState; G.warState = (u, st, P, tgt, dt) => { const S = G.S, { approach, moveAlong, goIdle } = G.mv;
  if (u.state === 'soumis') { u.state = 'idle'; return true; }
  if (u.state === 'submit') { if (!tgt || !tgt.capt || tgt.capt.by !== u.owner) { let b = null, bd = 12; for (const e of S.movs.values()) if (e.capt && e.capt.by === u.owner) { const d = Math.hypot(e.x - u.x, e.y - u.y); if (d < bd) { bd = d; b = e; } } if (b) { u.target = b.id; u.path = []; } else goIdle(u); return true; } if (approach(u, st, tgt, 2.2, dt)) { u.working = .2; u.face = Math.atan2(tgt.x - u.x, tgt.y - u.y); } return true; }
  if (u.state === 'abord') { const r = G.boatRange(u); if (!tgt || !G.enemy(u, tgt) || !r) { goIdle(u); return true; } if (G.dist(u, tgt) <= r) { u.path = []; return true; } u.abT = (u.abT || 0) - dt; if (u.abT <= 0 && (!u.path.length || tgt.cat === 'u')) { u.abT = 1.2; const c = G.fireCell(u, tgt, r); if (!c) { if (u.owner === 0) G.msg('Cette cible est trop loin de l’eau pour nos bateaux.', 'warn'); goIdle(u); return true; } G.pathTo(u, c.x, c.y); } moveAlong(u, st, dt); return true; }
  return ws1(u, st, P, tgt, dt); };
}
