// ===== Comportements : autonomie, récolte, chasse, cultures, combat, soins, conversion, commerce =====
{
const U = G.UNITS, B = G.BUILDINGS;
const S_ = () => G.S;

function rate(P, task, u) { let r = .75;
  if (task.res === 'b' && P.techs.has('haches')) r *= 1.2;
  if ((task.res === 'p' || task.res === 'o') && P.techs.has('outils')) r *= 1.2;
  if (task.type === 'champ') { if (P.techs.has('terrasses')) r *= 1.2; if (P.civ === 'tiwanaku') r *= 1.25; if (P.civ === 'tapajo') r *= 1.3; }
  if (task.type === 'carcasse') { r *= 1.5; if (P.civ === 'tupi') r *= 1.25; if (P.techs.has('pistage')) r *= 1.25; }
  if (task.type === 'paillettes') r *= .9; if (task.res === 'o' && P.techs.has('orfevrerie')) r *= 1.25; if (P.techs.has('terresansmal')) r *= 1.15; if (task.type === 'poisson') r *= (G.isBoat(u) ? 1.5 : .9) * (G.evIs('nino') ? .4 : 1); if (P.wonders.has('chutes')) r *= 1.1; if (P.feast > 0) r *= 1.15; if (P.hungry) r *= .8;
  if (task.res === 'f' && P.civ === 'chimu') r *= 1.15;
  if (task.res === 'o' && P.civ === 'muisca') r *= 1.3;
  if (u.sex === 'f' && (task.type === 'champ' || task.type === 'baies' || task.type === 'carcasse')) r *= 1.15;
  r *= G.workK(P, u) * G.upRate(P, task, u); if (task.type === 'champ' && P.techs.has('feu')) r *= 1.1;
  if (P.ai) r *= [.8, 1, 1.25][S_().diff]; return r; }
const CAP = u => G.isBoat(u) ? 20 : 10 + G.upCap(u);
const dropFor = (u, r) => G.nearB(u, e => G.ok(e, u) && (!G.isBoat(u) || (e.type === 'embarcadere' && G.reach(u, e))) && e.owner === u.owner && e.built && (B[e.type].drop || '').includes(r));
G.fieldFree = (f, u) => { const o = S_().ents.get(f.farmer); return !o || o === u || !o.task || o.task.node !== f.id; };
const fieldNeedsWork = f => f.built && f.fstate !== 'pousse';

// ---------- dégâts ----------
G.hit = (att, tgt, dmg, poison) => { const S = S_(); if (tgt.dead) return; dmg *= G.takeK(tgt); if (att && tgt.cat === 'b') G.torch(att, tgt); else if (att && att.type === 'portefeu' && tgt.cat === 'u') tgt.burn = 3; if (tgt.cat === 'b' && tgt.fort > 0) dmg *= .6; if (tgt.cat === 'b' && tgt.owner >= 0 && S.players[tgt.owner].techs.has('fortif')) dmg *= .85; tgt.hp -= dmg; tgt.hurt = .25; if (poison) tgt.poison = tgt.owner >= 0 && S.players[tgt.owner].techs.has('t_soins') ? 2 : 6;
  if (att && att.owner >= 0 && tgt.owner >= 0 && att.owner !== tgt.owner) { if (!G.hostile(att.owner, tgt.owner)) G.setRel(att.owner, tgt.owner, 'guerre'); S.att[tgt.owner][att.owner] -= .5; }
  if (tgt.cat === 'a' && att && !att.dead) { tgt.fear = 3; tgt.foe = att.id; }
  if (tgt.cat === 'u' && att && !att.dead) { const c = G.ucat(tgt);
    if (c === 'soldat' && (tgt.state === 'idle' || tgt.state === 'guard' || (tgt.auto && tgt.state !== 'attack')) && !(tgt.fallback > S.time) && tgt.state !== 'abri') { tgt.state = 'attack'; tgt.target = att.id; tgt.task = null; }
    else if (c !== 'soldat' && tgt.auto && att.cat === 'u') { tgt.flee = 4; } }
  if (tgt.owner === 0 && att && att.owner !== 0 && S.time - (S.lastAlert || -99) > 12) { S.lastAlert = S.time; G.msg(att.cat === 'a' ? 'Un animal attaque les nôtres !' : 'Nous sommes attaqués !', 'alert'); S.alertAt = G.center(tgt); }
  if (tgt.hp <= 0) { if (tgt.cargo && tgt.cargo.length) { G.landing(tgt, true); tgt.cargo = []; } if (tgt.cat === 'u') S.fx.push({ kind: 'die', x: tgt.x, y: tgt.y, t: 0, c: S.players[tgt.owner].color });
    if (tgt.cat === 'a') { const x = Math.floor(tgt.x), y = Math.floor(tgt.y); G.remove(tgt); if (!S.occ[y * S.W + x]) { const n = G.addNode('carcasse', x, y, G.FAUNA[tgt.type].food); tgt.carc = n.id; } return; }
    G.remove(tgt); } };
// distance de tir : chaque arme a la sienne ; un trait enflammé, plus lourd, porte moins loin
const SPD = { dart: .06, curare: .06, stone: .068, cuivre: .064, javelot: .08, pot: .13 };
G.TIR = [{ name: 'Tir de loin', k: 1, dmg: 1 }, { name: 'Tir moyen', k: .7, dmg: 1.12 }, { name: 'Tir de près', k: .45, dmg: 1.25 }];
G.fireShot = u => u.cat === 'u' && u.owner >= 0 && u.torch !== false && !!U[u.type].ranged && G.S.players[u.owner].techs.has('feu');
G.shotRange = (u, st, tgt) => !st.ranged ? st.range : Math.max(1.8, (st.range - (tgt && tgt.cat === 'b' && u.type !== 'portefeu' && G.fireShot(u) ? 1.5 : 0)) * G.TIR[u.tir || 0].k);
function strike(a, tgt, st) { const S = S_();
  let dmg = Math.max(1, st.atk - (tgt.cat === 'u' ? G.stat(tgt).arm : 0));
  if (tgt.cat === 'b') dmg = st.ranged ? dmg * .35 : a.cat === 'b' ? dmg : dmg * (a.type === 'villageois' ? .6 : 1.2);
  dmg *= G.dmgK(a, tgt); if (st.ranged && a.tir) dmg *= G.TIR[a.tir].dmg;
  if (st.ranged || a.cat === 'b' || a.state === 'hunt') { const s = G.center(a), t = G.center(tgt), d = Math.hypot(t.x - s.x, t.y - s.y);
    const K = a.type === 'portefeu' ? 'pot' : a.type === 'chanchan' ? 'cuivre' : a.type === 'frondeur' || (a.cat === 'b' && S.players[a.owner].region === 'andes') ? 'stone' : a.type === 'propulseur' || a.state === 'hunt' ? 'javelot' : a.type === 'flecheiro' ? 'curare' : 'dart', fire = K === 'pot' || (tgt.cat === 'b' && G.fireShot(a));
    S.proj.push({ x0: s.x, y0: s.y, x1: t.x, y1: t.y, t: 0, dur: .2 + d * SPD[K], tgt: tgt.id, att: a.id, dmg, poison: st.poison, kind: K, fire });
  } else G.hit(a, tgt, dmg); }

// ---------- déplacements ----------
// déplacement avec évitement : chacun contourne ceux qui sont devant lui, et recalcule son chemin s'il se sent bloqué
function moveAlong(u, st, dt) { if (!u.path.length) return true; const p = u.path[0], dx = p.x - u.x, dy = p.y - u.y, d = Math.hypot(dx, dy), step = st.speed * dt * G.pace(u);
  u.anim += dt * st.speed; if (d <= step) { u.x = p.x; u.y = p.y; u.path.shift(); return !u.path.length; }
  const nx = dx / d, ny = dy / d; let ax = 0, ay = 0;
  if (u.cat === 'u' && d > .4) G.forNear(u.x, u.y, 1.1, v => { if (v === u) return; const rx = v.x - u.x, ry = v.y - u.y, dd = Math.hypot(rx, ry); if (dd < 1e-3 || dd > 1) return;
    const ahead = (rx * nx + ry * ny) / dd; if (ahead < .35) return; const cr = nx * ry - ny * rx, s = cr > 0 ? 1 : -1, moving = v.path && v.path.length && (v.path[0].x - v.x) * nx + (v.path[0].y - v.y) * ny > 0;
    const w = (1 - dd) * ahead * (moving ? .5 : 1.4); ax += ny * s * w; ay += -nx * s * w; });
  let vx = nx + ax, vy = ny + ay; const vl = Math.hypot(vx, vy) || 1; vx /= vl; vy /= vl;
  const walk = G.passOf(u); if (!walk(Math.floor(u.x + vx * (step + .15)), Math.floor(u.y + vy * (step + .15)))) { vx = nx; vy = ny; }
  // un mur s'est dressé sur le chemin : on cherche un autre passage
  { const tx = Math.floor(u.x + vx * (step + .2)), ty = Math.floor(u.y + vy * (step + .2)); if (!walk(tx, ty) && (tx !== Math.floor(u.x) || ty !== Math.floor(u.y)) && G.wallAt(tx, ty)) { const l = u.path[u.path.length - 1], e = u.pathFor && S_().ents.get(u.pathFor); u.path = []; if (e) G.pathToEnt(u, e, u.pathRange || .6); else G.pathTo(u, l.x, l.y); return !u.path.length; } }
  u.x += vx * step; u.y += vy * step; u.face = Math.atan2(vx, vy);
  // détection de blocage
  u.stuckT = (u.stuckT || 0) + dt; if (u.stuckT >= 1) { const moved = Math.hypot(u.x - (u.sx ?? u.x + 9), u.y - (u.sy ?? 0)); u.stuckT = 0; u.sx = u.x; u.sy = u.y;
    if (moved < st.speed * .25) { u.stuckN = (u.stuckN || 0) + 1; const last = u.path[u.path.length - 1], tgt = u.pathFor && S_().ents.get(u.pathFor);
      if (u.stuckN === 3 && u.cat === 'u' && d < 2.2 && walk(Math.floor(p.x), Math.floor(p.y))) { u.slip = [{ x: p.x, y: p.y }]; return false; }
      if (u.stuckN >= 5) { u.path = []; u.stuckN = 0; return true; }
      const sx = u.x + ny * (S_().rand() - .5) * .8, sy = u.y - nx * (S_().rand() - .5) * .8; if (walk(Math.floor(sx), Math.floor(sy))) { u.x = sx; u.y = sy; }
      if (tgt) G.pathToEnt(u, tgt, u.pathRange || .6); else if (last) { const n = u.stuckN; G.pathTo(u, last.x, last.y); u.stuckN = n; } } else u.stuckN = 0; }
  return false; }
function approach(u, st, e, range, dt) {
  if (G.dist(u, e) <= range + .25) { u.path = []; return true; }
  u.repath = (u.repath || 0) - dt;
  if (u.pathFor !== e.id || (u.repath <= 0 && (!u.path.length || e.cat === 'u' || e.cat === 'a'))) { G.pathToEnt(u, e, range); u.pathRange = range; u.repath = u.path.length ? 1 : .7; }
  if (u.noPath && u.pathFor === e.id && u.cat === 'u' && e.owner >= 0 && !G.isWall(e) && G.hostile(u.owner, e.owner)) { const w = G.breach(u, e); if (w) { u.brk = e.id; u.target = w.id; u.noPath = false; u.path = []; u.pathFor = null; u.fail = 0; return false; } }
  if (u.noPath && u.pathFor === e.id && u.repath > .5 && G.dist(u, e) > Math.max(range, .75) + .8) { u.noPath = false; u.fail = (u.fail || 0) + 1; if (u.fail >= 3) { u.fail = 0; (e.unr = e.unr || {})[u.owner] = S_().time; u.path = []; u.task = null; goIdle(u); return false; } } else if (u.path.length) u.fail = 0;
  if (!u.path.length) { const s = G.size(e), mobile = e.cat === 'u' || e.cat === 'a', px = mobile ? e.x : Math.max(e.x + .05, Math.min(e.x + s - .05, u.x)), py = mobile ? e.y : Math.max(e.y + .05, Math.min(e.y + s - .05, u.y));
    const dx = px - u.x, dy = py - u.y, d = Math.hypot(dx, dy), step = Math.min(st.speed * dt, d), pass = G.passOf(u), wx = Math.floor(u.x + dx / (d || 1) * step), wy = Math.floor(u.y + dy / (d || 1) * step), mur = G.wallAt(wx, wy); if (d > 1e-3 && !(mur && mur !== e && !pass(wx, wy)) && (e.cat === 'a' || !(pass === G.sail || G.S.tiles[wy * G.S.W + wx] === 1) || pass(wx, wy))) { u.x += dx / d * step; u.y += dy / d * step; u.face = Math.atan2(dx, dy); u.anim += dt * st.speed; } return false; }
  moveAlong(u, st, dt); return false; }
const seekEnemy = (u, range) => { const S = S_(), war = S.players.some(O => O.alive && G.hostile(u.owner, O.id)), sol = G.ucat(u) === 'soldat';
  const mel = U[u.type].range < 2, m = G.nearU(u, e => e.cat === 'u' ? war && G.enemy(u, e) && !(mel && G.isBoat(e)) && G.ok(e, u) : sol && e.state === 'attack', range); if (!war) return m;
  const b = G.nearB(u, e => G.enemy(u, e) && G.ok(e, u) && !B[e.type].field && !B[e.type].wall, range); return !b ? m : !m ? b : G.dist(u, m) <= G.dist(u, b) ? m : b; };
G.seekEnemy = (u, r) => seekEnemy(u, r);
const goIdle = u => { u.state = 'idle'; u.target = null; u.path = []; u.idleT = u.ordered ? -6 : 0; u.ordered = false; };
G.mv = { moveAlong, approach, goIdle, strike };

// ---------- répartition du travail ----------
G.needs = P => { const want = P.age === 1 ? { f: .5, b: .33, o: .1, p: .07 } : { f: .36, b: .36, o: .18, p: .1 }, n = {}, J = P.jobs || { f: 0, b: 0, p: 0, o: 0 };
  for (const r in want) { const stock = P.res[r]; let w = want[r] * (P.vill || 1) * (stock < 150 ? 1.5 : stock > 1500 ? .3 : stock > 700 ? .6 : 1) * G.planK(P, r); if (r === 'f' && stock > 500) w *= .35; if (P.wish && P.wish[r] > stock) w += 2 + (P.vill || 1) * .12; n[r] = w - J[r]; } return n; };
G.findWork = (u, r) => { const R = 22;
  if (r === 'f') return G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && B[e.type].field && fieldNeedsWork(e) && G.fieldFree(e, u), R) || G.nearN(u, e => G.ok(e, u) && G.reach(u, e) && (e.type === 'baies' || e.type === 'carcasse' || e.type === 'poisson'), R)
    || (G.canDo(u, 'chasse') ? G.nearU(u, e => e.cat === 'a' && G.ok(e, u) && !G.FAUNA[e.type].aggro && !(G.FAUNA[e.type].dmg > 4), R) : null);
  const ty = r === 'b' ? 'arbre' : r === 'p' ? 'pierre' : 'or'; return G.nearN(u, e => G.ok(e, u) && G.reach(u, e) && (e.type === ty || (r === 'o' && e.type === 'paillettes')), r === 'b' ? R + 8 : 48) || G.nearN(u, e => G.ok(e, u) && G.reach(u, e) && (e.type === ty || (r === 'o' && e.type === 'paillettes')), 70); };
