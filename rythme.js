// ===== Rythme de vie (travail, repas du soir, nuit), chef du village, garnison des tours, conversion =====
{
const B = G.BUILDINGS, U = G.UNITS, DAY = 480;
// heure du jour, de 0 à 1 : 0 = lever du soleil. Sans l'alternance jour et nuit, il fait toujours jour.
G.dayK = () => G.D && G.D.cycle === false ? .3 : (G.S.time / DAY + .06) % 1;
G.dayN = () => Math.floor(G.S.time / DAY + .06);
const SOIR = .66, NUIT = .8, LEVER = .9;
G.moment = () => { const k = G.dayK(); return k < SOIR || k >= LEVER ? 'jour' : k < NUIT ? 'soir' : 'nuit'; };
G.MOMENTS = { jour: 'Travail', soir: 'Repas du soir', nuit: 'Repos de la nuit' };

// ---------- repas et sommeil ----------
const home = (u, r, sleep) => { const ok = b => b.owner === u.owner && b.built && (b.type === 'maison' || b.type === 'centre') && !(b.fire > 0) && G.ok(b, u) && (!sleep || (b.slN || 0) < (B[b.type].pop || 5)); const h = G.S.blds.get(u.house); return h && !h.dead && ok(h) && G.dist(u, h) < r ? h : G.nearB(u, ok, r); };
// le foyer : une case libre devant l'habitation, où l'on mange en cercle
const HE = new WeakMap();
G.hearth = b => { const S = G.S, m = HE.get(b); if (m && S.time - m.t < 40 && S.time >= m.t) return m; const s = G.size(b), c = G.center(b); let best = null, bs = -1; for (let j = -2; j <= s + 1; j++) for (let i = -2; i <= s + 1; i++) { if (i >= -1 && j >= -1 && i <= s && j <= s) continue; const x = b.x + i, y = b.y + j; if (!G.walk(x, y) || S.occ[y * S.W + x]) continue; let n = y > c.y ? .5 : 0; for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) if (G.walk(x + p, y + q) && !S.occ[(y + q) * S.W + x + p]) n++; if (n > bs) { bs = n; best = { x: x + .5, y: y + .5 }; } }
  const r = { t: S.time, x: best ? best.x : c.x, y: best ? best.y : b.y + s + .8 }; HE.set(b, r); return r; };
const BUSY = new Set(['gather', 'idle', 'patrol', 'care', 'craft', 'mill', 'conseil', 'corvee']);
const pause = u => { if (u.state === 'gather' && u.task) u.resumeJob = u.task; u.path = []; u.pathFor = null; u.task = null; };
const isWar = P => G.S.players.some(O => O.alive && G.hostile(P.id, O.id));
const watch = (u, P) => u.stance !== 'defensif' || (isWar(P) && u.id % 2 === 0); // ceux qui montent la garde la nuit
// le soir, chaque bateau dépose sa pêche ou finit sa livraison, puis s'amarre à l'embarcadère pour la nuit
const toPort = (u, m) => { if (!u.auto || u.hold > G.S.time || u.flee > 0 || (u.cargo && u.cargo.length) || u.noPort === G.dayN() || !['gather', 'idle', 'trade'].includes(u.state) || (u.state === 'idle' && (u.idleT || 0) < 0) || (u.state === 'trade' && u.task && u.task.back)) return false;
  if (u.state === 'gather' && u.carry && u.carry.n >= 1) { u.state = 'return'; u.path = []; u.pathFor = null; return true; }
  const d = G.nearB(u, b => b.type === 'embarcadere' && b.owner === u.owner && b.built && !(b.fire > .15) && G.ok(b, u) && G.reach(u, b), 1e9); if (!d) return false; u.tradeJob = u.state === 'trade' ? u.task : null; pause(u); u.state = 'port'; u.target = d.id; u.goT = 90; u.moored = false; u.ordered = false; return true; };
