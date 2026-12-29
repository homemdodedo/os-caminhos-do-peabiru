// ===== Moteur : carte en relief, entités, chemins, ordres, diplomatie, boucle =====
{
const U = G.UNITS, B = G.BUILDINGS, N = G.NODES, T = G.TECHS;
let S;
G.rng = seed => { const f = () => (seed = seed * 16807 % 2147483647) / 2147483647; f.get = () => seed; f.set = v => { seed = v; }; return f; };
function makeNoise(rand, W, H, cell) { const gw = Math.ceil(W / cell) + 2, gh = Math.ceil(H / cell) + 2, g = []; for (let i = 0; i < gw * gh; i++) g.push(rand());
  const sm = t => t * t * (3 - 2 * t);
  return (x, y) => { const fx = x / cell, fy = y / cell, ix = Math.floor(fx), iy = Math.floor(fy), tx = sm(fx - ix), ty = sm(fy - iy);
    const a = g[iy * gw + ix], b = g[iy * gw + ix + 1], c = g[(iy + 1) * gw + ix], d = g[(iy + 1) * gw + ix + 1]; return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty; }; }

// ---------- carte ----------
G.newGame = opt => {
  const W = 96, H = 96, rand = G.rng(opt.seed || (Date.now() % 2147483646) + 1);
  S = G.S = { W, H, time: 0, nextId: 1, ents: new Map(), proj: [], fx: [], msgs: [], over: null, rand, diff: opt.diff, victory: opt.victory || 'toutes',
    tiles: new Uint8Array(W * H), region: new Uint8Array(W * H), hv: new Float32Array((W + 1) * (H + 1)), block: new Int32Array(W * H), occ: new Int32Array(W * H),
    blds: new Map(), movs: new Map(), ng: Array.from({ length: 256 }, () => new Set()), stumps: [], explored: new Uint8Array(W * H), visible: new Uint8Array(W * H), players: [], rel: [], att: [] };
  const nE = makeNoise(rand, W, H, 11), nM = makeNoise(rand, W, H, 6), nD = makeNoise(rand, W, H, 4), nB = makeNoise(rand, W, H, 16), nR = makeNoise(rand, W, H, 9);
  const border = y => W * 0.5 + (nB(3, y) - .5) * 18;
  const riverX = y => W * 0.74 + Math.sin(y / 11) * 5 + (nR(1, y) - .5) * 8;
  // emplacements de départ
  const slots = { andes: [[14, 18], [14, H - 19], [W * .32 | 0, H / 2 | 0]], amazonie: [[W - 13, 18], [W - 13, H - 19], [W * .6 | 0, H / 2 | 0]] };
  const keys = Object.keys(G.CIVS), civs = [opt.civ], pool = keys.filter(k => k !== opt.civ);
  for (let i = 0; i < opt.ais; i++) { const want = i % 2 === 0 ? (G.CIVS[opt.civ].region === 'andes' ? 'amazonie' : 'andes') : G.CIVS[opt.civ].region;
    const cand = pool.filter(k => G.CIVS[k].region === want && !civs.includes(k)); const pick = cand.length ? cand[Math.floor(rand() * cand.length)] : pool.filter(k => !civs.includes(k))[0]; civs.push(pick); }
  const used = { andes: 0, amazonie: 0 }, starts = civs.map(c => { const r = G.CIVS[c].region, s = slots[r][used[r]++] || slots[r === 'andes' ? 'amazonie' : 'andes'][used[r === 'andes' ? 'amazonie' : 'andes']++]; return s; });
  civs.forEach((civ, i) => S.players.push({ id: i, civ, ai: i > 0, res: { f: 200, b: 200, p: 150, o: 100 }, pop: 0, cap: 0, age: 1, techs: new Set(['agriculture']), researching: new Set(), sci: 0, met: {}, flour: 0, research: null, resQueue: [], wonders: new Set(),
    alive: true, color: G.CIVS[civ].color, start: starts[i], monumentT: 0, region: G.CIVS[civ].region, posture: i === 0 ? (opt.posture || 'defensive') : (() => { const r = rand(); return r < .45 ? 'agressive' : r < .75 ? 'commerciale' : 'defensive'; })() }));
  const near = (x, y, r) => starts.some(s => Math.hypot(x - s[0], y - s[1]) < r);
  // hauteurs aux sommets
  for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) { const and = x < border(y), m = nM(x, y), e = nE(x, y);
    let h = and ? 2.2 + e * 1.6 + Math.max(0, m - .55) * 16 : 0.35 + e * .5;
    const dx = Math.abs(x - riverX(y)); if (!and && dx < 4) h = Math.min(h, -0.25 + dx * .14);
    if (!and && x < riverX(y) + 1 && x > border(y) + 7) for (const by of [H * .27, H * .73]) { const dy = Math.abs(y - by - Math.sin(x / 6) * 3); if (dy < 3) h = Math.min(h, -.25 + dy * .16); }
    const bx = Math.abs(x - border(y)); if (bx < 6) { const k = bx / 6, ha = 2.2 + e * 1.6, hl = 0.35 + e * .5; h = and ? hl + (h - hl) * (.5 + k / 2) : hl + (ha - hl) * (.5 - k / 2) * (1 - k); }
    if (near(x, y, 9)) { const s = starts.find(s => Math.hypot(x - s[0], y - s[1]) < 9), base = s[0] < border(s[1]) ? 2.6 : .45; h = base + (h - base) * Math.max(0, (Math.hypot(x - s[0], y - s[1]) - 6) / 3); }
    const ed = Math.min(x, y, W - x, H - y); if (ed < 3) h += (3 - ed) * (and ? 1.6 : .9);
    S.hv[y * (W + 1) + x] = h; }
  // lac andin
  const lake = [W * .2 + rand() * W * .12, H * .35 + rand() * H * .3];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, and = x + .5 < border(y + .5), h = G.th(x, y), edge = Math.min(x, y, W - 1 - x, H - 1 - y);
    S.region[i] = and ? 0 : 1; let t = and ? (nD(x, y) > .62 ? 3 : 0) : 4;
    const steep = Math.max(...[0, 1].flatMap(a => [0, 1].map(b => S.hv[(y + b) * (W + 1) + x + a]))) - Math.min(...[0, 1].flatMap(a => [0, 1].map(b => S.hv[(y + b) * (W + 1) + x + a])));
    if (and && (h > 5.2 || steep > 1.1)) t = 2;
    if (!and && h < 0) t = 1;
    if (and && Math.hypot((x - lake[0]) / 1.4, y - lake[1]) < 6 + nE(x, y) * 4 && !near(x, y, 12)) { t = 1; }
    if (edge < 1) t = 2;
    S.tiles[i] = t; }
  for (let y = 0; y <= H; y++) for (let x = 0; x <= W; x++) { // abaisse le lac
    const cnt = [[0, 0], [-1, 0], [0, -1], [-1, -1]].filter(([a, b]) => x + a >= 0 && y + b >= 0 && x + a < W && y + b < H && S.tiles[(y + b) * W + x + a] === 1 && S.region[(y + b) * W + x + a] === 0).length;
    if (cnt) S.hv[y * (W + 1) + x] = Math.min(S.hv[y * (W + 1) + x], [0, 2.05, 1.94, 1.82, 1.6][cnt]); }
  // gués sur le fleuve
  for (let k = 0; k < 5; k++) { const fy = Math.round(H * (k + .5) / 5 + (rand() - .5) * 6); for (let y = fy - 1; y <= fy + 1; y++) for (let x = 1; x < W - 1; x++) if (S.tiles[y * W + x] === 1 && S.region[y * W + x] === 1) { S.tiles[y * W + x] = 4; S.ford = S.ford || []; S.ford.push(y * W + x); } }
  // corridors entre bases
  for (let a = 1; a < starts.length; a++) for (let k = 0; k <= 1; k += .003) { const [x0, y0] = starts[0], [x1, y1] = starts[a], cx = Math.round(x0 + (x1 - x0) * k), cy = Math.round(y0 + (y1 - y0) * k);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const i = (cy + dy) * W + cx + dx; if (S.tiles[i] === 2) S.tiles[i] = S.region[i] ? 4 : 3; if (S.tiles[i] === 1 && S.region[i] === 0) S.tiles[i] = 3; } }
  // diplomatie : tout le monde neutre, sauf des IA belliqueuses selon la difficulté
  for (let i = 0; i < civs.length; i++) { S.rel[i] = []; S.att[i] = []; for (let j = 0; j < civs.length; j++) { S.rel[i][j] = i === j ? 'allie' : 'neutre'; S.att[i][j] = i === j ? 100 : (rand() - .5) * 40 - opt.diff * 10; } }
  // bases
  starts.forEach(([sx, sy], p) => { const P = S.players[p];
    G.addBuilding('centre', p, sx - 1, sy - 1, true);
    ['h', 'h', 'f', 'f'].forEach((sx2, k) => G.addUnit('villageois', p, sx - 1.5 + k, sy + 2.6, sx2));
    G.addUnit('guerrier', p, sx + 2.6, sy, 'h'); G.addUnit('guerisseur', p, sx + 2.6, sy + 1, 'f');
    const dir = [Math.sign(W / 2 - sx), Math.sign(H / 2 - sy)];
    const cluster = (type, cx, cy, n, r) => { let placed = 0, tries = 0; while (placed < n && tries++ < 500) { const x = Math.round(cx + (rand() - .5) * r * 2), y = Math.round(cy + (rand() - .5) * r * 2);
      if (G.freeTile(x, y) && !G.inRect(x, y, sx - 3, sy - 3, 7)) { if (G.FAUNA[type]) G.addAnimal(type, x + .5, y + .5); else G.addNode(type, x, y); placed++; } } };
    cluster('arbre', sx + dir[0] * 9, sy - dir[1] * 3, 28, 3.4); cluster('arbre', sx - dir[0] * 2, sy + dir[1] * 9, 14, 2.5);
    cluster('baies', sx + dir[0] * 5, sy - dir[1] * 5, 6, 1.4);
    cluster(P.region === 'andes' ? 'vigogne' : 'tapir', sx - dir[0] * 6, sy + dir[1] * 6, P.region === 'andes' ? 5 : 3, 2);
    cluster('or', sx - dir[0] * 7, sy, 3, 1); cluster('pierre', sx + dir[0], sy - dir[1] * 7, 3, 1); });
  // nature
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { if (near(x, y, 9) || !G.freeTile(x, y)) continue; const i = y * W + x, f = nM(x + 50, y + 20); if (near(x, y, 15) && rand() < .55) continue;
    if (S.region[i] === 1 ? (f > .45 && rand() < .7) : (f > .7 && rand() < .6)) G.addNode('arbre', x, y); else if (rand() < .004) G.addNode('baies', x, y); }
  const scatter = (type, n, size, reg) => { for (let k = 0; k < n; k++) for (let tr = 0; tr < 80; tr++) { const x = 4 + Math.floor(rand() * (W - 8)), y = 4 + Math.floor(rand() * (H - 8));
    if (near(x, y, 15) || (reg !== undefined && S.region[y * W + x] !== reg)) continue; let ok = true; for (let j = 0; j < size; j++) if (!G.freeTile(x + j, y)) ok = false;
    if (ok) { for (let j = 0; j < size; j++) G.FAUNA[type] ? G.addAnimal(type, x + j + .5, y + .5) : G.addNode(type, x + j, y); break; } } };
  scatter('or', 8, 3); scatter('pierre', 8, 3); scatter('vigogne', 8, 3, 0); scatter('taruca', 6, 2, 0); scatter('tapir', 7, 1, 1); scatter('pecari', 6, 3, 1);
  G.placeSites(); G.carvePaths(); if (G.placeFauna) G.placeFauna(S.seed); G.updateFog(); return S;
};