G.rebalance = P => { const need = G.needs(P), rs = Object.keys(need).sort((a, b) => need[a] - need[b]), deficit = rs[rs.length - 1]; if (need[deficit] < 1.2) return;
  const can = (e, r) => r === 'f' || G.canDo(e, r === 'b' ? 'bois' : r === 'p' ? 'pierre' : 'or');
  for (const surplus of rs) { if (need[surplus] > -1 || surplus === deficit) break;
    const v = [...G.S.movs.values()].find(e => e.owner === P.id && e.type === 'villageois' && e.auto && !e.ordered && e.task && e.task.res === surplus && !e.carry && can(e, deficit));
    if (v) { const n = G.findWork(v, deficit); if (n) { G.orderTarget([v], n); v.ordered = false; return; } } } };

// ---------- autonomie ----------
function autonomy(u, st, P) { const S = S_(), cat = G.ucat(u); if (G.vieAuto(u, st, P, cat)) return;
  if (cat === 'enfant') { const h = S.ents.get(u.house) || G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && e.built && (e.type === 'maison' || e.type === 'centre'));
    if (h) { u.house = h.id; const c = G.center(h), a = S.rand() * 6.283, r = G.size(h) / 2 + .6 + S.rand() * 1.6; u.state = 'move'; G.pathTo(u, c.x + Math.cos(a) * r, c.y + Math.sin(a) * r); } return; }
  if (cat === 'travailleur') {
    if (u.sex === 'f' && P.cats.enfant > P.carers * 3) { P.carers++; u.state = 'care'; u.task = null; u.target = null; return; }
    if (u.goods && u.goods.n >= 1) { P.crafters++; u.state = 'craft'; u.selling = true; u.task = null; u.target = null; u.path = []; return; }
    if (u.sex === 'f' && P.crafters < (P.wantCraft || 0)) { P.crafters++; u.state = 'craft'; u.task = null; u.target = null; return; }
    if (G.canDo(u, 'construire')) { const b = G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && (!e.built || e.hp < G.bmaxhp(e) * .9) && (!B[e.type].military || B[e.type].wall) && G.canStart(e, P), 16) || G.wallJob(u, P); if (b) { G.orderTarget([u], b); u.ordered = false; return; } }
    const need = G.needs(P); const order = Object.keys(need).filter(r => r === 'f' || G.canDo(u, r === 'b' ? 'bois' : r === 'p' ? 'pierre' : 'or')).sort((a, b) => need[b] - need[a]);
    for (const r of order) { const n = G.findWork(u, r); if (n) { G.orderTarget([u], n); u.ordered = false; return; } }
    if (u.sex === 'f') { P.wantCraft = Math.max(P.wantCraft || 0, P.crafters + 1); }
    return; }
  if (cat === 'soldat') { const range = u.stance === 'offensif' ? st.sight + 3 : st.sight; const e = seekEnemy(u, range) || (u.stance === 'offensif' ? G.nearU(u, a => a.cat === 'a' && G.FAUNA[a.type].aggro, st.sight) : null);
    if (e) { u.state = 'attack'; u.target = e.id; return; }
    if (u.stance === 'ronde') { u.state = 'patrol'; u.path = []; return; }
    if (u.stance !== 'offensif' && u.home) { const b = G.nearB(u.home, x => x.owner === u.owner && G.canStart(x, P) && (!x.built || x.hp < G.bmaxhp(x) * .85) && !B[x.type].field, 10); if (b) { G.orderTarget([u], b); u.ordered = false; return; } }
    if (u.home && Math.hypot(u.x - u.home.x, u.y - u.home.y) > 1.5) { u.state = 'move'; G.pathTo(u, u.home.x, u.home.y); const l = u.path[u.path.length - 1]; if (l) u.home = { x: l.x, y: l.y }; else u.home = { x: u.x, y: u.y }; } return; }
  if (cat === 'religieux' && !u.noConv && (u.convCd || 0) <= 0 && S.players.some(O => O.alive && G.hostile(u.owner, O.id))) { const foe = G.nearU(u, e => G.canConvert(e) && G.ok(e, u) && G.enemy(u, e), st.range + 3); if (foe) { u.state = 'convert'; u.target = foe.id; u.conv = 0; return; } }
  if (cat === 'religieux' || cat === 'sante') { const hurt = G.nearU(u, e => e.cat === 'u' && G.ok(e, u) && e.owner === u.owner && e !== u && e.hp < G.stat(e).hp * .95, st.sight + 4);
    if (hurt) { u.state = 'heal'; u.target = hurt.id; return; }
    const site = G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && G.canStart(e, P) && (!e.built || e.hp < G.bmaxhp(e) * .7) && !B[e.type].field, 10); if (site) { G.orderTarget([u], site); u.ordered = false; return; }
    if ((u.fortCd || 0) <= 0 && S.players.some(O => O.alive && G.hostile(u.owner, O.id))) { const b = G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && e.built && !(e.fort > 0) && !B[e.type].field && !B[e.type].wall, 12); if (b) { u.state = 'fortify'; u.target = b.id; return; } }
    if (cat === 'religieux') { if ((u.blessCd || 0) <= 0) { const fighter = G.nearU(u, e => e.cat === 'u' && G.ok(e, u) && e.owner === u.owner && G.ucat(e) === 'soldat' && e.state === 'attack', 9); if (fighter) { u.state = 'bless'; u.target = fighter.id; return; } } }
    // suivre les soldats proches
    const sol = G.nearU(u, e => e.cat === 'u' && G.ok(e, u) && e.owner === u.owner && G.ucat(e) === 'soldat' && e.state === 'attack', 14); if (sol && G.dist(u, sol) > 3) { u.state = 'move'; G.pathTo(u, sol.x, sol.y); } return; }
  if (cat === 'fleuve') { if (u.type === 'pecheur') { if ((u.cargo && u.cargo.length) || u.hold > S.time) return; if (u.carry && u.carry.n >= 5) { u.state = 'return'; return; } const f = G.nearN(u, e => e.type === 'poisson' && G.ok(e, u) && G.reach(u, e), 60); if (f) { u.state = 'gather'; u.task = { node: f.id, res: 'f', type: 'poisson' }; } }
    else if ((P.ai || P.autoCiv) && !(u.cargo && u.cargo.length)) { const m = G.nearB(u, e => e.type === 'embarcadere' && e.built && e.owner !== u.owner && G.trades(u.owner, e.owner) && G.ok(e, u) && G.reach(u, e)); if (m) { u.state = 'trade'; u.task = { market: m.id }; } } return; }
  if (cat === 'commerce') { const m = G.nearB(u, e => G.ok(e, u) && e.type === 'marche' && e.built && e.owner !== u.owner && G.trades(u.owner, e.owner)); if (m) { u.state = 'trade'; u.task = { market: m.id }; } }
}

