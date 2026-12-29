// ===== Rendu 3D (Three.js) : terrain, eau, lumière, synchronisation des entités, surcouche 2D =====
{
const T3 = THREE, B = G.BUILDINGS, U = G.UNITS;
const R = G.R3 = { q: 1, cam: { tx: 20, ty: 20, dist: 22, yaw: .6, pitch: .95 } };
const P3 = (g, c, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => ({ g, c, p, r, s });
const shakes = new Map(); let parts = null, dryK = 0, wetK = 0;
let renderer, scene, camera, sun, hemi, terrain, tColors, tBase, water, mat, bmat, bmatS, vmat, rocs, ghost, rallyMesh, objs = new Map(), inst = [], siteObjs = [], ov, octx, W = 1, H = 1, dpr = 1, ray = new T3.Raycaster(), fogT = 0, nodeT = 0;
const v3 = new T3.Vector3();

R.init = (canvas, overlay, q) => { R.q = q; ov = overlay; octx = ov.getContext('2d'); { const ft = octx.fillText.bind(octx), mt = octx.measureText.bind(octx); octx.fillText = (t, ...a) => ft(G.tr(String(t)), ...a); octx.measureText = t => mt(G.tr(String(t))); }
  renderer = R.renderer = new T3.WebGLRenderer({ canvas, antialias: q > 0, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = q > 0; renderer.shadowMap.type = q > 1 ? T3.PCFSoftShadowMap : T3.PCFShadowMap;
  scene = new T3.Scene(); scene.background = new T3.Color('#9fc1d6'); scene.fog = new T3.Fog('#7f97a6', 60, 140);
  camera = new T3.PerspectiveCamera(38, 1, .3, 260);
  hemi = new T3.HemisphereLight('#dfe8ef', '#4a3c28', q > 1 ? .55 : .62); scene.add(hemi);
  sun = new T3.DirectionalLight('#fff0d8', q > 1 ? .85 : .9); sun.castShadow = q > 0; const ss = q > 1 ? 2048 : 1024; sun.shadow.mapSize.set(ss, ss);
  sun.shadow.bias = -.0008; sun.shadow.normalBias = .02; scene.add(sun); scene.add(sun.target);
  mat = M_mat(); bmat = M.bmat(false); bmatS = M.bmat(true); vmat = G.D.vegMat(q); M.initTools(); };
const M = G.M; const M_mat = () => M.mat();

// si la machine ralentit durablement, on baisse la finesse de l'image plutôt que la fluidité
R.net = 1; let lent = 0, lastF = 0; const souple = () => { const t = performance.now(), d = t - lastF; lastF = t; if (d > 900 || document.hidden) { lent = 0; return; } lent = Math.max(0, lent + (d > 42 ? d : -d * 1.5)); if (lent > 3500 && R.net > .6) { lent = 0; R.net = Math.max(.6, R.net - .14); R.resize(W, H, dpr); } };
R.resize = (w, h, d) => { W = w; H = h; dpr = d; renderer.setPixelRatio(Math.min(d, R.q > 1 ? 2 : R.q ? 1.5 : 1) * R.net); renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); ov.width = w * d; ov.height = h * d; };

// ---------- monde ----------
R.build = () => { if (pots) scene.remove(pots); if (shotM) for (const k in shotM) scene.remove(shotM[k]); pots = null; shotM = null; flames = null; brMesh = null; brN = -1; const S = G.S, Wm = S.W, Hm = S.H;
  for (const o of objs.values()) scene.remove(o.root); objs.clear(); for (const m of inst) { scene.remove(m.mesh); if (m.st) scene.remove(m.st); } inst = []; shakes.clear(); if (parts) { scene.remove(parts.mesh); parts = null; }
  if (terrain) { scene.remove(terrain); terrain.geometry.dispose(); } if (water) { scene.remove(water); water.geometry.dispose(); }
  G.D.reset(S); if (rocs) { scene.remove(rocs); rocs.geometry.dispose(); }
  const gk = new Float32Array((Wm + 1) * (Hm + 1) * 4);
  // terrain
  const n = (Wm + 1) * (Hm + 1), pos = new Float32Array(n * 3), idx = []; tBase = new Float32Array(n * 3); tColors = new Float32Array(n * 3);
  const c = new T3.Color(), rnd = G.rng(99);
  const tileAt = (x, y) => S.tiles[Math.max(0, Math.min(Hm - 1, y)) * Wm + Math.max(0, Math.min(Wm - 1, x))];
  for (let y = 0; y <= Hm; y++) for (let x = 0; x <= Wm; x++) { const i = y * (Wm + 1) + x, h = S.hv[i]; pos[i * 3] = x; pos[i * 3 + 1] = h; pos[i * 3 + 2] = y;
    const ts = [tileAt(x - 1, y - 1), tileAt(x, y - 1), tileAt(x - 1, y), tileAt(x, y)], reg = S.region[Math.min(Hm - 1, y) * Wm + Math.min(Wm - 1, x)];
    const j = (rnd() - .5) * .06;
    if (ts.includes(1)) c.set(reg ? '#8a7a52' : '#7a7058');
    else if (ts.includes(2) || (reg === 0 && h > 4.6)) c.set(h > 6.2 ? '#eef0f2' : h > 5.2 ? '#8d8378' : '#7b6e60');
    else if (ts.every(t => t === 3)) c.set('#bfa772');
    else if (reg) c.set(h < .25 ? '#9a8a5a' : '#4f7434');
    else c.set(h > 3.6 ? '#9a9658' : '#8e9a52');
    if (ts.includes(3) && !ts.every(t => t === 3)) c.lerp(new T3.Color('#bfa772'), .5);
    const rd = S.road ? [[-1, -1], [0, -1], [-1, 0], [0, 0]].map(([a, b]) => { const X = x + a, Y = y + b; return X >= 0 && Y >= 0 && X < Wm && Y < Hm ? S.road[Y * Wm + X] : 0; }) : [0]; const nr = rd.filter(Boolean).length; if (nr > 1) c.lerp(new T3.Color(reg ? '#b08a58' : '#c4ab7c'), nr === 4 ? .9 : .6);
    { const f = v => ts.filter(t => t === v).length / 4; gk[i * 4 + 1] = Math.max(f(3), nr > 1 ? .4 : 0); gk[i * 4 + 2] = Math.max(f(2), reg === 0 ? Math.max(0, Math.min(1, (h - 4.4) / .8)) : 0); gk[i * 4 + 3] = reg; }
    c.offsetHSL(0, 0, j); tBase[i * 3] = c.r; tBase[i * 3 + 1] = c.g; tBase[i * 3 + 2] = c.b; }
  for (let y = 0; y < Hm; y++) for (let x = 0; x < Wm; x++) { const a = y * (Wm + 1) + x, b = a + 1, d = a + Wm + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setAttribute('color', new T3.BufferAttribute(tColors, 3)); g.setAttribute('gk', new T3.BufferAttribute(gk, 4)); g.setIndex(idx); g.computeVertexNormals();
  terrain = new T3.Mesh(g, G.D.groundMat(R.q));
  rocs = G.D.rocks(S, R.q); if (rocs) scene.add(rocs); G.D.initDeco(scene, R.q); G.D.initAmb(scene, R.q); G.F.init(scene, R.q);
  terrain.receiveShadow = R.q > 0; scene.add(terrain); R.updateFog();
  // eau
  water = G.D.water(S, R.q); scene.add(water);
  // merveilles et vestiges
  for (const o of siteObjs) scene.remove(o.mesh); siteObjs = [];
  for (const s of S.sites || []) { const n = s.kind === 'ruin' ? 1 : 2; let hm = 1e9; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) hm = Math.min(hm, G.th(s.x + i, s.y + j));
    const m = new T3.Mesh(M.site(s), mat); m.position.set(s.x + n / 2, hm - .05, s.y + n / 2); m.castShadow = R.q > 0; m.receiveShadow = R.q > 1; m.visible = false; scene.add(m); const so = { s, mesh: m }; G.Sites.deck(so, m); if (s.kind === 'etape') { so.flag = new T3.Mesh(new T3.BoxGeometry(.03, .5, .75), new T3.MeshLambertMaterial({ color: '#d8d0b8' })); so.flag.position.set(.85, 1.95, .5); m.add(so.flag); } siteObjs.push(so); }
  // nature instanciée
  const proto = M.nature(), groups = {};
  for (const e of [...S.ents.values(), ...S.stumps.map(s => s.e)]) { if (e.cat !== 'n' || e.type === 'poisson') continue; const reg = S.region[e.y * Wm + e.x];
    const k = e.type === 'arbre' ? G.D.species(e, S) : e.type === 'baies' ? (reg ? 'acai' : 'lucuma') : e.type; (groups[k] = groups[k] || []).push(e); }
  if (S.roadC) { groups.dalle = []; groups.terre = []; groups.borne = []; S.roadC.forEach((i, n) => { const x = i % Wm, y = (i / Wm) | 0, pv = S.roadC[Math.max(0, n - 1)], v = ((n * 7) % 5 - 2) * .012 + (Math.abs(i - pv) === 1 ? .25 : 0); (S.region[i] ? groups.terre : groups.dalle).push({ type: 'route', cat: 'n', x, y, v }); if (n % 7 === 3) for (const [a, b] of [[0, 2], [0, -2], [2, 0], [-2, 0]]) { const m = (y + b) * Wm + x + a; if (!S.road[m] && G.freeTile(x + a, y + b)) { groups.borne.push({ type: 'route', cat: 'n', x: x + a, y: y + b, v }); break; } } }); for (const k of ['dalle', 'terre', 'borne']) if (!groups[k].length) delete groups[k]; }
  // par secteurs de carte : seuls les secteurs à l'écran sont dessinés
  const CH = 24, sect = []; for (const k in groups) { const m = new Map(); for (const e of groups[k]) { const c = (e.y / CH | 0) * 100 + (e.x / CH | 0); if (!m.has(c)) m.set(c, []); m.get(c).push(e); } for (const [c, l] of m) sect.push([k, l, c]); }
  const part = (geo, c) => { const g = new T3.BufferGeometry(); for (const a in geo.attributes) g.setAttribute(a, geo.attributes[a]); g.boundingSphere = new T3.Sphere(new T3.Vector3((c % 100 + .5) * CH, 3, ((c / 100 | 0) + .5) * CH), CH * .75 + 4); return g; };
  for (const [k, list, cc] of sect) { const tree = G.D.TREES.has(k), mesh = new T3.InstancedMesh(part(proto[k], cc), tree || k === 'acai' || k === 'lucuma' ? vmat : mat, list.length); mesh.castShadow = R.q > 0 && k !== 'lucuma'; mesh.receiveShadow = R.q > 1;
    const rec = { mesh, list, shown: new Uint8Array(list.length) }; rec.kind = k; if (tree) { rec.st = new T3.InstancedMesh(part(proto.souche, cc), mat, list.length); rec.st.receiveShadow = R.q > 1; rec.stOn = new Uint8Array(list.length); rec.stN = 0; rec.st.visible = false; for (let i = 0; i < list.length; i++) rec.st.setMatrixAt(i, new T3.Matrix4().makeScale(0, 0, 0)); scene.add(rec.st); } list.forEach((e, i) => { e._inst = { rec, i }; mesh.setMatrixAt(i, new T3.Matrix4().makeScale(0, 0, 0)); });
    scene.add(mesh); inst.push(rec); }
  R.revealNature(true); };
const mtx = new T3.Matrix4(), q4 = new T3.Quaternion(), sc = new T3.Vector3(), ps = new T3.Vector3(), up = new T3.Vector3(0, 1, 0);
function placeInst(e, show) { const { rec, i } = e._inst; if (!show) { mtx.makeScale(0, 0, 0); rec.mesh.setMatrixAt(i, mtx); rec.mesh.instanceMatrix.needsUpdate = true; return; }
  const k = e.type === 'arbre' ? .8 + e.v * .5 : e.type === 'pierre' || e.type === 'or' ? .5 + .6 * Math.max(.2, e.amount / 600) : 1;
  q4.setFromAxisAngle(up, e.v * 6.28); sc.set(k, k, k); ps.set(e.x + .5, e.type === 'paillettes' ? Math.max(G.height(e.x + .5, e.y + .5), G.S.region[e.y * G.S.W + e.x] ? -.05 : 2) : G.height(e.x + .5, e.y + .5) - .03, e.y + .5); mtx.compose(ps, q4, sc); rec.mesh.setMatrixAt(i, mtx); rec.mesh.instanceMatrix.needsUpdate = true; }
R.revealNature = all => { const S = G.S; for (const rec of inst) rec.list.forEach((e, i) => { const show = !e.dead && S.explored[e.y * S.W + e.x];
  if (rec.st) { const on = e.dead && S.explored[e.y * S.W + e.x] && !S.occ[e.y * S.W + e.x] && !(S.road && S.road[e.y * S.W + e.x]) ? 1 : 0; if (on !== rec.stOn[i]) { rec.stOn[i] = on; rec.stN += on ? 1 : -1; rec.st.visible = rec.stN > 0; if (on) { const k = .8 + e.v * .5; q4.setFromAxisAngle(up, e.v * 6.28); sc.set(k, k, k); ps.set(e.x + .5, G.height(e.x + .5, e.y + .5) - .02, e.y + .5); mtx.compose(ps, q4, sc); } else mtx.makeScale(0, 0, 0); rec.st.setMatrixAt(i, mtx); rec.st.instanceMatrix.needsUpdate = true; } }
  if (show && (!rec.shown[i] || all)) { rec.shown[i] = 1; placeInst(e, true); } else if (!show && rec.shown[i]) { rec.shown[i] = 0; placeInst(e, false); } }); };
const pcol = [];
R.updateFog = () => { G.D.fog(G.S); const S = G.S, Wm = S.W, Hm = S.H, T = S.terr; if (!pcol.length || pcol.n !== S.players.length) { pcol.length = 0; for (const P of S.players) pcol.push(new T3.Color(P.color)); pcol.n = S.players.length; }
  for (let y = 0; y <= Hm; y++) for (let x = 0; x <= Wm; x++) { let f = 0, n = 0, o0 = -1, border = false;
    for (const [a, b] of [[-1, -1], [0, -1], [-1, 0], [0, 0]]) { const xx = x + a, yy = y + b; if (xx < 0 || yy < 0 || xx >= Wm || yy >= Hm) continue; const i = yy * Wm + xx; f += S.visible[i] ? 1 : S.explored[i] ? .45 : 0; n++;
      if (T) { const o = T[i]; if (o0 < 0) o0 = o; else if (o !== o0) border = true; if (o && o0 === 0) o0 = o; } }
    const k = 1, i = y * (Wm + 1) + x; let r = tBase[i * 3], g = tBase[i * 3 + 1], bl = tBase[i * 3 + 2];
    if (o0 > 0) { const c = pcol[o0 - 1], m = border ? .42 : .07; r += (c.r - r) * m; g += (c.g - g) * m; bl += (c.b - bl) * m; }
    tColors[i * 3] = r * k; tColors[i * 3 + 1] = g * k; tColors[i * 3 + 2] = bl * k; }
  if (terrain) terrain.geometry.attributes.color.needsUpdate = true; };

// ---------- objets ----------
// les améliorations de la caserne se voient : pectoral, épaulières, brassard et plumes de vétéran
const GK = ['armes1', 'armes2', 'armes3', 'armure1', 'armure2', 'tir1', 'tir2', 'entr1', 'entr2'], gear = u => { if (u.cat !== 'u' || U[u.type].cat !== 'soldat') return ''; const T = G.S.players[u.owner].techs; let n = 0; GK.forEach((k, i) => { if (T.has(k)) n += 1 << i; }); return n ? '+' + n : ''; }, gearC = new Map();
const gearGeo = (P, type) => { const T = P.techs, a = +T.has('armure1') + +T.has('armure2'), e = +T.has('entr1') + +T.has('entr2'); if (!a && !e) return null; const k = P.color + a + e; if (gearC.has(k)) return gearC.get(k); const L = [];
  if (a) L.push(P3(new T3.CylinderGeometry(.075, .075, .025, 12), '#d9a441', [0, .46, .105], [Math.PI / 2, 0, 0]), P3(new T3.CylinderGeometry(.035, .035, .03, 8), P.color, [0, .46, .112], [Math.PI / 2, 0, 0])); if (a > 1) for (const s of [-1, 1]) L.push(P3(new T3.SphereGeometry(.046, 8, 5, 0, 6.283, 0, 1.6), '#d9a441', [s * .125, .545, 0], [0, 0, -s * .35], [1.1, .8, 1.2]));
  for (let i = 0; i < e; i++) L.push(P3(new T3.TorusGeometry(.108, .013, 5, 12), i ? '#f2c230' : '#c23a2a', [0, .385 - i * .035, 0], [Math.PI / 2, 0, 0], [1, .85, 1])); const g = M.merge(L); gearC.set(k, g); return g; };
function mkUnit(u) { const P = G.S.players[u.owner], kid = u.type === 'enfant', g = M.person(kid ? 'villageois' : u.type, u.sex, P.civ, P.color), root = new T3.Group();
  const mesh = (geo, parent, x, y, z) => { const m = new T3.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = R.q > 1; parent.add(m); return m; };
  const o = { root, key: u.owner + u.type + gear(u), j: {} }; root.rotation.order = 'YXZ';
  if (u.type === 'caravane' && P.region === 'andes') { o.body = mesh(M.llama(P.color), root, 0, 0, 0); o.llama = true; }
  else { // squelette simple : hanches (torse pivotant) + jambes + bras à l'épaule
    o.torso = new T3.Group(); o.torso.position.set(0, .3, 0); root.add(o.torso); o.body = mesh(g.body, o.torso, 0, -.3, 0);
    o.legL = mesh(g.leg, root, -.045, .3, 0); o.legR = mesh(g.leg, root, .045, .3, 0);
    o.armL = new T3.Group(); o.armL.position.set(-.13, .24, 0); o.torso.add(o.armL); mesh(g.arm, o.armL, 0, 0, 0); if (g.shield) o.shield = mesh(g.shield, o.armL, 0, 0, 0);
    o.armR = new T3.Group(); o.armR.position.set(.13, .24, 0); o.torso.add(o.armR); mesh(g.arm, o.armR, 0, 0, 0); if (g.weapon) o.weapon = mesh(g.weapon, o.armR, 0, 0, 0);
    o.tool = mesh(M.toolGeo.hache, o.armR, 0, 0, 0); o.tool.visible = false; o.carry = mesh(M.carry.f, o.torso, 0, -.3, 0); o.carry.visible = false; }
  if (u.type === 'belier') { const log = M.merge([P3(new T3.CylinderGeometry(.13, .15, 1.7, 9), '#6b4226', [0, .4, .2], [Math.PI / 2, 0, 0]), P3(new T3.CylinderGeometry(.155, .12, .26, 9), '#8c8a83', [0, .4, 1.1], [Math.PI / 2, 0, 0]), ...[-.4, 0, .4].map(z => P3(new T3.TorusGeometry(.15, .02, 5, 12), '#d9c08a', [0, .4, .2 + z]))]); o.log = mesh(log, root, .2, 0, 0); o.ex = []; for (const [x, z] of [[.42, .35], [0, -.45], [.42, -.45]]) { const h = new T3.Group(); h.position.set(x, 0, z); root.add(h); mesh(g.body, h, 0, 0, 0); mesh(g.arm, h, -.13, .54, 0); mesh(g.arm, h, .13, .54, 0); o.ex.push(mesh(g.leg, h, -.045, .3, 0), mesh(g.leg, h, .045, .3, 0)); } }
  if (gear(u) && o.torso) { const T = P.techs, L = gearGeo(P, u.type); if (L) mesh(L, o.torso, 0, -.3, 0); const n = U[u.type].ranged ? +T.has('tir1') + +T.has('tir2') : +T.has('armes1') + +T.has('armes2') + +T.has('armes3'); if (o.weapon) o.weapon.scale.setScalar(1 + n * .07); }
  o.scale = kid ? .6 : u.type === 'cacique' ? 1.25 : u.type === 'chef' ? 1.15 : U[u.type].unique ? 1.12 : 1; root.scale.setScalar(o.scale); o.yaw = u.face || 0; return o; }
function mkSimple(geo, cast) { const root = new T3.Group(), m = new T3.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = R.q > 1; root.add(m); return { root, body: m }; }
const cropCache = new Map();
function cropGeo(civ, st, v) { const vr = Math.floor((v || 0) * 3) % 3, k = civ + st + '|' + vr + '|' + R.q; if (!cropCache.has(k)) cropCache.set(k, M.crops(civ, st, vr, R.q)); return cropCache.get(k); }
const LVL = (x, y) => G.S.region[Math.floor(y) * G.S.W + Math.floor(x)] ? -.05 : 2.0; // niveau de l'eau
const rippleGeo = new T3.RingGeometry(.26, .3, 20).rotateX(-Math.PI / 2);
function mkFish() { const root = new T3.Group(), o = { root, fish: [], rip: [] }; for (let k = 0; k < 4; k++) { const m = new T3.Mesh(M.fish(), mat); root.add(m); o.fish.push(m); } for (let k = 0; k < 2; k++) { const m = new T3.Mesh(rippleGeo, new T3.MeshBasicMaterial({ color: '#dff2f8', transparent: true, opacity: .4, depthWrite: false })); root.add(m); o.rip.push(m); } return o; }
function animFish(e, o) { const t = G.S.time + e.id * 1.7; o.root.position.set(e.x + .5, LVL(e.x + .5, e.y + .5), e.y + .5);
  o.fish.forEach((m, k) => { const a = t * (.7 + k * .13) + k * 1.6, r = .2 + k * .06, j = ((t * .35 + k * .77) % 3.1), up = j < .55 ? Math.sin(j / .55 * Math.PI) * .3 : 0; m.position.set(Math.cos(a) * r, -.035 + up, Math.sin(a) * r); m.rotation.set(up ? (j / .55 - .5) * 1.6 : 0, -a, Math.sin(t * 9 + k) * .12); });
  o.rip.forEach((m, k) => { const p = (t * .45 + k * .5) % 1; m.scale.setScalar(.4 + p * 1.5); m.material.opacity = .45 * (1 - p); m.position.y = .02; }); }
function mkBoat(u) { const P = G.S.players[u.owner], root = new T3.Group(), o = { root, key: u.owner + u.type, boat: true, pass: [] }; const g = M.person('villageois', 'h', P.civ, P.color), mesh = (geo, par, x, y, z) => { const m = new T3.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = R.q > 0; par.add(m); return m; };
  mesh(M.boat(u.type, P.region, P.color), root, 0, 0, 0); const big = u.type === 'pirogue'; o.row = [];
  for (const z of big ? [-.62, .62] : [-.12]) { const t = new T3.Group(); t.position.set(0, .22, z); root.add(t); mesh(g.body, t, 0, -.3, 0); for (const s of [-1, 1]) { const l = mesh(g.leg, t, s * .045, 0, .02); l.rotation.x = -1.45; } const aL = new T3.Group(), aR = new T3.Group(); aL.position.set(-.13, .24, 0); aR.position.set(.13, .24, 0); t.add(aL, aR); mesh(g.arm, aL, 0, 0, 0); mesh(g.arm, aR, 0, 0, 0); const pd = mesh(M.paddle(), t, .2, .3, .1); o.row.push({ t, aL, aR, pd }); }
  o.net = mesh(M.carry.f, root, 0, -.12, -.2); o.net.visible = false; o.yaw = u.face || 0; return o; }
function animBoat(u, o, dt) { const moved = Math.hypot(u.x - (o.px ?? u.x), u.y - (o.py ?? u.y)) / Math.max(dt, 1e-3); o.px = u.x; o.py = u.y; o.spd = (o.spd || 0) + (moved - (o.spd || 0)) * Math.min(1, dt * 5); o.t = (o.t || 0) + dt; const t = o.t + u.id, mv = o.spd > .3;
  o.yaw = lerpA(o.yaw, u.face || 0, Math.min(1, dt * 3.5)); o.root.position.set(u.x, LVL(u.x, u.y) + .01 + Math.sin(t * 1.6) * .018, u.y); o.root.rotation.set(Math.sin(t * 1.2) * .02, o.yaw, Math.sin(t * 1.5) * (mv ? .03 : .045));
  const fish = u.type === 'pecheur' && u.state === 'gather' && u.working > 0; if (u.working) u.working -= dt;
  o.row.forEach((r, i) => { const ph = t * (mv ? 4.2 : fish ? 2.2 : .5) + i * .25, s = Math.sin(ph); if (mv) { r.t.rotation.x = .18 + s * .16; r.aL.rotation.x = -1.2 + s * .45; r.aR.rotation.x = -.9 + s * .45; r.pd.rotation.x = s * .55; r.pd.position.y = .3 + Math.max(0, -Math.cos(ph)) * .1; } else if (fish) { r.t.rotation.x = .25 + s * .2; r.aL.rotation.x = r.aR.rotation.x = -1.5 + s * .6; r.pd.rotation.x = 1.4; } else { r.t.rotation.x = .04; r.aL.rotation.x = r.aR.rotation.x = -.5; r.pd.rotation.x = 1.3; } });
  // l'archer se tourne vers sa cible et bande son arc
  if (u.type === 'pecheur') { const r = o.row[0], tir = u.swing > 0 || (o.tirT || 0) > 0; if (u.swing > 0) o.tirT = .9; else o.tirT = Math.max(0, (o.tirT || 0) - dt); if (!o.bow) { o.bow = new T3.Mesh(M.bowGeo(), mat); o.bow.position.set(0, -.24, .06); r.aL.add(o.bow); } o.bow.visible = tir; r.pd.visible = !tir; r.t.rotation.y = tir ? lerpA(r.t.rotation.y, (u.aimF || 0) - o.yaw, Math.min(1, dt * 10)) : lerpA(r.t.rotation.y, 0, Math.min(1, dt * 5)); if (tir) { r.t.rotation.x = 0; r.aL.rotation.x = -1.57; r.aR.rotation.x = u.swing > 0 ? -1.1 : -1.5; } }
  o.net.visible = !!(u.carry && u.carry.n > 1); const c = u.cargo || [], sig = c.map(x => x.id).join(); if (o.sig !== sig) { o.sig = sig; for (const m of o.pass) o.root.remove(m); o.pass = c.map((x, i) => { const Q = G.S.players[x.owner], m = new T3.Mesh(M.person(x.type === 'enfant' ? 'villageois' : x.type, x.sex, Q.civ, Q.color).body, mat); if (u.type === 'pecheur') m.position.set(0, -.08, [.22, -.4, .44][i]); else m.position.set(i % 2 ? .09 : -.09, -.06, -.36 + Math.floor(i / 2) * .24); m.scale.setScalar(x.type === 'enfant' ? .6 : .9); o.root.add(m); return m; }); } }
const ringGeo = new T3.RingGeometry(.3, .36, 24).rotateX(-Math.PI / 2), ringMats = { own: new T3.MeshBasicMaterial({ color: '#ffffff' }), foe: new T3.MeshBasicMaterial({ color: '#ff5a4a' }), neu: new T3.MeshBasicMaterial({ color: '#f5e7a0' }) };

// ---------- bois et mines : abattage, débitage, chantier ----------
function workSite(e, dt) { let o = objs.get(e.id); const rec = e._inst.rec, tree = e.type === 'arbre';
  if (!o) { o = { root: new T3.Group(), site: true, t: 0, st: -1 }; o.root.position.set(e.x + .5, G.height(e.x + .5, e.y + .5) - .02, e.y + .5); scene.add(o.root); objs.set(e.id, o);
    if (tree) { placeInst(e, false); shakes.delete(e); o.root.rotation.y = e.v * 6.28; o.root.scale.setScalar(.8 + e.v * .5); o.fall = e.amount > 56 && R.near(e.x, e.y); if (o.fall) { o.up = new T3.Mesh(rec.mesh.geometry, vmat); o.up.frustumCulled = false; o.up.castShadow = R.q > 0; o.root.add(o.up); } o.stump = new T3.Mesh(M.stumpGeo(), mat); o.root.add(o.stump); } else o.root.rotation.y = e.v * 6.28; }
  o.root.visible = true;
  if (tree && o.fall) { o.t += dt; const k = Math.min(1, o.t / 1.15); o.up.rotation.x = k * k * 1.5; o.up.position.y = .12 * (1 - k); if (k < 1) return; o.root.remove(o.up); o.fall = false; const s = Math.sin(o.root.rotation.y), c = Math.cos(o.root.rotation.y); for (let n = 0; n < 4; n++) R.emit('feuille', e.x + .5 + s * (.4 + n * .3), .15, e.y + .5 + c * (.4 + n * .3), 5); R.emit('poussiere', e.x + .5 + s, .08, e.y + .5 + c, 8); if (G.A) G.A.play('chute', Math.min(1, 14 / R.cam.dist), .3); }
  const st = tree ? (e.amount > 40 ? 0 : e.amount > 18 ? 1 : 2) : Math.min(3, Math.floor((1 - e.amount / 600) * 4)); if (st === o.st) return; o.st = st; if (o.g) o.root.remove(o.g);
  o.g = new T3.Mesh(tree ? M.felled(rec.kind, st) : M.mine(e.type, st, Math.floor(e.v * 4)), mat); o.g.castShadow = R.q > 0; o.g.receiveShadow = R.q > 1; o.root.add(o.g); if (!tree && rec.shown[e._inst.i]) placeInst(e, true); }
R.near = (x, y) => Math.hypot(x - R.cam.tx, y - R.cam.ty) < Math.min(30, R.cam.dist * 1.1);
// éclats de bois, de roche, paillettes, gouttes : un seul lot de petits cubes animés
const PK = { tesson: ['#9a4a2a', '#6a3018', 1.7, .06], farine: ['#f6ecd2', '#e8d8b0', .6, .03], copeau: ['#e0bd88', '#c99a5e', 1.6, .045], roche: ['#a5a298', '#7f7c74', 1.8, .035], or: ['#ffd84a', '#fff0a0', 1.7, .03], eau: ['#cfeaf4', '#8fc4da', 1.2, .025], feuille: ['#4a7a34', '#2d6233', 1.3, .05], poussiere: ['#b09a74', '#c9b48a', .7, .06] };
R.emit = (kind, x, h, y, n) => { if (kind === 'flamme' || kind === 'fumee') { for (let i = 0; i < n; i++) kind === 'fumee' ? G.F.smoke(x, G.height(x, y) + h, y, .6) : G.F.ember(x, G.height(x, y) + h, y); return; } if (!R.q && n > 3) n = 3; if (!parts) { const mesh = new T3.InstancedMesh(new T3.BoxGeometry(1, .35, .7), new T3.MeshLambertMaterial({ color: '#ffffff' }), 240); mesh.frustumCulled = false; const zero = new T3.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < 240; i++) { mesh.setMatrixAt(i, zero); mesh.setColorAt(i, tmpC.set('#ffffff')); } scene.add(mesh); parts = { mesh, l: Array.from({ length: 240 }, () => ({ t: 0 })), i: 0 }; }
  const K = PK[kind], g = G.height(x, y); for (let k = 0; k < n; k++) { const p = parts.l[parts.i], a = Math.random() * 6.28, v = (.3 + Math.random() * .7) * K[2]; p.t = .5 + Math.random() * .4; p.x = x; p.y = g + h; p.z = y; p.vx = Math.cos(a) * v * .55; p.vz = Math.sin(a) * v * .55; p.vy = v * 1.1; p.lift = K[4] || 0; if (K[4]) { p.vy = K[4] * (.5 + Math.random() * .5); p.t *= kind === 'fumee' ? 2.6 : 1.1; } p.g = g; p.s = K[3] * (.7 + Math.random() * .7); p.r = Math.random() * 6; parts.mesh.setColorAt(parts.i, tmpC.set(K[Math.random() < .5 ? 0 : 1])); parts.i = (parts.i + 1) % 240; } parts.mesh.instanceColor.needsUpdate = true; };
const tmpC = new T3.Color(), tmpE = new T3.Euler();
function animParts(dt) { if (parts) { let any = false; parts.l.forEach((p, i) => { if (p.t <= 0) return; any = true; p.t -= dt; if (!p.lift) p.vy -= 6 * dt; p.x += p.vx * dt; p.z += p.vz * dt; p.y += p.vy * dt; if (p.y < p.g + .02) { p.y = p.g + .02; p.vy *= -.25; p.vx *= .6; p.vz *= .6; } const s = p.t > 0 ? p.s * Math.min(1, p.t * 5) : 0; tmpE.set(p.r + p.t * 7, p.r, p.t * 5); q4.setFromEuler(tmpE); sc.set(s, s, s); ps.set(p.x, p.y, p.z); mtx.compose(ps, q4, sc); parts.mesh.setMatrixAt(i, mtx); }); if (any) parts.mesh.instanceMatrix.needsUpdate = true; }
  for (const [e, t] of shakes) { const n = t - dt; if (e.dead || objs.has(e.id)) { shakes.delete(e); continue; } const { rec, i } = e._inst, k = .8 + e.v * .5, a = n > 0 ? Math.sin(n * 38) * n * .11 : 0; tmpE.set(a, e.v * 6.28, a * .6, 'YXZ'); q4.setFromEuler(tmpE); sc.set(k, k, k); ps.set(e.x + .5, G.height(e.x + .5, e.y + .5) - .03, e.y + .5); mtx.compose(ps, q4, sc); rec.mesh.setMatrixAt(i, mtx); rec.mesh.instanceMatrix.needsUpdate = true; if (n > 0) shakes.set(e, n); else shakes.delete(e); } }
// à chaque coup porté : éclats, arbre qui tremble
function strikeFx(u, task) { if (!R.near(u.x, u.y) || !G.seen(u)) return; const e = G.S.ents.get(u.task.node); if (!e) return; const x = (e.x + .5) * .65 + u.x * .35, y = (e.y + .5) * .65 + u.y * .35;
  if (task === 'arbre') { const up = e.amount >= 60; R.emit('copeau', x, up ? .3 : .15, y, 4); if (up) { if (e._inst) shakes.set(e, .5); if (Math.random() < .4) R.emit('feuille', e.x + .5, 1, e.y + .5, 2); } }
  else if (task === 'pierre') { R.emit('roche', x, .25, y, 4); R.emit('poussiere', x, .1, y, 1); } else if (task === 'or') { R.emit('roche', x, .22, y, 3); R.emit('or', x, .25, y, 2); } else if (task === 'paillettes') { R.emit('eau', u.x + Math.sin(u.face) * .3, .15, u.y + Math.cos(u.face) * .3, 3); if (Math.random() < .5) R.emit('or', u.x + Math.sin(u.face) * .3, .16, u.y + Math.cos(u.face) * .3, 1); } }

// boucliers et lances accrochés au mur, un par guerrier à l'abri
const towerGuard = (geo, n, color) => { const a = geo.attributes.position, L = []; let top = 0; for (let i = 0; i < a.count; i++) top = Math.max(top, a.getY(i)); const h = top * .46; let r = .35; for (let i = 0; i < a.count; i++) if (Math.abs(a.getY(i) - h) < .22) r = Math.max(r, Math.min(.8, Math.max(Math.abs(a.getX(i)), Math.abs(a.getZ(i))))); for (let k = 0; k < n; k++) for (const s of [0, 1]) { const f = [[0, 1], [1, 0], [0, -1], [-1, 0], [0, 1]][k], off = k === 4 || k === 0 ? (n === 5 ? (k ? .24 : -.24) : 0) : 0, x = f[0] * (r + .05) + (f[1] ? off : 0), z = f[1] * (r + .05), ry = Math.atan2(f[0], f[1]); if (s) { L.push(P3(new T3.CylinderGeometry(.018, .018, 1.05, 5), '#6b4a2b', [x + f[1] * .2, h + .2, z + f[0] * .2]), P3(new T3.ConeGeometry(.045, .16, 4), '#c98a3a', [x + f[1] * .2, h + .78, z + f[0] * .2])); } else { L.push(P3(new T3.BoxGeometry(.3, .4, .05), color, [x, h, z], [0, ry, 0]), P3(new T3.BoxGeometry(.32, .06, .06), '#f2c230', [x, h + .1, z], [0, ry, 0]), P3(new T3.BoxGeometry(.32, .06, .06), '#f4ead0', [x, h - .08, z], [0, ry, 0])); } } return M.merge(L); };
R.sync = (dt, ui) => { const S = G.S, seen = new Set();
  for (const o of siteObjs) if (o.flag && o.own !== o.s.owner) { o.own = o.s.owner; o.flag.material.color.set(o.own < 0 ? '#d8d0b8' : S.players[o.own].color); }
  for (const o of siteObjs) { const i = o.s.y * S.W + o.s.x; o.mesh.visible = !!S.explored[i] && !(o.s.taken && S.occ[i]); if (o.tk === undefined) o.tk = o.s.taken; else if (o.s.taken && !o.tk) { o.tk = true; if (o.mesh.visible) G.F.spark(o.mesh.position.x, o.mesh.position.y + .6, o.mesh.position.z, 26); } }
  fogT -= dt; if (fogT <= 0) { fogT = .25; R.updateFog(); R.revealNature(false); }
  nodeT -= dt; const nodeUpd = nodeT <= 0; if (nodeUpd) nodeT = .6;
  for (const e of S.ents.values()) {
    if (e.cat === 'n' && e._inst && ((e.type === 'arbre' && e.amount < 60) || ((e.type === 'or' || e.type === 'pierre') && e.amount < 598)) && S.explored[e.y * S.W + e.x]) { seen.add(e.id); workSite(e, dt); continue; }
    if (e.cat === 'n' && e._inst) { if (nodeUpd && (e.type === 'pierre' || e.type === 'or') && e._inst.rec.shown[e._inst.i]) placeInst(e, true); continue; }
    let o = objs.get(e.id);
    const visible = e.cat === 'u' || e.cat === 'a' ? !e.inside && (G.seen(e) || e.owner === 0) : S.explored[Math.floor(e.y) * S.W + Math.floor(e.x)];
    if (!visible) { if (o) o.root.visible = false; if (o) seen.add(e.id); continue; }
    if (e.cat === 'u') { if (!o || o.key !== e.owner + e.type + gear(e)) { if (o) scene.remove(o.root); o = G.isBoat(e) ? mkBoat(e) : mkUnit(e); scene.add(o.root); objs.set(e.id, o); } o.boat ? animBoat(e, o, dt) : animUnit(e, o, dt); }
    else if (e.cat === 'a') { if (!o) { o = G.Faune.make(e, mat, R.q > 0); scene.add(o.root); objs.set(e.id, o); } G.Faune.anim(e, o, dt); }
    else if (e.type === 'poisson') { if (!o) { o = mkFish(); scene.add(o.root); objs.set(e.id, o); } animFish(e, o); }
    else if (e.cat === 'n') { if (!o) { o = mkSimple(M.nature().carcasse || null, false); scene.add(o.root); objs.set(e.id, o); } o.root.position.set(e.x + .5, G.height(e.x + .5, e.y + .5), e.y + .5); }
    else if (e.cat === 'b') { const P = S.players[e.owner], mur = !!B[e.type].wall, ms = mur ? G.wallMask(e) : 0, aj = e.type === 'porte' && G.gateAjar(e), key = e.owner + (e.built ? 'B' : 'C') + P.age + (mur ? e.type + ms + aj : '') + (e.built && G.upBuilt(P, e.type) ? '+' : '');
      if (!o || o.key !== key) { if (o) { scene.remove(o.root); o.geo.dispose(); if (o.up) o.up.geometry.dispose(); } o = mkSimple(mur ? M.wall(e.type, P.civ, P.color, ms, aj, G.upBuilt(P, e.type) ? 4 : P.age) : M.building(e.type, P.civ, P.color, e.built, e.v, P.age), R.q > 0); o.key = key; if (e.built && !B[e.type].wall && !B[e.type].field && e.type !== 'embarcadere') G.D.settle(e, B[e.type].size); o.geo = o.body.geometry; o.body.material = bmat; if (e.built && !mur && G.upBuilt(P, e.type)) { o.up = new T3.Mesh(M.annexe(e.type, P.civ, P.color, Math.floor(e.v * 97), o.body.geometry), mat); o.up.castShadow = R.q > 0; o.up.receiveShadow = R.q > 1; o.root.add(o.up); } o.nv = o.body.geometry.attributes.position.count; const s = B[e.type].size;
        if (!B[e.type].wall && !B[e.type].field) { o.body.rotation.y = Math.floor((e.v || 0) * 4) * Math.PI / 2 + ((e.v * 97) % 1 - .5) * .12; o.body.scale.set(1, .92 + ((e.v * 53) % 1) * .18, 1); }
        if (e.type === 'embarcadere') { let bw = 0; for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { let n = 0; for (let k = 0; k < s; k++) for (let d = 1; d < 3; d++) if (G.sail(dx ? (dx > 0 ? e.x + s - 1 + d : e.x - d) : e.x + k, dy ? (dy > 0 ? e.y + s - 1 + d : e.y - d) : e.y + k)) n++; if (n > bw) { bw = n; o.body.rotation.y = Math.atan2(dx, dy); o.body.position.set(dx * .5, 0, dy * .5); } } }
        let hm = 0; for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) hm += G.th(e.x + i, e.y + j); o.root.position.set(e.x + s / 2, e.type === 'embarcadere' ? Math.max(hm / (s * s), LVL(e.x, e.y) + .02) : hm / (s * s) - .02, e.y + s / 2); scene.add(o.root); objs.set(e.id, o); }
      if (!e.built) { const U0 = o.body.geometry.userData, seuil = U0.ech + (o.nv - U0.ech) * e.prog; let n = U0.ech; for (const x of U0.ends) { if (x > seuil) break; n = Math.max(n, x); } o.body.geometry.setDrawRange(0, n); }
      const abime = e.built && (e.hp < G.bmaxhp(e) * .45 || e.fire > .3); if (o.abime !== abime) { o.abime = abime; o.body.material = abime ? bmatS : bmat; }
      if (e.built && (e.type === 'entrepot' || e.type === 'centre') && nodeUpd) { const L = (v, k) => Math.min(4, Math.ceil(v / k)), b = L(P.res.b, 160), p = L(P.res.p, 160), g = Math.min(6, Math.ceil(P.res.o / 250)), key2 = b + '|' + p + '|' + g; if (o.sk !== key2) { o.sk = key2; if (o.stock) o.root.remove(o.stock); const geo = M.stock(B[e.type].size, b, p, g); if (geo) { o.stock = new T3.Mesh(geo, mat); o.stock.castShadow = R.q > 1; o.root.add(o.stock); } } }
      if (e.type === 'tour' && e.built) { const n = G.towerN(e); if (o.gn !== n) { o.gn = n; if (o.gm) { o.root.remove(o.gm); o.gm.geometry.dispose(); o.gm = null; } if (n) { o.gm = new T3.Mesh(towerGuard(o.geo, n, P.color), mat); o.gm.castShadow = R.q > 0; o.gm.rotation.y = o.body.rotation.y; o.gm.scale.y = o.body.scale.y; o.root.add(o.gm); } } }
      if (B[e.type].field) { const stg = e.fstate === 'friche' ? -1 : e.fstate === 'mur' ? 1 : Math.min(.75, Math.floor(e.grow / 45 * 4) / 4);
        if (o.stage !== stg) { o.stage = stg; if (o.crop) o.root.remove(o.crop); o.crop = null; if (stg >= 0) { o.crop = new T3.Mesh(cropGeo(P.civ, stg, e.v), mat); o.root.add(o.crop); } } } }
    o.root.visible = true; seen.add(e.id);
    // anneau de sélection
    const sel = ui.sel.has(e.id); if (sel && !o.ring) { o.ring = new T3.Mesh(ringGeo, ringMats.own); o.root.add(o.ring); }
    if (o.ring) { o.ring.visible = sel; if (sel) { o.ring.material = e.owner === 0 ? ringMats.own : e.owner >= 0 && G.hostile(0, e.owner) ? ringMats.foe : ringMats.neu; const s = e.cat === 'b' ? B[e.type].size * 1.6 : e.cat === 'n' ? 1.8 : 1; o.ring.scale.set(s, 1, s); o.ring.position.y = .03 / (o.root.scale.y || 1); } } }
  for (const [id, o] of objs) if (!seen.has(id)) { if (o.torso && o.dying === undefined && o.root.visible && !(G.S.noDeath && G.S.noDeath.has(id))) { o.dying = 0; seen.add(id); } if (o.dying !== undefined && animDeath(o, dt)) continue; scene.remove(o.root); if (o.geo) o.geo.dispose(); objs.delete(id); }
  for (const rec of inst) rec.list.forEach((e, i) => { if (e.dead && rec.shown[i]) { rec.shown[i] = 0; placeInst(e, false); } }); };

// ---------- animations : chaque action a sa posture, et tout passe en douceur d'une posture à l'autre ----------
const lerpA = (a, b, k) => { let d = b - a; while (d > Math.PI) d -= 6.283; while (d < -Math.PI) d += 6.283; return a + d * k; };
const nodeLow = u => { const e = G.S.ents.get(u.task.node); return !!e && e.amount < 60; };
function animUnit(u, o, dt) { const moved = Math.hypot(u.x - (o.px ?? u.x), u.y - (o.py ?? u.y)) / Math.max(dt, 1e-3); o.px = u.x; o.py = u.y;
  o.spd = (o.spd || 0) + (moved - (o.spd || 0)) * Math.min(1, dt * 10); const walking = o.spd > .35;
  o.ph = (o.ph || 0) + dt * (walking ? o.spd * 4.2 : 0); o.t = (o.t || 0) + dt; const t = o.t, k = Math.min(1, dt * 12);
  o.yaw = lerpA(o.yaw, u.face || 0, Math.min(1, dt * 9)); o.root.rotation.y = o.yaw;
  let y = G.height(u.x, u.y); if (walking) G.D.tread(u.x, u.y, dt * .22);
  if (o.llama) { o.root.position.set(u.x, y + (walking ? Math.abs(Math.sin(o.ph)) * .03 : 0), u.y); return; }
  // posture cible
  const cat = G.ucat(u), st = u.state, task = u.task && u.task.type, busy = u.working > 0 || u.swing > 0; if (u.working) u.working -= dt;
  const P = { lean: 0, twist: 0, aL: 0, aR: 0, aLz: 0, aRz: 0, lL: 0, lR: 0, drop: 0, bob: 0 };
  const sw = Math.sin(o.ph), run = u.fleeing || o.spd > 2.6;
  if (walking) { const amp = run ? .85 : .55; P.lL = sw * amp; P.lR = -sw * amp; P.aL = -sw * amp * .8; P.aR = sw * amp * .8; P.bob = Math.abs(Math.cos(o.ph)) * (run ? .035 : .02); P.lean = run ? .22 : .06;
    if (u.goods && u.selling) { P.aL = P.aR = -.55; P.lean += .1; } else if (u.carry && u.carry.n > 1) { P.lean += .12; if (u.carry.r === 'b') { P.aR = -2.7; P.aRz = .1; P.lean += .04; } else { P.aL = -.5; P.aR = -.5; } }
    if (st === 'douse') { P.aL = P.aR = -1.1; P.aLz = -.2; P.aRz = .2; }
    if (st === 'patrol') { P.aR = -.25; P.lean = .02; } }
  else if (st === 'gather' && busy) { const ph = t * (task === 'champ' ? 5 : 6.5), s1 = Math.sin(ph), hit = Math.max(0, s1);
    if (o.hs && s1 <= 0) strikeFx(u, task); o.hs = s1 > 0; const dig = (t + u.id * 3) % 13 < 9;
    if (task === 'arbre' && nodeLow(u)) { P.lean = .5; P.aL = P.aR = -2.3 + (1 - s1) * .95; P.aLz = .22; P.aRz = -.22; P.lL = .45; P.lR = -.3; P.drop = .03; }
    else if (task === 'arbre') { P.aL = P.aR = -2.5 + (1 - s1) * 1.05; P.aLz = .25; P.aRz = -.25; P.twist = .35 * Math.cos(ph); P.lean = .05 + hit * .2; P.lL = .15; P.lR = -.2; }
    else if (task === 'paillettes' || (task === 'or' && !dig)) { P.drop = .13; P.lL = 1.25; P.lR = 1.1; P.lean = .42; P.aL = -1.15 + Math.sin(t * 5) * .16; P.aR = -1.15 + Math.cos(t * 5) * .16; P.aLz = .2; P.aRz = -.2; P.twist = Math.sin(t * 5) * .12; }
    else if (task === 'pierre' || task === 'or') { P.aL = P.aR = -2.7 + (1 - s1) * 1.3; P.aLz = .2; P.aRz = -.2; P.lean = .08 + (1 - s1) * .3; P.lL = .3; P.lR = -.25; }
    else if (task === 'poisson') { const j = (t * .9 + u.id) % 2.4, th = j < .35; P.lean = th ? .5 : .16; P.aR = th ? -.8 : -2.5; P.aL = -.8; P.twist = th ? -.3 : .25; P.lL = .3; P.lR = -.25; }
    else if (task === 'champ') { P.lean = .45; P.aL = P.aR = -1.7 + s1 * .6; P.aRz = -.15; P.aLz = .15; P.lL = .35; P.lR = -.15; P.drop = .02; }
    else { P.lean = .75; P.drop = .05; P.lL = .7; P.lR = .7; P.aL = -1.2 + Math.sin(ph * .7) * .45; P.aR = -1.2 - Math.sin(ph * .7) * .45; } }
  else if (st === 'build' && busy) { const s1 = Math.abs(Math.sin(t * 9)); P.lean = .3; P.aR = -2 + s1 * 1.2; P.aL = -.7; P.lL = .3; P.lR = -.2; }
  else if (st === 'attack' || (st === 'hunt' && !walking)) { const ranged = U[u.type].ranged || st === 'hunt';
    if (ranged) { P.aL = -1.57; P.aLz = .1; P.aR = u.swing > 0 ? -1.2 : -1.6; P.aRz = u.swing > 0 ? 0 : .5; P.twist = -.35; P.lL = .2; P.lR = -.2; }
    else { const wind = u.cd > 0 && u.cd < .5, hit = u.swing > 0; P.aR = hit ? .2 : wind ? -2.8 : -1.1; P.lean = hit ? .3 : .05; P.twist = hit ? -.3 : wind ? .35 : 0; P.aL = o.shield ? -1 : -.6; P.lL = .35; P.lR = -.3; } }
  else if (st === 'heal' && busy) { P.drop = .09; P.lL = 1.1; P.lR = -.2; P.lean = .4; P.aL = -1.1 + Math.sin(t * 4) * .15; P.aR = -1.1 - Math.sin(t * 4) * .15; }
  else if (st === 'care' && busy) { P.drop = .09; P.lL = 1.1; P.lR = -.2; P.lean = .3; P.aR = -1.2 + Math.sin(t * 6) * .3; P.aL = -.6; }
  else if (st === 'craft' && busy) { P.drop = .16; P.lL = 1.3; P.lR = 1.2; P.lean = .25; P.aR = -1.1 + Math.sin(t * 7) * .22; P.aL = -1.1 - Math.sin(t * 7) * .22; }
  else if (st === 'mill' && busy) { const s1 = Math.sin(t * 5.5); P.drop = .14; P.lL = 1.25; P.lR = 1.15; P.lean = .5 + s1 * .13; P.aL = P.aR = -1.35 - s1 * .3; P.aLz = .12; P.aRz = -.12; if (o.hs && s1 <= 0 && R.near(u.x, u.y) && Math.random() < .5) R.emit('farine', u.x + Math.sin(u.face) * .35, .15, u.y + Math.cos(u.face) * .35, 2); o.hs = s1 > 0; }
  else if (st === 'douse' && u.throwT > 0) { u.throwT -= dt; P.lean = .4; P.aL = P.aR = -1.9; P.twist = .2; }
  else if (st === 'douse' && busy) { P.lean = .9; P.lL = .4; P.lR = .4; P.aL = P.aR = -1.1; }
  else if (st === 'bridge' && busy) { const s1 = Math.abs(Math.sin(t * 8)); P.drop = .12; P.lL = 1.2; P.lR = .3; P.lean = .5; P.aR = -1.9 + s1 * 1.2; P.aL = -.9; }
  else if (st === 'loisir' && u.funAt) { const f = u.fun, b = Math.sin(t * 6 + u.id); if (f === 0) { P.bob = Math.abs(b) * .07; P.aL = -2.2 + b * .5; P.aR = -2.2 - b * .5; P.aLz = .5; P.aRz = -.5; P.twist = Math.sin(t * 3 + u.id) * .5; P.lL = b * .4; P.lR = -b * .4; } else if (f === 1) { P.aL = P.aR = -1.9; P.aLz = -.35; P.aRz = .35; P.lean = Math.sin(t * 2.4) * .08; P.twist = Math.sin(t * 1.2) * .15; } else if (f === 2) { P.drop = .17; P.lL = 1.4; P.lR = 1.3; P.lean = .08; P.aR = -1 + Math.sin(t * 2 + u.id) * .35; P.aL = -.5; } else { const kck = Math.max(0, Math.sin(t * 3 + u.id * 2)); P.lR = -kck * 1.1; P.lean = -.08; P.aL = kck * .6; P.aR = -kck * .6; P.bob = kck * .03; } }
  else if (st === 'repas') { const eat = u.mealT < 8, b = Math.sin(t * 2.6 + u.id); P.drop = .16; P.lL = 1.4; P.lR = 1.3; if (eat) { P.lean = .16 + b * .08; P.aL = -1; P.aR = -1.25 - Math.max(0, b) * .7; P.aRz = -.3; } else { P.lean = .05; P.aR = -.9 + Math.sin(t * 1.7 + u.id) * .45; P.aL = -.5; P.twist = Math.sin(t * .8 + u.id) * .3; } }
  else if (st === 'soumis') { P.drop = .16; P.lL = 1.35; P.lR = 1.25; P.lean = .12 + Math.sin(t * 1.6 + u.id) * .05; P.aL = P.aR = -2.75 + Math.sin(t * 2 + u.id) * .08; P.aLz = .28; P.aRz = -.28; }
  else if (st === 'submit') { P.lean = -.05; P.aR = -2.3 + Math.sin(t * 2.5) * .15; P.aL = -.9 + Math.sin(t * 2) * .2; P.aLz = -.2; P.twist = Math.sin(t * 1.1) * .15; }
  else if (st === 'corvee' && busy && u.ch) { const k = u.ch.k, s = Math.sin(t * 4 + u.id);
    if (k === 'balai') { P.lean = .22; P.aL = -.95 + s * .25; P.aR = -.75 + s * .3; P.aRz = -.2; P.twist = s * .4; P.lL = .15; P.lR = -.1; }
    else if (k === 'eau') { P.lean = .3; P.aL = P.aR = -1.15 + Math.max(0, s) * .3; P.aLz = -.15; P.aRz = .15; P.twist = Math.sin(t * 1.5) * .35; }
    else if (k === 'fagot') { const b = (Math.sin(t * 1.6 + u.id) + 1) / 2; P.lean = .3 + b * .65; P.drop = b * .06; P.lL = b * .6; P.lR = b * .5; P.aL = -.5 - b * .8; P.aR = -.4 - b; }
    else if (k === 'entretien') { const h = Math.abs(Math.sin(t * 6)); P.lean = .15; P.aR = -1.9 + h * .9; P.aL = -1.2; }
    else if (k === 'entraine') { const q = (t * 1.1 + u.id * .5) % 1; P.aR = q < .5 ? -2.5 * q * 2 : q < .65 ? .1 : -.8; P.lean = q > .5 && q < .7 ? .28 : .05; P.twist = q < .5 ? .3 : -.25; P.aL = -.9; P.lL = .3; P.lR = -.3; P.bob = Math.abs(Math.sin(t * 5)) * .02; }
    else if (k === 'priere') { P.aL = P.aR = -2.3 + Math.sin(t * 1.4) * .4; P.aLz = .3; P.aRz = -.3; P.lean = Math.sin(t * 1.4) * .15; }
    else { P.drop = .13; P.lL = 1.2; P.lR = 1.1; P.lean = .35; P.aL = -1.1; P.aR = -1.1 + s * .2; } }
  else if (st === 'conseil') { P.aL = -.9 + Math.sin(t * 1.9) * .5; P.aLz = -.3; P.aR = -.15; P.twist = Math.sin(t * .9) * .4; P.lean = .04; }
  else if (st === 'rituel') { const b = Math.sin(t * 5); P.aR = -2.6 + b * .35; P.aL = -2.1 - b * .25; P.aLz = .4; P.aRz = -.3; P.bob = Math.abs(b) * .04; P.lean = -.08; P.lL = b * .3; P.lR = -b * .3; }
  else if (st === 'bless' || st === 'convert' || (st === 'fortify' && cat === 'religieux')) { P.aL = P.aR = -2.75 + Math.sin(t * 3) * .12; P.aLz = .35; P.aRz = -.35; P.lean = -.12; }
  else if (st === 'fortify') { P.lean = .25; P.aL = P.aR = -1.5 + Math.sin(t * 5) * .1; }
  else if (u.type === 'enfant') { const hop = Math.max(0, Math.sin(t * 7 + u.id)); P.bob = (Math.sin(t * .8 + u.id) > .6 ? hop * .08 : 0); P.aL = P.aR = -hop * .6; }
  else { P.aL = Math.sin(t * 1.3 + u.id) * .05; P.aR = -Math.sin(t * 1.3 + u.id) * .05 + (o.weapon ? -.15 : 0); P.lean = Math.sin(t * .9 + u.id) * .02; P.twist = Math.sin(t * .35 + u.id * 3) * .25 * (Math.sin(t * .2 + u.id) > .5 ? 1 : 0); }
  const J = o.j; for (const n in P) J[n] = (J[n] ?? 0) + (P[n] - (J[n] ?? 0)) * (n === 'aR' && (st === 'attack') ? Math.min(1, dt * 25) : k);
  o.torso.rotation.set(J.lean, J.twist, 0); o.armL.rotation.set(J.aL, 0, J.aLz); o.armR.rotation.set(J.aR, 0, J.aRz); o.legL.rotation.x = J.lL; o.legR.rotation.x = J.lR;
  o.torso.scale.y = 1 + (walking ? 0 : Math.sin(t * 2.2 + u.id) * .012);
  const lie = st === 'dort' && !walking ? 1 : 0; o.lie = (o.lie || 0) + (lie - (o.lie || 0)) * k * .5; o.root.rotation.x = -1.5 * o.lie;
  o.root.position.set(u.x, y - J.drop * o.scale + J.bob + o.lie * .1, u.y);
  if (o.ex) { for (let i = 0; i < o.ex.length; i++) o.ex[i].rotation.x = (i % 2 ? -J.lL : J.lL) * (walking ? 1 : .4); o.log.position.z = u.swing > 0 ? .45 : u.cd > 0 && u.cd < .7 && st === 'attack' ? -.3 : 0; }
  // outil selon la tâche
  if (o.tool) { const tg = st === 'attack' && u.target && G.S.ents.get(u.target), sp = st === 'repas' && !walking ? (u.mealT < 8 ? 'bol' : 'rien') : st === 'douse' ? 'jarre' : st === 'mill' ? 'pilon' : st === 'corvee' && u.ch && !walking && u.ch.k !== 'entraine' ? ({ balai: 'balai', eau: 'jarre', fagot: 'panier', entretien: 'hache', herbes: 'pilon' }[u.ch.k] || 'rien') : st === 'loisir' && u.funT > 0 && !walking ? (u.fun === 1 ? 'flute' : u.fun === 0 ? 'maraca' : 'rien') : tg && tg.cat === 'b' && cat === 'soldat' && !U[u.type].ranged && u.type !== 'belier' && u.torch !== false && G.S.players[u.owner].techs.has('feu') ? 'torche' : st === 'patrol' && G.D.on > .3 ? 'torche' : null; if (o.sp !== sp) { o.sp = sp; o.toolName = undefined; if (o.weapon) o.weapon.visible = !sp; o.tool.visible = !!sp && sp !== 'rien'; if (sp && sp !== 'rien') o.tool.geometry = M.toolGeo[sp]; } if (sp) { if (o.carry) o.carry.visible = false; o.carryR = undefined; return; } }
  if (u.type === 'villageois') { const tool = st === 'build' ? 'hache' : st === 'hunt' ? 'lance' : task === 'arbre' ? 'hache' : task === 'champ' ? 'houe' : task === 'paillettes' || (task === 'or' && busy && (t + u.id * 3) % 13 >= 9) ? 'batea' : task === 'or' || task === 'pierre' ? 'pic' : task === 'baies' || task === 'carcasse' ? 'panier' : task === 'poisson' ? 'lance' : null;
    if (o.toolName !== tool) { o.toolName = tool; o.tool.visible = !!tool; if (tool) o.tool.geometry = M.toolGeo[tool]; } }
  else if (o.tool) { const b = st === 'build'; if (o.toolName !== b) { o.toolName = b; o.tool.visible = b; o.tool.geometry = M.toolGeo.hache; if (o.weapon) o.weapon.visible = !b; } }
  if (o.carry) { const r = u.goods && u.selling ? 'g' + u.goods.k : u.carry && u.carry.n > 1 ? u.carry.r : null; if (o.carryR !== r) { o.carryR = r; o.carry.visible = !!r; if (r) o.carry.geometry = M.carry[r]; } } }
// les morts tombent puis s'enfoncent doucement
function animDeath(o, dt) { o.dying += dt; const d = o.dying; o.root.rotation.x = -Math.min(1, d / .45) * 1.45; if (o.torso) o.torso.rotation.set(0, 0, 0);
  if (d > 3) o.root.position.y -= dt * .15; return d < 5; }

// ---------- caméra ----------
R.updateCam = () => { const c = R.cam, S = G.S; c.tx = Math.max(2, Math.min(S.W - 2, c.tx)); c.ty = Math.max(2, Math.min(S.H - 2, c.ty)); c.dist = Math.max(7, Math.min(60, c.dist));
  const gh = Math.max(G.height(c.tx, c.ty), 0), cp = Math.cos(c.pitch);
  // la caméra passe au-dessus des reliefs qui la masqueraient
  let lift = 0; for (let k = .3; k <= 1.01; k += .1) { const x = c.tx + Math.sin(c.yaw) * cp * c.dist * k, z = c.ty + Math.cos(c.yaw) * cp * c.dist * k; if (x > 0 && z > 0 && x < S.W && z < S.H) lift = Math.max(lift, (G.height(x, z) + .8 - gh - Math.sin(c.pitch) * c.dist * k) / k); } R.lift = (R.lift || 0) + (lift - (R.lift || 0)) * .15;
  camera.position.set(c.tx + Math.sin(c.yaw) * cp * c.dist, gh + Math.sin(c.pitch) * c.dist + R.lift, c.ty + Math.cos(c.yaw) * cp * c.dist); camera.lookAt(c.tx, gh, c.ty);
  const k = Math.max(14, c.dist * .9); sun.position.set(c.tx + G.D.dir.x, gh + G.D.dir.y, c.ty + G.D.dir.z); sun.target.position.set(c.tx, gh, c.ty);
  const sc2 = sun.shadow.camera; sc2.left = -k; sc2.right = k; sc2.top = k; sc2.bottom = -k; sc2.near = 1; sc2.far = 90; sc2.updateProjectionMatrix();
  scene.fog.near = c.dist * 2.6; scene.fog.far = c.dist * 6 + 50; };
R.move = (r, f) => { const c = R.cam, s = Math.sin(c.yaw), co = Math.cos(c.yaw); c.tx += co * r - s * f; c.ty += -s * r - co * f; };
R.pan = (dx, dy) => { const k = R.cam.dist / H * 1.25; R.move(-dx * k, dy * k); };
R.centerOn = (x, y) => { R.cam.tx = x; R.cam.ty = y; };
R.ground = (sx, sy) => { if (!terrain) return null; ray.setFromCamera({ x: sx / W * 2 - 1, y: -(sy / H) * 2 + 1 }, camera); const hit = ray.intersectObject(terrain)[0]; if (hit) return { x: hit.point.x, y: hit.point.z };
  const t = (1 - ray.ray.origin.y) / ray.ray.direction.y; if (t > 0) return { x: ray.ray.origin.x + ray.ray.direction.x * t, y: ray.ray.origin.z + ray.ray.direction.z * t }; return null; };
R.project = (x, y, h) => { const wet = G.sail(Math.floor(x), Math.floor(y)); v3.set(x, (wet ? Math.max(G.height(x, y), LVL(x, y)) : G.height(x, y)) + h, y).project(camera); return { x: (v3.x + 1) / 2 * W, y: (1 - v3.y) / 2 * H, ok: v3.z < 1 }; };
R.pick = (sx, sy) => { const S = G.S; let best = null, bd = 1e9; const r = Math.max(10, 260 / R.cam.dist);
  for (const e of S.ents.values()) { if ((e.cat !== 'u' && e.cat !== 'a') || e.inside) continue; if (!G.seen(e) && e.owner !== 0) continue; const p = R.project(e.x, e.y, .35); const d = Math.hypot(p.x - sx, p.y - sy); if (d < r && d < bd) { bd = d; best = e; } }
  if (best) return best; const g = R.ground(sx, sy); if (!g) return null;
  for (const e of S.ents.values()) { if (e.cat !== 'b' && e.cat !== 'n') continue; const s = G.size(e), pad = e.cat === 'n' ? .15 : 0; if (g.x >= e.x - pad && g.x < e.x + s + pad && g.y >= e.y - pad && g.y < e.y + s + pad && S.explored[Math.floor(e.y) * S.W + Math.floor(e.x)]) return e; }
  return null; };
R.boxPick = (x0, y0, x1, y1) => [...G.S.ents.values()].filter(u => u.cat === 'u' && u.owner === 0 && !u.inside).filter(u => { const p = R.project(u.x, u.y, .3); return p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1; });
R.onScreen = (u) => { const p = R.project(u.x, u.y, .3); return p.ok && p.x > 0 && p.y > 0 && p.x < W && p.y < H; };

// ---------- fantôme et ralliement ----------
R.setTrace = L => G.traceView(scene, L);
R.setGhost = (type, x, y, ok) => { if (!type) { if (ghost) ghost.visible = false; return; } const P = G.S.players[0];
  if (!ghost || ghost.userData.type !== type) { if (ghost) scene.remove(ghost); ghost = new T3.Mesh(M.building(type, P.civ, P.color, true), new T3.MeshBasicMaterial({ color: '#7dff8a', transparent: true, opacity: .45, depthWrite: false })); ghost.userData.type = type; scene.add(ghost); }
  const s = B[type].size; ghost.visible = true; ghost.material.color.set(ok ? '#7dff8a' : '#ff5a4a'); ghost.position.set(x + s / 2, G.th(Math.min(G.S.W - 1, x), Math.min(G.S.H - 1, y)), y + s / 2); };

// ---------- surcouche 2D : barres de vie, projectiles, effets ----------
function overlay(ui) { const S = G.S, c = octx; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); sky(c);
  for (const e of S.ents.values()) { if (e.cat === 'n' || e.inside) continue; if (e.cat !== 'b' && !G.seen(e) && e.owner !== 0) continue; const sel = ui.sel.has(e.id);
    const max = e.cat === 'u' ? G.stat(e).hp : e.cat === 'a' ? G.FAUNA[e.type].hp : G.bmaxhp(e);
    const gn = e.type === 'tour' ? G.towerN(e) : 0, cv = e.cvT > S.time - .5, lead = e.type === 'cacique'; if (!(sel || gn || cv || lead || e.hp < max - .5 || (e.cat === 'b' && !e.built))) continue; if (e.cat === 'b' && !S.explored[Math.floor(e.y) * S.W + Math.floor(e.x)]) continue;
    const cc = G.center(e), p = R.project(cc.x, cc.y, e.cat === 'b' ? 1.3 + B[e.type].size * .25 : .95); if (!p.ok || p.x < -40 || p.x > W + 40 || p.y < -20 || p.y > H + 20) continue;
    const w = e.cat === 'b' ? 46 : 22, fr = Math.max(0, e.hp / max); c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(p.x - w / 2 - 1, p.y - 1, w + 2, 5);
    c.fillStyle = e.owner === 0 ? (fr > .5 ? '#5fd35f' : fr > .25 ? '#e6b422' : '#d9452b') : e.owner < 0 ? '#e6d38a' : G.hostile(0, e.owner) ? '#e0574a' : '#e6c24a'; c.fillRect(p.x - w / 2, p.y, w * fr, 3);
    if (e.cat === 'b' && !e.built) { c.fillStyle = '#8fd0ff'; c.fillRect(p.x - w / 2, p.y + 4, w * e.prog, 2); }
    for (let k = 0; k < gn; k++) { c.fillStyle = '#ffd34a'; c.strokeStyle = '#3a2414'; c.lineWidth = 1; c.beginPath(); c.moveTo(p.x - 20 + k * 10, p.y - 11); c.lineTo(p.x - 13 + k * 10, p.y - 11); c.lineTo(p.x - 13 + k * 10, p.y - 7); c.lineTo(p.x - 16.5 + k * 10, p.y - 3); c.lineTo(p.x - 20 + k * 10, p.y - 7); c.closePath(); c.fill(); c.stroke(); }
    if (e.capt) { c.strokeStyle = '#6b4a2b'; c.lineWidth = 2; c.beginPath(); c.moveTo(p.x, p.y - 2); c.lineTo(p.x, p.y - 20); c.stroke(); c.fillStyle = '#f6f2e6'; c.beginPath(); c.moveTo(p.x, p.y - 20); c.lineTo(p.x + 13, p.y - 17); c.lineTo(p.x, p.y - 11); c.closePath(); c.fill(); }
    if (cv) { c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(p.x - 13, p.y + 4, 26, 5); c.fillStyle = '#c98bff'; c.fillRect(p.x - 12, p.y + 5, 24 * Math.min(1, e.cvP), 3); }
    if (lead) { const s = 6, y = p.y - 7; c.fillStyle = S.players[e.owner].color; c.strokeStyle = '#ffe28a'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(p.x - s, y); c.lineTo(p.x - s - 1, y - 7); c.lineTo(p.x - 2.5, y - 4); c.lineTo(p.x, y - 9); c.lineTo(p.x + 2.5, y - 4); c.lineTo(p.x + s + 1, y - 7); c.lineTo(p.x + s, y); c.closePath(); c.fill(); c.stroke(); }
    if (e.buff > 0) { c.fillStyle = '#ffd34a'; c.beginPath(); c.arc(p.x + w / 2 + 5, p.y + 1, 3, 0, 7); c.fill(); }
    if (e.cat === 'b' && e.fort > 0) { c.strokeStyle = '#9fd8ff'; c.lineWidth = 2; c.beginPath(); c.moveTo(p.x + w / 2 + 3, p.y - 3); c.lineTo(p.x + w / 2 + 10, p.y - 3); c.lineTo(p.x + w / 2 + 10, p.y + 2); c.lineTo(p.x + w / 2 + 6.5, p.y + 6); c.lineTo(p.x + w / 2 + 3, p.y + 2); c.closePath(); c.stroke(); }
    if (e.poison > 0) { c.fillStyle = '#7ad04a'; c.beginPath(); c.arc(p.x - w / 2 - 5, p.y + 1, 3, 0, 7); c.fill(); }
    if (e.cat === 'b' && B[e.type].field && e.owner === 0 && sel) { c.font = '600 12px "Alegreya Sans",sans-serif'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(e.fstate === 'friche' ? 'À planter' : e.fstate === 'pousse' ? 'Pousse ' + Math.floor(e.grow / 45 * 100) + ' %' : 'Mûr : ' + Math.floor(e.food), p.x, p.y - 6); } }
  c.textAlign = 'center';
  for (const o of siteObjs) { if (!o.mesh.visible || o.s.taken) continue; const s = o.s, et = s.kind === 'etape', w = s.kind === 'wonder' || et, p = R.project(s.x + (w ? 1 : .5), s.y + (w ? 1 : .5), et ? 2.9 : w ? 4.6 : 1.1); if (!p.ok || p.x < -80 || p.x > W + 80 || p.y < -20 || p.y > H + 20) continue;
    const t = et ? s.name : w ? G.WONDERS[s.key].name : G.RUINS[G.ruinKind(s)]; c.font = (w ? '700 13px' : '600 11px') + ' "Alegreya Sans",sans-serif'; const tw = c.measureText(t).width + 12;
    c.fillStyle = w ? 'rgba(42,32,26,.85)' : 'rgba(42,32,26,.6)'; c.fillRect(p.x - tw / 2, p.y - 14, tw, 18); if (et) { c.fillStyle = s.owner < 0 ? '#d8d0b8' : S.players[s.owner].color; c.fillRect(p.x - tw / 2, p.y + 4, tw, 3); if (s.cap > 0 && s.who >= 0) { c.fillStyle = S.players[s.who].color; c.fillRect(p.x - tw / 2, p.y + 8, tw * Math.min(1, s.cap / 12), 4); } }
    c.fillStyle = et ? '#f3e6c8' : w ? (s.found.includes(0) ? '#f5d76e' : '#f3e6c8') : '#e0c890'; c.fillText(t, p.x, p.y); }
  // traînée derrière chaque projectile
  c.lineCap = 'round'; for (const p of S.proj) { if (!seenShot(p)) continue; const K = p.fire ? FEU : TR[p.kind] || TR.dart; let q = null; for (let i = 0; i <= 5; i++) { const k = Math.max(0, p.t / p.dur - .34 * (1 - i / 5)), s = R.project(...shotAt(p, k)); if (q && s.ok) { c.globalAlpha = .12 + i * .15; c.strokeStyle = K[0]; c.lineWidth = K[1] * (.35 + i * .13); c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(s.x, s.y); c.stroke(); } q = s; } c.globalAlpha = 1; } c.lineCap = 'butt';
  for (const f of S.fx) if (f.kind === 'impact' && !f.done) { f.done = 1; if (R.near(f.x, f.y) && S.visible[Math.floor(f.y) * S.W + Math.floor(f.x)]) impact(f); } else if (f.kind === 'eau' && !f.done) { f.done = 1; if (R.near(f.x, f.y)) { R.emit('eau', f.x, .7, f.y, 9); for (let i = 0; i < 4; i++) G.F.smoke(f.x + Math.random() * .5 - .25, G.height(f.x, f.y) + .7, f.y + Math.random() * .5 - .25, 1, 1); } }
  for (const f of S.fx) { const p = R.project(f.x, f.y, .6 + f.t * .5); if (!p.ok) continue; const a = 1 - f.t / (f.life || 1);
    c.globalAlpha = Math.max(0, a);
    if (f.kind === 'heal') { c.fillStyle = '#6dff8a'; c.fillRect(p.x - 1, p.y - 5, 2, 10); c.fillRect(p.x - 5, p.y - 1, 10, 2); }
    if (f.kind === 'bless') { const q = R.project(f.x, f.y, .1); c.strokeStyle = '#ffd34a'; c.lineWidth = 2; c.beginPath(); c.ellipse(q.x, q.y, 20 + f.t * 60, 8 + f.t * 24, 0, 0, 7); c.stroke(); }
    if (f.kind === 'conv') { const q = R.project(f.x0, f.y0, .7), r = R.project(f.x, f.y, .5); c.strokeStyle = '#e8c3ff'; c.lineWidth = 2; c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(r.x, r.y); c.stroke(); }
    if (f.kind === 'txt') { c.font = '700 14px "Alegreya Sans",sans-serif'; c.fillStyle = '#f5d76e'; c.textAlign = 'center'; c.fillText(f.txt, p.x, p.y - 10); }
    if (f.kind === 'die') { c.fillStyle = f.c; c.beginPath(); c.arc(p.x, p.y + 12, 5, 0, 7); c.fill(); }
    if (f.kind === 'ruin') { const q = R.project(f.x, f.y, .3 + f.t * .4); c.fillStyle = 'rgba(130,115,100,.6)'; c.beginPath(); c.arc(q.x, q.y, 12 + f.t * 6 * f.s, 0, 7); c.fill(); }
    c.globalAlpha = 1; }
  // distance de tir de l'unité ou de la tour sélectionnée
  if (ui.sel.size === 1) { const e = S.ents.get([...ui.sel][0]), r = !e || e.owner !== 0 || e.inside ? 0 : e.type === 'tour' && e.built ? G.towerStat(e).range : e.cat === 'u' && G.isBoat(e) ? G.boatRange(e) : e.cat === 'u' && U[e.type].ranged ? G.shotRange(e, G.stat(e)) + .25 : 0; if (r) { const m = G.center(e); c.strokeStyle = 'rgba(255,214,120,.75)'; c.lineWidth = 1.5; c.setLineDash([6, 6]); c.beginPath(); let on = false; for (let i = 0; i <= 48; i++) { const a = i / 48 * 6.2832, x = m.x + Math.cos(a) * r, y = m.y + Math.sin(a) * r, p = x > 0 && y > 0 && x < S.W && y < S.H ? R.project(x, y, .08) : { ok: false }; if (!p.ok) { on = false; continue; } on ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y); on = true; } c.stroke(); c.setLineDash([]); } }
  if (ui.drag) { const { x0, y0, x1, y1 } = ui.drag; c.strokeStyle = '#fff'; c.fillStyle = 'rgba(255,255,255,.08)'; c.fillRect(x0, y0, x1 - x0, y1 - y0); c.strokeRect(x0, y0, x1 - x0, y1 - y0); }
  if (ui.ping) { const p = R.project(ui.ping.x, ui.ping.y, .05), k = ui.ping.t; c.strokeStyle = ui.ping.c; c.lineWidth = 2; c.beginPath(); c.ellipse(p.x, p.y, 16 - k * 14, 7 - k * 6, 0, 0, 7); c.stroke(); }
  for (const id of ui.sel) { const e = S.ents.get(id); if (e && e.cat === 'b' && e.owner === 0 && e.rally) { const p = R.project(e.rally.x, e.rally.y, 0), q = R.project(e.rally.x, e.rally.y, .8); c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke(); c.fillStyle = S.players[0].color; c.fillRect(q.x, q.y, 12, 8); } } }