// ---------- sentiers : un passage dégagé relie tous les peuples ----------
G.carvePaths = () => { const W = S.W, H = S.H, N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]]; S.trail = new Uint8Array(W * H);
  const cost = i => { const t = S.tiles[i]; if (t === 1 && S.region[i] && !S.block[i]) return 14; if (t === 1 || t === 2) return 0; const b = S.block[i]; if (!b) return S.trail[i] ? 1 : 2; const e = S.ents.get(b); return e && (e.type === 'arbre' || e.type === 'centre') ? 3 : 0; };
  for (let a = 0; a < S.players.length; a++) for (let b = a + 1; b < S.players.length; b++) { const at = P => P.start[1] * W + P.start[0], s = at(S.players[a]), g = at(S.players[b]), D = new Int32Array(W * H).fill(1e9), from = new Int32Array(W * H).fill(-1), bk = [[s]]; D[s] = 0;
    for (let d = 0; d < bk.length; d++) for (const i of bk[d] || []) { if (D[i] !== d) continue; const x = i % W, y = (i / W) | 0; for (const [dx, dy] of N4) { const nx = x + dx, ny = y + dy; if (nx < 1 || ny < 1 || nx >= W - 1 || ny >= H - 1) continue; const n = ny * W + nx, c = cost(n); if (!c || d + c >= D[n]) continue; D[n] = d + c; from[n] = i; (bk[d + c] = bk[d + c] || []).push(n); } }
    if (D[g] >= 1e9) continue;
    for (let i = g; i !== -1; i = from[i]) { const x = i % W, y = (i / W) | 0; for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) { const n = (y + j) * W + x + k; S.trail[n] = 1; if (S.tiles[n] === 1 && S.region[n] && !S.block[n]) { S.tiles[n] = 4; (S.ford = S.ford || []).push(n); } const t = G.treeAt(x + k, y + j); if (t) G.remove(t); } } }
  G.makeRoad(); S.stumps = []; G.initWater(); G.placeFish(); G.placePlacers(); };
// ---------- eau navigable : lac, fleuve, affluents et gués ----------
G.initWater = () => { const W = S.W, H = S.H; S.fordM = new Uint8Array(W * H); for (const i of S.ford || []) S.fordM[i] = 1; const c = S.compW = new Int32Array(W * H); S.seaSize = [0]; let id = 0;
  for (let i = 0; i < W * H; i++) { if (c[i] || !G.sail(i % W, (i / W) | 0)) continue; id++; let n = 0; const st = [i]; c[i] = id; while (st.length) { const k = st.pop(), x = k % W, y = (k / W) | 0; n++; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const j = (y + dy) * W + x + dx; if (G.sail(x + dx, y + dy) && !c[j]) { c[j] = id; st.push(j); } } } S.seaSize[id] = n; } };
G.sail = (x, y) => { if (x < 0 || y < 0 || x >= S.W || y >= S.H) return false; const i = y * S.W + x; return (S.tiles[i] === 1 || S.fordM[i] === 1) && S.block[i] !== -1; };
G.isBoat = u => !!(u.type && U[u.type] && U[u.type].boat);
G.passOf = u => G.isBoat(u) ? G.sail : G.walk;
G.compOf = u => G.isBoat(u) ? S.compW : G.comp();
G.addFish = () => { const W = S.W, H = S.H; for (let t = 0; t < 200; t++) { const x = 2 + Math.floor(S.rand() * (W - 4)), y = 2 + Math.floor(S.rand() * (H - 4)), i = y * W + x; if (S.tiles[i] !== 1 || S.block[i] || S.occ[i] || (S.seaSize[S.compW[i]] || 0) < 20 || G.nearN({ x, y }, e => e.type === 'poisson', 4)) continue; G.addNode('poisson', x, y); return true; } return false; };
G.placeFish = () => { let n = 0; for (let i = 0; i < S.tiles.length; i++) if (S.tiles[i] === 1) n++; S.fishMax = Math.min(34, Math.round(n / 22)); for (let k = 0; k < S.fishMax; k++) G.addFish(); };
// le point d'eau le plus proche de (x, y) d'où l'on peut poser le pied à terre
// rive la plus proche ; avec « who », une rive que cette personne peut atteindre à pied
G.shore = (b, x, y, who) => { const lc = who && G.comp(who.owner), lk = lc ? lc[Math.floor(who.y) * S.W + Math.floor(who.x)] : 0; const c = S.compW, k = c[Math.floor(b.y) * S.W + Math.floor(b.x)], gx = Math.floor(x), gy = Math.floor(y); let best = null, bd = 1e9; if (!k) return null;
  for (let r = 0; r < 40 && r * r <= bd; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i += Math.abs(j) === r ? 1 : 2 * r || 1) { const xx = gx + i, yy = gy + j; if (!G.sail(xx, yy) || c[yy * S.W + xx] !== k) continue; let land = false; for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) if (G.walk(xx + p, yy + q) && !S.fordM[(yy + q) * S.W + xx + p] && (!lk || lc[(yy + q) * S.W + xx + p] === lk)) land = true;
    if (land) { const d = i * i + j * j; if (d < bd) { bd = d; best = { x: xx + .5, y: yy + .5 }; } } } return best; };
