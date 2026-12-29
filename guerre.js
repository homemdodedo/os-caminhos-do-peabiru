// ===== Guerre et alliances : formations, forces et faiblesses, sièges, abris, éclaireurs, alliés =====
{
const B = G.BUILDINGS, U = G.UNITS;
G.CLASSES = { choc: 'Mêlée', bouclier: 'Bouclier', trait: 'Tireur', siege: 'Siège' };
G.clsOf = t => { const d = U[t]; return t === 'belier' || t === 'portefeu' ? 'siege' : d.ranged ? 'trait' : t === 'lancier' || t === 'pikillacta' ? 'bouclier' : d.cat === 'soldat' ? 'choc' : null; };
G.COUNTER = { trait: { choc: 1.3, bouclier: .6, siege: .4 }, bouclier: { trait: 1.4, choc: .85 }, choc: { bouclier: 1.3, siege: 1.6 }, siege: { choc: .4, bouclier: .4, trait: .4 } };
G.CLSNOTE = { choc: 'Fort contre les boucliers et les engins de siège, faible face aux tireurs.', bouclier: 'Fort contre les tireurs, faible face aux guerriers de mêlée.', trait: 'Fort contre les guerriers de mêlée, faible face aux boucliers.', siege: 'Fait pour abattre les bâtiments ; à protéger des guerriers.' };
G.FORMS = {
  carre: { name: 'Libre', desc: 'Groupe simple, sans bonus.' }, ligne: { name: 'Ligne', desc: 'Mêlée devant, tireurs derrière : tireurs +20 % d’attaque.' }, coin: { name: 'Coin', desc: 'Pointe d’assaut : mêlée +20 % d’attaque.' },
  cercle: { name: 'Cercle', desc: 'Boucliers au bord, fragiles au centre : −20 % de dégâts reçus.' }, colonne: { name: 'Colonne', desc: 'File de marche : vitesse +12 %.' } };
// places dans la formation : (à droite, en avant)
G.formSpots = (us, form) => { const mel = us.filter(u => G.ucat(u) === 'soldat' && !U[u.type].ranged && G.clsOf(u.type) !== 'siege'), rest = us.filter(u => !mel.includes(u)).sort((a, b) => (U[b.type].ranged ? 1 : 0) - (U[a.type].ranged ? 1 : 0)), all = [...mel, ...rest], n = all.length, out = new Map(), g = .85;
  if (form === 'ligne') { const w = Math.max(4, Math.ceil(n / 2.5)); let k = 0, row = 0; for (const grp of [mel, rest]) { grp.forEach((u, i) => { const r = Math.floor(i / w), m = Math.min(w, grp.length - r * w); out.set(u, [(i % w - (m - 1) / 2) * g, -(row + r) * g]); }); row += Math.ceil(grp.length / w); } }
  else if (form === 'coin') { let i = 0; for (let r = 0; i < n; r++) for (let c = 0; c <= r && i < n; c++) out.set(all[i++], [(c - r / 2) * g, -r * g]); }
  else if (form === 'cercle') { const R = Math.max(1, mel.length * g / 6.283); mel.forEach((u, i) => { const a = i / mel.length * 6.283; out.set(u, [Math.sin(a) * R, Math.cos(a) * R]); }); rest.forEach((u, i) => { const r = (R - .6) * Math.sqrt((i + .5) / rest.length), a = i * 2.4; out.set(u, [Math.sin(a) * Math.max(.3, r), Math.cos(a) * Math.max(.3, r)]); }); }
  else if (form === 'colonne') all.forEach((u, i) => out.set(u, [(i % 2 - .5) * g, -Math.floor(i / 2) * g])); return out; };
G.formMove = (units, x, y, am, form) => { const us = units.filter(u => !G.isBoat(u)), cx = us.reduce((s, u) => s + u.x, 0) / us.length, cy = us.reduce((s, u) => s + u.y, 0) / us.length, d = Math.hypot(x - cx, y - cy) || 1, fx = (x - cx) / d, fy = (y - cy) / d, sp = G.formSpots(us, form), slow = Math.min(...us.map(u => G.stat(u).speed));
  for (const u of us) { const [r, f] = sp.get(u), tx = x + fx * f - fy * r, ty = y + fy * f + fx * r; u.state = am && G.ucat(u) === 'soldat' ? 'amove' : 'move'; G.pathTo(u, tx, ty); u.dest = { x: tx, y: ty }; if (G.ucat(u) === 'soldat') u.home = { x: tx, y: ty }; u.form = form; u.gk = d > 4 ? slow / G.stat(u).speed : 1; } };
// le bonus vaut tant qu'on reste groupé (au moins trois de la même formation)
const together = u => { const S = G.S; if ((u.fT ?? -9) > S.time - 1.5) return u.fOk; u.fT = S.time; let n = 0; G.forNear(u.x, u.y, 3.2, e => { if (e.owner === u.owner && e.form === u.form) n++; }); return u.fOk = n >= 3; };
G.formK = u => u.form && u.form !== 'carre' && together(u) ? u.form : null;
G.dmgK = (a, t) => { let k = 1; if (a.cat !== 'u') return 1; const ca = G.clsOf(a.type); if (t.cat === 'u') { const ct = G.clsOf(t.type); k *= (ca && ct && G.COUNTER[ca][ct]) || 1; } else if (t.cat === 'b' && a.type === 'belier') k *= 3; if (a.zeal > 0) k *= 1.15; const f = G.formK(a); if (f === 'ligne' && ca === 'trait') k *= 1.2; if (f === 'coin' && ca === 'choc') k *= 1.2; return k; };
G.takeK = t => t.cat === 'u' && G.formK(t) === 'cercle' ? .8 : 1;

// ---------- abris : on se met à couvert dans les bâtiments ----------
G.GARN = { centre: 12, caserne: 10, tour: 5, temple: 6 };
G.shelter = (u, b) => { const S = G.S; b.garn = b.garn || []; if (b.garn.length >= (G.GARN[b.type] || 0) || !b.built) return false; S.ents.delete(u.id); S.movs.delete(u.id); (S.noDeath = S.noDeath || new Set()).add(u.id); u.state = 'idle'; u.path = []; u.task = null; u.target = null; b.garn.push(u); b.garnT = S.time; if (b.type === 'tour' && b.owner === 0) { const c = G.center(b); S.fx.push({ kind: 'txt', x: c.x, y: c.y, t: 0, life: 1.5, txt: 'Garnison ' + b.garn.length + '/5' }); } return true; };
G.sortie = b => { const S = G.S, s = G.size(b); for (const u of b.garn || []) { let sp = null; for (let r = 1; r < 6 && !sp; r++) for (let j = -r; j < s + r && !sp; j++) for (let i = -r; i < s + r; i++) if (G.walk(b.x + i, b.y + j) && S.rand() < .5) { sp = [b.x + i + .5, b.y + j + .5]; break; } if (sp) { u.x = sp[0]; u.y = sp[1]; } else { u.x = b.x + s / 2; u.y = b.y + s + .5; } u.state = 'idle'; u.fleeing = false; u.flee = 0; u.ordered = false; u.home = { x: u.x, y: u.y }; S.noDeath.delete(u.id); S.ents.set(u.id, u); S.movs.set(u.id, u); if (u.resumeJob) G.resume(u); } b.garn = []; };
G.garnStep = (b, dt) => { const S = G.S; if (!b.garn || !b.garn.length) return; for (const u of b.garn) { u.hp = Math.min(G.stat(u).hp, u.hp + dt); u.fat = Math.max(0, (u.fat || 0) - dt); } b.gT = (b.gT || 0) - dt; if (b.gT > 0) return; b.gT = 1; const foe = G.nearU(G.center(b), e => e.cat === 'u' && G.enemy(b, e) && G.ucat(e) === 'soldat', b.type === 'tour' ? 13 : 10); if (foe) b.garnT = S.time; if ((!b.garnHold && S.time - b.garnT > 5) || b.fire > .8) G.sortie(b); };

// ---------- sièges ----------
G.siegeStep = dt => { const S = G.S; S.sgT = (S.sgT || 0) - dt; if (S.sgT > 0) return; S.sgT = 2; for (const P of S.players) { if (!P.alive) continue; let was = P.siege, on = false; for (const b of S.blds.values()) { if (b.owner !== P.id || b.type !== 'centre' || !b.built) continue; let foe = 0, own = 0; const c = G.center(b); G.forNear(c.x, c.y, 13, e => { if (e.cat !== 'u' || G.ucat(e) !== 'soldat') return; if (e.owner === P.id || S.rel[P.id][e.owner] === 'allie') own++; else if (G.hostile(P.id, e.owner)) foe++; }); if (foe >= 8 && foe > own * 1.2) { on = true; P.siegeAt = c; } }
    P.siege = on; if (on && !was && P.id === 0 && S.time - (S.sgMsg ?? -99) > 60) { S.sgMsg = S.time; G.msg('Notre cité est assiégée : vivres rationnés, plus de naissances. Brise le siège !', 'alert'); S.alertAt = P.siegeAt; } else if (!on && was && P.id === 0) G.msg('Le siège est levé.', 'ok'); } };

// ---------- éclaireurs et premiers contacts ----------
G.hasMet = (a, b) => { if (a === 0 && G.S.reveal) return true; const P = G.S.players[a]; return !P.met || !!P.met[b]; };
const meet = (a, b) => { const S = G.S, P = S.players[a], O = S.players[b]; if (P.met[b]) return; P.met[b] = 1; O.met = O.met || {}; O.met[a] = 1; if (a === 0 || b === 0) G.msg('Premier contact avec les ' + G.CIVS[S.players[a === 0 ? b : a].civ].name + '.', 'info'); };
G.contacts = dt => { const S = G.S; S.ctT = (S.ctT || 0) - dt; if (S.ctT > 0 || !S.players[0].met) return; S.ctT = 1; if (S.time > 600) { if (!S.allMet) { S.allMet = 1; for (const P of S.players) for (const O of S.players) if (P !== O) meet(P.id, O.id); } return; }
  for (const u of S.movs.values()) { if (u.cat !== 'u') continue; const o = S.terr ? S.terr[Math.floor(u.y) * S.W + Math.floor(u.x)] - 1 : -1; if (o >= 0 && o !== u.owner) meet(u.owner, o); if (u.type === 'eclaireur') { const e = G.nearU(u, x => x.cat === 'u' && x.owner !== u.owner, 9) || G.nearB(u, x => x.owner !== u.owner, 9); if (e) meet(u.owner, e.owner); } } };
const CELL = 8, N = 12;
const nextCell = (u, P) => { const S = G.S, c = G.comp(u.owner), k = c[Math.floor(u.y) * S.W + Math.floor(u.x)]; P.vis = P.vis || new Uint8Array(N * N); let best = null, bs = 1e9; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { if (P.vis[j * N + i]) continue; let t = null; for (let q = 0; q < 6 && !t; q++) { const x = Math.floor(i * CELL + 1 + S.rand() * 6), y = Math.floor(j * CELL + 1 + S.rand() * 6); if (c[y * S.W + x] === k) t = { x: x + .5, y: y + .5 }; } if (!t) { P.vis[j * N + i] = 1; continue; } const d = Math.hypot(t.x - u.x, t.y - u.y) + S.rand() * 10; if (d < bs) { bs = d; best = t; } } return best; };
G.warAuto = (u, st, P, cat) => { if (u.type !== 'eclaireur') return false; if (u.stance === 'defensif') { const t = nextCell(u, P); if (t) { u.state = 'explore'; G.pathTo(u, t.x, t.y); } else if (!u.expDone) { u.expDone = true; if (u.owner === 0) G.msg('L’éclaireur a parcouru toutes les terres connues.', 'ok'); } return true; } return false; };
G.warState = (u, st, P, tgt, dt) => { const S = G.S, { approach, moveAlong, goIdle } = G.mv;
  if (u.state === 'explore') { const i = Math.floor(u.y / CELL) * N + Math.floor(u.x / CELL); if (P.vis) P.vis[i] = 1; if (moveAlong(u, st, dt)) { const s = (S.sites || []).find(s => s.kind === 'ruin' && !s.taken && Math.hypot(s.x - u.x, s.y - u.y) < 9); if (s && !(u.ruin === s.id)) { u.ruin = s.id; G.pathTo(u, s.x + .5, s.y + .5); if (u.path.length) return; } u.state = 'idle'; u.idleT = 2; } return; }
  if (u.state === 'abri') { if (!tgt || tgt.owner !== u.owner || !G.GARN[tgt.type]) { goIdle(u); return; } if (approach(u, st, tgt, .8, dt)) { if (!G.shelter(u, tgt)) { if (u.owner === 0 && u.ordered) G.msg('L’abri est plein.', 'warn'); goIdle(u); } } return; }
  goIdle(u); };

// ---------- alliances ----------
G.trades = (a, b) => a >= 0 && b >= 0 && a !== b && (G.S.rel[a][b] === 'commerce' || G.S.rel[a][b] === 'allie');
G.allied = (a, b) => a >= 0 && b >= 0 && a !== b && G.S.rel[a][b] === 'allie';
G.allyOf = a => G.S.players.find(O => O.alive && G.allied(a, O.id));
// quand un peuple est attaqué, son allié le rejoint
G.callAllies = (a, b) => { const S = G.S, A = G.allyOf(b); if (!A || A.id === a || G.allied(A.id, a) || G.hostile(A.id, a)) return; if (A.id === 0) { G.msg('Nos alliés ' + G.CIVS[S.players[b].civ].name + ' sont attaqués par les ' + G.CIVS[S.players[a].civ].name + ' : nous entrons en guerre à leurs côtés.', 'alert'); } G.setRel(A.id, a, 'guerre', A.id === 0); };
G.allyHelp = (P, army) => { const S = G.S; P.alT = (P.alT || 0) - 1; if (P.alT > 0) return; P.alT = 12; const A = G.allyOf(P.id); if (!A || !A.siege || !A.siegeAt || P.siege) return; const go = army.filter(u => u.auto && !u.ordered && ['idle', 'patrol', 'corvee'].includes(u.state)); if (go.length < 5) return; const s = go.slice(0, Math.ceil(go.length * .6)); G.orderMove(s, A.siegeAt.x, A.siegeAt.y + 4, true); for (const u of s) u.ordered = false; if (A.id === 0) G.msg('Nos alliés ' + G.CIVS[P.civ].name + ' envoient ' + s.length + ' soldats à notre secours.', 'ok'); };
G.wantsAlly = (P, O) => { const S = G.S; if (S.players.length < 3 || G.allyOf(P.id) || G.allyOf(O.id)) return false; const a = S.att[P.id][O.id], foe = S.players.some(X => X.alive && X !== P && X !== O && (G.closeToWin(X) || (G.hostile(P.id, X.id) && G.hostile(O.id, X.id)))); return a > (foe ? 25 : 60); };
G.warStep = dt => { G.siegeStep(dt); G.contacts(dt); };
}
