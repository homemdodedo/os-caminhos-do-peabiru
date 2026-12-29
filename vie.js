// ===== Vie du village : farine et cuisine, feu, loisirs et rituels, petits ponts =====
{
const B = G.BUILDINGS, U = G.UNITS;
// ---------- alimentation ----------
G.CUISINE = {
  tiwanaku: { farine: 'Farine de quinoa et chuño', pain: 'Galettes de quinoa', boisson: 'Chicha de quinoa' },
  wari: { farine: 'Farine de maïs', pain: 'Pains de maïs humitas', boisson: 'Chicha de molle' },
  chimu: { farine: 'Farine de maïs et de caroube', pain: 'Tamales au poisson', boisson: 'Chicha de jora' },
  muisca: { farine: 'Farine de maïs', pain: 'Arepas de maïs', boisson: 'Chicha de maïs' },
  marajoara: { farine: 'Farine de manioc', pain: 'Galettes de manioc (beiju)', boisson: 'Bière de manioc' },
  tapajo: { farine: 'Farine de maïs et de manioc', pain: 'Beiju aux noix du Brésil', boisson: 'Boisson de maïs fermenté' },
  tupi: { farine: 'Farine de manioc (farinha)', pain: 'Beiju et paçoca', boisson: 'Cauim' } };
G.DIETS = ['Grillades et cueillette', 'Farine', 'Pains et galettes', 'Cuisine de fête'];
G.dietOf = P => !(P.flour > 0) ? 0 : !P.techs.has('galettes') ? 1 : !P.techs.has('chicha') ? 2 : 3;
G.dietName = P => { const C = G.CUISINE[P.civ], d = P.diet || 0; return d === 0 ? G.DIETS[0] : [0, C.farine, C.pain, C.boisson][d]; };
// ce que mangent les gens ; la farine nourrit mieux et rend plus fort au travail
G.workK = (P, u) => { let k = [1, 1.06, 1.1, 1.14][P.diet || 0]; if (u) { if (u.zeal > 0) k *= 1.2; else if (u.fat > 130) k *= .88; } if (P.siege) k *= .9; return k; };
G.eat = P => { const mills = [...G.S.blds.values()].filter(b => b.owner === P.id && b.type === 'moulin' && b.built).length; P.mills = mills; P.flourMax = (150 + mills * 250) * (P.techs.has('c_moulin') ? 1.5 : 1); P.flour = Math.max(0, Math.min(P.flourMax, (P.flour || 0) - P.pop * .006)); const d = G.dietOf(P); if (d > (P.dietMax || 0)) { P.dietMax = d; if (P.id === 0) G.msg('Nouvelle cuisine : ' + [0, G.CUISINE[P.civ].farine, G.CUISINE[P.civ].pain, G.CUISINE[P.civ].boisson][d] + '. Le peuple travaille mieux.', 'ok'); } P.diet = d;
  P.wantMill = mills && P.res.f > 120 && P.flour < P.flourMax * .85 ? Math.min(mills * 3, 1 + Math.floor(P.pop / 45)) : 0; };

// ---------- feu ----------
const list = () => { const S = G.S; return S.fires = S.fires || []; };
G.ignite = (e, amt, quiet) => { const S = G.S; if (!e || e.dead || G.raining()) return; if (e.cat === 'n' && e.type !== 'arbre') return; if (e.cat === 'b' && !e.built) amt *= 1.3; const F = list(); if (!F.includes(e.id)) { if (e.cat === 'n' && F.length > 45) return; F.push(e.id); }
  const was = e.fire > 0; e.fire = Math.min(1, (e.fire || 0) + amt); if (!was && e.owner === 0 && !quiet && S.time - (S.fireMsg ?? -99) > 12) { S.fireMsg = S.time; G.msg('Au feu ! ' + G.bldName(e.type, S.players[0].civ) + ' brûle : les habitants proches courent chercher de l’eau.', 'alert'); S.alertAt = G.center(e); } };
G.raining = () => G.evIs('crue') || G.evIs('nino');
const flam = e => { if (e.cat === 'n') return G.S.region[e.y * G.S.W + e.x] ? .6 : 1; const P = G.S.players[e.owner]; let k = P.region === 'andes' ? .7 : 1; if (e.type === 'tour' || e.type === 'temple' || e.type === 'monument') k *= .5; if (P.techs.has('fortif')) k *= .8; return k; };
G.updFires = dt => { const S = G.S; S.fireT = (S.fireT || 0) - dt; if (S.fireT > 0) return; S.fireT = .5; const F = list(); if (!F.length) return; const dry = G.evIs('secheresse'), rain = G.raining();
  for (const id of [...F]) { const e = S.ents.get(id); if (!e || e.dead || !(e.fire > 0)) { F.splice(F.indexOf(id), 1); if (e) e.fire = 0; continue; } const k = flam(e) * (dry ? 1.4 : 1);
    if (rain) e.fire -= .05; else e.fire = Math.min(1, e.fire + .006 * k);
    if (e.cat === 'n') { e.amount -= 5; if (e.amount <= 0) { G.remove(e); continue; } }
    else { e.hp -= G.bmaxhp(e) * .0042 * e.fire * k; if (e.hp <= 0) { e.hp = 1; if (e.owner === 0) G.msg(G.bldName(e.type, S.players[0].civ) + ' : détruit par le feu.', 'alert'); G.hit(null, e, 9999); continue; } if (e.fire < .12 && S.rand() < .06) { e.fire = 0; continue; } }
    // le feu gagne ce qui est tout près
    if (!rain && S.rand() < .03 * e.fire * k) { const c = G.center(e), r = G.size(e) / 2 + 1.5, t = S.rand() < .5 ? G.nearB(c, b => b !== e && !(b.fire > 0) && b.owner >= 0, r) : G.nearN(c, n => n !== e && n.type === 'arbre' && !(n.fire > 0), r); if (t) G.ignite(t, .15); } }
  // appeler du monde autour des bâtiments en feu
  for (const id of F) { const b = S.ents.get(id); if (!b || b.cat !== 'b' || !(b.fire > 0)) continue; let have = 0; for (const u of S.movs.values()) if (u.state === 'douse' && u.target === b.id) have++; const want = 2 + Math.ceil(b.fire * 5); if (have >= want) continue; const c = G.center(b);
    G.forNear(c.x, c.y, 15, u => { if (have >= want || u.cat !== 'u' || u.owner !== b.owner || !u.auto || G.isBoat(u) || (u.type === 'enfant' && (u.age || 0) < G.GROW * .5) || ['attack', 'douse', 'board', 'unload', 'amove', 'bridge', 'abri', 'trade'].includes(u.state) || (u.ordered && u.state !== 'gather') || u.flee > 0) return; have++; keep(u); u.state = 'douse'; u.target = b.id; u.water = false; u.path = []; u.wat = null; u.ordered = false; }); } };
// garder en mémoire le travail interrompu pour le reprendre ensuite
const keep = u => { if (u.state === 'gather' && u.task) u.resumeJob = u.task; else if (u.state === 'return' && u.task) u.resumeJob = u.task; };
G.resume = u => { const t = u.resumeJob, e = t && G.S.ents.get(t.node); u.resumeJob = null; u.path = []; u.target = null; if (e && G.ok(e, u)) { u.state = 'gather'; u.task = t; } else G.mv.goIdle(u); };
// de l'eau : la rive la plus proche, sinon les grandes jarres d'une maison
const waterFor = (u, f) => { const S = G.S; let w = f.wat; if (!w || w.t < S.time - 60) { w = f.wat = { t: S.time, x: -1 }; const c = G.center(f); let bd = 12; for (let y = Math.floor(c.y) - 11; y <= c.y + 11; y++) for (let x = Math.floor(c.x) - 11; x <= c.x + 11; x++) if (x >= 0 && y >= 0 && x < S.W && y < S.H && (S.tiles[y * S.W + x] === 1 || S.fordM[y * S.W + x])) { const d = Math.hypot(x + .5 - c.x, y + .5 - c.y); if (d < bd) { bd = d; w.x = x + .5; w.y = y + .5; } } }
  const J = b => b.owner === u.owner && b.built && !b.dead && ['centre', 'maison', 'grenier', 'moulin', 'embarcadere', 'soins'].includes(b.type) && G.ok(b, u), h = G.nearB(u, b => J(b) && b !== f, 16) || G.nearB(u, J, 16); if (w.x >= 0 && !u.noShore && (!h || Math.hypot(w.x - u.x, w.y - u.y) < G.dist(u, h) + 3)) return { x: w.x, y: w.y, shore: 1 }; return h ? { id: h.id } : w.x >= 0 && !u.noShore ? { x: w.x, y: w.y, shore: 1 } : null; };
// torches et flèches enflammées
G.torch = (a, t) => { const S = G.S; if (!a || a.owner < 0 || t.cat !== 'b' || a.cat !== 'u') return; const P = S.players[a.owner]; if (a.type === 'portefeu') { G.ignite(t, .3); return; } if (!P.techs.has('feu') || a.torch === false || a.type === 'belier') return; if (S.rand() < (U[a.type].ranged ? .06 : .14)) G.ignite(t, .2); };

// ---------- loisirs et rituels ----------
G.RITES = { tiwanaku: 'Offrande à la Pachamama', wari: 'Libation aux ancêtres', chimu: 'Fête de la Lune et de la mer', muisca: 'Cérémonie de la lagune sacrée', marajoara: 'Danse des urnes ancestrales', tapajo: 'Danse des masques', tupi: 'Danse du maracá' };
G.LEISURE = ['Danse', 'Musique et flûte', 'Récits au coin du feu', 'Jeu de balle'];
const fun = (u, o) => { const S = G.S, h = o || G.nearB(u, e => e.owner === u.owner && e.built && e.type === 'place' && !(e.fire > 0), 40) || G.nearB(u, e => e.owner === u.owner && e.built && e.type === 'centre', 40); if (!h) return false; keep(u); const c = G.center(h), pl = h.type === 'place', a = u.v * 6.283 + S.time, r = pl ? .95 : G.size(h) / 2 + .8 + u.v * .7; u.state = 'loisir'; u.danse = false; u.funT = pl ? 9 : 14; u.fun = Math.floor((u.id + Math.floor(S.time / 60)) % 4); u.funAt = { x: c.x, y: c.y, pl }; u.carry && u.carry.n < 1 && (u.carry = null); G.pathTo(u, c.x + Math.cos(a) * r, c.y + Math.sin(a) * r); u.funD = 14; return true; };
G.goFun = fun;
G.ritual = (P, u) => { if (P.ritCd > 0) { if (P.id === 0 && !G.S.quiet) G.msg('Prochain rituel possible dans ' + Math.ceil(P.ritCd) + ' s.', 'warn'); return false; } const h = G.nearB(u, e => e.owner === u.owner && e.built && ['place', 'temple', 'centre'].includes(e.type), 40); if (!h) return false; P.ritCd = P.techs.has('t_place') ? 105 : 150; u.state = 'rituel'; u.target = h.id; u.ritT = 0; u.path = []; return true; };

// ---------- petits ponts ----------
// chemin par-dessus l'eau : quelques cases au plus, en évitant montagnes et bâtiments
G.bridgePath = (u, tx, ty, max = 10) => { const S = G.S, W = S.W, H = S.H, c = G.comp(u.owner), pw = G.passFor(u.owner), s = Math.floor(u.y) * W + Math.floor(u.x), gk = c[Math.floor(ty) * W + Math.floor(tx)], goal = gk && gk !== c[s] ? i => c[i] === gk : i => i === Math.floor(ty) * W + Math.floor(tx), D = new Int32Array(W * H).fill(1e9), wn = new Uint8Array(W * H), from = new Int32Array(W * H).fill(-1), bk = [[s]]; D[s] = 0;
  for (let d = 0; d < bk.length && d < 420; d++) for (const i of bk[d] || []) { if (D[i] !== d) continue; if (goal(i)) { const p = []; for (let k = i; k !== s; k = from[k]) p.unshift(k); return p.some(k => S.tiles[k] === 1 && !(S.br && S.br[k])) ? p : null; } const x = i % W, y = (i / W) | 0;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + a, ny = y + b, n = ny * W + nx; if (nx < 1 || ny < 1 || nx >= W - 1 || ny >= H - 1) continue; const wet = S.tiles[n] === 1 && !S.block[n] && !(S.br && S.br[n]); if (!wet && !pw(nx, ny)) continue; if (wet && wn[i] >= max) continue; const nd = d + (wet ? 4 : 1); if (nd < D[n]) { D[n] = nd; from[n] = i; wn[n] = wn[i] + (wet ? 1 : 0); (bk[nd] = bk[nd] || []).push(n); } } } return null; };