const rhythm = (u, P) => { const S = G.S, cat = G.ucat(u); u.ryT = (u.ryT ?? (u.id % 10) / 10) - .05; if (u.ryT > 0) return false; u.ryT = 1; const m = G.moment(); if (m === 'jour') return false; if (G.isBoat(u)) return toPort(u, m);
  if (!u.auto || cat === 'fleuve' || cat === 'commerce' || G.isBoat(u) || !BUSY.has(u.state) || (u.state === 'idle' && (u.idleT || 0) < 0) || u.flee > 0 || P.siege || u.type === 'eclaireur') return false;
  const sol = cat === 'soldat'; if (sol && P.alarm > S.time - 15) return false;
  const k = G.dayK(), n = G.dayN();
  if (u.mealN !== n && k < .85 && k > SOIR + (u.id % 12) * .003 + (sol && u.id % 2 ? .05 : 0)) { const h = home(u, 34); if (h && P.res.f >= 2) { pause(u); const c = G.hearth(h), a = u.id * 2.4, r = .62 + (u.id % 3) * .2; u.state = 'repas'; u.target = h.id; u.mealT = 0; u.goT = 22; u.fx = c.x; u.fy = c.y; u.ordered = false; G.pathTo(u, c.x + Math.cos(a) * r, c.y + Math.sin(a) * r); return true; } }
  // déjà mangé : on revient à la veillée autour du feu jusqu'à la nuit
  if (m === 'soir' && u.mealN === n && !(sol && watch(u, P)) && k < NUIT - .02) { const h = home(u, 34); if (h) { pause(u); const c = G.hearth(h), a = u.id * 2.4, r = .62 + (u.id % 3) * .2; u.state = 'repas'; u.target = h.id; u.mealT = 11; u.goT = 22; u.fx = c.x; u.fy = c.y; u.ordered = false; G.pathTo(u, c.x + Math.cos(a) * r, c.y + Math.sin(a) * r); return true; } }
  if (m === 'nuit' && !(sol && watch(u, P))) { const h = home(u, 40, true) || home(u, 40); if (h) { pause(u); u.state = 'dort'; u.target = h.id; u.goT = 26; u.bed = (h.slN || 0) < (B[h.type].pop || 5); h.slN = (h.slN || 0) + 1; u.ordered = false; return true; } }
  return false; };