G.board = (u, b) => { b.cargo = b.cargo || []; if (b.cargo.length >= U[b.type].cap) return false; S.ents.delete(u.id); S.movs.delete(u.id); (S.noDeath = S.noDeath || new Set()).add(u.id); u.state = 'idle'; u.path = []; u.task = null; u.target = null; b.cargo.push(u); return true; };
G.landing = (b, hurt) => { let n = 0; for (const u of [...(b.cargo || [])]) { let spot = null; for (let r = 0; r < 4 && !spot; r++) for (let j = -r; j <= r && !spot; j++) for (let i = -r; i <= r; i++) { const x = Math.floor(b.x) + i, y = Math.floor(b.y) + j; if (Math.max(Math.abs(i), Math.abs(j)) === r && G.walk(x, y) && !S.fordM[y * S.W + x]) { spot = [x, y]; if (S.rand() < .4) break; } }
    if (!spot) { if (!hurt) break; continue; } u.x = spot[0] + .3 + S.rand() * .4; u.y = spot[1] + .3 + S.rand() * .4; u.home = { x: u.x, y: u.y }; u.idleT = -3; if (hurt) u.hp *= .5; S.ents.set(u.id, u); S.movs.set(u.id, u); if (S.noDeath) S.noDeath.delete(u.id); b.cargo.splice(b.cargo.indexOf(u), 1); n++; } return n; };
G.unload = (b, x, y) => { if (!b.cargo || !b.cargo.length) return; const s = G.shore(b, x, y); if (!s) return; clearJob(b); b.state = 'unload'; b.dest = s; G.pathTo(b, s.x, s.y); };
// la forêt repousse lentement là où personne ne bâtit
G.regrow = dt => { S.fishT = (S.fishT || 0) - dt; if (S.fishT <= 0) { S.fishT = 25; let n = 0; for (const s of S.ng) for (const e of s) if (e.type === 'poisson') n++; if (n < S.fishMax) G.addFish(); } 
  S.reT = (S.reT || 0) - dt; if (S.reT > 0 || !S.stumps.length) return; S.reT = 3; const k = Math.floor(S.rand() * S.stumps.length), s = S.stumps[k], o = s.e; if (S.time - s.t < 240) return;
  if (!G.freeTile(o.x, o.y) || G.nearB({ x: o.x + .5, y: o.y + .5 }, b => true, 3.5)) return; let busy = false; G.forNear(o.x + .5, o.y + .5, 1, () => { busy = true; }); if (busy) return;
  S.stumps.splice(k, 1); const e = G.addNode('arbre', o.x, o.y); e.v = o.v; if (o._inst) { e._inst = o._inst; o._inst.rec.list[o._inst.i] = e; } };

// ---------- utilitaires ----------
G.th = (x, y) => { const W = S.W, a = S.hv[y * (W + 1) + x], b = S.hv[y * (W + 1) + x + 1], c = S.hv[(y + 1) * (W + 1) + x], d = S.hv[(y + 1) * (W + 1) + x + 1]; return (a + b + c + d) / 4; };
G.height = (x, y) => { const W = S.W; x = Math.max(0, Math.min(W - .001, x)); y = Math.max(0, Math.min(S.H - .001, y)); const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
  const a = S.hv[iy * (W + 1) + ix], b = S.hv[iy * (W + 1) + ix + 1], c = S.hv[(iy + 1) * (W + 1) + ix], d = S.hv[(iy + 1) * (W + 1) + ix + 1];
  if (S.br && S.br[iy * W + ix]) return (S.region[iy * W + ix] ? -.05 : 2) + .13;
  return Math.max(a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy, S.tiles[iy * W + ix] === 1 ? -0.6 : -9); };
G.inRect = (x, y, rx, ry, s) => x >= rx && x < rx + s && y >= ry && y < ry + s;
G.walk = (x, y) => x >= 0 && y >= 0 && x < S.W && y < S.H && (S.tiles[y * S.W + x] !== 1 || (S.br && S.br[y * S.W + x])) && S.tiles[y * S.W + x] !== 2 && !S.block[y * S.W + x];
G.freeTile = (x, y) => G.walk(x, y) && !S.occ[y * S.W + x] && !(S.road && S.road[y * S.W + x]) && !(S.br && S.br[y * S.W + x]);
G.size = e => e.cat === 'b' ? B[e.type].size : e.cat === 'n' ? 1 : 0;
G.center = e => e.cat === 'u' || e.cat === 'a' ? { x: e.x, y: e.y } : { x: e.x + G.size(e) / 2, y: e.y + G.size(e) / 2 };
G.dist = (u, e) => { if (e.cat === 'u' || e.cat === 'a') return Math.max(0, Math.hypot(u.x - e.x, u.y - e.y) - .35);
  const s = G.size(e), dx = Math.max(e.x - u.x, 0, u.x - (e.x + s)), dy = Math.max(e.y - u.y, 0, u.y - (e.y + s)); return Math.hypot(dx, dy); };
G.civOf = e => S.players[e.owner].civ;
G.unitName = (type, sex, civ) => { const u = U[type], reg = G.CIVS[civ].region; return (G.NAMES_REGION[type] && G.NAMES_REGION[type][civ]) || (sex === 'f' && u.nameF) || (reg === 'amazonie' && u.nameA) || u.name; };
G.bldName = (type, civ) => { const d = B[type]; if (type === 'monument') return G.CIVS[civ].monument; if (type === 'champ') return 'Champ de ' + G.CROPS[G.CIVS[civ].region]; return (G.CIVS[civ].region === 'amazonie' && d.nameA) || d.name; };
G.stat = e => { const P = S.players[e.owner], sig = P.techs.size * 100 + P.wonders.size, key = e.type + (e.buff > 0 ? '+' : ''); if (P.scSig !== sig) { P.scSig = sig; P.sc = {}; } if (P.sc[key]) return P.sc[key]; const st = Object.assign({}, U[e.type]);
  if (st.cat === 'soldat') { if (P.techs.has('cuivre')) st.atk += 2; if (P.techs.has('coton')) st.arm += 1; if (P.techs.has('alliage')) { st.atk += 1; st.arm += 1; } if (P.techs.has('bronze')) { st.atk += 2; st.arm += 1; } if (P.wonders.has('apu')) st.atk += 1;
    const t = k => P.techs.has(k) ? 1 : 0; if (st.ranged) { st.atk += t('tir1') + t('tir2'); st.range += t('tir2'); } else st.atk += t('armes1') + t('armes2') * 2 + t('armes3') * 3;
    st.arm += t('armure1') + t('armure2'); st.hp = Math.round(st.hp * (1 + .15 * t('entr1') + .15 * t('entr2'))); if (t('entr2')) st.speed *= 1.05;
    if (st.ranged && P.techs.has('fronde')) { st.atk += 1; st.range += 1; } }
  if (P.techs.has('sentiers')) st.speed *= 1.05; if (P.techs.has('routes')) st.speed *= 1.1; if (st.boat && P.techs.has('navigation')) st.speed *= 1.3;
  if (P.civ === 'wari') st.speed *= 1.15; if (P.civ === 'tupi') st.speed *= 1.1;
  if (e.buff > 0) st.atk = Math.round(st.atk * 1.3) + 1;
  if (e.type === 'pretre' && P.techs.has('rites')) st.range += 2;
  if (G.upStat) G.upStat(P, e, st); return P.sc[key] = st; };
