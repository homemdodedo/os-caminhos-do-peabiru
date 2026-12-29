// ===== Modèles 3D procéduraux : personnages, animaux, nature, bâtiments =====
{
const T3 = THREE, B = G.BUILDINGS;
const M = G.M = {};
const col = new T3.Color();
// une pièce : [géométrie, couleur, position, rotation, échelle]
const P = (g, c, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => ({ g, c, p, r, s });
M.merge = (parts, jitter = 0, kinds) => { const pos = [], nor = [], cl = [], mk = [], ends = []; const m = new T3.Matrix4(), q = new T3.Quaternion(), e = new T3.Euler(), nm = new T3.Matrix3();
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (const pt of parts) { const g = pt.g.index ? pt.g.toNonIndexed() : pt.g.clone(); e.set(...pt.r); q.setFromEuler(e); m.compose(new T3.Vector3(...pt.p), q, new T3.Vector3(...pt.s)); g.applyMatrix4(m);
    const pa = g.attributes.position.array, na = g.attributes.normal.array; col.set(pt.c);
    for (let i = 0; i < pa.length; i += 9) { const j = jitter ? 1 + (rnd() - .5) * jitter : 1; for (let k = 0; k < 3; k++) cl.push(col.r * j, col.g * j, col.b * j); }
    pos.push(...pa); nor.push(...na); if (kinds) { for (let i = 0; i < pa.length; i += 3) mk.push(pt.k || 0); ends.push(pos.length / 3); } }
  const out = new T3.BufferGeometry(); out.setAttribute('position', new T3.Float32BufferAttribute(pos, 3)); out.setAttribute('normal', new T3.Float32BufferAttribute(nor, 3)); out.setAttribute('color', new T3.Float32BufferAttribute(cl, 3)); if (kinds) { out.setAttribute('mk', new T3.Float32BufferAttribute(mk, 1)); out.userData.ends = ends; } out.computeBoundingSphere(); return out; };
const box = (w, h, d) => new T3.BoxGeometry(w, h, d), cyl = (a, b, h, n = 8) => new T3.CylinderGeometry(a, b, h, n), sph = (r, a = 8, b = 6, ...x) => new T3.SphereGeometry(r, a, b, ...x), cone = (r, h, n = 8) => new T3.ConeGeometry(r, h, n), ico = (r, d = 0) => new T3.IcosahedronGeometry(r, d);
const prism = (w, h, d) => { const a = w / 2, l = d / 2, v = [-a, 0, l, a, 0, l, 0, h, l, a, 0, -l, -a, 0, -l, 0, h, -l, a, 0, l, a, 0, -l, 0, h, -l, a, 0, l, 0, h, -l, 0, h, l, -a, 0, -l, -a, 0, l, 0, h, l, -a, 0, -l, 0, h, l, 0, h, -l], g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g; };
M.h = { P, box, cyl, sph, cone, ico, prism };
const shade = (hex, k) => { const c = new T3.Color(hex); if (k > 0) c.lerp(new T3.Color('#ffffff'), k); else c.multiplyScalar(1 + k); return '#' + c.getHexString(); };
M.shade = shade;
M.mat = () => G.R3.q >= 2 ? new T3.MeshStandardMaterial({ vertexColors: true, roughness: .92, metalness: 0, flatShading: true }) : new T3.MeshLambertMaterial({ vertexColors: true });

// ---------- personnages ----------
const SKIN = ['#8d5a3b', '#9a6440', '#7c4e33'], HAIR = '#15100c';
const cache = new Map();
M.person = (type, sex, civ, color) => { const key = [type, sex, civ, color].join('|'); if (cache.has(key)) return cache.get(key);
  const reg = G.CIVS[civ].region, cat = G.UNITS[type].cat, skin = SKIN[(civ.length + type.length) % 3], dark = shade(color, -.35), light = shade(color, .45), cream = '#efe3c6';
  const cp = M.corps(type, sex, civ, color, cat, skin), g = { body: M.merge(cp.body, .04), leg: M.merge(cp.leg), arm: M.merge(cp.arm) };
  // objets tenus (main droite)
  const w = []; const wood = '#6b4a2b';
  const tool = { villageois: null, guerrier: 'massue', chef: 'massue', guecha: 'massue', chachapuma: 'massue', pikillacta: 'lance', lancier: 'lance', frondeur: 'fronde', chanchan: 'fronde', archer: 'arc', arqueiro: 'arc', flecheiro: 'arc', propulseur: 'javelot', cacique: 'sceptre', tacape: 'tacape', pretre: 'baton', guerisseur: 'herbes', caravane: 'baton', eclaireur: 'conque', portefeu: 'pot' }[type];
  if (tool === 'sceptre') w.push(P(cyl(.013, .016, .85, 6), '#5a3418', [0, -.12, .06]), P(ico(.045, 0), '#f2c230', [0, .32, .06]), ...[0, 1, 2, 3].map(k => P(cyl(.018, .018, .02, 6), k % 2 ? '#c0392b' : '#f2c230', [0, .1 + k * .04, .06])), ...[-1, 0, 1].map(k => P(cone(.014, .16, 4), ['#d8352a', '#2a9a5a', '#2a6fc4'][k + 1], [k * .035, .23, .05], [Math.PI, 0, k * .35])));
  if (tool === 'conque') w.push(P(cone(.05, .16, 7), '#e8d8c0', [0, -.28, .08], [1.4, 0, 0]), P(cyl(.006, .006, .2, 3), '#b8322a', [0, -.36, .02]));
  if (tool === 'pot') w.push(P(sph(.07, 8, 6), '#9a4a2a', [0, -.36, .04]), P(cyl(.05, .04, .03, 8), '#3a2414', [0, -.3, .04]), P(ico(.035), '#ff9a2a', [0, -.28, .04]), P(cyl(.004, .004, .14, 3), wood, [0, -.24, .04]));
  if (tool === 'massue') w.push(P(cyl(.012, .015, .3), wood, [0, -.27, .08], [1.4, 0, 0]), P(ico(.04), '#8c8a83', [0, -.29, .23]));
  if (tool === 'lance') w.push(P(cyl(.01, .01, .8), wood, [0, -.24, .1], [1.2, 0, 0]), P(cone(.02, .08, 4), '#b87333', [0, -.08, .45], [1.2, 0, 0]));
  if (tool === 'fronde') w.push(P(cyl(.004, .004, .22), '#d9c9a3', [0, -.33, 0]), P(sph(.025), '#8c8a83', [0, -.44, 0]));
  if (tool === 'arc') w.push(P(new T3.TorusGeometry(.22, .009, 4, 12, Math.PI * .9), wood, [0, -.25, .06], [0, Math.PI / 2, Math.PI * .55]));
  if (tool === 'javelot') w.push(P(cyl(.009, .009, .7), wood, [0, -.22, .05], [1.35, 0, 0]), P(box(.03, .03, .2), '#5a3b22', [0, -.25, .02], [1.35, 0, 0]));
  if (tool === 'tacape') w.push(P(cyl(.014, .014, .3), '#3a2414', [0, -.27, .08], [1.4, 0, 0]), P(box(.1, .02, .16), '#3a2414', [0, -.29, .26], [1.4, 0, 0]), P(cone(.02, .08, 4), '#d63a1e', [0, -.25, .2]));
  if (tool === 'baton') w.push(P(cyl(.012, .012, .7), wood, [0, -.1, .05]), P(sph(.035), cat === 'religieux' && reg === 'amazonie' ? '#a8642c' : '#e8c33a', [0, .26, .05]));
  if (tool === 'herbes') w.push(P(cyl(.01, .03, .12, 5), '#4c8a2e', [0, -.3, .02]));
  g.weapon = w.length ? M.merge(w) : null;
  if (type === 'lancier' || type === 'pikillacta') g.shield = M.merge([P(box(.03, .22, .16), color, [-.06, -.14, .04]), P(box(.032, .05, .12), cream, [-.06, -.14, .04])]);
  cache.set(key, g); return g; };
M.toolGeo = {}; // outils selon la tâche
M.initTools = () => { const wood = '#6b4a2b';
  M.toolGeo.hache = M.merge([P(cyl(.01, .01, .26), wood, [0, -.25, .06], [1.4, 0, 0]), P(box(.02, .07, .06), '#8c8a83', [0, -.26, .19])]);
  M.toolGeo.houe = M.merge([P(cyl(.01, .01, .34), wood, [0, -.25, .08], [1.4, 0, 0]), P(box(.06, .015, .08), '#7a5c3c', [0, -.3, .24])]);
  M.toolGeo.panier = M.merge([P(cyl(.07, .05, .08, 8), '#b08a4a', [0, -.27, .04])]);
  M.toolGeo.pic = M.merge([P(cyl(.01, .01, .28), wood, [0, -.25, .07], [1.4, 0, 0]), P(box(.12, .02, .02), '#77746c', [0, -.27, .2])]);
  M.toolGeo.lance = M.merge([P(cyl(.01, .01, .6), wood, [0, -.22, .08], [1.3, 0, 0]), P(cone(.018, .06, 4), '#555', [0, -.1, .38], [1.3, 0, 0])]);
  M.toolGeo.torche = M.merge([P(cyl(.014, .012, .4), wood, [0, -.26, .1], [1.2, 0, 0]), P(cyl(.035, .022, .1), '#2e2018', [0, -.18, .29], [1.2, 0, 0])]);
  M.toolGeo.jarre = M.merge([P(sph(.08, 8, 6), '#a0522d', [-.1, -.3, .12], [0, 0, 0], [1, 1.15, 1]), P(cyl(.045, .05, .05, 8), '#8a4426', [-.1, -.2, .12]), P(cyl(.04, .04, .012, 8), '#4f97b4', [-.1, -.17, .12])]);
  M.toolGeo.balai = M.merge([P(cyl(.011, .013, .52, 5), wood, [-.06, -.27, .12], [.55, 0, 0]), P(cone(.075, .2, 7), '#c9a24a', [-.06, -.52, -.03], [.55, 0, 0]), P(cyl(.03, .03, .03, 7), '#8a3a26', [-.06, -.43, .02], [.55, 0, 0])]);
  M.toolGeo.flute = M.merge([0, 1, 2, 3, 4].map(k => P(cyl(.009, .009, .1 + k * .02, 5), '#d9b86a', [-.13 + k * .02, -.3, .1 - k * .01], [1.2, 0, 0])));
  M.toolGeo.maraca = M.merge([P(cyl(.008, .008, .16), wood, [0, -.28, .05], [1.2, 0, 0]), P(sph(.05, 7, 5), '#c97a2a', [0, -.26, .15]), P(cone(.015, .1, 3), '#d63a1e', [0, -.2, .17])]);
  M.toolGeo.bol = M.merge([P(cyl(.06, .032, .05, 9), '#8a4a26', [-.08, -.29, .1]), P(cyl(.05, .05, .012, 9), '#e2c06a', [-.08, -.262, .1])]);
  M.toolGeo.pilon = M.merge([P(cyl(.05, .05, .2, 8), '#8c8a83', [-.1, -.3, .1], [0, 0, 1.57])]);
  M.toolGeo.batea = (() => { const g = M.merge([P(cyl(.17, .08, .05, 12), '#7a5232', [0, 0, 0]), P(cyl(.14, .14, .012, 12), '#c9b27a', [0, .022, 0]), ...[0, 1, 2, 3, 4].map(k => P(ico(.013, 0), '#ffd84a', [Math.sin(k * 2.2) * .08, .032, Math.cos(k * 2.2) * .08]))]); g.rotateX(.75); g.translate(-.13, -.32, .1); return g; })();
  M.toolGeo.hache = M.merge([P(cyl(.011, .013, .38, 5), wood, [0, -.25, .1], [1.4, 0, 0]), P(box(.035, .1, .07), '#7d8580', [0, -.27, .27]), P(box(.012, .12, .03), '#a8b0aa', [0, -.31, .29]), P(cyl(.02, .02, .05, 6), '#c9a24a', [0, -.265, .25], [1.4, 0, 0])]);
  M.toolGeo.pic = M.merge([P(cyl(.012, .014, .36, 5), wood, [0, -.25, .1], [1.4, 0, 0]), P(cone(.022, .15, 5), '#6d6a64', [.075, -.28, .27], [0, 0, -1.8]), P(cone(.022, .1, 5), '#6d6a64', [-.05, -.28, .27], [0, 0, 1.8]), P(cyl(.02, .02, .05, 6), '#c9a24a', [0, -.27, .27], [1.4, 0, 0])]);
  const bundle = c => M.merge([P(sph(.09, 6, 4), c, [0, .45, -.13], [0, 0, 0], [1, .9, .8])]);
  const hotte = (fill, bits) => M.merge([P(cyl(.11, .07, .2, 9), '#a57a3c', [0, .45, -.16]), P(cyl(.113, .108, .025, 9), '#6b4a2b', [0, .54, -.16]), P(cyl(.1, .1, .02, 9), fill, [0, .55, -.16]), ...bits, P(box(.15, .018, .012), '#b8322a', [0, .7, .07]), P(box(.012, .02, .2), '#b8322a', [.075, .66, -.03], [.45, 0, 0]), P(box(.012, .02, .2), '#b8322a', [-.075, .66, -.03], [.45, 0, 0])]);
  // bois : une bille portée sur l'épaule ; or et pierre : hotte retenue par un bandeau frontal
  M.carry = { f: bundle('#e0a040'), b: M.merge([P(cyl(.055, .065, .8, 7), '#6b4226', [.1, .6, -.02], [Math.PI / 2, 0, 0]), P(cyl(.045, .045, .81, 7), '#d9b27a', [.1, .6, -.02], [Math.PI / 2, 0, 0]), P(cyl(.012, .016, .1, 4), '#5a3a22', [.15, .66, .16], [0, 0, -.7]), P(cyl(.07, .07, .02, 7), '#c9a24a', [.1, .6, -.22], [Math.PI / 2, 0, 0])]),
    p: hotte('#8c8a83', [0, 1, 2, 3].map(k => P(ico(.05, 0), k % 2 ? '#9c9a92' : '#7f7c74', [Math.sin(k * 1.7) * .05, .59, -.16 + Math.cos(k * 1.7) * .05]))), o: hotte('#7a6340', [0, 1, 2, 3, 4, 5].map(k => P(ico(k ? .026 : .04, 0), k % 3 ? '#f5c518' : '#ffe07a', [Math.sin(k * 1.9) * .06, .575, -.16 + Math.cos(k * 1.9) * .06]))),
    // production des artisans : étoffes roulées, ou céramiques peintes
    gt: M.merge([['#c23a2a', '#f2e6c8', 0], ['#2a6f8a', '#f2c230', .11], ['#e0a526', '#7a2a1c', .055]].flatMap(([c, d, x], i) => { const y = i === 2 ? .57 : .48, X = x - .055; return [P(cyl(.052, .052, .34, 9), c, [X, y, -.17], [0, 0, Math.PI / 2]), ...[-.11, 0, .11].map(k => P(cyl(.055, .055, .03, 9), d, [X + k, y, -.17], [0, 0, Math.PI / 2]))]; })),
    gc: hotte('#a8834e', [0, 1, 2].flatMap(k => { const x = Math.sin(k * 2.1) * .065, z = -.16 + Math.cos(k * 2.1) * .065; return [P(new T3.SphereGeometry(.052, 8, 6), ['#b4532a', '#d8c39a', '#8a3a20'][k], [x, .6, z]), P(cyl(.036, .026, .035, 8), '#f2e6c8', [x, .652, z])]; })) }; };

// ---------- animaux ----------
M.llama = color => { const k = 'llama|' + color; if (cache.has(k)) return cache.get(k); const c = '#efe6d4', parts = [];
  [[-.07, .15], [.07, .15], [-.07, -.15], [.07, -.15]].forEach(([x, z]) => parts.push(P(box(.045, .3, .045), shade(c, -.15), [x, .15, z])));
  parts.push(P(box(.2, .17, .44), c, [0, .38, 0]), P(box(.09, .34, .09), c, [0, .62, .2]), P(box(.09, .09, .15), c, [0, .8, .26]), P(cone(.02, .08, 4), c, [-.03, .88, .22]), P(cone(.02, .08, 4), c, [.03, .88, .22]));
  parts.push(P(box(.27, .12, .2), color, [0, .45, -.03]), P(box(.03, .04, .03), '#d63a1e', [0, .72, .24]));
  const g = M.merge(parts, .05); cache.set(k, g); return g; };

// ---------- nature (instanciée) ----------
M.nature = () => { const n = {}, q = G.R3.q;
  n.lucuma = M.merge([P(ico(.22, 0), '#3f6b2e', [0, .24, 0]), P(ico(.16, 0), '#4a7a34', [.14, .18, .06]), ...[0, 1, 2, 3, 4].map(k => P(sph(.035, 5, 4), '#e8a33a', [Math.sin(k * 2) * .18, .2 + (k % 3) * .07, Math.cos(k * 2) * .18]))], .08);
  n.acai = M.merge([P(cyl(.02, .03, .6, 5), '#7a6248', [0, .3, 0]), ...[0, 1, 2, 3, 4].map(k => P(box(.05, .01, .35), '#3b7a2e', [Math.sin(k * 1.26) * .14, .6, Math.cos(k * 1.26) * .14], [.6, k * 1.26, 0])), P(sph(.07, 6, 4), '#4a1f4a', [0, .5, .05])], .08);
  n.pierre = M.merge([P(ico(.32, 0), '#9b9890', [0, .15, 0], [.3, .5, 0], [1, .7, 1]), P(ico(.2, 0), '#adaaa2', [.22, .1, .15], [0, 1, 0]), P(box(.18, .12, .14), '#c9c6bd', [-.18, .06, .12], [0, .4, 0])], .1);
  n.or = M.merge([P(ico(.32, 0), '#8d7a5a', [0, .15, 0], [.3, .5, 0], [1, .7, 1]), P(ico(.2, 0), '#7a6a4c', [.22, .1, .15]), ...[0, 1, 2, 3].map(k => P(ico(.05, 0), '#f5c518', [Math.sin(k * 1.7) * .24, .2 + k * .03, Math.cos(k * 1.7) * .22]))], .08);
  n.carcasse = M.merge([P(sph(.16, 8, 6), '#7a4a30', [0, .08, 0], [0, 0, 0], [1, .5, 1.4]), P(sph(.06), '#e8d8c8', [0, .12, .18])]);
  const dalle = [], tr = G.rng(5); for (let k = 0; k < 5; k++) dalle.push(P(box(.3 + tr() * .16, .05, .24 + tr() * .14), M.shade('#a49b8a', (tr() - .5) * .3), [((k % 2) - .5) * .5 + (tr() - .5) * .1, .035, (Math.floor(k / 2) - 1) * .36], [0, (tr() - .5) * .5, 0])); n.dalle = M.merge(dalle, .1);
  const terre = []; for (let k = 0; k < 3; k++) terre.push(P(cyl(.24 + tr() * .08, .27 + tr() * .06, .03, 7), M.shade('#a07a4a', (tr() - .5) * .22), [(tr() - .5) * .3, .012, -.34 + k * .34], [0, tr() * 3, 0], [1.15, 1, .8]));
  for (const sd of [-1, 1]) for (let k = 0; k < 5; k++) { const x = sd * (1.0 + tr() * .3), z = -.45 + k * .22 + (tr() - .5) * .1; for (let b = 0; b < 3; b++) terre.push(P(cone(.025, .16 + tr() * .16, 3), M.shade('#6f9a38', (tr() - .5) * .4), [x + (b - 1) * .05, .07, z], [(tr() - .5) * .5, 0, (b - 1) * -.35])); if (k % 2) terre.push(P(ico(.045 + tr() * .03, 0), '#8f8678', [x - sd * .12, .02, z])); } n.terre = M.merge(terre, .1);
  n.borne = M.merge([P(ico(.16, 0), '#8d8578', [0, .08, 0], [0, 0, 0], [1.2, .7, 1.2]), P(ico(.12, 0), '#a39a8a', [.01, .22, 0], [0, 1, 0], [1.1, .7, 1]), P(ico(.09, 0), '#8d8578', [0, .33, .01]), P(ico(.06, 0), '#b8ae9c', [0, .42, 0]), P(box(.02, .1, .02), '#b8322a', [0, .47, 0])], .1);
  n.souche = M.merge([P(cyl(.085, .12, .2, 8), '#5a3a22', [0, .09, 0]), P(cyl(.08, .08, .012, 8), '#d9b27a', [0, .196, 0]), P(cyl(.045, .045, .014, 8), '#b88a52', [0, .198, 0]), P(cyl(.02, .02, .016, 6), '#d9b27a', [0, .199, 0]), P(box(.07, .1, .015), '#e0bd88', [.05, .2, .03], [.2, .6, .3]), ...[0, 1, 2, 3].map(k => P(cone(.04, .18, 4), '#4e321e', [Math.sin(k * 1.6) * .13, .02, Math.cos(k * 1.6) * .13], [Math.cos(k * 1.6) * 1.3, 0, -Math.sin(k * 1.6) * 1.3])), ...[0, 1, 2, 3, 4, 5].map(k => P(box(.05, .008, .03), k % 2 ? '#e0bd88' : '#c99a5e', [Math.sin(k * 2.3) * .28, .015, Math.cos(k * 1.9) * .26], [0, k, .1]))], .08);
  Object.assign(n, G.D.trees(q)); n.paillettes = M.merge([P(cyl(.42, .5, .06, 11), '#cdb27a', [0, .02, 0]), P(cyl(.26, .3, .03, 9), '#b89a62', [.05, .06, .03]), P(ico(.09, 0), '#8f8a80', [-.28, .07, .12]), P(ico(.06, 0), '#a39c90', [-.2, .06, .24]), ...[...Array(12).keys()].map(k => P(ico(.014 + (k % 3) * .005, 0), k % 4 ? '#f5c518' : '#fff0a0', [Math.sin(k * 2.4) * (.06 + k * .024), .08, Math.cos(k * 2.4) * (.06 + k * .024)]))], .06);
  return n; };
M.stumpGeo = () => { if (!cache.has('stump')) cache.set('stump', M.nature().souche); return cache.get('stump'); };
// arbre abattu, de moins en moins gros à mesure qu'on le débite
M.felled = (kind, stage) => { const k = 'fell' + kind + stage; if (cache.has(k)) return cache.get(k); const parts = [], add = (...a) => parts.push(P(...a)), rnd = G.rng(17 + stage * 7), K0 = { 'queñua': ['#7a4026', '#4b6b34'], molle: ['#6b5238', '#8aa552'], cactus: ['#6f8a50', '#7a9a58'], palm: ['#8a7258', '#4a8a36'], embauba: ['#b0a898', '#6f9a4a'], fougere: ['#4a3424', '#5a9a3e'], araucaria: ['#5e4a3a', '#2f5a36'], ipe: ['#6a5a4c', '#f0c020'] }[kind] || ['#6a5240', '#2f6a35'], bark = K0[0], leaf = K0[1], L = [1.25, .95, .5][stage], r = kind === 'palm' || kind === 'embauba' || kind === 'fougere' ? .055 : .085;
  add(cyl(r * .8, r, L, 7), bark, [0, r, .12 + L / 2], [Math.PI / 2, 0, 0]); for (const z of [.115, .125 + L]) add(cyl(r * .78, r * .78, .02, 7), '#d9b27a', [0, r, z], [Math.PI / 2, 0, 0]);
  if (stage < 2) for (let b = 0; b < 4; b++) add(cyl(.012, .022, .24, 4), bark, [(b % 2 ? 1 : -1) * .09, r + .06, .4 + b * .17], [.5, 0, (b % 2 ? -1 : 1) * .9]);
  if (stage === 0) for (let b = 0; b < 7; b++) kind === 'palm' || kind === 'fougere' ? add(box(.07, .015, .5), leaf, [Math.sin(b * .9) * .2, .12, 1.45 + Math.cos(b * .9) * .18], [.2, b * .9, 0]) : add(ico(.16 + rnd() * .1, 0), M.shade(leaf, (rnd() - .5) * .3), [(rnd() - .5) * .5, .14 + rnd() * .1, 1.2 + rnd() * .35], [0, 0, 0], [1, .65, 1]);
  else { for (let b = 0; b < 1 + stage * 2; b++) { const x = .32 + (b % 2) * .15, z = .3 + Math.floor(b / 2) * .02; add(cyl(.06, .06, .34, 7), bark, [x, .06 + Math.floor(b / 2) * .11, z], [Math.PI / 2, 0, 0]); add(cyl(.05, .05, .345, 7), '#d9b27a', [x, .06 + Math.floor(b / 2) * .11, z], [Math.PI / 2, 0, 0]); } for (let b = 0; b < 5; b++) add(ico(.06 + rnd() * .04, 0), M.shade(leaf, -.1), [-.3 + rnd() * .15, .03, .5 + rnd() * .7], [0, 0, 0], [1.3, .4, 1]); }
  for (let b = 0; b < 12; b++) add(box(.05, .008, .03), b % 2 ? '#e0bd88' : '#c99a5e', [(rnd() - .5) * .7, .012, rnd() * .7], [0, rnd() * 3, (rnd() - .5) * .3]);
  const g = M.merge(parts, .08); cache.set(k, g); return g; };
// chantier d'extraction : échelle, étais, déblais, paniers de minerai ; il s'agrandit quand le filon s'épuise
M.mine = (type, stage, vari) => { const k = 'mine' + type + stage + vari; if (cache.has(k)) return cache.get(k); const parts = [], add = (...a) => parts.push(P(...a)), rnd = G.rng(31 + vari * 13), or = type === 'or', wood = '#6b4a2b', sd = vari % 2 ? 1 : -1;
  add(cyl(.62, .72, .04, 11), or ? '#6e5636' : '#8a8478', [0, .0, 0]); for (let b = 0; b < 5 + stage * 4; b++) { const a = rnd() * 6.28, d = .42 + rnd() * .28; add(ico(.04 + rnd() * .05, 0), M.shade(or ? '#8d7a5a' : '#a5a298', (rnd() - .5) * .35), [Math.cos(a) * d, .04, Math.sin(a) * d]); }
  add(cone(.17 + stage * .05, .16 + stage * .07, 8), or ? '#7d6442' : '#98948a', [-.5 * sd, .07 + stage * .03, .34]); if (or) for (let b = 0; b < 4; b++) add(ico(.016, 0), '#ffd84a', [-.5 * sd + (rnd() - .5) * .2, .12 + stage * .03, .34 + .1 + rnd() * .04]);
  // panier de minerai et masse
  const bx = .5 * sd; add(cyl(.12, .085, .15, 9), '#a57a3c', [bx, .09, .4]); add(cyl(.122, .118, .02, 9), '#6b4a2b', [bx, .16, .4]); for (let b = 0; b < 5; b++) add(ico(.035, 0), or ? (b % 2 ? '#f5c518' : '#c9a24a') : '#b5b2a8', [bx + Math.sin(b * 1.3) * .06, .18, .4 + Math.cos(b * 1.3) * .06]);
  add(cyl(.011, .011, .34, 4), wood, [bx - .2 * sd, .04, .52], [1.5, .6, 0]); add(ico(.05, 0), '#6d6a64', [bx - .29 * sd, .05, .65]);
  if (stage > 0) { const h = .55; for (const x of [-.09, .09]) add(cyl(.014, .014, h, 4), wood, [x + .1 * sd, h * .42, .42], [-.35, 0, 0]); for (let b = 0; b < 4; b++) add(cyl(.01, .01, .2, 4), '#8a6238', [.1 * sd, .08 + b * .12, .5 - b * .045], [0, 0, Math.PI / 2]); }
  if (stage > 1) { for (const x of [-.34, .34]) add(cyl(.028, .032, .62, 5), wood, [x, .3, -.32], [0, 0, x * .25]); add(cyl(.028, .028, .84, 5), wood, [0, .6, -.32], [0, 0, Math.PI / 2]); add(box(.5, .42, .06), '#1a120c', [0, .24, -.34]); if (or) for (let b = 0; b < 3; b++) add(box(.02, .16, .02), '#f5c518', [-.14 + b * .13, .26, -.3], [0, 0, .5 - b * .4]); }
  if (stage > 2) { add(cyl(.012, .012, .8, 4), wood, [.62 * sd, .4, -.1]); add(cyl(.012, .012, .8, 4), wood, [.62 * sd, .4, .3]); add(box(.42, .012, .55), or ? '#b8322a' : '#c9a24a', [.44 * sd, .74, .1], [0, 0, -.25 * sd]); if (or) { add(cyl(.1, .06, .12, 9), '#8a4a2a', [-.2 * sd, .07, .62]); add(ico(.05, 0), '#ff9a3a', [-.2 * sd, .15, .62]); add(box(.05, .03, .1), '#f5c518', [-.02, .02, .68]); add(box(.05, .03, .1), '#ffe07a', [.05, .02, .66], [0, .5, 0]); } }
  const g = M.merge(parts, .08); cache.set(k, g); return g; };
// réserves visibles autour des dépôts : billes de bois, blocs, jarres d'or
M.stock = (s, b, p, o) => { const k = ['stock', s, b, p, o].join(); if (cache.has(k)) return cache.get(k); const parts = [], add = (...a) => parts.push(P(...a)), h = s / 2 + .2;
  if (b) for (let i = 0; i < b * 3; i++) { const lv = i < 5 ? 0 : i < 9 ? 1 : 2, q = lv === 0 ? i : lv === 1 ? i - 5 : i - 9, x = -s * .28 + (q - (4 - lv) / 2 + .0) * .15, y = .075 + lv * .13; add(cyl(.072, .072, .62, 7), i % 3 ? '#6b4226' : '#7a5230', [x, y, h], [Math.PI / 2, 0, 0]); add(cyl(.06, .06, .63, 7), '#d9b27a', [x, y, h], [Math.PI / 2, 0, 0]); }
  if (b) for (const x of [-s * .28 - .4, -s * .28 + .4]) add(cyl(.02, .025, .4, 4), '#5a3a22', [x, .2, h]);
  for (let i = 0; i < p * 2; i++) add(box(.2, .13, .16), M.shade('#b0aca0', (i % 3 - 1) * .08), [h, .07 + Math.floor(i / 4) * .135, -s * .3 + (i % 4) * .19], [0, (i % 3 - 1) * .08, 0]);
  for (let i = 0; i < o; i++) { const x = s * .16 + (i % 3) * .24, z = h + Math.floor(i / 3) * .22 - .08; add(cyl(.09, .065, .14, 9), '#a0522d', [x, .07, z]); add(cyl(.082, .082, .02, 9), '#e0a526', [x, .145, z]); for (let g = 0; g < 4; g++) add(ico(.026, 0), g % 2 ? '#ffe07a' : '#f5c518', [x + Math.sin(g * 1.6) * .045, .165, z + Math.cos(g * 1.6) * .045]); }
  const g = parts.length ? M.merge(parts, .06) : null; cache.set(k, g); return g; };

// ---------- bâtiments ----------
// ---------- merveilles naturelles et vestiges ----------
M.site = s => { const parts = [], add = (...a) => parts.push(P(...a)), rnd = G.rng(7 + s.x * 131 + s.y);
  if (s.kind === 'ruin') { const st = s.reg ? '#7a6a52' : '#9a907e';
    for (let k = 0; k < 5; k++) { const a = rnd() * 6.28, r = .2 + rnd() * .35, h = .15 + rnd() * .5; add(box(.16, h, .16), shade(st, (rnd() - .5) * .3), [Math.cos(a) * r, h / 2, Math.sin(a) * r], [rnd() * .3, rnd(), rnd() * .3]); }
    add(box(.6, .05, .14), st, [0, .03, .1], [0, .4, .08]); add(sph(.09, 6, 4), '#a0522d', [.25, .06, -.2], [0, 0, 0], [1, .7, 1]); add(sph(.07, 6, 4), '#b8683a', [-.25, .04, .22], [.8, 0, 0], [1, .6, 1]);
    if (s.reg) for (let k = 0; k < 4; k++) add(ico(.12 + rnd() * .1), shade('#3f6a2e', (rnd() - .5) * .3), [(rnd() - .5) * .8, .1, (rnd() - .5) * .8]);
    add(cyl(.012, .012, .7, 4), '#6b4a2b', [.35, .35, .3]); add(box(.02, .14, .2), '#e0a526', [.35, .62, .4]);
    return M.merge(parts, .06); }
  if (s.kind === 'etape') { const st = '#9a907e', wd = '#6b4a2b', th = '#c9a24a';
    if (s.reg) { add(box(1.5, .1, 1.1), '#8a6a44', [-.1, .05, -.25]); for (const [x, z] of [[-.75, -.7], [.55, -.7], [-.75, .2], [.55, .2]]) add(cyl(.035, .04, 1, 6), wd, [x, .55, z]); add(prism(1.6, .55, 1.25), th, [-.1, 1.02, -.25]); add(box(.8, .02, .35), '#b8322a', [-.1, .42, -.45]); }
    else { add(box(1.6, .14, 1.2), st, [-.1, .07, -.25]); add(box(1.3, .6, .12), M.shade(st, .1), [-.1, .44, -.75]); for (const x of [-.7, .5]) add(box(.12, .6, .95), M.shade(st, -.05), [x, .44, -.3]); add(prism(1.55, .5, 1.2), th, [-.1, .74, -.28]); add(box(.3, .4, .03), '#2a1d14', [-.1, .34, -.68]); }
    for (let k = 0; k < 3; k++) { add(sph(.1, 7, 5), k % 2 ? '#a0522d' : '#b8683a', [-.5 + k * .24, .22, -.5]); add(cyl(.045, .06, .06, 7), '#a0522d', [-.5 + k * .24, .33, -.5]); }
    add(cyl(.2, .22, .05, 9), '#5a5148', [.55, .03, .62]); for (let k = 0; k < 6; k++) add(ico(.05, 0), '#77706a', [.55 + Math.sin(k) * .18, .05, .62 + Math.cos(k) * .18]); add(cone(.08, .2, 5), '#ff8a2a', [.55, .14, .62]); add(cone(.04, .13, 5), '#ffd84a', [.57, .13, .64]);
    for (let k = 0; k < 4; k++) add(cyl(.035, .035, .4, 5), wd, [-.75 + (k % 2) * .09, .04 + Math.floor(k / 2) * .07, .55], [Math.PI / 2, 0, .2]);
    add(cyl(.035, .045, 2.3, 6), wd, [.85, 1.15, .1]); add(sph(.06, 7, 5), '#e8c33a', [.85, 2.33, .1]); for (let k = 0; k < 3; k++) add(cyl(.05, .05, .06, 6), k % 2 ? '#efe3c6' : '#b8322a', [.85, .5 + k * .2, .1]); return M.merge(parts, .06); }
  switch (s.key) {
    case 'titicaca': for (let k = 0; k < 40; k++) { const a = rnd() * 6.28, r = .3 + rnd() * 1.2, h = .4 + rnd() * .5; add(cyl(.012, .02, h, 3), rnd() < .5 ? '#9aa84a' : '#c4b45a', [Math.cos(a) * r, h / 2, Math.sin(a) * r], [(rnd() - .5) * .3, 0, (rnd() - .5) * .3]); }
      add(cyl(.12, .06, 1.3, 8), '#d8b860', [.3, .14, -.6], [0, 0, Math.PI / 2], [1, 1, 1.6]); add(cone(.08, .3, 6), '#d8b860', [1, .28, -.6], [0, 0, -1.2]);
      add(box(.9, .9, .2), '#8d8378', [-.3, .45, .4]); add(box(.4, .5, .22), '#3a2e24', [-.3, .25, .42]); add(box(1, .14, .24), '#9d9388', [-.3, .95, .4]); add(sph(.1, 8, 6), '#f1c40f', [-.3, 1.15, .45]); break;
    case 'apu': G.D.pic(add, -.15, -.15, 1.75, 4, 1.3, .5); G.D.pic(add, .95, .55, 1.05, 2.3, 4.1, .62); G.D.pic(add, -1, .7, .8, 1.35, 2.2, .85);
      for (let k = 0; k < 6; k++) add(box(.06, .24, .06), '#8d8378', [-1.2 + k * .14, .12, 1.3]); add(box(.3, .06, .3), '#e0a526', [-.8, .26, 1.3]); break;
    case 'tepui': add(cyl(1.25, 1.5, 3, 9), '#8a5a3c', [0, 1.5, 0], [0, .3, 0]); add(cyl(1.28, 1.25, .25, 9), '#3f7a2e', [0, 3.08, 0], [0, .3, 0]);
      for (let k = 0; k < 8; k++) { const a = rnd() * 6.28; add(ico(.25), '#2f6a2a', [Math.cos(a) * .8, 3.35, Math.sin(a) * .8]); } add(box(.18, 2.9, .05), '#dff2ff', [.3, 1.5, 1.42], [-.1, 0, 0]); add(sph(.4, 8, 5), '#e8f4ff', [.3, .1, 1.6], [0, 0, 0], [1.4, .4, 1]); break;
    case 'chutes': for (let k = 0; k < 7; k++) { const a = -1.3 + k * .43; add(box(.5, 1.2, .5), '#5a4a3a', [Math.sin(a) * 1.3, .6, -Math.cos(a) * 1.3 + .4], [0, -a, 0]); add(box(.28, 1.1, .05), k % 2 ? '#e6f4ff' : '#cfe8f6', [Math.sin(a) * 1.05, .58, -Math.cos(a) * 1.05 + .4], [0, -a, 0]); add(ico(.3), '#2f6a2a', [Math.sin(a) * 1.35, 1.35, -Math.cos(a) * 1.35 + .4]); }
      add(cyl(1.1, 1.1, .04, 14), '#3f86a8', [0, .03, .5]); for (let k = 0; k < 5; k++) add(sph(.3, 7, 5), '#f4fbff', [(rnd() - .5) * 1.4, .25, .2 + rnd() * .4], [0, 0, 0], [1.3, .6, 1]); break;
    case 'samauma': add(cyl(.32, .5, 4.2, 10), '#8f8270', [0, 2.1, 0]); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; add(box(.08, .9, .9), '#857864', [Math.cos(a) * .45, .45, Math.sin(a) * .45], [0, -a, 0]); }
      for (let k = 0; k < 9; k++) { const a = rnd() * 6.28, r = rnd() * 1.4; add(ico(.9 + rnd() * .4, 1), shade('#3a6a2c', (rnd() - .5) * .25), [Math.cos(a) * r, 4.3 + rnd() * .6, Math.sin(a) * r], [0, 0, 0], [1, .55, 1]); }
      for (let k = 0; k < 4; k++) add(cyl(.05, .06, 1.6, 4), '#8f8270', [0, 3.6, 0], [0, k * 1.57, 1]); break; }
  return M.merge(parts, .05); };
// Feuille : lame pliée (deux ou trois segments) qui part de la tige et retombe
const blade = (len, w, droop, seg = 2) => { const v = [], n = []; let y = 0, z = 0, a = .9; const pts = [[0, 0, w * .55]]; for (let k = 1; k <= seg; k++) { const l = len / seg; y += Math.sin(a) * l; z += Math.cos(a) * l; a -= droop; pts.push([y, z, k === seg ? .002 : w]); }
  for (let k = 0; k < seg; k++) { const [y0, z0, w0] = pts[k], [y1, z1, w1] = pts[k + 1], A = [-w0, y0, z0], Bq = [w0, y0, z0], C = [-w1, y1, z1], D = [w1, y1, z1], t = (p, q, r) => v.push(...p, ...q, ...r); t(A, C, Bq); t(Bq, C, D); t(A, Bq, C); t(Bq, D, C); }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g; };
// Cultures : sillons, plants feuillus, fleurs, épis, herbes folles ; trois dispositions par peuple, détail selon la qualité graphique
M.crops = (civ, stage, vari = 0, q = 1) => { const reg = G.CIVS[civ].region, parts = [], add = (...a) => parts.push(P(...a)), rnd = G.rng(91 + vari * 37 + civ.length * 5), vr = k => (rnd() - .5) * k, gr = .22 + stage * .78, ripe = stage > .9;
  const corn = ['#4c7a26', '#5a8a2e', '#6a9434', '#45702a'], pick = a => a[Math.floor(rnd() * a.length)], n = q ? 6 : 5;
  const maize = (x, z) => { const h = (.2 + stage * .62) * (1 + vr(.22)), lv = q > 1 ? 8 : q ? 6 : 4, tilt = vr(.12); add(cyl(.009, .017, h, 4), ripe ? '#8a9440' : '#5a8a2e', [x, .06 + h / 2, z], [tilt, 0, vr(.1)]);
    for (let k = 0; k < lv; k++) add(blade(.36 * gr * (1.1 - k / lv * .4), .034 * (.55 + gr * .45), .95 + rnd() * .35, q ? 3 : 2), ripe && k < 2 ? '#a89a4a' : pick(corn), [x, .06 + h * (.14 + k / lv * .74), z], [0, k * 2.4 + rnd() * .7, 0]);
    if (stage >= .7) for (let k = 0; k < 3; k++) add(blade(.13, .006, .35), '#d9c07a', [x, .05 + h, z], [-.35, k * 2.1 + rnd(), 0]);
    if (ripe) { const a = rnd() * 6.28; add(cyl(.02, .026, .12, 6), pick(['#e8c33a', '#e8c33a', '#8a2f3a', '#d98a2e', '#efe3c6']), [x + Math.sin(a) * .035, .08 + h * .55, z + Math.cos(a) * .035], [.35 * Math.cos(a), 0, -.35 * Math.sin(a)]); add(blade(.11, .018, .3), '#9aa84a', [x, .05 + h * .48, z], [0, a, 0]); } };
  const potato = (x, z) => { const r = .06 + gr * .09; for (let k = 0; k < (q ? 6 : 4); k++) add(blade(r * 1.7, .042 * (.5 + gr * .5), .85, 2), pick(['#3f6b2e', '#4a7a34', '#557f3a']), [x, .1, z], [0, k * 1.05 + rnd() * .5, 0]); if (stage >= .5) for (let k = 0; k < 2; k++) add(ico(.017, 0), pick(['#e8dcf4', '#b48ad6']), [x + vr(.14), .16 + gr * .05, z + vr(.14)]); if (ripe) for (let k = 0; k < 2; k++) add(ico(.03, 0), pick(['#b88a5a', '#7a4a5a', '#c9a060']), [x + vr(.2), .1, z + vr(.16)]); };
  const quinoa = (x, z) => { const h = (.16 + stage * .44) * (1 + vr(.2)); add(cyl(.008, .012, h, 4), '#7a8a3a', [x, .06 + h / 2, z]); for (let k = 0; k < (q ? 5 : 3); k++) add(blade(.17 * gr, .036, .7), pick(corn), [x, .07 + h * (.2 + k * .13), z], [0, k * 2.2, 0]); if (stage >= .5) add(cone(.032 + .02 * stage, .1 + stage * .1, 5), pick(['#b8322a', '#d9822e', '#c94a5a', '#e0b84a']), [x, .08 + h + .04, z], [vr(.2), 0, vr(.2)]); };
  const bean = (x, z) => { for (let k = 0; k < (q ? 4 : 2); k++) add(blade(.12 * gr + .03, .04, .7), '#3f7a2e', [x + vr(.05), .1 + k * .09 * gr, z + vr(.05)], [0, k * 1.9, 0]); if (stage >= .5) add(ico(.014, 0), '#d63a4a', [x + .03, .1 + .2 * gr, z]); };
  const squash = (x, z) => { for (let k = 0; k < (q ? 5 : 3); k++) { const a = k * 1.3 + rnd(), r = .07 + rnd() * .16 * gr; add(cone(.1 * gr + .015, .02, 7), pick(['#3a6a2a', '#4f8434']), [x + Math.sin(a) * r, .13 + rnd() * .04, z + Math.cos(a) * r], [vr(.5), rnd() * 3, Math.PI + vr(.5)]); } if (stage >= .5) add(cone(.03, .04, 5), '#f0b020', [x + .06, .15, z], [Math.PI, 0, 0]); if (ripe) add(sph(.065, 7, 5), pick(['#d9822e', '#c9a24a', '#5a7a3a']), [x + .08, .11, z - .05], [0, 0, 0], [1.1, .75, 1]); };
  const manioc = (x, z) => { const h = (.14 + stage * .36) * (1 + vr(.22)), b = q > 1 ? 9 : q ? 7 : 5; add(cyl(.007, .012, h, 4), '#8a5a3a', [x, .06 + h / 2, z], [vr(.12), 0, vr(.12)]);
    for (let k = 0; k < b; k++) { const a = k * 2.4 + rnd() * .5, r = .13 * gr, y = .06 + h * (.35 + k / b * .65); if (q) add(cyl(.004, .005, r, 3), '#b0553a', [x + Math.sin(a) * r * .5, y + r * .2, z + Math.cos(a) * r * .5], [Math.PI / 2 - .4, a, 0]);
      for (let f = -2; f <= 2; f++) if (q || f % 2 === 0) add(blade(.17 * gr, .03 * (.5 + gr * .5), .5, 1), pick(['#2f6a2a', '#3f7a2e', '#4a8a36']), [x + Math.sin(a) * r, y + r * .38, z + Math.cos(a) * r], [.55, a + f * .55, 0]); }
    if (ripe) for (let k = 0; k < 3; k++) add(cone(.022, .13, 5), '#8a5a3a', [x + Math.sin(k * 2.1) * .05, .07, z + Math.cos(k * 2.1) * .05], [1.9, k * 2.1, 0]); };
  const pine = (x, z) => { for (let k = 0; k < (q ? 9 : 6); k++) add(blade(.23 * gr, .024, .45), pick(['#5a8a5a', '#6a9a5a', '#4a7a4a']), [x, .07, z], [0, k * .7, 0]); if (stage >= .7) { add(sph(.045, 6, 5), ripe ? '#e09a2e' : '#8a8a3a', [x, .17, z], [0, 0, 0], [1, 1.35, 1]); for (let k = 0; k < 4; k++) add(blade(.07, .01, .2, 1), '#4a7a3a', [x, .22, z], [0, k * 1.57, 0]); } };
  for (let r = 0; r < 4; r++) { const z = -.72 + r * .48;
    for (let k = 0; k < 5; k++) add(box(.37, .05 + rnd() * .025, .2), pick(['#5f4128', '#6b4a2e', '#583a24']), [-.74 + k * .37, .05, z + vr(.03)], [0, vr(.12), vr(.05)]);
    for (let k = 0; k < n; k++) { const x = -.76 + k * 1.52 / (n - 1) + vr(.06), zz = z + vr(.07);
      if (reg === 'andes') { const t = vari === 0 ? (r === 3 ? 'p' : 'm') : vari === 1 ? (r < 2 ? 'm' : 'q') : (r % 2 ? 'p' : 'm'); if (t === 'm') { maize(x, zz); if (k % 2 && q) bean(x + .06, zz); } else if (t === 'q') { quinoa(x, zz); if (q) quinoa(x + .1, zz + .05); } else potato(x, zz); }
      else if (vari === 2 && r === 3) { if (k % 2 === 0) squash(x, zz); } else if (vari === 1 && r === 0) { if (k % 2 === 0 || q > 1) pine(x, zz); } else if (vari === 0 && r === 2) maize(x, zz); else if (k % 2 === r % 2 || q > 1 || k % 3 === 0) manioc(x, zz); }
    // herbes et feuilles mortes entre les sillons
    if (r < 3) for (let k = 0; k < (q ? 5 : 2); k++) { const x = vr(1.6), zz = z + .24 + vr(.08); if (rnd() < .6) for (let b = 0; b < 3; b++) add(blade(.08, .007, .5, 1), pick(['#7a9a4a', '#5f8a3a']), [x, .04, zz], [0, b * 2.1 + rnd(), 0]); else add(box(.07, .006, .025), pick(['#b09a50', '#8a6a3a']), [x, .06, zz], [0, rnd() * 3, vr(.3)]); } }
  // petits objets au bord du champ
  if (stage > 0) { const a = [.86, -.86][vari % 2]; if (vari === 1) { add(cyl(.015, .015, .5, 4), '#6b4a2b', [a, .28, .86]); add(cyl(.012, .012, .34, 4), '#6b4a2b', [a, .42, .86], [0, 0, Math.PI / 2]); add(box(.18, .2, .05), '#b8322a', [a, .34, .86]); add(sph(.05, 6, 5), '#c9a24a', [a, .57, .86]); }
    else if (vari === 2) { add(cyl(.08, .06, .11, 8), '#a57a3c', [a, .09, .84]); if (ripe) add(ico(.07, 0), reg === 'andes' ? '#e8c33a' : '#8a5a3a', [a, .15, .84], [0, 0, 0], [1, .5, 1]); }
    else { add(cyl(.01, .01, .55, 4), '#6b4a2b', [a, .14, .82], [1.25, .4, 0]); add(box(.08, .02, .1), '#8c8a83', [a + .1, .06, .58]); } }
  return M.merge(parts, .1); };
// ---------- bateaux et poissons ----------
M.bowGeo = () => { const k = 'bowgeo'; if (cache.has(k)) return cache.get(k); const g = M.merge([P(new T3.TorusGeometry(.2, .012, 5, 14, 2.4), '#6b4226', [0, 0, -.06], [0, Math.PI / 2, 0], [1, 1, 1])]); g.rotateX(Math.PI / 2); cache.set(k, g); return g; };
M.boat = (type, reg, color) => { const k = ['boat', type, reg, color].join('|'); if (cache.has(k)) return cache.get(k); const parts = [], add = (...a) => parts.push(P(...a)), big = type === 'pirogue', L = big ? 2.1 : 1.35, w = big ? .3 : .22;
  if (reg === 'andes') { // balsa de totora : faisceaux de joncs liés, proue et poupe relevées
    for (const s of [-1, 1]) { add(cyl(w * .5, w * .5, L * .7, 7), '#cfb25a', [s * w * .5, .06, 0], [Math.PI / 2, 0, 0]); add(cyl(w * .3, w * .3, L * .72, 6), '#e0c878', [s * w * .95, .17, 0], [Math.PI / 2, 0, 0]);
      for (const e of [-1, 1]) add(cone(w * .5, L * .28, 7), '#c4a54e', [s * w * .28, .16, e * L * .46], [e * (Math.PI / 2 - .55), 0, 0]); }
    for (let i = -2; i <= 2; i++) add(cyl(w * 1.04, w * 1.04, .025, 9), '#8a6a34', [0, .08, i * L * .15], [Math.PI / 2, 0, 0], [1, 1, .62]);
    for (const e of big ? [-1, 1] : [1]) add(sph(.05, 6, 5), color, [0, .36, e * L * .58]);
    if (big) { add(cyl(.018, .022, 1.1, 5), '#6b4a2b', [0, .65, .2]); add(box(.62, .62, .02), '#d9c48a', [0, .82, .22]); add(box(.63, .08, .025), color, [0, .82, .22]); add(box(.63, .03, .025), color, [0, .62, .22]); } }
  else { // pirogue creusée dans un tronc
    add(cyl(w * .62, w * .62, L * .74, 8, 1), '#6b4428', [0, .1, 0], [Math.PI / 2, 0, 0], [1, 1, .8]); add(box(w * .92, .05, L * .7), '#3a2414', [0, .19, 0]);
    for (const e of [-1, 1]) add(cone(w * .62, L * .22, 8), '#6b4428', [0, .12, e * L * .47], [e * (Math.PI / 2 - .2), 0, 0], [1, 1, .8]);
    for (const s of [-1, 1]) { add(box(.03, .07, L * .74), '#7d5232', [s * w * .52, .21, 0]); for (let i = -3; i <= 3; i++) add(box(.008, .035, .1), i % 2 ? color : '#efe3c6', [s * w * .64, .16, i * L * .1]); }
    for (let i = -1; i <= 1; i++) add(box(w, .02, .07), '#8a6238', [0, .23, i * L * .24]);
    if (big) { for (let i = 0; i < 4; i++) add(cone(.02, .18, 4), ['#d63a1e', '#f2c230', '#1f6fb2', color][i], [0, .32, L * .5 + i * .015], [.3, 0, (i - 1.5) * .5]); for (let i = 0; i < 2; i++) add(cyl(.07, .06, .1, 7), '#a57a3c', [(i - .5) * .12, .26, -L * .3]); } }
  if (!big) { add(cyl(.08, .065, .1, 8), '#a57a3c', [0, .26, .28]); add(sph(.075, 7, 4), '#d8d0b8', [0, .24, -.42], [0, 0, 0], [1.1, .4, 1]); }
  const g = M.merge(parts, .08); cache.set(k, g); return g; };
M.paddle = () => { if (!cache.has('paddle')) cache.set('paddle', M.merge([P(cyl(.01, .01, .62, 5), '#7a5230', [0, -.3, .1], [.25, 0, 0]), P(box(.09, .18, .015), '#8a6238', [0, -.66, .01], [.25, 0, 0])])); return cache.get('paddle'); };
M.fish = () => { if (!cache.has('fish')) cache.set('fish', M.merge([P(sph(.07, 6, 4), '#a9bcc4', [0, 0, 0], [0, 0, 0], [.5, .75, 1.7]), P(cone(.05, .08, 4), '#7f969f', [0, 0, -.14], [Math.PI / 2, 0, 0], [.35, 1, 1]), P(box(.01, .05, .07), '#7f969f', [0, .05, 0])], .1)); return cache.get('fish'); };
}