const vc0 = G.vieCheck; G.vieCheck = (u, st, P, dt) => { if (u.inside && u.state !== 'dort') u.inside = false; if (rhythm(u, P)) return true; return u.state === 'dort' || u.state === 'repas' || u.state === 'port' ? false : vc0(u, st, P, dt); };
const wk0 = G.workK; G.workK = (P, u) => { let k = wk0(P, u); if (u) { if (u.fed > G.S.time) k *= 1.08 + .02 * (P.diet || 0); if (u.led > G.S.time) k *= 1.1; } if (P.mourn > 0) k *= .92; return k; };
const dk0 = G.dmgK; G.dmgK = (a, t) => dk0(a, t) * (a.cat === 'u' && a.fed > G.S.time ? 1.08 : 1);
const ws0 = G.warState; G.warState = (u, st, P, tgt, dt) => { const S = G.S, { approach, moveAlong, goIdle } = G.mv, sol = G.ucat(u) === 'soldat', m = G.moment();
  if (u.state === 'repas') { if (!tgt || (sol && P.alarm > S.time - 12)) { goIdle(u); return; } if (u.goT > 0) { u.goT -= dt; if (!moveAlong(u, st, dt)) return; u.goT = 0; } u.path = []; u.face = Math.atan2(u.fx - u.x, u.fy - u.y); u.seat = S.time;
    u.mealT += dt; if (u.mealT < 8) u.hp = Math.min(st.hp, u.hp + st.hp * .04 * dt); const n = G.dayN();
    if (u.mealT >= 8 && u.mealN !== n) { u.mealN = n; P.res.f = Math.max(0, P.res.f - 1); u.fed = S.time + DAY * .95; u.fat = Math.max(0, (u.fat || 0) - 60); }
    // le repas fini : garde pour les soldats de service, veillée pour les autres
    if (u.mealT >= 8 && (m !== 'soir' || (sol && watch(u, P)))) { G.resume(u); u.ryT = 0; } else if (u.mealT > 10 && u.funLast2 !== n) { u.funLast2 = n; if ((P.fun || 0) < P.pop * .4 && u.type !== 'enfant' && u.id % 5 < 3) { P.fun = (P.fun || 0) + 1; G.goFun(u); } } return; }
  if (u.state === 'dort') { if (!tgt || tgt.fire > .15 || m !== 'nuit' && !(m === 'jour' && G.dayK() >= LEVER && G.dayK() < LEVER + (u.id % 10) * .002) || (sol && P.alarm > S.time - 12)) { u.inside = false; u.fat = Math.min(u.fat || 0, 20); G.resume(u); return; }
    if (!u.inside && u.goT > 0) { u.goT -= dt; if (!approach(u, st, tgt, .6, dt)) return; u.goT = 0; if (u.bed) u.inside = true; } u.path = []; u.fat = Math.max(0, (u.fat || 0) - 4 * dt); u.hp = Math.min(st.hp, u.hp + 1.2 * dt); return; }
  if (u.state === 'port') { if (!tgt || tgt.fire > .15 || m === 'jour') { u.moored = false; const j = u.tradeJob; u.tradeJob = null; if (j && G.S.ents.get(j.market)) { u.state = 'trade'; u.task = j; u.path = []; } else G.resume(u); return; }
    if (!u.moored) { u.goT -= dt; if (u.goT <= 0) { u.noPort = G.dayN(); u.tradeJob = null; goIdle(u); return; } if (!approach(u, st, tgt, .6, dt)) return; u.moored = true; } u.path = []; u.hp = Math.min(st.hp, u.hp + .6 * dt); return; }
  if (u.state === 'conseil') { u.conT = (u.conT || 0) - dt; u.working = .2; if (u.conT <= 0) goIdle(u); return; }
  ws0(u, st, P, tgt, dt); };
const en0 = G.enemy; G.enemy = (a, b) => !b.inside && en0(a, b);

// ---------- le chef du village ----------
G.PLANS = {
  vivres: { name: 'Vivres', desc: 'Plus de bras aux champs, à la cueillette et à la pêche.' },
  chantiers: { name: 'Chantiers', desc: 'Plus de bois et de pierre ; les constructions vont 20 % plus vite.' },
  tresor: { name: 'Trésor', desc: 'Plus de bras à l’or ; l’artisanat rapporte 20 % de plus.' },
  defense: { name: 'Défense', desc: 'Davantage de rondes ; les tours tirent plus vite.' },
  savoir: { name: 'Savoir', desc: 'Les anciens enseignent : savoir +20 %.' } };
const PK = { vivres: { f: 1.7 }, chantiers: { b: 1.6, p: 1.6 }, tresor: { o: 1.9 } };
G.plan = P => P.leader ? P.plan : null;
G.planK = (P, r) => { const p = PK[G.plan(P)]; return p ? p[r] || .85 : 1; };
const sr0 = G.sciRate; G.sciRate = P => sr0(P) * (G.plan(P) === 'savoir' ? 1.2 : 1);
G.chief = P => { for (const u of G.S.movs.values()) if (u.type === 'cacique' && u.owner === P.id) return u; for (const b of G.S.blds.values()) if (b.owner === P.id && b.garn) for (const u of b.garn) if (u.type === 'cacique') return u; return null; };
G.chiefName = P => G.unitName('cacique', (G.chief(P) || {}).sex || 'h', P.civ);
// le conseil : il regarde ce qui manque et donne une priorité à tout le village
const council = P => { const S = G.S, r = P.res, n = Math.max(1, P.pop), goal = G.goalOf(P); if (P.planFix) return P.planFix; if (P.alarm > S.time - 60 || P.siege) return 'defense'; if (P.hungry || r.f < 60 + n * 3) return 'vivres'; if (P.cap - P.pop < 3 || r.b < 90 || (P.age > 1 && r.p < 60)) return 'chantiers';
  if (P.age > 1 && goal === 'economique') return r.f < 400 ? 'vivres' : 'tresor'; if (P.age > 1 && r.o < 120) return 'tresor'; if (isWar(P) && P.cats.soldat < n * .25) return 'defense'; return r.b < 300 ? 'chantiers' : 'savoir'; };