G.bmaxhp = b => { const P = S.players[b.owner]; if (!P) return B[b.type].hp; return B[b.type].hp * (P.civ === 'marajoara' ? 1.25 : 1) * (P.techs.has('architecture') ? 1.25 : 1) * (P.techs.has('fortif') && (b.type === 'tour' || b.type === 'palissade') ? 2 : 1); };
G.cost = (P, def) => { const c = Object.assign({}, def.cost); if (P.civ === 'chimu' && def.size && c.b) c.b = Math.round(c.b * .8); return c; };
G.canPay = (P, c) => Object.keys(c).every(k => P.res[k] >= c[k]);
G.pay = (P, c) => { for (const k in c) P.res[k] -= c[k]; };
G.refund = (P, c) => { for (const k in c) P.res[k] += c[k]; };
G.msg = (t, kind) => { if (S.quiet && kind === 'warn') return; S.msgs.push({ t, kind, time: S.time }); if (S.msgs.length > 7) S.msgs.shift(); };
G.canDo = (u, job) => u.type === 'villageois' ? G.JOBS[u.sex].includes(job) : job === 'construire' && ['soldat', 'religieux', 'sante'].includes(U[u.type].cat);
G.ucat = u => U[u.type].cat;

// ---------- diplomatie ----------
G.hostile = (a, b) => a >= 0 && b >= 0 && a !== b && S.rel[a][b] === 'guerre';
G.enemy = (a, b) => G.hostile(a.owner, b.owner);
G.setRel = (a, b, r, quiet) => { if (a === b || S.rel[a][b] === r) return; const old = S.rel[a][b]; S.rel[a][b] = S.rel[b][a] = r; if (old === 'allie' && r === 'guerre') for (const X of S.players) if (X.id !== a) S.att[X.id][a] = Math.max(-100, S.att[X.id][a] - 20);
  if (r === 'guerre') { S.att[b][a] = Math.min(S.att[b][a], -40); S.att[a][b] = Math.min(S.att[a][b], -20); }
  if (r === 'guerre') G.callAllies(a, b);
  if (!quiet && (a === 0 || b === 0)) { const o = S.players[a === 0 ? b : a], n = G.CIVS[o.civ].name;
    G.msg(r === 'guerre' ? 'Guerre déclarée avec les ' + n + ' !' : r === 'commerce' ? 'Accord commercial avec les ' + n + '.' : r === 'allie' ? 'Alliance conclue avec les ' + n + ' : défense mutuelle et vision partagée.' : 'Paix avec les ' + n + ' (neutralité).', r === 'guerre' ? 'alert' : 'ok'); }
  else if (!quiet && r === 'guerre') G.msg('Les ' + G.CIVS[S.players[a].civ].name + ' et les ' + G.CIVS[S.players[b].civ].name + ' entrent en guerre.', 'info'); };
// une IA répond à une proposition du joueur
G.propose = (to, r) => { const P = S.players[to], a = S.att[to][0], from = S.players[0]; if (!G.hasMet(0, to)) { G.msg('Nous n’avons pas encore rencontré ce peuple : envoie un éclaireur.', 'warn'); return false; } if (r === 'allie' && (S.players.length < 3 || G.allyOf(0) || G.allyOf(to))) { G.msg(S.players.length < 3 ? 'Une alliance demande au moins trois peuples.' : 'Un peuple n’a qu’un allié à la fois.', 'warn'); return false; }
  if (r === 'guerre') { G.setRel(0, to, 'guerre'); return true; }
  const need = r === 'allie' ? 40 : r === 'commerce' ? 15 : -10, tribute = r === 'neutre' && S.rel[0][to] === 'guerre' ? 150 : 0;
  if (a < need && !(tribute && from.res.o >= tribute && a > -60)) { G.msg('Les ' + G.CIVS[P.civ].name + ' refusent.', 'warn'); return false; }
  if (tribute && a < need) { from.res.o -= tribute; P.res.o += tribute; G.msg('Tribut de ' + tribute + ' or versé.', 'info'); }
  if ((r === 'commerce' || r === 'allie') && S.rel[0][to] === 'guerre') { G.msg('Faites d’abord la paix.', 'warn'); return false; }
  G.setRel(0, to, r); S.att[to][0] += 5; return true; };

// ---------- entités ----------
G.addUnit = (type, owner, x, y, sex) => { const u = U[type], P = S.players[owner];
  if (!sex) { const opts = u.sex === 'civ' ? G.CIVS[P.civ].relig : u.sex; sex = opts[Math.floor(S.rand() * opts.length)]; }
  const e = { id: S.nextId++, cat: 'u', type, owner, x, y, hp: u.hp, sex, state: 'idle', path: [], cd: 0, carry: null, face: 0, anim: 0, auto: true, stance: 'defensif', home: { x, y }, buff: 0, v: S.rand() };
  S.ents.set(e.id, e); S.movs.set(e.id, e); return e; };
G.addAnimal = (type, x, y) => { const f = G.FAUNA[type], e = { id: S.nextId++, cat: 'a', type, owner: -1, x, y, hp: f.hp, state: 'idle', path: [], face: S.rand() * 6.28, anim: 0, home: { x, y }, v: S.rand(), cd: 0 }; S.ents.set(e.id, e); S.movs.set(e.id, e); return e; };
const ngi = (x, y) => ((y / 6) | 0) * 16 + ((x / 6) | 0);
G.addNode = (type, x, y, amount) => { const e = { id: S.nextId++, cat: 'n', type, owner: -1, x, y, amount: amount || N[type].amount, res: N[type].res, v: S.rand() };
  S.ents.set(e.id, e); S.ng[ngi(x, y)].add(e); S.compD = true; if (type === 'arbre' || type === 'or' || type === 'pierre') S.block[y * S.W + x] = e.id; S.occ[y * S.W + x] = e.id; return e; };
G.addBuilding = (type, owner, x, y, done) => { const d = B[type], e = { id: S.nextId++, cat: 'b', type, owner, x, y, hp: 1, built: !!done, prog: done ? 1 : 0, queue: [], cd: 0, rally: null, v: S.rand(), fort: 0 };
  e.hp = done ? G.bmaxhp(e) : 1; if (d.field) { e.fstate = 'friche'; e.work = 0; e.grow = 0; e.food = 0; }
  S.ents.set(e.id, e); S.blds.set(e.id, e); S.compD = true; for (let j = 0; j < d.size; j++) for (let i = 0; i < d.size; i++) { const k = (y + j) * S.W + x + i; S.occ[k] = e.id; if (!d.field && !d.open) S.block[k] = e.id; } return e; };
G.remove = e => { if (e.dead) return; S.ents.delete(e.id); S.movs.delete(e.id); S.blds.delete(e.id); e.dead = true;
  if (e.cat === 'n') { S.ng[ngi(e.x, e.y)].delete(e); if (e.type === 'arbre') S.stumps.push({ e, t: S.time }); } if (e.cat !== 'u' && e.cat !== 'a') S.compD = true;
  if (e.cat === 'b' || e.cat === 'n') { const s = G.size(e); for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const k = (e.y + j) * S.W + e.x + i; if (S.occ[k] === e.id) S.occ[k] = 0; if (S.block[k] === e.id) S.block[k] = 0; } }
  if (e.garn && e.garn.length) G.sortie(e);
  if (e.cat === 'b') { S.fx.push({ kind: 'ruin', x: e.x + G.size(e) / 2, y: e.y + G.size(e) / 2, t: 0, s: G.size(e) }); for (const q of e.queue) { if (!q.started) G.refund(S.players[e.owner], q.cost); if (q.tech) S.players[e.owner].researching.delete(q.key); } } };