const WHITE = new T3.Color('#ffffff');
function weather(dt) { const S = G.S, k = Math.min(1, dt * .6), ev = S.ev && S.ev.key, wet = ev === 'crue' || ev === 'nino' ? 1 : 0; dryK += ((ev === 'secheresse' ? 1 : 0) - dryK) * k; wetK += (wet - wetK) * k;
  terrain.material.color.copy(WHITE).lerp(tmpC.set('#f2cf8c'), dryK * .75).lerp(tmpC.set('#9db0b8'), wetK * .45); sun.color.copy(G.D.sunC).lerp(tmpC.set('#ffc890'), dryK * .7).lerp(tmpC.set('#9fb4c4'), wetK * .7); if (ev === 'solstice') sun.color.lerp(tmpC.set('#ffd27a'), .5);
  if (water) { water.position.y = G.D.U.uDy.value = wetK * (ev === 'nino' ? .06 : .17) - dryK * .1; } }
function sky(c) { const S = G.S; if (wetK > .05) { const t = performance.now() / 1000, n = Math.round((R.q ? 170 : 80) * wetK * Math.min(1, W / 1000 + .3)); c.strokeStyle = 'rgba(205,225,238,.42)'; c.lineWidth = 1.2; c.beginPath(); for (let i = 0; i < n; i++) { const x = ((i * 137.5 + t * 90) % (W + 60)) - 30, y = ((i * 91.7 + t * (760 + i % 7 * 40)) % (H + 40)) - 20; c.moveTo(x, y); c.lineTo(x - 3, y + 15); } c.stroke(); c.fillStyle = `rgba(30,45,60,${.16 * wetK})`; c.fillRect(0, 0, W, H); }
  if (dryK > .05) { c.fillStyle = `rgba(230,160,70,${.09 * dryK})`; c.fillRect(0, 0, W, H); }
  if (S.ev && S.ev.key === 'etoile') { const x = W * .7, y = H * .16, r = 5 + Math.sin(performance.now() / 260) * 1.5, g = c.createRadialGradient(x, y, 0, x, y, r * 9); g.addColorStop(0, 'rgba(255,255,240,.95)'); g.addColorStop(.12, 'rgba(255,240,190,.7)'); g.addColorStop(1, 'rgba(255,230,160,0)'); c.fillStyle = g; c.fillRect(x - r * 9, y - r * 9, r * 18, r * 18); c.strokeStyle = 'rgba(255,250,220,.8)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x - r * 5, y); c.lineTo(x + r * 5, y); c.moveTo(x, y - r * 5); c.lineTo(x, y + r * 5); c.stroke(); } }
// ---------- projectiles en 3D : flèches, javelots, pierres de fronde, pots de braises ----------
const TR = { dart: ['#fff3cf', 3.2], javelot: ['#ffe0a0', 4], stone: ['#f2f2ee', 3.6], cuivre: ['#ffbf8a', 4], pot: ['#ff9a2a', 4], curare: ['#a6f06a', 3.6] }, FEU = ['#ff9a2a', 4]; let shotM = null, plantes = [];
// courbe de chaque projectile : [hauteur fixe, hauteur par case]. Le pot est lancé en cloche, la fronde tire tendu.
const ARC = { dart: [.3, .08], curare: [.25, .07], javelot: [.35, .1], stone: [.2, .055], cuivre: [.2, .05], pot: [.75, .2] };
const shotAt = (p, k) => { const A = ARC[p.kind] || ARC.dart, d = Math.hypot(p.x1 - p.x0, p.y1 - p.y0); return [p.x0 + (p.x1 - p.x0) * k, p.y0 + (p.y1 - p.y0) * k, .55 + (p.h || 0) * (1 - k) + Math.sin(k * Math.PI) * (A[0] + d * A[1])]; };
const seenShot = p => { const S = G.S, k = p.t / p.dur, i = Math.floor(p.y0 + (p.y1 - p.y0) * k) * S.W + Math.floor(p.x0 + (p.x1 - p.x0) * k); return !!S.visible[i]; };
const X90 = [Math.PI / 2, 0, 0], tige = (r0, r1, l, c, z = 0) => P3(new T3.CylinderGeometry(r0, r1, l, 6), c, [0, 0, z], X90), pointe = (r, l, c, z, n = 4) => P3(new T3.ConeGeometry(r, l, n), c, [0, 0, z], X90, [1, 1, .55]), plume = (c, z, l, w) => [0, 1, 2].map(k => { const a = k * 2.094; return P3(new T3.BoxGeometry(.006, w, l), k ? c : '#f4f2ea', [Math.sin(a) * w * .5, Math.cos(a) * w * .5, z], [0, 0, -a]); });
const shotGeo = () => ({ // longue flèche de roseau : hampe, pointe de bambou, ligatures, empennage
  dart: M.merge([tige(.013, .015, .62, '#c79a5a'), tige(.017, .017, .05, '#6b2a1c', .24), tige(.018, .018, .04, '#2a2622', -.12), tige(.016, .016, .03, '#2a2622', -.3), pointe(.036, .2, '#e6d3a0', .4), ...plume('#d8352a', -.21, .16, .055)]),
  curare: M.merge([tige(.01, .012, .56, '#4a3626'), pointe(.022, .2, '#58c23a', .37), tige(.015, .015, .06, '#8fe05a', .25), P3(new T3.SphereGeometry(.032, 6, 5), '#f4f2ea', [0, 0, -.27], [0, 0, 0], [1, 1, 1.7]), ...plume('#3f8a35', -.17, .1, .04)]),
  javelot: M.merge([tige(.02, .017, .95, '#8a5a2c'), tige(.027, .024, .14, '#5a3a22', .36), tige(.03, .03, .03, '#d8c08a', .43), tige(.03, .03, .03, '#d8c08a', .3), pointe(.055, .24, '#3a3d42', .57), tige(.022, .022, .05, '#d8352a', -.2), tige(.022, .022, .05, '#f2c230', -.27), ...plume('#2a6fc4', -.39, .14, .05)]),
  stone: M.merge([P3(new T3.IcosahedronGeometry(.085, 1), '#a9a59a', [0, 0, 0], [.4, .3, 0], [1, .82, 1.15]), P3(new T3.IcosahedronGeometry(.05, 0), '#c9c5ba', [.03, .035, .02])]),
  cuivre: M.merge([P3(new T3.IcosahedronGeometry(.085, 1), '#c9713a', [0, 0, 0], [0, 0, 0], [.9, .9, 1.25]), P3(new T3.TorusGeometry(.075, .013, 5, 10), '#f0b070')]),
  pot: M.merge([P3(new T3.SphereGeometry(.105, 9, 7), '#9a4a2a', [0, 0, 0], [0, 0, 0], [1, .92, 1]), P3(new T3.CylinderGeometry(.062, .05, .06, 9), '#7a3a20', [0, .105, 0]), P3(new T3.TorusGeometry(.106, .012, 5, 12), '#d9c08a', [0, .01, 0], X90), P3(new T3.TorusGeometry(.104, .01, 5, 12), '#d9c08a'), P3(new T3.CylinderGeometry(.045, .045, .012, 8), '#ffb02a', [0, .137, 0])]) });
const poseShot = (m, x, h, y, rx, ry, rz, s) => { if (m.count >= 170) return; tmpE.set(rx, ry, rz, 'YXZ'); q4.setFromEuler(tmpE); tmpE.order = 'XYZ'; sc.set(s, s, s); ps.set(x, h, y); mtx.compose(ps, q4, sc); m.setMatrixAt(m.count++, mtx); };
function shots(dt) { const S = G.S, F = G.F; if (!shotM) { const geo = shotGeo(); shotM = {}; for (const k in geo) { const m = shotM[k] = new T3.InstancedMesh(geo[k], mat, 170); m.frustumCulled = false; m.castShadow = R.q > 0; scene.add(m); } }
  for (const k in shotM) shotM[k].count = 0; const big = Math.max(1, Math.min(2, R.cam.dist / 15));
  for (const p of S.proj) { const kind = shotM[p.kind] ? p.kind : 'dart', m = shotM[kind]; if (!seenShot(p)) continue; if (p.h === undefined) { const a = S.ents.get(p.att); p.h = a && a.cat === 'b' ? 1.5 : 0; } const k = p.t / p.dur, a = shotAt(p, k), b = shotAt(p, Math.min(1, k + .04)), g = G.height(a[0], a[1]) + a[2], dx = b[0] - a[0], dz = b[1] - a[1], dy = G.height(b[0], b[1]) + b[2] - g, ry = Math.atan2(dx, dz); if (k < .95) { p.rx = -Math.atan2(dy, Math.hypot(dx, dz)); p.ry = ry; }
    if (kind === 'pot') poseShot(m, a[0], g, a[1], p.t * 5, p.ry, 0, big); else if (kind === 'stone' || kind === 'cuivre') poseShot(m, a[0], g, a[1], p.t * 16, p.ry, p.t * 5, big); else poseShot(m, a[0], g, a[1], p.rx || 0, p.ry, p.t * 9, big);
    if (p.fire) { const z = kind === 'pot' ? 0 : .34 * big, fx = a[0] + Math.sin(p.ry) * z, fy = a[1] + Math.cos(p.ry) * z, fh = g - Math.sin(p.rx || 0) * z; F.flame(fx, fh, fy, (kind === 'pot' ? .4 : .26) * big, p.att + p.x0, .8, .9); F.glow(fx, G.height(a[0], a[1]), fy, 1.6, .45); if (Math.random() < dt * 24) F.ember(fx, fh, fy, .4); if (Math.random() < dt * (kind === 'pot' ? 22 : 9)) F.smoke(fx, fh, fy, kind === 'pot' ? .5 : .3); } }
  // flèches et javelots restent plantés quelques secondes, les pierres roulent au sol
  for (const q of plantes) { q.t += dt; const i = Math.floor(q.y) * S.W + Math.floor(q.x); if (q.t > q.life || !S.visible[i]) continue; const s = Math.min(1, (q.life - q.t) / .8) * big * .92; poseShot(shotM[q.kind], q.x, q.h, q.y, q.rx, q.ry, q.rz + (q.b ? 0 : Math.sin(q.t * 40) * .12 * Math.max(0, .35 - q.t)), s); if (q.fire && q.t < 3.5) F.flame(q.x, q.h + .02, q.y, .24 * (1 - q.t / 4), q.rz * 9, .7); }
  plantes = plantes.filter(q => q.t < q.life);
  for (const k in shotM) { shotM[k].instanceMatrix.needsUpdate = true; shotM[k].visible = shotM[k].count > 0; } }
// arrivée d'un projectile : chaque arme laisse sa trace
function impact(f) { const p = f.p, F = G.F, k = f.w, r = () => Math.random() - .5; if (!p) return; let x = f.x, y = f.y; const L = Math.hypot(p.x1 - p.x0, p.y1 - p.y0) || 1, ux = (p.x1 - p.x0) / L, uy = (p.y1 - p.y0) / L; if (f.b) { const t = G.S.ents.get(p.tgt), s = t ? G.size(t) * .42 : .8; x -= ux * s; y -= uy * s; } const g = G.height(x, y);
  if (k === 'pot') { R.emit('tesson', x, .3, y, 6); F.spark(x, g + .3, y, 14); F.patch(x + r() * .2, y + r() * .2, 4 + Math.random() * 1.5); for (let i = 0; i < 3; i++) F.smoke(x, g + .4, y, 1); return; }
  if (k === 'stone' || k === 'cuivre') { R.emit(f.b ? 'roche' : 'poussiere', x, .35, y, 4); if (k === 'cuivre') F.spark(x, g + .4, y, 5); } else R.emit(f.b ? 'copeau' : 'poussiere', x, .3, y, 3);
  if (p.fire) F.spark(x, g + .4, y, 8);
  if (plantes.length < 90 && (f.b || Math.random() < .65)) { const st = k === 'stone' || k === 'cuivre', a = f.b ? 0 : .28, qx = x + ux * a + r() * .3, qy = y + uy * a + r() * .3; plantes.push({ kind: shotM[k] ? k : 'dart', x: qx, y: qy, h: G.height(qx, qy) + (st ? .06 : f.b ? .35 + Math.random() * .4 : .2), rx: st ? 0 : f.b ? .15 + Math.random() * .25 : .85 + r() * .3, ry: Math.atan2(ux, uy) + r() * .3, rz: Math.random() * 6, t: 0, life: f.b ? 9 : 6, b: f.b, fire: p.fire }); } }
// ---------- feux, foyers et petits ponts ----------
let pots = null, brMesh = null, brN = -1;
// points d'où sortent les flammes : le toit et le haut des murs du bâtiment, pris sur sa propre forme
function firePts(e, o) { if (o.fp && o.fpG === o.body.geometry) return o.fp; o.fpG = o.body.geometry; const a = o.body.geometry.attributes.position, L = []; let top = 0; for (let i = 0; i < a.count; i += 3) top = Math.max(top, a.getY(i)); top = Math.min(top, G.size(e) * .75 + .3); const s = G.size(e) * .46; let sd = e.id * 7 + 3; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647, c = Math.cos(o.body.rotation.y), n = Math.sin(o.body.rotation.y);
  for (let k = 0; k < 900 && L.length < 26; k++) { const i = Math.floor(rnd() * a.count), x = a.getX(i), y = a.getY(i), z = a.getZ(i); if (y < top * .3 || y > top * 1.05 || Math.abs(x) > s || Math.abs(z) > s) continue; const q = [x * c + z * n, y * o.body.scale.y, -x * n + z * c]; if (L.some(m => Math.hypot(m[0] - q[0], m[1] - q[1], m[2] - q[2]) < .24)) continue; L.push(q); } if (!L.length) L.push([0, .15, 0], [s * .5, .1, s * .3], [-s * .5, .1, -s * .4]); return o.fp = L; }
function fires(dt) { const S = G.S, F = G.F, D = G.D, rnd = Math.random, near = R.near;
  for (const id of S.fires || []) { const e = S.ents.get(id); if (!e || !(e.fire > 0) || !S.explored[Math.floor(e.y) * S.W + Math.floor(e.x)]) continue; const c = G.center(e), s = G.size(e), g = G.height(c.x, c.y), v = e.fire;
    if (e.cat === 'n') { for (let j = 0; j < 4; j++) { const a = e.id + j * 1.9, r = j ? .2 : 0; F.flame(c.x + Math.cos(a) * r, g + .35 + j * .24, c.y + Math.sin(a) * r, (.42 + v * .4) * (1 - j * .1), e.id + j * 7, .5 + v * .4); } F.glow(c.x, g, c.y, 3, .5 + v * .4); if (near(c.x, c.y)) { if (rnd() < dt * 5) F.smoke(c.x, g + 1.2, c.y, 1.1); if (rnd() < dt * 7) F.ember(c.x, g + 1, c.y); } continue; }
    const o = objs.get(e.id); if (!o || !o.body) continue; const L = firePts(e, o), k = Math.max(1, Math.ceil(L.length * Math.min(1, v * 1.1))), by = o.root.position.y, grow = .26 + v * .34;
    for (let j = 0; j < k; j++) { const q = L[j], edge = Math.min(1, (L.length * v * 1.1 - j) * .5 + .4); F.flame(o.root.position.x + q[0], by + q[1] - .05, o.root.position.z + q[2], grow * edge * (.75 + ((j * 37 + e.id) % 10) * .06), e.id * 1.7 + j * 5.3, .35 + v * .6, 1.05); }
    F.glow(c.x, g, c.y, s * 1.5 + v * 3.2, .35 + v * .65); if (near(c.x, c.y)) { const q = L[Math.floor(rnd() * k)], X = o.root.position.x + q[0], Y = o.root.position.z + q[2], h = by + q[1]; if (rnd() < dt * (3 + v * 9)) F.smoke(X, h + .4, Y, .9 + v * 1.3); if (rnd() < dt * (3 + v * 12)) F.ember(X, h + .25, Y); } }
  for (const b of S.blds.values()) if (b.built && (b.type === 'maison' || b.type === 'centre' || b.type === 'moulin') && near(b.x, b.y) && S.explored[b.y * S.W + b.x] && (b.id * 7) % 3 < 2 && rnd() < dt * .8) { const c = G.center(b); F.smoke(c.x, G.height(c.x, c.y) + (b.type === 'centre' ? 1.9 : 1.05), c.y - .2, .55); }
  // grand feu de la place : bûches, braises et flammes
  const camp = (x, y, h, s, id, w) => { for (let j = 0; j < 4; j++) { const a = id + j * 1.7, r = j ? s * .2 : 0; F.flame(x + Math.cos(a) * r, h, y + Math.sin(a) * r, s * (j ? .6 : 1), id + j * 9, .65, 1); } F.glow(x, h, y, w, .55); if (near(x, y)) { if (rnd() < dt * 2) F.smoke(x, h + s, y, .45 + s * .4); if (rnd() < dt * 3 * s) F.ember(x, h + s * .4, y, .6); } };
  for (const b of S.blds.values()) if (b.built && b.type === 'place' && S.explored[b.y * S.W + b.x] && !G.raining()) { const c = G.center(b); camp(c.x, c.y, G.height(c.x, c.y) + .1, .75, b.id, 4.6); }
  // foyers du soir : un feu et une marmite là où l'on mange
  const hs = new Map(); for (const u of S.movs.values()) if (u.state === 'repas' && u.goT <= 0 && u.fx && G.seen(u)) hs.set(u.target, u); if (!pots) { pots = new T3.InstancedMesh(M.merge([...[0, 1, 2].map(k => P3(new T3.CylinderGeometry(.035, .04, .42, 5), '#5a3a22', [0, .05, 0], [Math.PI / 2, 0, k * 1.05])), ...[0, 1, 2, 3, 4, 5, 6].map(k => P3(new T3.IcosahedronGeometry(.055, 0), '#8a857a', [Math.sin(k * .9) * .24, .04, Math.cos(k * .9) * .24])), P3(new T3.SphereGeometry(.13, 9, 7), '#7a3a20', [0, .3, 0]), P3(new T3.CylinderGeometry(.1, .08, .06, 9), '#5a2a16', [0, .42, 0]), P3(new T3.CylinderGeometry(.085, .085, .01, 9), '#e2c06a', [0, .45, 0])]), mat, 40); pots.frustumCulled = false; pots.castShadow = R.q > 0; scene.add(pots); }
  let np = 0; for (const u of hs.values()) { if (np >= 40) break; const g = G.height(u.fx, u.fy); mtx.makeTranslation(u.fx, g, u.fy); pots.setMatrixAt(np++, mtx); camp(u.fx, u.fy, g + .02, .34, u.target, 2.2); } pots.count = np; pots.instanceMatrix.needsUpdate = true;
  // torches et petites lampes du soir
  if (D.on > .15) for (const l of D.lamps) { const k = Math.min(1, D.on * 1.4); if (l.big) { F.flame(l.x, l.h + .86, l.y, .27 * k, l.id * 3, .6); if (near(l.x, l.y) && rnd() < dt * .8) F.ember(l.x, l.h + .95, l.y, .3); } else F.flame(l.x, l.h + .05, l.y, .12 * k, l.id * 3, .6); }
  // torches tenues à la main
  for (const [id, o] of objs) if (o.sp === 'torche' && o.root.visible) { v3.set(0, -.15, .29); o.tool.localToWorld(v3); F.flame(v3.x, v3.y, v3.z, .24, id, .75); F.glow(v3.x, G.height(v3.x, v3.z), v3.z, 1.7, .4); }
  F.end(dt);
  if (S.br && brN !== S.brN) { brN = S.brN; if (brMesh) scene.remove(brMesh); const L = []; for (let i = 0; i < S.br.length; i++) if (S.br[i]) { const x = i % S.W, y = (i / S.W) | 0, on = (a, b) => G.walk(x + a, y + b), ew = (on(1, 0) ? 1 : 0) + (on(-1, 0) ? 1 : 0) >= (on(0, 1) ? 1 : 0) + (on(0, -1) ? 1 : 0), h = LVL(x, y) + .1; for (let k = 0; k < 6; k++) { const o = -.42 + k * .168, cc = ['#8a6a44', '#7a5a38', '#98764c'][(i + k) % 3], ln = .78 + ((i * 7 + k * 3) % 5) * .03; L.push(P3(new T3.BoxGeometry(ew ? .15 : ln, .04, ew ? ln : .15), cc, [x + .5 + (ew ? o : 0), h, y + .5 + (ew ? 0 : o)])); }
      for (const s of [-1, 1]) { const px = x + .5 + (ew ? 0 : s * .4), py = y + .5 + (ew ? s * .4 : 0); L.push(P3(new T3.CylinderGeometry(.03, .035, .75, 5), '#5a3a22', [px, h - .02, py])); L.push(P3(new T3.BoxGeometry(ew ? 1 : .025, .025, ew ? .025 : 1), '#c9b27a', [px, h + .3, py])); } } if (L.length) { brMesh = new T3.Mesh(M.merge(L), mat); brMesh.castShadow = R.q > 1; brMesh.receiveShadow = R.q > 0; scene.add(brMesh); } } }
R.frame = (dt, ui) => { souple(); R.updateCam(); R.sync(dt, ui); G.F.begin(); G.Sites.frame(siteObjs, dt, R.near); shots(dt); fires(dt); animParts(dt); G.D.light(sun, hemi, scene, R.q); G.D.update(dt, R.cam, R.q); weather(dt); renderer.render(scene, camera); overlay(ui); };
R.minimapBase = () => { const S = G.S, cv = document.createElement('canvas'); cv.width = S.W; cv.height = S.H; const m = cv.getContext('2d');
  for (let y = 0; y < S.H; y++) for (let x = 0; x < S.W; x++) { const t = S.tiles[y * S.W + x], h = G.th(x, y), reg = S.region[y * S.W + x];
    m.fillStyle = t === 1 ? '#2b6c8c' : t === 2 ? (h > 6.2 ? '#e8e8e8' : '#6d6258') : t === 3 ? '#bfa772' : reg ? '#3f6a2a' : '#8e9a52'; if (S.road && S.road[y * S.W + x]) m.fillStyle = S.road[y * S.W + x] === 2 ? '#f0dcae' : '#c9ab74'; m.fillRect(x, y, 1, 1); } return cv; };
R.viewQuad = () => [[0, 0], [W, 0], [W, H], [0, H]].map(([x, y]) => R.ground(x, y) || { x: R.cam.tx, y: R.cam.ty });
}