// ---------- mise à jour d'une unité ----------
G.updUnit = (u, dt) => { const S = S_(), st = G.stat(u), P = S.players[u.owner], cat = G.ucat(u);
  u.cd = Math.max(0, u.cd - dt); u.buff = Math.max(0, (u.buff || 0) - dt); u.blessCd = (u.blessCd || 0) - dt; u.convCd = (u.convCd || 0) - dt; u.fortCd = (u.fortCd || 0) - dt;
  if (cat === 'enfant') { u.careT = (u.careT || 0) - dt; if (u.careT <= 0) { u.careT = .7; u.cared = !!u.inside || !!G.nearU(u, e => e.owner === u.owner && e.state === 'care', 6); } u.age = (u.age || 0) + dt * (u.cared ? 1 : .35);
    if (u.age >= G.GROW * (P.techs.has('p_maison') ? .8 : 1)) { const boy = u.sex === 'h' && G.boyFights(P), a = G.addUnit(boy ? 'guerrier' : 'villageois', u.owner, u.x, u.y, u.sex); a.face = u.face; (S.noDeath = S.noDeath || new Set()).add(u.id); G.remove(u);
      if (u.owner === 0) G.msg(boy ? 'Un garçon a grandi : il devient guerrier et défend la cité.' : u.sex === 'h' ? 'Un garçon a grandi : le village manque de bras, il devient travailleur.' : 'Une fille a grandi : elle rejoint les villageoises.', 'ok'); return; } }
  if (u.poison > 0) { u.poison -= dt; u.hp -= 1.2 * dt; if (u.hp <= 0) { G.hit(null, u, 0); return; } }
  if (u.type === 'chef') { u.auraT = (u.auraT || 0) - dt; if (u.auraT <= 0) { u.auraT = 2; G.forNear(u.x, u.y, 6, e => { if (e.cat === 'u' && e !== u && e.owner === u.owner && G.ucat(e) === 'soldat' && e.type !== 'chef') e.buff = Math.max(e.buff || 0, 3); }); } }
  if (G.held(u, dt)) { if (u.swing) u.swing = Math.max(0, u.swing - dt); return; } if (cat === 'fleuve') G.boatFire(u, dt);
  // se libérer quand un bâtiment ou un objet le coince
  if (!G.isBoat(u) && !(u.slip && u.slip.length)) { u.escT = (u.escT ?? (u.id % 10) / 10) - dt; if (u.escT <= 0) { u.escT = 1; u.slip = G.escape(u); } }
  if (u.slip && u.slip.length) { const p = u.slip[0], dx = p.x - u.x, dy = p.y - u.y, d = Math.hypot(dx, dy), k = Math.min(st.speed * .8 * dt, d); if (d > .02) { u.x += dx / d * k; u.y += dy / d * k; u.face = Math.atan2(dx, dy); u.anim += dt * st.speed; } if (d - k < .03) u.slip.shift();
    if (!u.slip.length) { u.slip = null; u.stuckN = 0; const l = u.path && u.path[u.path.length - 1], t = u.pathFor && S.ents.get(u.pathFor); if (t) G.pathToEnt(u, t, u.pathRange || .6); else if (l) G.pathTo(u, l.x, l.y); else if (!u.ordered) u.idleT = 9; } return; }
  if (u.swing) u.swing = Math.max(0, u.swing - dt);
  if (u.state === 'idle' && P.techs.has('medecine') && u.hp < st.hp) u.hp = Math.min(st.hp, u.hp + .3 * dt);
  if (G.vieCheck(u, st, P, dt)) return;
  // fuite automatique des non-combattants
  if (u.auto && cat !== 'soldat' && cat !== 'fleuve' && !u.ordered && !u.inside && !(u.state === 'convert' && u.hp > st.hp * .5)) { u.scanF = (u.scanF || 0) - dt;
    if (u.scanF <= 0 && u.state !== 'abri') { u.scanF = .5; const foe = G.nearU(u, e => (e.cat === 'u' && G.enemy(u, e) && G.ucat(e) === 'soldat') || (e.cat === 'a' && G.FAUNA[e.type].aggro && e.state === 'attack'), 4.5);
      if (foe && foe.cat === 'a' && G.canDo(u, 'chasse')) { u.state = 'hunt'; u.target = foe.id; u.task = null; }
      else if (foe || u.flee > 0) { const home = G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && (e.type === 'centre' || e.type === 'temple')); if (home && G.GARN[home.type] && home.built && (home.garn || []).length < G.GARN[home.type] && cat !== 'enfant') { if (u.state === 'gather' && u.task) u.resumeJob = u.task; u.state = 'abri'; u.target = home.id; u.path = []; } else if (home && G.dist(u, home) > 2) { const c = G.center(home); u.state = 'move'; G.pathTo(u, c.x, c.y + 2); u.fleeing = true; } } } }
  if (u.flee > 0) u.flee -= dt;
  // retraite des soldats très blessés
  if (u.auto && cat === 'soldat' && u.hp < st.hp * .25 && !u.retreat && u.state === 'attack') { const h = G.nearest(u, e => G.ok(e, u) && e.owner === u.owner && ((e.cat === 'u' && (G.ucat(e) === 'sante' || G.ucat(e) === 'religieux')) || (e.cat === 'b' && B[e.type].heal && e.built)), 30);
    if (h) { u.retreat = true; const c = G.center(h); u.state = 'move'; G.pathTo(u, c.x, c.y + (h.cat === 'b' ? G.size(h) / 2 + 1 : 1)); } }
  if (u.retreat && u.hp > st.hp * .8) u.retreat = false;
  const tgt = u.target ? S.ents.get(u.target) : null;
  switch (u.state) {
    case 'idle': u.idleT = (u.idleT || 0) + dt; u.scan = (u.scan || 0) - dt;
      if (u.auto && u.scan <= 0 && (u.idleT > 1.2 || cat === 'soldat')) { u.scan = .6; autonomy(u, st, P); if (u.state === 'idle') G.pastime(u, P, cat); } break;
    case 'move': if (moveAlong(u, st, dt)) { u.fleeing = false; goIdle(u); } break;
    case 'amove': { u.scan = (u.scan || 0) - dt; if (u.scan <= 0) { u.scan = .5; const e = seekEnemy(u, st.sight); if (e) { u.state = 'attack'; u.target = e.id; u.resume = 'amove'; break; } }
      if (moveAlong(u, st, dt)) { const w = u.dest && Math.hypot(u.dest.x - u.x, u.dest.y - u.y) > 2.5 && !(u.brT > S.time) && G.breach(u, u.dest); u.brT = S.time + 6; if (w) { u.state = 'attack'; u.target = w.id; u.resume = 'amove'; } else goIdle(u); } break; }
    case 'attack': {
      const valid = tgt && !(tgt.capt && tgt.capt.by === u.owner) && (tgt.cat === 'a' || G.enemy(u, tgt) || u.ordered);
      const leash = u.auto && !u.ordered && u.stance === 'defensif' && u.home && Math.hypot(u.x - u.home.x, u.y - u.home.y) > (S.time - (u.defending || -99) < 25 ? 30 : 9);
      if (!valid && u.brk) { const b = S.ents.get(u.brk); u.brk = null; if (b && G.enemy(u, b)) { u.target = b.id; break; } }
      if (!valid || leash || (tgt.cat === 'u' && G.dist(u, tgt) > 20)) { const e = !leash && seekEnemy(u, st.sight);
        if (e) { u.target = e.id; break; } if (u.resume === 'patrol') { u.state = 'patrol'; u.path = []; u.resume = null; } else if (u.resume === 'amove' && u.dest) { u.state = 'amove'; G.pathTo(u, u.dest.x, u.dest.y); u.resume = null; } else { goIdle(u); if (u.home && cat === 'soldat') { u.state = 'move'; G.pathTo(u, u.home.x, u.home.y); } } break; }
      if (approach(u, st, tgt, G.shotRange(u, st, tgt), dt) && u.cd <= 0) { u.cd = st.ranged ? 1.6 : 1.2; u.swing = .3; const c = G.center(tgt); u.face = Math.atan2(c.x - u.x, c.y - u.y); strike(u, tgt, st); }
      break; }
    case 'hunt': { if (tgt) u.prey = tgt;
      if (!tgt) { const c = u.prey && u.prey.carc && S.ents.get(u.prey.carc); u.prey = null; if (c) { G.orderTarget([u], c); u.ordered = false; } else goIdle(u); break; }
      if (approach(u, st, tgt, 3, dt) && u.cd <= 0) { u.cd = 1.3; u.swing = .3; u.face = Math.atan2(tgt.x - u.x, tgt.y - u.y); strike(u, tgt, { atk: P.civ === 'tupi' ? 6 : 4 }); }
      break; }
    case 'build': { if (!tgt || tgt.owner !== u.owner) { goIdle(u); break; } const d = B[tgt.type], max = G.bmaxhp(tgt);
      if (tgt.built && tgt.hp >= max) { if (d.field && u.type === 'villageois') { const w = S.ents.get(tgt.farmer); if (!w || !w.task || w.task.node !== tgt.id) { tgt.farmer = u.id; u.state = 'gather'; u.task = { node: tgt.id, res: 'f', type: 'champ' }; u.ordered = false; break; } }
        const nxt = d.wall ? G.nextWall(u) : G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && !e.built && G.canStart(e, P), 8); if (nxt) { u.target = nxt.id; break; }
        if (d.drop && u.type === 'villageois') { const n = G.nearN(u, e => G.ok(e, u) && G.reach(u, e) && d.drop.includes(e.res) && G.canDo(u, e.type === 'arbre' ? 'bois' : e.type === 'baies' ? 'cueillette' : e.type), 8); if (n) { G.orderTarget([u], n); u.ordered = false; break; } }
        goIdle(u); if (u.home && cat === 'soldat') { u.state = 'move'; G.pathTo(u, u.home.x, u.home.y); } break; }
      if (approach(u, st, tgt, .6, dt)) { if (!G.payDue(P, tgt)) { goIdle(u); break; } u.swing = u.swing || .3; u.anim += dt * 3; u.working = .2;
        if (!tgt.built) { const inc = dt / d.time * (P.ai ? [.8, 1, 1.3][S.diff] : 1) * (P.techs.has('architecture') ? 1.25 : 1) * G.upBuild(P, d) * (G.plan(P) === 'chantiers' ? 1.2 : 1); tgt.prog += inc; tgt.hp = Math.min(max, tgt.hp + max * inc);
          if (tgt.prog >= 1) { tgt.built = true; tgt.hp = Math.max(tgt.hp, max * .98); if (d.wall) G.wallUp(tgt); else if (!P.ai) G.msg(G.bldName(tgt.type, P.civ) + ' terminé(e).', 'ok'); } }
        else tgt.hp = Math.min(max, tgt.hp + max * dt / d.time / 2); }
      break; }
    case 'gather': { const task = u.task; if (!task) { goIdle(u); break; }
      if (u.carry && (u.carry.r !== task.res || u.carry.n >= CAP(u))) { u.state = 'return'; break; }
      let node = S.ents.get(task.node);
      const bad = !node || (node.cat === 'b' && (!node.built || !G.fieldFree(node, u) || node.fstate === 'pousse'));
      if (bad) { node = G.isBoat(u) ? G.nearN(u, e => e.type === 'poisson' && G.ok(e, u) && G.reach(u, e), 60) : task.type === 'champ' ? G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && B[e.type].field && fieldNeedsWork(e) && G.fieldFree(e, u), 14) : G.nearN(u, e => G.ok(e, u) && G.reach(u, e) && (e.type === task.type || (task.type !== 'arbre' && e.res === task.res && e.type !== 'arbre' && (e.type !== 'carcasse' || task.type === 'baies'))), 12);
        if (!node && task.type === 'champ') node = G.nearN(u, e => G.ok(e, u) && G.reach(u, e) && (e.type === 'baies' || e.type === 'carcasse' || e.type === 'poisson'), 12);
        if (!node) { if (u.carry) u.state = 'return'; else { u.last = task.type; goIdle(u); } break; }
        task.node = node.id; task.type = node.cat === 'b' ? 'champ' : node.type; task.res = node.cat === 'b' ? 'f' : node.res; u.path = []; }
      if (node.cat === 'b') node.farmer = u.id; u.last = task.type;
      if (approach(u, st, node, task.type === 'champ' ? 0 : .6, dt)) { const c = G.center(node); u.face = Math.atan2(c.x - u.x, c.y - u.y); u.anim += dt * 3; u.working = .2;
        if (node.cat === 'b') { // champ : planter puis récolter
          if (node.fstate === 'friche') { node.work += dt * (u.sex === 'f' ? 1.3 : 1); if (node.work >= 8) { node.fstate = 'pousse'; node.grow = 0; node.work = 0; } break; }
          if (node.fstate === 'mur') { const g = Math.min(node.food, rate(P, task, u) * dt); node.food -= g; u.carry = u.carry || { r: 'f', n: 0 }; u.carry.n += g; if (node.food <= 0) { node.fstate = 'friche'; } if (u.carry.n >= CAP(u)) { u.carry.n = CAP(u); u.state = 'return'; } }
          break; }
        const g = rate(P, task, u) * dt; u.carry = u.carry || { r: task.res, n: 0 }; u.carry.n += g; node.amount -= g; if (node.amount <= 0) G.remove(node);
        if (u.carry.n >= CAP(u)) { u.carry.n = CAP(u); u.state = 'return'; } }
      break; }
    case 'return': { if (!u.carry) { u.state = u.task ? 'gather' : 'idle'; break; }
      const ds = dropFor(u, u.carry.r); if (!ds) { if (!P.ai && S.time - (u.warned || -99) > 20) { u.warned = S.time; G.msg('Construis un ' + (u.carry.r === 'f' ? 'grenier' : 'entrepôt') + ' pour déposer.', 'warn'); } goIdle(u); break; }
      if (approach(u, st, ds, .6, dt)) { const n = Math.round(Math.floor(u.carry.n) * (u.carry.r !== 'f' && P.techs.has('c_entrepot') ? 1.05 : 1)); P.res[u.carry.r] += n; P.gathered = (P.gathered || 0) + n; u.carry = null; u.path = []; const w = u.auto && !u.ordered && u.type === 'villageois' && G.canDo(u, 'construire') && G.wallJob(u, P); if (w) { G.orderTarget([u], w); u.ordered = false; } else if (u.task) u.state = 'gather'; else goIdle(u); }
      break; }
    case 'heal': { if (!tgt || tgt.owner !== u.owner || tgt.hp >= G.stat(tgt).hp) { goIdle(u); break; }
      const r = cat === 'sante' ? 1.2 : 4; if (approach(u, st, tgt, r, dt)) { let h = (cat === 'sante' ? 4 : 1.6) * dt; if (P.techs.has('plantes') && cat === 'sante') h *= 1.5; if (cat === 'sante' && P.techs.has('p_soins')) h *= 1.2; if (P.techs.has('medecine') && cat === 'sante') h *= 1.5; if (P.techs.has('cosmologie') && cat === 'religieux') h *= 1.5;
        tgt.hp = Math.min(G.stat(tgt).hp, tgt.hp + h); tgt.poison = 0; u.working = .2; u.face = Math.atan2(tgt.x - u.x, tgt.y - u.y); if (Math.random() < dt * 3) S.fx.push({ kind: 'heal', x: tgt.x, y: tgt.y, t: 0, life: 1 }); }
      break; }
    case 'bless': { if (!tgt || u.blessCd > 0) { goIdle(u); break; }
      if (approach(u, st, tgt, 4, dt)) { for (const e of S.movs.values()) if (e.cat === 'u' && e.owner === u.owner && G.ucat(e) === 'soldat' && Math.hypot(e.x - u.x, e.y - u.y) < 5) e.buff = 20;
        u.blessCd = 25; S.fx.push({ kind: 'bless', x: u.x, y: u.y, t: 0, life: 1.5 }); goIdle(u); }
      break; }
    case 'convert': { if (!tgt || tgt.owner === u.owner || !G.canConvert(tgt) || u.convCd > 0) { u.conv = 0; goIdle(u); break; }
      if (approach(u, st, tgt, st.range, dt)) { u.conv = (u.conv || 0) + dt; u.working = .2; u.face = Math.atan2(tgt.x - u.x, tgt.y - u.y);
        if (Math.random() < dt * 4) S.fx.push({ kind: 'conv', x0: u.x, y0: u.y, x: tgt.x, y: tgt.y, t: 0, life: .6 });
        const need = G.convNeed(P, tgt); tgt.cvP = u.conv / need; tgt.cvT = S.time; if (u.conv >= need) { const old = tgt.owner; if (old >= 0 && !G.hostile(u.owner, old)) G.setRel(u.owner, old, 'guerre');
          G.turn(tgt, u.owner);
          if (u.owner === 0) G.msg('Conversion réussie : ' + G.unitName(tgt.type, tgt.sex, P.civ) + ' rejoint ton peuple.', 'ok'); else if (old === 0) G.msg('Un des nôtres a été converti par l’ennemi !', 'alert');
          u.conv = 0; u.convCd = 20; goIdle(u); } }
      break; }
    case 'care': { const kid = G.nearU(u, e => G.ok(e, u) && e.owner === u.owner && e.type === 'enfant', 40);
      if (!kid || P.cats.enfant <= (P.carers - 1) * 3) { P.carers--; goIdle(u); break; }
      if (approach(u, st, kid, 1.4, dt)) { u.face = Math.atan2(kid.x - u.x, kid.y - u.y); if (Math.random() < dt * .6) u.working = .6; }
      break; }
    case 'board': { if (!tgt || tgt.owner !== u.owner || !U[tgt.type].cap) { goIdle(u); break; } if ((tgt.cargo || []).length >= U[tgt.type].cap) { if (!P.ai) G.msg('La pirogue est pleine (' + U[tgt.type].cap + ' places).', 'warn'); goIdle(u); break; }
      tgt.hold = S.time + 3; if (G.dist(u, tgt) < 2.1) { G.board(u, tgt); break; }
      if ((u.brdN || 0) >= 1 && tgt.state === 'idle' && !(tgt.waitT > S.time)) { const s = G.shore(tgt, u.x, u.y, u); if (s && Math.hypot(s.x - tgt.x, s.y - tgt.y) > .8) { tgt.waitT = S.time + 3; tgt.state = 'move'; tgt.task = null; G.pathTo(tgt, s.x, s.y); } }
      u.brdT = (u.brdT || 0) - dt; if (u.brdT <= 0) { u.brdT = .8; const n = G.isBoat(tgt) && G.shore(tgt, tgt.x, tgt.y); G.pathTo(u, tgt.x, tgt.y); u.brdN = u.path.length || (tgt.path && tgt.path.length) ? 0 : (u.brdN || 0) + 1; if (u.brdN > 8) { u.brdN = 0; if (!P.ai) G.msg('Impossible de rejoindre la pirogue d’ici.', 'warn'); goIdle(u); break; } }
      moveAlong(u, st, dt); break; }
    case 'unload': { if (moveAlong(u, st, dt)) { const n = G.landing(u); if (n && !P.ai) G.msg(n + (n > 1 ? ' personnes débarquent.' : ' personne débarque.'), 'ok'); u.ordered = true; u.state = 'idle'; u.idleT = -6; } break; }
    // artisanat : on fabrique à la maison, puis on porte la production au marché ou au centre, où elle devient de l'or
    case 'craft': { const gd = u.goods; if (!u.selling && !u.ordered && P.crafters > (P.wantCraft || 0)) { if (gd && gd.n >= 1) u.selling = true; else { P.crafters--; u.shop = null; goIdle(u); break; } }
      if (u.selling) { if (!gd) { u.selling = false; break; } const m = G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && e.built && (e.type === 'marche' || e.type === 'centre')); if (!m) { goIdle(u); break; }
        if (approach(u, st, m, .7, dt)) { const n = Math.max(1, Math.round(gd.n * (m.type === 'marche' ? 1.15 : 1))), c = G.center(m); P.res.o += n; P.gathered = (P.gathered || 0) + n; P.crafted = (P.crafted || 0) + n; u.goods = null; u.selling = false; u.path = []; if (u.owner === 0) S.fx.push({ kind: 'txt', x: c.x, y: c.y, t: 0, life: 1.6, txt: '+' + n }); }
        break; }
      let h = S.ents.get(u.shop); if (!h || h.owner !== u.owner) { h = G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && e.built && e.type === 'maison') || G.nearB(u, e => G.ok(e, u) && e.owner === u.owner && e.built && e.type === 'centre'); if (!h) { goIdle(u); break; } u.shop = h.id; }
      if (approach(u, st, h, .8, dt)) { u.working = .2; if (!gd) u.goods = { n: 0, k: (u.id + Math.floor(S.time / 60)) % 2 ? 't' : 'c' }; u.goods.n += .052 * dt * (P.techs.has('t_maison') ? 1.3 : 1) * (P.techs.has('coton') ? 1.25 : 1) * (P.techs.has('orfevrerie') ? 1.5 : 1) * (P.feast > 0 ? 1.15 : 1) * (P.hungry ? .8 : 1) * (G.plan(P) === 'tresor' ? 1.2 : 1) * (P.ai ? [.8, 1, 1.25][S.diff] : 1); if (u.goods.n >= 4) { u.selling = true; u.path = []; } }
      break; }
    case 'fortify': { if (!tgt || tgt.cat !== 'b' || tgt.owner !== u.owner || !tgt.built) { u.fortT = 0; goIdle(u); break; }
      if (approach(u, st, tgt, 1.2, dt)) { u.fortT = (u.fortT || 0) + dt; u.working = .2; const c = G.center(tgt); u.face = Math.atan2(c.x - u.x, c.y - u.y);
        if (u.fortT >= 4) { tgt.fort = 90; const mx = G.bmaxhp(tgt); tgt.hp = Math.min(mx, tgt.hp + mx * .15); u.fortT = 0; u.fortCd = 30; S.fx.push({ kind: 'bless', x: c.x, y: c.y, t: 0, life: 1.5 });
          if (u.owner === 0) S.fx.push({ kind: 'txt', x: c.x, y: c.y, t: 0, life: 1.5, txt: 'Renforcé' }); goIdle(u); } }
      break; }
    case 'patrol': { const route = G.patrolRoute(P); if (!route || u.stance !== 'ronde') { goIdle(u); break; }
      u.scan = (u.scan || 0) - dt; if (u.scan <= 0) { u.scan = .5; const e = seekEnemy(u, st.sight + 1); if (e) { u.state = 'attack'; u.target = e.id; u.resume = 'patrol'; break; } }
      if (u.pi === undefined || u.pi >= route.length) { let b = 0, bd = 1e9; route.forEach((p, i) => { const d = Math.hypot(p.x - u.x, p.y - u.y); if (d < bd) { bd = d; b = i; } }); u.pi = b; u.pdir = u.v < .5 ? 1 : -1; }
      if (!u.path.length) { const w = route[u.pi]; if (Math.hypot(w.x - u.x, w.y - u.y) < 1.2) { u.pi = (u.pi + u.pdir + route.length) % route.length; u.pause = 1 + S.rand() * 2; }
        if (u.pause > 0) { u.pause -= dt; break; } const n = route[u.pi]; G.pathTo(u, n.x, n.y); if (!u.path.length) { u.pi = (u.pi + u.pdir + route.length) % route.length; u.pause = 1.5; } }
      moveAlong(u, { speed: st.speed * .6 }, dt); break; }
    case 'trade': { const m = u.task && S.ents.get(u.task.market); if (!m || !G.trades(u.owner, m.owner)) { goIdle(u); break; }
      const target = u.task.back ? S.ents.get(u.task.home) : m;
      if (!target) { goIdle(u); break; }
      if (approach(u, st, target, .6, dt)) { if (!u.task.back) { const home = G.nearB(u, e => G.ok(e, u) && e.type === (G.isBoat(u) ? 'embarcadere' : 'marche') && (!G.isBoat(u) || G.reach(u, e)) && e.built && e.owner === u.owner, 1e9); if (!home) { goIdle(u); break; } u.task.home = home.id; u.task.back = true; u.task.from = G.center(m); u.path = []; }
        else { const a = u.task.from, b = G.center(target), d = Math.hypot(a.x - b.x, a.y - b.y); let gold = Math.round(d * (G.isBoat(u) ? .9 : .55));
          if (P.techs.has('sentiers')) gold *= 1.25; if (P.techs.has('t_marche')) gold *= 1.15; gold *= 1 + (P.etapes || 0) * .06; if (G.isBoat(u) && P.techs.has('navigation')) gold *= 1.3; if (P.civ === 'wari' || P.civ === 'muisca' || P.civ === 'marajoara') gold *= 1.2; gold = Math.round(gold);
          P.res.o += gold; P.gathered = (P.gathered || 0) + gold; S.players[m.owner].res.o += Math.round(gold * .4); S.att[m.owner][u.owner] += .5;
          if (!P.ai) S.fx.push({ kind: 'txt', x: u.x, y: u.y, t: 0, life: 1.5, txt: '+' + gold + ' or' }); u.task.back = false; u.path = []; } }
      break; }
    default: G.vieState(u, st, P, tgt, dt);
  }
};