// on peut bâtir sur la forêt : les arbres sont abattus au passage (chantier plus long, un peu de bois récupéré)
G.treeAt = (x, y) => { if (x < 1 || y < 1 || x >= S.W - 1 || y >= S.H - 1) return null; const e = S.ents.get(S.occ[y * S.W + x]); return e && e.type === 'arbre' ? e : null; };
G.canPlace = (type, owner, x, y, noTrees) => { const d = B[type];
  for (let j = 0; j < d.size; j++) for (let i = 0; i < d.size; i++) { const xx = x + i, yy = y + j;
    if (!(G.freeTile(xx, yy) || (!noTrees && G.treeAt(xx, yy))) || (owner === 0 && !S.explored[yy * S.W + xx])) return false;
    let busy = false; G.forNear(xx + .5, yy + .5, .6, e => { if (e.owner !== owner && Math.floor(e.x) === xx && Math.floor(e.y) === yy) busy = true; }); if (busy) return false; }
  if (d.shore) { let sea = false; for (let k = 0; k < d.size; k++) for (const [xx, yy] of [[x + k, y - 1], [x + k, y + d.size], [x - 1, y + k], [x + d.size, y + k]]) if (G.sail(xx, yy) && S.seaSize[S.compW[yy * S.W + xx]] >= 20) sea = true; if (!sea) return false; }
  if (d.size > 1) { const hs = []; for (let j = 0; j < d.size; j++) for (let i = 0; i < d.size; i++) hs.push(G.th(x + i, y + j)); if (Math.max(...hs) - Math.min(...hs) > 1.2) return false; }
  return true; };

// ---------- A* ----------
const MAXC = 96 * 96, gS = new Float32Array(MAXC), came = new Int32Array(MAXC), stamp = new Uint32Array(MAXC); let cur = 1;
let pass = G.walk; // marche ou navigation, selon l'unité dont on cherche le chemin
function astar(sx, sy, goal, hx, hy) { const W = S.W; cur++; const heap = [];
  const push = (f, i) => { heap.push([f, i]); let k = heap.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const l = 2 * k + 1, r = l + 1; let m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
  const far = S.road && pass !== G.sail && Math.hypot(sx - hx, sy - hy) > 14; G.reached = false; const s = sy * W + sx; stamp[s] = cur; gS[s] = 0; came[s] = -1; push(0, s); let best = s, bestH = 1e9, n = 0;
  while (heap.length && n++ < 7000) { const [, i] = pop(), x = i % W, y = (i / W) | 0;
    if (goal(x, y)) { best = i; G.reached = true; break; } const h = Math.hypot(x - hx, y - hy); if (h < bestH) { bestH = h; best = i; }
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const nx = x + dx, ny = y + dy; if (!pass(nx, ny)) continue;
      if (dx && dy && (!pass(x + dx, y) || !pass(x, y + dy))) continue;
      const ni = ny * W + nx, ng = gS[i] + (dx && dy ? 1.414 : 1) * (far && S.road[ni] ? .72 : 1) + Math.abs(S.hv[ny * (W + 1) + nx] - S.hv[y * (W + 1) + x]) * .5;
      if (stamp[ni] !== cur || ng < gS[ni]) { stamp[ni] = cur; gS[ni] = ng; came[ni] = i; push(ng + Math.hypot(nx - hx, ny - hy), ni); } } }
  const out = []; for (let i = best; i !== -1 && i !== s; i = came[i]) out.push({ x: i % W + .5, y: ((i / W) | 0) + .5 }); return out.reverse(); }
// ligne de vue praticable entre deux points (avec marge pour ne pas raser les coins)
const los = (x0, y0, x1, y1) => { const d = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(d / .25), px = -(y1 - y0) / (d || 1) * .28, py = (x1 - x0) / (d || 1) * .28;
  for (let k = 1; k <= n; k++) { const t = k / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; if (!pass(Math.floor(x + px), Math.floor(y + py)) || !pass(Math.floor(x - px), Math.floor(y - py))) return false; } return true; };
G.los = (a, b, c, d) => { pass = G.walk; return los(a, b, c, d); };
// ne pas couper à travers champs quand le trajet suit le grand chemin
const keepRoad = (path, i, j, cx, cy) => { if (!S.road || j - i < 5 || pass === G.sail) return true; const m = path[(i + j) >> 1]; if (!G.onRoad(m.x, m.y)) return true; const p = path[j]; let n = 0; for (let k = 1; k < 6; k++) if (G.onRoad(cx + (p.x - cx) * k / 6, cy + (p.y - cy) * k / 6)) n++; return n >= 4; };
const smooth = (u, path) => { if (path.length < 3) return path; const out = []; let cx = u.x, cy = u.y, i = 0;
  while (i < path.length) { let j = path.length - 1; while (j > i && !(los(cx, cy, path[j].x, path[j].y) && keepRoad(path, i, j, cx, cy))) j--; out.push(path[j]); cx = path[j].x; cy = path[j].y; i = j + 1; } return out; };
// si le but est occupé ou coupé du reste, on vise la case accessible la plus proche (sinon la recherche explorerait toute la carte pour rien)
const snapGoal = (u, gx, gy) => { const c = G.compOf(u), W = S.W, k = c[Math.floor(u.y) * W + Math.floor(u.x)]; if (!k) return [gx, gy]; const ok = (x, y) => x >= 0 && y >= 0 && x < W && y < S.H && c[y * W + x] === k && pass(x, y); if (ok(gx, gy)) return [gx, gy];
  for (let r = 1; r < 24; r++) { let best = null, bd = 1e9; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i += Math.abs(j) === r ? 1 : 2 * r) if (ok(gx + i, gy + j)) { const d = i * i + j * j; if (d < bd) { bd = d; best = [gx + i, gy + j]; } } if (best) return best; } return null; };
G.pathTo = (u, tx, ty) => { pass = G.passOf(u); const g0 = snapGoal(u, Math.floor(tx), Math.floor(ty)); if (!g0) { u.path = []; u.pathFor = null; return; } const [gx, gy] = g0; if (gx !== Math.floor(tx) || gy !== Math.floor(ty)) { tx = gx + .5; ty = gy + .5; } u.path = astar(Math.floor(u.x), Math.floor(u.y), (x, y) => x === gx && y === gy, gx, gy); if (u.path.length && pass(gx, gy)) u.path[u.path.length - 1] = { x: tx, y: ty }; u.path = smooth(u, u.path); u.pathFor = null; u.stuckN = 0; };
// chemin qui traverse les palissades ennemies : la première rencontrée sera attaquée
G.breachPath = (u, ps, e) => { pass = ps; const c = e.cat ? G.center(e) : e, P = astar(Math.floor(u.x), Math.floor(u.y), (x, y) => (e.cat ? G.dist({ x: x + .5, y: y + .5 }, e) : Math.hypot(x + .5 - e.x, y + .5 - e.y)) <= 1.2, c.x, c.y); return G.reached ? P : null; };
G.pathToEnt = (u, e, range) => { pass = G.passOf(u); const c = G.center(e), r = Math.max(range, .75); if (range < 2 && (e.cat === 'n' || e.cat === 'b') && !(e.cat === 'b' && B[e.type].field) && !G.reach(u, e)) { u.path = []; u.noPath = true; u.pathFor = e.id; return; } u.path = smooth(u, astar(Math.floor(u.x), Math.floor(u.y), (x, y) => G.dist({ x: x + .5, y: y + .5 }, e) <= r, c.x, c.y)); u.noPath = !G.reached; u.pathFor = e.id; };

