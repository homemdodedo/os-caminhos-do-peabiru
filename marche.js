// ===== Marché : un cours commun à tous les peuples, offre et demande, inflation ; coût des savoirs et des techniques =====
{
const VAL = { f: 1, b: 2, p: 2.5, o: 3 }, R4 = ['f', 'b', 'p', 'o'], PAS = .05, MIN = .3, MAX = 3;
const mk = () => { const S = G.S; return S.mk || (S.mk = { c: { f: 1, b: 1, p: 1, o: 1 }, old: { f: 1, b: 1, p: 1, o: 1 }, infl: 1, t: 0, ot: 0, say: 1 }); };
G.inflation = () => mk().infl;
// valeur d'une unité : l'or se déprécie, tout le reste s'exprime en « ancien or »
const val = (m, r) => VAL[r] * m.c[r] / (r === 'o' ? m.infl : 1);
// prix d'une ressource en or (cours affiché), et sa tendance sur 30 secondes
G.price = r => { const m = mk(); return val(m, r) / val(m, 'o'); };
G.trend = r => { const m = mk(), a = r === 'o' ? m.infl : m.c[r], b = r === 'o' ? m.old.o : m.old[r]; return a > b * 1.02 ? 1 : a < b * .98 ? -1 : 0; };
// ce que rapporte l'échange de n unités : le cours bouge à chaque centaine, d'où un prix moins bon pour les gros lots
const deal = (m, a, b, n, k0) => { const c = { ...m.c }, M = { c, infl: m.infl }; let q = 0; for (let k = 0; k < n; k += 100) { const l = Math.min(100, n - k); q += l * val(M, a) / val(M, b) * k0; if (a !== 'o') c[a] = Math.max(MIN, c[a] * (1 - PAS * l / 100)); if (b !== 'o') c[b] = Math.min(MAX, c[b] * (1 + PAS * l / 100)); } return { q: Math.floor(q), c }; };
G.quote = (P, a, b, n = 100) => a === b ? 0 : deal(mk(), a, b, n, G.upFee(P)).q;
G.exchange = (P, a, b, n = 100) => { const S = G.S; if (a === b || ![...S.blds.values()].some(e => e.owner === P.id && e.type === 'marche' && e.built)) return false;
  if (P.res[a] < n) { if (P.id === 0) G.msg('Il faut ' + n + ' ' + G.RES[a].toLowerCase() + ' pour échanger.', 'warn'); return false; }
  const m = mk(), d = deal(m, a, b, n, G.upFee(P)); P.res[a] -= n; P.res[b] += d.q; m.c = d.c; return true; };
// inflation : plus il circule d'or, moins il vaut
G.inflStep = dt => { const S = G.S, m = mk(); m.t -= dt; if (m.t > 0) return; m.t = 1; const L = S.players.filter(P => P.alive); let g = 0; for (const P of L) g += P.res.o; g /= L.length || 1;
  const but = 1 + Math.min(.3, S.time / 60 * .008) + 1.2 * g / (g + 7000); m.infl += (but - m.infl) * .008;
  const T = { f: G.evIs('secheresse') || G.evIs('nino') ? 1.5 : 1, b: G.evIs('crue') ? 1.25 : 1, p: 1 }; for (const r in T) m.c[r] += (T[r] - m.c[r]) * .006;
  m.ot += 1; if (m.ot >= 30) { m.ot = 0; m.old = { ...m.c, o: m.infl }; }
  if (m.infl >= m.say + .25) { m.say += .25; G.msg('Inflation : l’or circule beaucoup et perd de sa valeur. Les prix montent au marché, les savoirs et les techniques aussi.', 'info'); } };
const st0 = G.step; G.step = dt => { st0(dt); if (!G.S.over) G.inflStep(dt); };

// ---------- savoirs et techniques ----------
const SAV = t => t.col <= 1 ? 1.3 : t.col <= 3 ? 1.45 : 1.6;
// le coût est fixé au début de la recherche : la progression ne recule jamais
G.sciCost = (P, k) => { if (P.rc && P.rc.k === k && P.research === k) return P.rc.c; const t = G.TREE[k], c = Math.round(t.cost * SAV(t) * (1 + (mk().infl - 1) * .5) / 5) * 5; if (P.research === k) P.rc = { k, c }; return c; };
G.techCost = t => { const c = {}, i = mk().infl; for (const r in t.cost) c[r] = Math.round(t.cost[r] * 1.25 * (r === 'o' ? i : 1) / 5) * 5; return c; };
}