G.startBridge = (u, tx, ty, max) => { const p = G.bridgePath(u, tx, ty, max); if (!p) return false; keep(u); u.state = 'bridge'; u.bp = p; u.bpT = 0; u.path = []; u.bdest = { x: tx, y: ty }; return true; };
const setBridge = i => { const S = G.S; S.br = S.br || new Uint8Array(S.W * S.H); S.br[i] = 1; S.brN = (S.brN || 0) + 1; S.compD = true; S.compT = -9; };

// ---------- décisions prises en plein travail ----------
G.vieCheck = (u, st, P, dt) => { const S = G.S, cat = G.ucat(u); u.zeal = Math.max(0, (u.zeal || 0) - dt); if (u.burn > 0) { u.burn -= dt; u.hp -= 3 * dt; if (u.hp <= 0) { G.hit(null, u, 1); return true; } }
  if (u.working > 0 || u.state === 'attack' || u.state === 'gather') u.fat = Math.min(200, (u.fat || 0) + dt * .22);
  if (P.diet >= 2 && u.state === 'idle' && u.hp < st.hp) u.hp = Math.min(st.hp, u.hp + .15 * dt);
  u.vT = (u.vT ?? (u.id % 20) / 10) - dt; if (u.vT > 0) return false; u.vT = 2; if (G.isBoat(u) || !u.auto) return false;
  // isolé sur un bout de terre : on jette un petit pont vers le village
  if ((u.state === 'idle' || u.state === 'gather') && !u.ordered && u.type !== 'enfant') { const c = G.comp(u.owner), k = c[Math.floor(u.y) * S.W + Math.floor(u.x)], h = k && G.compSz(c)[k] < 70 && G.nearB(u, b => b.owner === u.owner && b.type === 'centre', 60); if (h && !G.reach(u, h) && !G.nearU(u, b => b.owner === u.owner && b.cargo, 8)) { const t = G.center(h), W = S.W; for (let j = -2; j <= 4; j++) for (let i = -2; i <= 4; i++) if (G.walk(h.x + i, h.y + j)) { if (G.startBridge(u, h.x + i + .5, h.y + j + .5, 12)) { if (u.owner === 0) G.msg(G.unitName(u.type, u.sex, P.civ) + ' isolé(e) : un petit pont est en construction.', 'info'); return true; } j = 9; break; } } }
  if (u.flee > 0 || cat === 'enfant' || cat === 'fleuve' || P.siege) return false; const busy = u.state === 'gather' || (u.state === 'idle' && !u.ordered) || u.state === 'patrol' || u.state === 'corvee', tired = (u.fat || 0) > (u.ordered ? 160 : 100), hurt = u.hp < st.hp * .6 && u.state === 'idle' && (S.time - (u.funLast ?? -99) > 25);
  if (busy && (tired || hurt) && (P.fun || 0) < Math.max(2, P.pop * .1) && !(cat === 'soldat' && S.players.some(O => O.alive && G.hostile(P.id, O.id)) && G.nearU(u, e => G.enemy(u, e), 10))) { P.fun = (P.fun || 0) + 1; if (fun(u)) { u.ordered = false; return true; } u.fat = 60; }
  if (cat === 'religieux' && u.state === 'idle' && !(P.ritCd > 0) && P.pop >= 12) { let n = 0; G.forNear(u.x, u.y, 10, e => { if (e.cat === 'u' && e.owner === u.owner && (e.fat > 50 || e.hp < G.stat(e).hp * .7)) n++; }); if (n >= 4) { G.ritual(P, u); return true; } }
  return false; };