const promote = (P, c) => { const S = G.S; let b = null, bd = 1e9; for (const u of S.movs.values()) { if (u.owner !== P.id || u.cat !== 'u' || !(U[u.type].cat === 'soldat' || (u.type === 'villageois' && P.vill > 4)) || u.type === 'belier' || u.type === 'eclaireur') continue; const d = G.dist(u, c) - (U[u.type].cat === 'soldat' ? 12 : 0) - (U[u.type].unique ? 10 : 0); if (d < bd) { bd = d; b = u; } } if (!b) return null; const a = G.addUnit('cacique', P.id, b.x, b.y, b.sex); a.face = b.face; (S.noDeath = S.noDeath || new Set()).add(b.id); G.remove(b); return a; };
const chiefStep = P => { const S = G.S, c = G.chief(P); P.mourn = Math.max(0, (P.mourn || 0) - 1);
  if (!c) { P.leader = 0; const ctr = [...S.blds.values()].find(b => b.owner === P.id && b.type === 'centre' && b.built); if (!ctr) return;
    if (!P.chiefN) { let sp = null; for (let r = 1; r < 6 && !sp; r++) for (let i = -r; i < 3 + r && !sp; i++) for (const j of [2 + r, -r]) if (G.walk(ctr.x + i, ctr.y + j)) { sp = [ctr.x + i + .5, ctr.y + j + .5]; break; } if (!sp) return; P.chiefN = 1; const u = G.addUnit('cacique', P.id, sp[0], sp[1], P.civ === 'marajoara' ? 'f' : 'h'); P.leader = u.id; P.planT = 0; return; }
    P.noChief = (P.noChief || 0) + 1; if (P.noChief === 1) { P.mourn = 60; if (P.id === 0) G.msg('Notre chef est mort ! Le village est en deuil : travail −8 %. Un successeur sera choisi dans une minute.', 'alert'); }
    if (P.noChief >= 60) { const a = promote(P, G.center(ctr)); if (a) { P.noChief = 0; P.chiefN++; P.leader = a.id; P.planT = 0; if (P.id === 0) G.msg('Le conseil des anciens a choisi : ' + G.unitName('cacique', a.sex, P.civ) + ' prend la tête du village.', 'ok'); } } return; }
  P.leader = c.id; P.noChief = 0; if (S.movs.has(c.id) && !c.inside) G.forNear(c.x, c.y, 7, e => { if (e.cat === 'u' && e.owner === P.id && e !== c) { e.led = S.time + 6; if (G.ucat(e) === 'soldat' && e.state === 'attack') e.buff = Math.max(e.buff || 0, 2); } });
  P.planT = (P.planT || 0) - 1; if (P.planT <= 0) { P.planT = 40; const n = council(P); if (n !== P.plan) { P.plan = n; if (P.id === 0 && S.time > 5) G.msg('Conseil du chef : priorité « ' + G.PLANS[n].name + ' ».', 'info'); } }
  P.rebT = (P.rebT || 0) - 1; if (P.rebT <= 0) { P.rebT = 3; G.rebalance(P); }
  if (P.ai || P.autoCiv) retreat(P); };
