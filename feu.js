// ===== Feu, fumée, braises, étincelles et torches : petits panneaux animés tournés vers la caméra =====
{
const T3 = THREE, F = G.F = { glows: [] }, NF = 420, NP = 260;
const NOISE = `float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + vec2(1., 1.)), f.x), f.y); }
float fb(vec2 p){ return n2(p) * .6 + n2(p * 2.1 + 7.) * .28 + n2(p * 4.3 + 3.) * .12; }`;
const quad = n => { const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); const a = {}; for (const [k, s] of [['iPos', 3], ['iPar', 4]]) { a[k] = new T3.InstancedBufferAttribute(new Float32Array(n * s), s).setUsage(T3.DynamicDrawUsage); g.setAttribute(k, a[k]); } g.instanceCount = 0; return { g, a }; };
const premul = { transparent: true, depthWrite: false, blending: T3.CustomBlending, blendEquation: T3.AddEquation, blendSrc: T3.OneFactor, blendDst: T3.OneMinusSrcAlphaFactor, blendSrcAlpha: T3.OneFactor, blendDstAlpha: T3.OneMinusSrcAlphaFactor };
let fl = null, pf = null, nf = 0, P = [], pi = 0, U = null, burnt = null, patches = [], lowQ = false;
F.init = (scene, q) => { lowQ = !q; for (const m of [fl, pf, burnt]) if (m) { scene.remove(m.mesh); m.mesh.geometry.dispose(); m.mesh.material.dispose(); } U = { uT: { value: 0 }, uWd: { value: 1 }, uAmb: G.D.U.uAmb }; patches = []; P = Array.from({ length: NP }, () => ({ t: 0 }));
  // iPar : taille, graine, vigueur (0 à 1), largeur
  const f = quad(NF), fm = new T3.ShaderMaterial(Object.assign({ uniforms: U, vertexShader: `attribute vec3 iPos; attribute vec4 iPar; uniform float uT; uniform float uWd; varying vec2 vU; varying vec2 vS;
void main(){ vU = vec2(position.x * 2., position.y); vS = iPar.yz; vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = normalize(mix(vec3(0., 1., 0.), vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]), .45));
 float s = iPar.x, sway = (sin(uT * 2.3 + iPar.y) * .07 + .09 * uWd) * position.y * position.y; vec3 p = iPos + r * (position.x * s * iPar.w + sway * s) + u * (position.y - .1) * s * 1.55; p += normalize(cameraPosition - iPos) * .12 * min(1., s * 2.); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform float uT; varying vec2 vU; varying vec2 vS; ${NOISE}
void main(){ float y = vU.y, t = uT * (1.25 + fract(vS.x * 3.7) * .5); float n = fb(vec2(vU.x * 1.5 + vS.x * 3.1, y * 1.9 - t * 1.7)), n3 = fb(vec2(vU.x * 3.2 - vS.x, y * 3.4 - t * 2.9));
 float x = vU.x + (n - .5) * (.25 + y * 1.25); float w = .74 * sqrt(smoothstep(-.02, .2, y)) * pow(max(0., 1. - y), .72) + .001;
 float v = (1. - abs(x) / w) * 1.05 + (n3 - .5) * .95 - y * .3 + (vS.y - .6) * .25; if (v < .03 || y > .99) discard;
 vec3 c = mix(vec3(.62, .07, .01), vec3(1., .33, .03), smoothstep(.03, .3, v)); c = mix(c, vec3(1., .69, .16), smoothstep(.25, .62, v)); c = mix(c, vec3(1., .95, .68), smoothstep(.6, 1.05, v) * (1. - y));
 float a = smoothstep(.03, .22, v); gl_FragColor = vec4(c * a, a * mix(.88, .55, y)); }` }, premul)); fl = { mesh: new T3.Mesh(f.g, fm), a: f.a };
  // iPar : taille, graine, opacité, genre (0 fumée, 1 vapeur, 2 braise)
  const g = quad(NP), pm = new T3.ShaderMaterial(Object.assign({ uniforms: U, vertexShader: `attribute vec3 iPos; attribute vec4 iPar; varying vec2 vU; varying vec3 vS;
void main(){ vU = vec2(position.x * 2., position.y * 2. - 1.); vS = iPar.yzw; vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vec3 p = iPos + (r * position.x + u * (position.y - .5)) * iPar.x; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fragmentShader: `uniform float uT; uniform float uAmb; varying vec2 vU; varying vec3 vS; ${NOISE}
void main(){ float d = length(vU); if (d > 1.) discard; if (vS.z > 1.5) { float a = pow(1. - d, 2.) * vS.y; gl_FragColor = vec4(mix(vec3(1., .38, .06), vec3(1., .92, .6), a) * a * 1.5, 0.); return; }
 float n = fb(vU * 1.7 + vS.x * 5. + uT * .12), a = smoothstep(1., .25, d + (n - .5) * .9) * vS.y; vec3 c = (vS.z > .5 ? vec3(.86, .9, .92) : mix(vec3(.17, .155, .145), vec3(.47, .44, .41), n * .9 + vU.y * .22)) * uAmb; gl_FragColor = vec4(c * a, a); }` }, premul)); pf = { mesh: new T3.Mesh(g.g, pm), a: g.a };
  const bg = new T3.CircleGeometry(1, 12).rotateX(-Math.PI / 2); burnt = { mesh: new T3.InstancedMesh(bg, new T3.MeshBasicMaterial({ color: '#120c08', transparent: true, opacity: .55, depthWrite: false }), 40) };
  burnt.mesh.count = 0; pf.mesh.renderOrder = 5; fl.mesh.renderOrder = 4; burnt.mesh.renderOrder = 1; for (const m of [fl, pf, burnt]) { m.mesh.frustumCulled = false; scene.add(m.mesh); } };
// une flamme : position, taille, graine, vigueur, largeur
F.flame = (x, h, y, s, seed, k = .7, w = 1) => { if (nf >= NF) return; const i = nf++; fl.a.iPos.setXYZ(i, x, h, y); fl.a.iPar.setXYZW(i, s, seed % 97, k, w); };
F.glow = (x, h, y, r, k) => { if (F.glows.length < 60) F.glows.push([x, h, y, r, k]); };
const add = (o, l) => { const p = P[pi]; pi = (pi + 1) % NP; Object.assign(p, o); p.t = p.l = l; };
const R = Math.random, r1 = () => R() - .5;
// k : grosseur de la fumée
F.smoke = (x, h, y, k = 1, steam = 0) => { if (lowQ && R() < .5) return; add({ x: x + r1() * .12, h, y: y + r1() * .12, vx: r1() * .1, vh: (.42 + R() * .3) * (steam ? 1.3 : 1), vy: r1() * .1, s: .2 * k, g: (.36 + R() * .2) * k, a: (steam ? .55 : .34 + .12 * Math.min(2, k)), kind: steam ? 1 : 0, seed: R() * 50 }, (steam ? 1.1 : 2.3 + R() * 1.1)); };
F.ember = (x, h, y, k = 1) => add({ x, h, y, vx: r1() * .7 * k, vh: .8 + R() * 1.1, vy: r1() * .7 * k, s: .05 + R() * .05, g: 0, a: 1, kind: 2, seed: R() * 50 }, .6 + R() * .8);
F.spark = (x, h, y, n) => { for (let i = 0; i < n; i++) { const a = R() * 6.283, v = .8 + R() * 1.6; add({ x, h, y, vx: Math.cos(a) * v, vh: .6 + R() * 1.7, vy: Math.sin(a) * v, s: .06 + R() * .06, g: 0, a: 1, kind: 2, fall: 4, seed: R() * 50 }, .35 + R() * .45); } };
// résine enflammée répandue au sol, qui laisse une trace noire
F.patch = (x, y, life = 4) => { if (patches.length >= 40) patches.shift(); patches.push({ x, y, t: 0, life, v: R() * 90 }); };
F.begin = () => { nf = 0; F.glows.length = 0; };
F.end = dt => { const S = G.S, wd = G.raining() ? 1.8 : 1; U.uT.value = (performance.now() / 1000) % 1000; U.uWd.value = wd; let nb = 0;
  for (const p of patches) { p.t += dt; if (p.t > p.life + 9) { p.dead = 1; continue; } if (!S.visible[Math.floor(p.y) * S.W + Math.floor(p.x)]) continue; const h = G.height(p.x, p.y), k = Math.max(0, 1 - p.t / p.life);
    if (k > 0) { for (let i = 0; i < 5; i++) { const a = p.v + i * 1.257, r = i ? .2 : 0; F.flame(p.x + Math.cos(a) * r, h, p.y + Math.sin(a) * r, (.24 + (i ? .05 : .18)) * (.35 + .65 * k), p.v + i * 5, .5 + k * .3, 1.1); } F.glow(p.x, h, p.y, 1.8, .5 * k); if (R() < dt * 5) F.smoke(p.x, h + .35, p.y, .7); if (R() < dt * 5) F.ember(p.x, h + .2, p.y); }
    const s = Math.min(.42, .15 + p.t * 1.5) * Math.min(1, (p.life + 9 - p.t) / 3); F.m.makeScale(s, 1, s * .85); F.m.setPosition(p.x, h + .035, p.y); burnt.mesh.setMatrixAt(nb++, F.m); }
  patches = patches.filter(p => !p.dead); burnt.mesh.count = nb; burnt.mesh.instanceMatrix.needsUpdate = true;
  fl.mesh.geometry.instanceCount = nf; fl.mesh.visible = nf > 0; fl.a.iPos.needsUpdate = fl.a.iPar.needsUpdate = true;
  let n = 0; for (const p of P) { if (p.t <= 0) continue; p.t -= dt; const q = 1 - p.t / p.l; if (p.fall) p.vh -= p.fall * dt; const w = p.kind === 2 ? .15 : .3 * q; p.x += (p.vx + w * wd) * dt; p.h += p.vh * dt; p.y += (p.vy - w * .3 * wd) * dt; p.s += p.g * dt; pf.a.iPos.setXYZ(n, p.x, p.h, p.y); pf.a.iPar.setXYZW(n, p.s * (p.kind === 2 ? 2 : 1), p.seed, p.a * (p.kind === 2 ? Math.min(1, p.t * 4) * (.65 + .35 * Math.sin(p.t * 30 + p.seed)) : Math.min(1, q * 7) * Math.pow(1 - Math.min(1, q), .8)), p.kind); n++; }
  pf.mesh.geometry.instanceCount = n; pf.mesh.visible = n > 0; pf.a.iPos.needsUpdate = pf.a.iPar.needsUpdate = true; };
F.m = new T3.Matrix4(); F.stats = () => ({ nf, patches: patches.length });
}