// ---------- animaux ----------
G.updAnimal = (a, dt) => { const f = G.FAUNA[a.type], st = { speed: f.speed * .4 }; a.cd = Math.max(0, a.cd - dt); a.fear = Math.max(0, (a.fear || 0) - dt);
  const foe = a.foe && S_().ents.get(a.foe);
  if (a.fear > 0 && foe) { if (f.flee) { const dx = a.x - foe.x, dy = a.y - foe.y, d = Math.hypot(dx, dy) || 1, nx = a.x + dx / d * f.speed * dt, ny = a.y + dy / d * f.speed * dt;
      if (G.walk(Math.floor(nx), Math.floor(ny))) { a.x = nx; a.y = ny; a.face = Math.atan2(dx, dy); a.anim += dt * f.speed; } return; }
    a.state = 'attack'; }
  if (f.aggro && a.state !== 'attack') { a.scan = (a.scan || 0) - dt; if (a.scan <= 0) { a.scan = .7; const t = G.nearU(a, e => e.cat === 'u' && !G.isBoat(e) && !e.capt, f.aggro); if (t) { a.state = 'attack'; a.foe = t.id; } } }
  if (a.state === 'attack') { const t = a.foe && S_().ents.get(a.foe); if (!t || G.dist(a, t) > 8) { a.state = 'idle'; a.path = []; return; }
    if (approach(a, { speed: f.speed }, t, .8, dt) && a.cd <= 0) { a.cd = 1.4; G.hit(a, t, f.dmg || 3); } return; }
  if (!a.path.length) { a.wait = (a.wait || 0) - dt; if (a.wait <= 0) { a.wait = 3 + Math.random() * 6; const x = a.home.x + (Math.random() - .5) * 6, y = a.home.y + (Math.random() - .5) * 6; if (G.walk(Math.floor(x), Math.floor(y))) G.pathTo(a, x, y); } }
  else moveAlong(a, st, dt); };