G.setPlan = (P, k) => { P.planFix = k; P.planT = 0; };
// un assaut qui tourne mal : le chef rappelle les survivants
const retreat = P => { const S = G.S; P.raidT = (P.raidT || 0) - 1; if (P.raidT > 0) return; P.raidT = 3; const ctr = G.nearB({ x: P.start[0], y: P.start[1] }, b => b.owner === P.id && b.type === 'centre' && b.built); if (!ctr) return; const h = G.center(ctr), R = []; for (const u of S.movs.values()) if (u.owner === P.id && u.cat === 'u' && G.ucat(u) === 'soldat' && !u.ordered && (u.state === 'attack' || u.state === 'amove') && Math.hypot(u.x - h.x, u.y - h.y) > 26) R.push(u); if (R.length < 3) return;
  const hot = R.filter(u => u.state === 'attack'); if (hot.length < 2) return; const x = hot.reduce((s, u) => s + u.x, 0) / hot.length, y = hot.reduce((s, u) => s + u.y, 0) / hot.length, near = R.filter(u => Math.hypot(u.x - x, u.y - y) < 14); let foe = 0; G.forNear(x, y, 12, e => { if (e.cat === 'u' && G.hostile(P.id, e.owner) && G.ucat(e) === 'soldat') foe++; }); for (const b of S.blds.values()) if (b.built && b.type === 'tour' && G.hostile(P.id, b.owner) && Math.hypot(b.x - x, b.y - y) < 10) foe += 1 + G.towerN(b) * 1.5;
  if (foe < near.length * 1.8 || foe < 5) return; G.orderMove(near, h.x, h.y + 4); for (const u of near) { u.ordered = false; u.stance = 'defensif'; u.fallback = S.time + 25; } P.raidT = 20; if (P.id === 0) G.msg('Le chef ordonne la retraite : l’ennemi est trop nombreux.', 'warn'); };
// où va le chef : il visite les chantiers et les champs, puis revient au centre
const va0 = G.vieAuto; G.vieAuto = (u, st, P, cat) => { const S = G.S; if (cat === 'dirigeant') { const mine = b => b.owner === P.id && G.ok(b, u), ctr = G.nearB(u, b => mine(b) && b.type === 'centre'); u.trip = (u.trip || 0) + 1; let t = null; if (P.alarm > S.time - 30) t = ctr; else if (u.trip % 3) { const w = [...S.blds.values()].filter(b => mine(b) && (!ctr || G.dist(b, ctr) < 16) && (P.plan === 'vivres' ? B[b.type].field || b.type === 'grenier' : P.plan === 'defense' ? b.type === 'caserne' || b.type === 'tour' : P.plan === 'tresor' ? b.type === 'marche' || b.type === 'entrepot' : !b.built || !B[b.type].field)); t = w[Math.floor(S.rand() * w.length)]; } t = t || ctr; if (!t) return true;
    if (G.dist(u, t) > 1.6) { const c = G.center(t), s = G.size(t); u.state = 'move'; G.pathTo(u, c.x + (S.rand() - .5) * s, c.y + s / 2 + 1); u.visit = t.id; if (!u.path.length) { u.state = 'conseil'; u.conT = 4; } } else { u.state = 'conseil'; u.conT = 6 + S.rand() * 5; const c = G.center(t); u.face = Math.atan2(c.x - u.x, c.y - u.y); } return true; }
  return va0(u, st, P, cat); };