// ---------- ordres (du joueur ou de l'IA) ----------
const clearJob = u => { u.form = null; u.brk = null; u.ch = null; u.gk = 1; u.bp = null; u.resumeJob = null; u.water = false; u.wat = null; u.watP = false; u.funAt = null; u.fleeing = false; u.task = null; u.target = null; u.path = []; u.pathFor = null; u.ordered = true; u.idleT = 0; };
G.orderMove = (units, x, y, attackMove, form) => { if (form && form !== 'carre' && units.length > 2 && !units.some(u => G.isBoat(u))) { units.forEach(clearJob); G.formMove(units, x, y, attackMove, form); return; } const side = Math.ceil(Math.sqrt(units.length));
  units.forEach((u, k) => { const ox = (k % side - (side - 1) / 2) * .9, oy = (Math.floor(k / side) - (side - 1) / 2) * .9; clearJob(u);
    if (u.cargo && u.cargo.length && G.walk(Math.floor(x), Math.floor(y))) { G.unload(u, x, y); return; } u.state = attackMove && G.ucat(u) === 'soldat' ? 'amove' : 'move'; G.pathTo(u, x + ox, y + oy); u.dest = { x: x + ox, y: y + oy }; if (G.ucat(u) === 'soldat') u.home = { x: x + ox, y: y + oy }; }); };
G.orderTarget = (units, e) => { const said = new Set();
  for (const u of units) { const cat = G.ucat(u), own = e.owner === u.owner; clearJob(u); u.target = e.id; const c0 = G.center(e);
    if (e.fire > 0 && !G.isBoat(u) && (e.cat === 'n' || own)) { u.state = 'douse'; continue; }
    if (G.isBoat(u)) { if (u.type === 'pecheur' && e.type === 'poisson') { u.state = 'gather'; u.task = { node: e.id, res: 'f', type: 'poisson' }; } else if (e.type === 'embarcadere' && own && u.carry) u.state = 'return'; else if (e.type === 'embarcadere' && !own && u.type === 'pirogue' && S.rel[u.owner][e.owner] === 'commerce') { u.state = 'trade'; u.task = { market: e.id }; } else if (!own && e.owner >= 0 && G.hostile(u.owner, e.owner) && G.shooters(u).length) { u.state = 'abord'; u.abT = 0; } else G.orderMove([u], c0.x, c0.y); continue; }
    if (e.cat === 'u' && own && U[e.type].cap) { u.state = 'board'; if (e.state !== 'move' && G.dist(u, e) > 2) { const s = G.shore(e, u.x, u.y, u); if (s && Math.hypot(s.x - e.x, s.y - e.y) > .8 && !(e.waitT > S.time)) { e.waitT = S.time + 3; e.state = 'move'; e.task = null; G.pathTo(e, s.x, s.y); } } continue; }
    const no = job => { if (!said.has(job) && u.owner === 0) { said.add(job); G.msg(G.unitName(u.type, u.sex, G.civOf(u)) + ' : ' + ({ bois: 'couper le bois', pierre: 'tailler la pierre', or: 'extraire l’or', chasse: 'chasser', construire: 'construire' }[job] || job) + ' revient aux hommes chez ce peuple.', 'warn'); } };
    if (e.cat === 'a') { if (cat === 'soldat') { u.state = 'attack'; continue; } if (G.canDo(u, 'chasse')) { u.state = 'hunt'; continue; } no('chasse'); u.state = 'idle'; continue; }
    if (e.cat !== 'n' && e.owner >= 0 && !own) {
      if (G.isChief(u) && e.capt && e.capt.by === u.owner) { u.state = 'submit'; continue; }
      if (cat === 'religieux' && G.canConvert(e)) { u.state = 'convert'; u.conv = 0; continue; }
      if (cat === 'soldat' || cat === 'travailleur' || cat === 'dirigeant') { if (u.owner === 0 && !G.hostile(0, e.owner)) G.setRel(0, e.owner, 'guerre'); u.state = 'attack'; continue; }
      if (cat === 'commerce' && e.type === 'marche') { u.state = 'trade'; u.task = { market: e.id }; continue; } }
    if ((cat === 'religieux' || cat === 'sante') && e.cat === 'u' && own && e.hp < G.stat(e).hp) { u.state = 'heal'; continue; }
    if (cat === 'religieux' && e.cat === 'u' && own && G.ucat(e) === 'soldat') { u.state = 'bless'; continue; }
    if (e.cat === 'n') { const job = e.type === 'arbre' ? 'bois' : e.type === 'pierre' ? 'pierre' : e.type === 'or' || e.type === 'paillettes' ? 'or' : e.type === 'carcasse' ? 'chasse' : e.type === 'poisson' ? 'peche' : 'cueillette';
      if (u.type === 'villageois') { if (G.canDo(u, job) || (job === 'chasse' && G.canDo(u, 'cueillette'))) { u.state = 'gather'; u.task = { node: e.id, res: e.res, type: e.type }; } else { no(job); u.state = 'idle'; } continue; } }
    if (e.cat === 'b' && own) { const d = B[e.type];
      if ((!e.built || e.hp < G.bmaxhp(e)) && G.canDo(u, 'construire')) { u.state = 'build'; continue; }
      if (e.type === 'place' && e.built) { G.goFun(u, e); continue; }
      if (e.type === 'moulin' && e.built && u.type === 'villageois' && u.sex === 'f') { u.state = 'mill'; continue; }
      if ((cat === 'religieux' || cat === 'sante') && e.built && !d.field) { u.state = 'fortify'; continue; }
      if (d.field && e.built && u.type === 'villageois') { if (G.canDo(u, 'champ')) { u.state = 'gather'; u.task = { node: e.id, res: 'f', type: 'champ' }; e.farmer = u.id; } continue; }
      if (u.carry && (d.drop || '').includes(u.carry.r)) { u.state = 'return'; continue; } }
    const c = G.center(e); G.orderMove([u], c.x, c.y + G.size(e) / 2 + .7); }
};
G.placeBuilding = (P, type, x, y, builders) => { const d = B[type], c = G.cost(P, d);
  if (d.age && P.age < d.age) return null;
  if (d.tech && !P.techs.has(d.tech)) { if (!P.ai) G.msg('Il faut d’abord découvrir : ' + G.TREE[d.tech].name + '.', 'warn'); return null; }
  if (!G.canPay(P, c)) { if (!P.ai) G.msg('Pas assez de ressources.', 'warn'); return null; }
  if (!G.canPlace(type, P.id, x, y)) { if (!P.ai) G.msg(d.shore ? 'L’embarcadère se bâtit au bord de l’eau.' : 'Impossible de construire ici.', 'warn'); return null; }
  G.pay(P, c); let felled = 0; for (let j = 0; j < d.size; j++) for (let i = 0; i < d.size; i++) { const t = G.treeAt(x + i, y + j); if (t) { G.remove(t); felled++; } }
  const b = G.addBuilding(type, P.id, x, y, false); b.paid = c; if (felled) { b.slow = 1 + felled * .12; P.res.b += felled * 10; if (!P.ai) G.msg(felled + (felled > 1 ? ' arbres abattus' : ' arbre abattu') + ' : +' + felled * 10 + ' bois.', 'info'); }
  const ok = builders.filter(u => G.canDo(u, 'construire'));
  if (!ok.length && !P.ai && builders.length) G.msg('Chez ce peuple, ce sont les hommes, les soldats, les religieux et les soignants qui bâtissent.', 'warn');
  G.orderTarget(ok, b); return b; };
G.train = (b, key, sex, n = 1) => { const P = S.players[b.owner]; if (b.queue.length >= 6) return false;
  const isTech = !!T[key], def = isTech ? T[key] : U[key];
  if (def.need && ![...S.blds.values()].some(e => e.owner === b.owner && e.type === def.need && e.built)) { if (!P.ai) G.msg(def.name + ' demande un bâtiment : ' + G.bldName(def.need, P.civ).toLowerCase() + '.', 'warn'); return false; }
  if (!isTech && def.tech && !P.techs.has(def.tech)) { if (!P.ai) G.msg('Il faut d’abord découvrir : ' + G.TREE[def.tech].name + '.', 'warn'); return false; }
  if (def.age && P.age < def.age) return false; if (def.prev && !P.techs.has(def.prev)) return false; if (isTech && (P.techs.has(key) || P.researching.has(key))) return false;
  const c = isTech ? G.techCost(def) : Object.assign({}, G.cost(P, def)); if (n > 1) for (const r in c) c[r] *= n;
  if (!G.canPay(P, c)) { if (!P.ai) G.msg('Pas assez de ressources.', 'warn'); return false; }
  // un lot sort en une fois et se forme 20 % plus vite que trois soldats séparés
  G.pay(P, c); if (isTech) P.researching.add(key); b.queue.push({ key, tech: isTech, t: 0, time: def.time * (n > 1 ? n * .8 : 1), cost: c, sex, n }); return true; };