// ---------- bâtiments ----------
function spawnNear(b, type, sex) { const s = B[b.type].size, free = U[type].boat ? (x, y) => G.sail(x, y) && G.S.seaSize[G.S.compW[y * G.S.W + x]] >= 20 : G.walk;
  for (let r = 0; r < 6; r++) for (let j = -r - 1; j <= s + r; j++) for (let i = -r - 1; i <= s + r; i++) { const x = b.x + i, y = b.y + j; if (G.inRect(x, y, b.x - r, b.y - r, s + 2 * r)) continue; if (free(x, y)) return G.addUnit(type, b.owner, x + .5, y + .5, sex); }
  return G.addUnit(type, b.owner, b.x + s / 2, b.y + s + .5, sex); }
// ---------- familles : naissances ----------
// un garçon devient guerrier, sauf si le village manque d'hommes pour bâtir et couper le bois
G.boyFights = P => P.vm >= P.vw * { agressive: .55, defensive: .7, commerciale: .85 }[P.posture];
G.family = (P, dt) => { const S = S_(); P.famT = (P.famT || 0) - dt; if (P.famT > 0) return; P.famT = 1;
  const couples = Math.min(P.men, P.women), kids = P.cats.enfant;
  if (!couples || P.siege || P.pop >= P.cap || P.res.f < 100 || kids >= Math.max(2, P.women * .5)) return;
  P.birth = (P.birth || 0) + couples / 360 * (P.ai ? [.8, 1, 1.2][S.diff] : 1) * (P.techs.has('confederation') ? 1.5 : 1) * (P.wonders.has('samauma') ? 1.5 : 1) * G.upBirth(P) * (P.feast > 0 ? 2 : 1); if (P.birth < 1) return; P.birth = 0;
  const homes = [...S.blds.values()].filter(e => e.cat === 'b' && e.owner === P.id && e.built && (e.type === 'maison' || e.type === 'centre')); if (!homes.length) return;
  const h = homes[Math.floor(S.rand() * homes.length)], sex = S.rand() < .5 ? 'h' : 'f';
  G.pay(P, { f: 40 }); const k = spawnNear(h, 'enfant', sex); k.house = h.id; k.age = 0; k.home = { x: k.x, y: k.y };
  if (P.id === 0) { G.msg('Naissance : ' + (sex === 'h' ? 'un garçon' : 'une fille') + ' (−40 nourriture).', 'info'); S.fx.push({ kind: 'txt', x: k.x, y: k.y, t: 0, life: 2, txt: '♥' }); } };