// ---------- tours : de un à cinq guerriers à l'abri ----------
G.towerN = b => { if (b.type !== 'tour' || !b.garn) return 0; let n = 0; for (const u of b.garn) if (G.ucat(u) === 'soldat') n++; return Math.min(5, n); };
G.towerStat = b => { const n = G.towerN(b), P = G.S.players[b.owner], m = P.techs.has('mathematiques'); return { n, atk: B.tour.atk + (m ? 3 : 0) + n * 1.2, range: B.tour.range + (m ? 2 : 0) + (n >= 3 ? 1 : 0) + (n >= 5 ? 1 : 0), shots: 1 + Math.floor(n / 2), cd: (1.8 - n * .1) * (G.plan(P) === 'defense' ? .85 : 1), arm: n * .1 }; };
const tk0 = G.takeK; G.takeK = t => tk0(t) * (t.cat === 'b' && t.type === 'tour' ? 1 - G.towerN(t) * .1 : 1);
G.towerFire = b => { const c = G.center(b), T = G.towerStat(b), l = []; G.forNear(c.x, c.y, T.range + 1, e => { if (e.cat === 'u' && G.enemy(b, e)) { const d = G.dist(c, e); if (d <= T.range) l.push([d, e]); } }); if (!l.length) { b.cd = .4; return; } l.sort((x, y) => x[0] - y[0]); for (let i = 0; i < T.shots; i++) G.mv.strike(b, l[i % l.length][1], { atk: T.atk }); b.cd = T.cd; };
// envoyer des guerriers dans une tour ; les tireurs d'abord
G.manTower = (b, max, pred, r = 14) => { const S = G.S; let n = (b.garn || []).length; for (const u of S.movs.values()) if (u.state === 'abri' && u.target === b.id) n++; const c = G.center(b), L = []; for (const u of S.movs.values()) if (u.owner === b.owner && u.cat === 'u' && G.ucat(u) === 'soldat' && u.type !== 'belier' && u.type !== 'eclaireur' && u.state !== 'abri' && (!pred || pred(u))) { const d = G.dist(c, u); if (d < r) L.push([d - (U[u.type].ranged ? 6 : 0), u]); } L.sort((x, y) => x[0] - y[0]); let k = 0; for (const [, u] of L) { if (n >= 5 || k >= max) break; u.state = 'abri'; u.target = b.id; u.path = []; u.pathFor = null; u.task = null; n++; k++; } return k; };
G.manTowers = (P, threat) => { const S = G.S; let left = 0; for (const u of S.movs.values()) if (u.owner === P.id && u.cat === 'u' && G.ucat(u) === 'soldat') left++; left = Math.floor(left * (P.leader ? .5 : .3)); for (const b of S.blds.values()) if (b.owner === P.id && b.type === 'tour' && b.built && b.garn) left -= b.garn.length; for (const b of S.blds.values()) { if (left <= 0) break; if (b.owner !== P.id || b.type !== 'tour' || !b.built || b.fire > .5 || G.dist(b, threat) > 11) continue; left -= G.manTower(b, Math.min(5, left), u => u.auto && !u.ordered && u.hp > 10); } };

// ---------- conversion ----------
// les blessés et les travailleurs cèdent plus vite, l'élite résiste, un chef ne se convertit pas
G.convNeed = (P, t) => ((P.techs.has('rites') ? 5 : 8) - (P.techs.has('astronomie') ? 2 : 0)) * (G.ucat(t) !== 'soldat' ? .7 : U[t.type].unique ? 1.3 : t.type === 'chef' ? 1.6 : 1) * (.55 + .45 * Math.min(1, t.hp / G.stat(t).hp));
G.canConvert = t => t.cat === 'u' && t.type !== 'cacique' && !G.isBoat(t) && t.type !== 'belier' && !t.inside;

G.rythmeStep = dt => { const S = G.S; S.ryT = (S.ryT || 0) - dt; if (S.ryT > 0) return; S.ryT = 1; const m = G.moment(); if (m !== S.moment) { const was = S.moment; S.moment = m; if (was && m === 'soir') G.msg('Le soir tombe : tout le monde rentre manger près des maisons.', 'info'); else if (was && m === 'jour') G.msg('Le jour se lève : au travail !', 'info'); }
  for (const b of S.blds.values()) b.slN = 0; for (const u of S.movs.values()) if (u.state === 'dort') { const h = S.blds.get(u.target); if (h) h.slN++; } for (const P of S.players) if (P.alive) chiefStep(P); };
}