G.cancel = (b, i) => { const q = b.queue[i]; if (!q) return; b.queue.splice(i, 1); G.refund(S.players[b.owner], q.cost); if (q.tech) S.players[b.owner].researching.delete(q.key); };
// grille spatiale (cases de 2 tuiles) pour l'évitement et la séparation
G.buildGrid = us => { const g = S.grid = new Map(); for (const u of us) { const k = (u.x >> 1) + (u.y >> 1) * 64; let l = g.get(k); if (!l) g.set(k, l = []); l.push(u); } };
// enfermé par des bâtiments, des arbres ou des rochers ? chemin pour se faufiler jusqu'au terrain ouvert (jamais à travers l'eau ni la montagne)
G.escape = u => { const c = G.comp(u.owner), W = S.W, H = S.H, sz = G.compSz(c), ps = G.passOf(u), mur = (x, y) => { const w = G.wallAt(x, y); return !!w && w.owner !== u.owner; }, x0 = Math.floor(u.x), y0 = Math.floor(u.y), s = y0 * W + x0, free = i => ps(i % W, (i / W) | 0) && (sz[c[i]] || 0) > 40; if (s < 0 || s >= W * H || free(s)) return null;
  const from = new Map([[s, -1]]); let q = [s]; for (let d = 0; d < 14 && q.length; d++) { const nq = []; for (const k of q) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = k % W + dx, y = ((k / W) | 0) + dy, n = y * W + x; if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1 || from.has(n) || S.tiles[n] === 1 || S.tiles[n] === 2 || mur(x, y)) continue; from.set(n, k);
      if (free(n)) { const p = []; for (let i = n; i !== s; i = from.get(i)) p.unshift({ x: i % W + .5, y: ((i / W) | 0) + .5 }); return p; } nq.push(n); } q = nq; } return null; };
G.forNear = (x, y, r, fn) => { const g = S.grid; if (!g) return; const x0 = (x - r) >> 1, x1 = (x + r) >> 1, y0 = (y - r) >> 1, y1 = (y + r) >> 1;
  for (let cy = y0; cy <= y1; cy++) for (let cx = x0; cx <= x1; cx++) { const l = g.get(cx + cy * 64); if (l) for (const u of l) if (!u.dead) fn(u); } };
G.ok = (e, u) => !(e.unr && u && e.unr[u.owner] !== undefined && S.time - e.unr[u.owner] < 90);
// composantes connexes du terrain praticable (pour ne bâtir que là où l'on peut aller)
G.comp = () => { if (S.compT !== undefined && (!S.compD || S.time - S.compT < 2)) return S.compA; S.compT = S.time; S.compD = false; const W = S.W, H = S.H, c = S.compA = new Int32Array(W * H), sz = S.compN = [0]; let id = 0;
  for (let i = 0; i < W * H; i++) { if (c[i] || !G.walk(i % W, (i / W) | 0)) continue; id++; sz[id] = 0; const st = [i]; c[i] = id;
    while (st.length) { const k = st.pop(); sz[id]++; const x = k % W, y = (k / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy, n = ny * W + nx; if (nx >= 0 && ny >= 0 && nx < W && ny < H && !c[n] && G.walk(nx, ny)) { c[n] = id; st.push(n); } } } }
  return c; };
G.nearest = (from, pred, maxD = 1e9) => { let best = null, bd = maxD; for (const e of S.ents.values()) if (pred(e)) { const d = G.dist(from, e); if (d < bd) { bd = d; best = e; } } return best; };
// recherches spécialisées : bâtiments, unités et animaux, ressources (par cases de 6 tuiles)
const scan = (list, from, pred, maxD) => { let best = null, bd = maxD; const fx = from.x, fy = from.y; for (const e of list) { const dx = e.x - fx, dy = e.y - fy, m = bd + 6; if (dx > m || dx < -m || dy > m || dy < -m || !pred(e)) continue; const d = G.dist(from, e); if (d < bd) { bd = d; best = e; } } return best; };
G.nearB = (from, pred, maxD = 1e9) => scan(S.blds.values(), from, pred, maxD);
G.nearU = (from, pred, maxD = 1e9) => { if (maxD > 14 || !S.grid) return scan(S.movs.values(), from, pred, maxD);
  let best = null, bd = maxD; G.forNear(from.x, from.y, maxD + .6, e => { const dx = e.x - from.x, dy = e.y - from.y, m = bd + .4; if (dx * dx + dy * dy > m * m || !pred(e)) return; const d = G.dist(from, e); if (d < bd) { bd = d; best = e; } }); return best; };
G.nearN = (from, pred, maxD = 1e9) => { let best = null, bd = maxD; const cx = Math.min(15, Math.max(0, (from.x / 6) | 0)), cy = Math.min(15, Math.max(0, (from.y / 6) | 0));
  for (let r = 0; r < 16 && (r - 1) * 6 < bd; r++) for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i += (j === -r || j === r) ? 1 : 2 * r || 1) { const x = cx + i, y = cy + j; if (x < 0 || y < 0 || x > 15 || y > 15) continue;
    for (const e of S.ng[y * 16 + x]) { const d = G.dist(from, e); if (d < bd && pred(e)) { bd = d; best = e; } } } return best; };
// une ressource est-elle accessible à pied depuis u ?
G.reach = (u, e) => { const c = G.compOf(u), W = S.W, k = c[Math.floor(u.y) * W + Math.floor(u.x)]; if (!k) return !G.isBoat(u); const s = G.size(e); for (let j = -1; j <= s; j++) for (let i = -1; i <= s; i++) if (c[(e.y + j) * W + e.x + i] === k) return true; return false; };

// ---------- brouillard ----------
G.updateFog = () => { const W = S.W; if (S.reveal) { S.visible.fill(1); S.explored.fill(1); return; } S.visible.fill(0);
  for (const l of [S.movs, S.blds]) for (const e of l.values()) { if (e.owner !== 0 && !G.allied(0, e.owner)) continue; const c = G.center(e), r = e.cat === 'u' ? U[e.type].sight : B[e.type].sight + B[e.type].size / 2;
    const x0 = Math.max(0, Math.floor(c.x - r)), x1 = Math.min(W - 1, Math.ceil(c.x + r)), y0 = Math.max(0, Math.floor(c.y - r)), y1 = Math.min(S.H - 1, Math.ceil(c.y + r));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if ((x + .5 - c.x) ** 2 + (y + .5 - c.y) ** 2 <= r * r) { S.visible[y * W + x] = 1; S.explored[y * W + x] = 1; } }
  for (const s of S.sites || []) if (s.kind === 'etape' && s.owner === 0) for (let j = -5; j <= 6; j++) for (let i = -5; i <= 6; i++) { const x = s.x + i, y = s.y + j; if (x >= 0 && y >= 0 && x < W && y < S.H && (i - .5) ** 2 + (j - .5) ** 2 < 32) { S.visible[y * W + x] = 1; S.explored[y * W + x] = 1; } } };
G.seen = e => { if (e.owner === 0) return true; const s = G.size(e) || 1, x = Math.floor(e.x), y = Math.floor(e.y);
  for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) if (S.visible[(y + j) * S.W + x + i]) return true; return false; };