// du travail au moulin pour quelques femmes
G.vieAuto = (u, st, P, cat) => { if (cat === 'travailleur' && u.sex === 'f' && (P.millers || 0) < (P.wantMill || 0)) { const m = G.nearB(u, e => e.owner === u.owner && e.built && e.type === 'moulin' && !(e.fire > 0) && G.ok(e, u), 45); if (m) { P.millers = (P.millers || 0) + 1; u.state = 'mill'; u.target = m.id; u.task = null; u.path = []; return true; } }
  return G.warAuto ? G.warAuto(u, st, P, cat) : false; };
G.vieState = (u, st, P, tgt, dt) => { const S = G.S, { approach, moveAlong, goIdle } = G.mv;
  switch (u.state) {
    case 'mill': { if (!tgt || tgt.owner !== u.owner || !tgt.built || tgt.type !== 'moulin' || (!u.ordered && P.millers > (P.wantMill || 0) + 1) || P.res.f < 5 || P.flour >= P.flourMax) { P.millers--; goIdle(u); break; }
      if (approach(u, st, tgt, .7, dt)) { const c = G.center(tgt); u.face = Math.atan2(c.x - u.x, c.y - u.y); u.working = .2; const g = .5 * dt * G.workK(P, u) * (P.techs.has('p_moulin') ? 1.3 : 1); P.flour = Math.min(P.flourMax, (P.flour || 0) + g); P.res.f = Math.max(0, P.res.f - g * .5); } return; }
    case 'douse': { if (!tgt || !(tgt.fire > 0)) { u.water = false; G.resume(u); return; }
      if (!u.water) { u.wat = u.wat || waterFor(u, tgt); if (!u.wat) { G.resume(u); return; } const w = u.wat, h = w.id && S.ents.get(w.id); if (w.id && !h) { u.wat = null; return; }
        let there; if (h) there = approach(u, st, h, .6, dt); else { if (!u.watP) { G.pathTo(u, w.x, w.y); u.watP = true; } there = moveAlong(u, st, dt); if (there && Math.hypot(w.x - u.x, w.y - u.y) > 2.6) { u.noShore = true; u.wat = null; u.watP = false; return; } }
        if (there) { u.fill = (u.fill || 0) + dt; u.working = .2; if (u.fill > .7) { u.water = true; u.fill = 0; u.watP = false; u.path = []; } } return; }
      if (approach(u, st, tgt, .9, dt)) { const c = G.center(tgt); u.face = Math.atan2(c.x - u.x, c.y - u.y); u.water = false; u.wat = null; u.throwT = .5; tgt.fire = Math.max(0, tgt.fire - (tgt.cat === 'n' ? .6 : .16)); S.fx.push({ kind: 'eau', x: c.x + (u.x - c.x) * .6, y: c.y + (u.y - c.y) * .6, t: 0, life: .5 });
        if (!tgt.fire && tgt.owner === 0) { G.msg('Le feu est éteint : ' + G.bldName(tgt.type, P.civ) + '.', 'ok'); } } return; }
    case 'loisir': { if (u.funD > 0 && !moveAlong(u, st, dt)) { u.funD -= dt; return; } u.funD = 0; u.path = []; const f = u.funAt; u.funT -= dt; u.face = Math.atan2(f.x - u.x, f.y - u.y); u.playing = .3; u.hp = Math.min(st.hp, u.hp + (f.pl ? 3 : 2) * (P.techs.has('c_place') ? 2 : 1) * dt); u.poison = 0;
      if (u.funT <= 0) { u.fat = 0; if (u.danse) u.danse = false; else u.zeal = (P.diet === 3 ? 220 : 150) * (P.techs.has('p_place') ? 1.4 : 1); u.funLast = S.time; u.funAt = null; G.resume(u); } return; }
    case 'rituel': { if (!tgt) { goIdle(u); return; } if (!approach(u, st, tgt, tgt.type === 'place' ? 0 : 1, dt)) return; const c = G.center(tgt);
      if (!u.ritT) { if (u.owner === 0) G.msg('Rituel : ' + G.RITES[P.civ] + '. Les participants guérissent et reprennent des forces.', 'ok'); let n = 0; G.forNear(c.x, c.y, 12, e => { if (n < 14 && e !== u && e.cat === 'u' && e.owner === u.owner && e.auto && !e.ordered && !G.isBoat(e) && e.type !== 'enfant' && ['idle', 'gather', 'patrol', 'corvee'].includes(e.state)) { n++; fun(e, tgt); e.fun = 0; e.funT = 10; } }); }
      u.ritT += dt; u.working = .2; u.face += dt * .8; if (S.rand() < dt * 2) S.fx.push({ kind: 'heal', x: c.x + (S.rand() - .5) * 5, y: c.y + (S.rand() - .5) * 5, t: 0, life: 1 });
      G.forNear(c.x, c.y, 8, e => { if (e.cat === 'u' && e.owner === u.owner) { const mx = G.stat(e).hp; if (e.hp < mx) e.hp = Math.min(mx, e.hp + (2 + mx * .03) * dt); if (u.ritT > 11) { e.zeal = 180; e.fat = 0; } } });
      if (u.ritT >= 12) { S.fx.push({ kind: 'bless', x: c.x, y: c.y, t: 0, life: 1.5 }); u.ritT = 0; goIdle(u); } return; }
    case 'bridge': { const p = u.bp; if (!p || !p.length) { const d = u.bdest; u.bp = null; if (d) { u.state = 'move'; G.pathTo(u, d.x, d.y); } else goIdle(u); return; } const n = p[0], x = n % S.W, y = (n / S.W) | 0;
      if (G.walk(x, y)) { const dx = x + .5 - u.x, dy = y + .5 - u.y, d = Math.hypot(dx, dy), k = Math.min(st.speed * dt, d); if (d > .03) { u.x += dx / d * k; u.y += dy / d * k; u.face = Math.atan2(dx, dy); u.anim += dt * st.speed; } if (d - k < .05) { p.shift(); } return; }
      if (S.tiles[n] !== 1) { u.bp = null; const d = u.bdest; G.startBridge(u, d.x, d.y) || goIdle(u); return; }
      u.face = Math.atan2(x + .5 - u.x, y + .5 - u.y); u.working = .2; u.bpT += dt; if (u.bpT >= (P.res.b >= 5 ? 2.2 : 4.5)) { u.bpT = 0; if (P.res.b >= 5) P.res.b -= 5; setBridge(n); } return; }
    default: G.warState(u, st, P, tgt, dt); } };
G.vieStep = dt => { const S = G.S; for (const P of S.players) P.ritCd = Math.max(0, (P.ritCd || 0) - dt); G.updFires(dt); };
}