G.updBuilding = (b, dt) => { const S = S_(), d = B[b.type], P = S.players[b.owner]; if (b.fort > 0) b.fort -= dt; if (!b.built) return;
  if (d.field && b.fstate === 'pousse') { b.grow += dt * G.growK(P) * (P.civ === 'tapajo' ? 1.4 : 1) * (P.techs.has('calendrier') ? 1.25 : 1); if (b.grow >= 45) { b.fstate = 'mur'; b.food = Math.round(220 * (P.techs.has('poterie') ? 1.15 : 1) * (P.techs.has('hydraulique') ? 1.3 : 1) * (P.techs.has('terrapreta') ? 1.25 : 1) * (P.techs.has('t_champ') ? 1.1 : 1)); } }
  G.garnStep(b, dt); if (d.atk) { const m = P.techs.has('mathematiques'); b.cd -= dt; if (b.cd <= 0 && b.type === 'tour') G.towerFire(b); else if (b.cd <= 0) { const e = G.nearU(G.center(b), x => x.cat === 'u' && G.enemy(b, x), d.range + (m ? 2 : 0)); if (e) { b.cd = 1.8; strike(b, e, { atk: d.atk + (m ? 3 : 0) + (P.techs.has('c_centre') ? 2 : 0) + Math.min(8, (b.garn || []).length) * 1.5 }); } else b.cd = .4; } }
  if (d.heal) for (const e of S.movs.values()) if (e.cat === 'u' && e.owner === b.owner && e.hp < G.stat(e).hp && G.dist(e, b) < 5) e.hp = Math.min(G.stat(e).hp, e.hp + d.heal * G.upHeal(P, b) * dt);
  if (b.type === 'monument') { P.monumentT += dt; if (P.monumentT >= 180 && !S.over && S.victory === 'toutes') G.endGame(b.owner === 0 ? 'win' : 'lose', 'Le monument a tenu 3 minutes.'); }
  const q = b.queue[0]; if (!q) return;
  const room = P.cap - P.pop, n = q.n || 1; if (!q.tech && n > 1 && room > 0 && room < n && P.cap >= G.POPMAX) { const back = {}; for (const r in q.cost) { back[r] = Math.round(q.cost[r] * (n - room) / n); q.cost[r] -= back[r]; } G.refund(P, back); q.n = room; }
  if (!q.tech && room < (q.n || 1)) { q.blocked = true; if (!P.ai && S.time - (P.popWarn || -99) > 15) { P.popWarn = S.time; G.msg('Population maximale : construis des maisons.', 'warn'); } return; }
  q.blocked = false; q.started = true; q.t += dt * G.upTrain(P, b, q);
  if (q.t >= q.time) { b.queue.shift();
    if (q.tech) { const suite = G.upSnap(P); P.techs.add(q.key); suite(); P.researching.delete(q.key); if (q.key === 'age2') P.age = 2; if (q.key === 'age3') P.age = 3; const isAge = q.key === 'age2' || q.key === 'age3';
      if (!P.ai) G.msg((isAge ? 'Nous entrons dans l’' : G.TECHS[q.key].up ? 'Amélioration : ' : 'Technologie : ') + G.TECHS[q.key].name + ' !', 'ok'); else if (isAge) G.msg('Les ' + G.CIVS[P.civ].name + ' entrent dans l’' + G.TECHS[q.key].name + '.', 'info'); }
    else for (let i = 0; i < (q.n || 1); i++) { const u = spawnNear(b, q.key, q.sex); if (u.type === 'eclaireur') { u.idleT = 2; }
      if (b.rally) { const r = b.rally.id && S.ents.get(b.rally.id); if (r) G.orderTarget([u], r); else G.orderMove([u], b.rally.x, b.rally.y); u.ordered = false; } } } };
}