// reprend un état sauvegardé : on refait les index à partir des entités
G.adopt = st => { S = G.S = st; S.blds = new Map(); S.movs = new Map(); S.ng = Array.from({ length: 256 }, () => new Set()); S.compT = undefined; S.compD = true; S.grid = null; if (!S.road) { S.road = new Uint8Array(S.W * S.H); S.roadC = []; } for (const s of S.stumps) s.e.dead = true;
  for (const e of S.ents.values()) { if (e.cat === 'n') S.ng[ngi(e.x, e.y)].add(e); else if (e.cat === 'b') S.blds.set(e.id, e); else S.movs.set(e.id, e); } S.msgs = []; G.updateFog(); };
G.POPMAX = 300;
// après la fin, on peut rester : le monde continue, toute la carte est visible, plus personne ne « gagne »
G.stayOn = () => { S.over = null; S.free = true; S.reveal = true; const P = S.players[0]; if (P.alive) P.autoCiv = true; G.updateFog(); };
G.endGame = (res, why) => { if (S.free) return; S.over = { res, why, time: S.time }; };

// ---------- boucle ----------
G.step = dt => { if (S.over) return; S.time += dt; const ents = [...S.blds.values(), ...S.movs.values()];
  for (const P of S.players) Object.assign(P, { pop: 0, cap: 0, hasCentre: false, hasMon: false, vill: 0, cats: { travailleur: 0, soldat: 0, religieux: 0, sante: 0, commerce: 0, fleuve: 0, dirigeant: 0, enfant: 0 }, jobs: { f: 0, b: 0, p: 0, o: 0 }, carers: 0, crafters: 0, millers: 0, fun: 0, danse: 0, vm: 0, vw: 0, men: 0, women: 0 });
  for (const e of ents) { if (e.owner < 0) continue; const P = S.players[e.owner];
    if (e.cat === 'u') { P.pop++; P.cats[G.ucat(e)]++; if (e.cargo) for (const c of e.cargo) { P.pop++; P.cats[G.ucat(c)]++; if (c.type === 'villageois') P.vill++; } if (e.type === 'villageois') { P.vill++; if (e.sex === 'f') P.vw++; else P.vm++; if (e.state === 'craft') P.crafters++; if (e.state === 'mill') P.millers++; if (e.task) P.jobs[e.task.res]++; if (e.state === 'care') P.carers++; } if (e.state === 'loisir') { if (e.danse) P.danse++; else P.fun++; } if (e.type !== 'enfant' && e.type !== 'caravane' && !U[e.type].boat) { if (e.sex === 'f') P.women++; else P.men++; } } else if (e.cat === 'b') { if (e.garn) for (const c of e.garn) { P.pop++; P.cats[G.ucat(c)]++; if (c.type === 'villageois') { P.vill++; if (c.sex === 'f') P.vw++; else P.vm++; } } if (e.built) P.cap += (B[e.type].pop || 0) + (e.type === 'maison' && P.techs.has('confederation') ? 3 : 0) + G.upHouse(P, e); if (e.type === 'centre') P.hasCentre = true; else if (e.type === 'monument' && e.built) P.hasMon = true; } }
  for (const P of S.players) { P.cap = Math.min(G.POPMAX, P.cap); if (!P.hasMon) P.monumentT = 0; }
  for (const e of ents) { if (e.dead) continue; if (e.cat === 'u') G.updUnit(e, dt); else if (e.cat === 'a') G.updAnimal(e, dt); else if (e.cat === 'b') G.updBuilding(e, dt); }
  const us = ents.filter(e => (e.cat === 'u' || e.cat === 'a') && !e.dead);
  G.buildGrid(us);
  for (const a of us) G.forNear(a.x, a.y, .6, b => { if (b.id <= a.id || a.inside || b.inside) return; const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
    if (d2 < .25 && d2 > 1e-6) { const d = Math.sqrt(d2), p = (.5 - d) * .25 / d, mx = dx * p, my = dy * p, am = a.path && a.path.length, bm = b.path && b.path.length, ka = am && !bm ? .4 : 1, kb = bm && !am ? .4 : 1;
      const pa = G.passOf(a), pb = G.passOf(b); if (pa(Math.floor(a.x - mx * ka), Math.floor(a.y - my * ka))) { a.x -= mx * ka; a.y -= my * ka; } if (pb(Math.floor(b.x + mx * kb), Math.floor(b.y + my * kb))) { b.x += mx * kb; b.y += my * kb; } } });
  // personne ne reste coincé dans un obstacle (bâtiment posé dessus, poussée…)
  for (const a of us) if (!(a.slip && a.slip.length) && !G.passOf(a)(Math.floor(a.x), Math.floor(a.y))) { if (a.cat === 'u' && !G.isBoat(a) && (a.slip = G.escape(a))) continue; const walk = G.passOf(a); let best = null, bd = 9; for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const x = Math.floor(a.x) + i, y = Math.floor(a.y) + j; if (walk(x, y)) { const d = Math.hypot(x + .5 - a.x, y + .5 - a.y); if (d < bd) { bd = d; best = [x + .5, y + .5]; } } } if (best) { a.x = best[0]; a.y = best[1]; a.path = []; } }
  for (const p of S.proj) { p.t += dt; const t = S.ents.get(p.tgt); if (t && t.cat !== 'b') { const c = G.center(t); p.x1 = c.x; p.y1 = c.y; } if (p.t >= p.dur) { if (t) G.hit(S.ents.get(p.att), t, p.dmg, p.poison); S.fx.push({ kind: 'impact', x: p.x1, y: p.y1, t: 0, life: .4, w: p.kind, p, b: !!t && t.cat === 'b' }); } }
  S.proj = S.proj.filter(p => p.t < p.dur); for (const f of S.fx) f.t += dt; S.fx = S.fx.filter(f => f.t < (f.life || (f.kind === 'ruin' ? 6 : 1)));
  S.fogT = (S.fogT || 0) - dt; if (S.fogT <= 0) { S.fogT = .4; G.updateFog(); }
  for (const P of S.players) if (P.alive && !P.hasCentre && P.vill === 0 && S.time > 2) { P.alive = false;
    if (P.id === 0) G.endGame('lose', 'Ton peuple n’a plus de centre ni de villageois.'); else G.msg('Les ' + G.CIVS[P.civ].name + ' sont vaincus !', 'ok'); }
  // un peuple sans centre a trois minutes pour en rebâtir un, sinon ses survivants se rendent
  for (const P of S.players) if (P.alive && S.time > 5) { if (P.hasCentre) { P.lost = 0; continue; } P.lost = (P.lost || 0) + dt; const n = P.id === 0 ? 'Ton peuple' : 'Les ' + G.CIVS[P.civ].name;
    if (P.lost === dt && P.id === 0) G.msg('Notre centre est tombé ! Rebâtis-en un en moins de 3 minutes (300 bois, 150 pierre).', 'alert');
    if (P.lost > 180) { P.alive = false; for (const e of [...S.movs.values(), ...S.blds.values()]) if (e.owner === P.id) G.remove(e); if (P.id === 0) G.endGame('lose', 'Ton peuple n’a pas pu rebâtir son centre : les survivants se dispersent.'); else G.msg(n + ' se dispersent : ils sont vaincus !', 'ok'); } }
  if (!S.over && S.players.slice(1).every(P => !P.alive || G.allied(0, P.id)) && S.players.slice(1).some(P => !P.alive)) G.endGame('win', G.allyOf(0) ? 'Avec tes alliés, tous vos adversaires sont vaincus.' : 'Tous tes adversaires sont vaincus.');
  S.balT = (S.balT || 0) - dt; if (S.balT <= 0) { S.balT = 6; for (const P of S.players) if (P.alive) G.rebalance(P); }
  G.vieStep(dt); G.warStep(dt); G.rythmeStep(dt); G.checkSites(dt); G.updEtapes(dt); G.updEvents(dt); G.checkVictory(dt); G.regrow(dt);
  for (const P of S.players) if (P.alive) { G.economy(P, dt); G.family(P, dt); G.science(P, dt); if (P.ai || P.autoCiv) { S.quiet = !P.ai; G.aiStep(P, dt); S.quiet = false; } else { P.defT = (P.defT || 0) - dt; if (P.defT <= 0) { P.defT = 1; G.defendCity(P, S); } } }
};
}
