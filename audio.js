// ===== Son : tout est synthétisé (aucun fichier). Musique pentatonique, ambiance et bruitages =====
{
let ctx = null, out, mus, sfx, amb, noise, nextNote = 0, bar = 0, phrase = [], water, reg = 'andes', lastMsg = 0, evT = 0; const lastAt = {};
const A = G.A = { music: G.pref.get('music', '1') === '1', fx: G.pref.get('fx', '1') === '1' };
A.start = () => { if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return; try { ctx = new C(); } catch (e) { ctx = null; return; }
    out = ctx.createDynamicsCompressor(); out.connect(ctx.destination); const bus = v => { const g = ctx.createGain(); g.gain.value = v; g.connect(out); return g; }; mus = bus(0); sfx = bus(0); amb = bus(0);
    noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ctx.createBufferSource(); n.buffer = noise; n.loop = true; const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 480; water = ctx.createGain(); water.gain.value = 0; n.connect(f); f.connect(water); water.connect(amb); n.start(); nextNote = ctx.currentTime + 1; }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {}); A.apply(); };
A.apply = () => { if (!ctx) return; const t = ctx.currentTime; mus.gain.setTargetAtTime(A.music ? .32 : 0, t, .3); sfx.gain.setTargetAtTime(A.fx ? .55 : 0, t, .05); amb.gain.setTargetAtTime(A.fx ? .5 : 0, t, .3); G.pref.set('music', A.music ? '1' : '0'); G.pref.set('fx', A.fx ? '1' : '0'); };
A.sleep = v => { if (ctx) (v ? ctx.suspend() : ctx.resume()).catch(() => {}); };
A.state = () => ctx ? ctx.state : 'none';
// briques : une note (oscillateur + enveloppe) et un souffle de bruit filtré
const tone = (bus, f, t, len, vol, type = 'sine', slide = 0, att = .008) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0005, t + len); o.connect(g); g.connect(bus); o.start(t); o.stop(t + len + .03); return o; };
const puff = (bus, f, t, len, vol, q = 1, type = 'bandpass') => { const n = ctx.createBufferSource(), b = ctx.createBiquadFilter(), g = ctx.createGain(); n.buffer = noise; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0005, t + len); n.connect(b); b.connect(g); g.connect(bus); n.start(t, Math.random()); n.stop(t + len + .02); };
const flute = (f, t, len, vol) => { const o = tone(mus, f, t, len, vol, 'triangle', 0, .07), v = ctx.createOscillator(), vg = ctx.createGain(); v.frequency.value = 5; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(f * .009, t + Math.min(.4, len)); v.connect(vg); vg.connect(o.frequency); v.start(t); v.stop(t + len); tone(mus, f * 2, t, len * .7, vol * .12, 'sine', 0, .05); puff(mus, f * 2, t, .12, vol * .3, 3); };
const FX = {
  bois: (t, v) => { puff(sfx, 900, t, .07, .5 * v, 2); tone(sfx, 170, t, .1, .4 * v, 'triangle', .6); },
  pierre: (t, v) => { tone(sfx, 2100, t, .07, .13 * v, 'square', .8); puff(sfx, 3600, t, .05, .35 * v, 3); },
  terre: (t, v) => puff(sfx, 420, t, .12, .35 * v, 1), feuille: (t, v) => puff(sfx, 2600, t, .14, .1 * v, .8),
  marteau: (t, v) => { tone(sfx, 320, t, .06, .3 * v, 'square', .7); puff(sfx, 1400, t, .04, .3 * v, 2); },
  choc: (t, v) => { puff(sfx, 700, t, .09, .6 * v, 1); tone(sfx, 130, t, .12, .45 * v, 'triangle', .5); }, trait: (t, v) => puff(sfx, 1900, t, .16, .22 * v, 4),
  chute: (t, v) => { puff(sfx, 1500, t, .5, .25 * v, 1); tone(sfx, 90, t + .02, .4, .7 * v, 'sine', .5); puff(sfx, 240, t + .02, .35, .8 * v, .8); }, lave: (t, v) => puff(sfx, 3000, t, .3, .12 * v, 1.2),
  feu: (t, v) => { for (let k = 0; k < 4; k++) puff(sfx, 1200 + Math.random() * 1800, t + Math.random() * .4, .05, .16 * v, 3); puff(sfx, 260, t, .5, .22 * v, .7); },
  fluteF: (t, v) => { for (let k = 0; k < 3; k++) tone(sfx, 440 * Math.pow(2, [0, 3, 5, 7, 10][Math.floor(Math.random() * 5)] / 12), t + k * .2, .22, .07 * v, 'sine'); },
  eau: (t, v) => { puff(sfx, 620, t, .25, .22 * v, 1.5); tone(sfx, 520, t + .04, .09, .06 * v, 'sine', 1.6); },
  naissance: t => [523, 659, 784].forEach((f, i) => tone(sfx, f, t + i * .11, .4, .14)), ok: t => [587, 880].forEach((f, i) => tone(sfx, f, t + i * .09, .3, .13)),
  savoir: t => [523, 659, 784, 1047].forEach((f, i) => tone(sfx, f, t + i * .09, .55, .11, 'triangle')), or: t => [1319, 1760].forEach((f, i) => tone(sfx, f, t + i * .06, .22, .08, 'square')),
  alerte: t => { for (const k of [0, .42]) { tone(sfx, 220, t + k, .38, .2, 'sawtooth', 1.02, .05); tone(sfx, 330, t + k, .38, .09, 'sawtooth', 1.02, .05); } }, non: t => tone(sfx, 190, t, .16, .16, 'triangle', .8),
  clic: t => tone(sfx, 660, t, .05, .1, 'triangle', .8), ordre: t => tone(sfx, 440, t, .08, .12, 'triangle', 1.3), poser: (t) => { puff(sfx, 300, t, .16, .5, 1); tone(sfx, 110, t, .16, .35, 'sine', .7); },
  victoire: t => [392, 523, 659, 784, 1047].forEach((f, i) => tone(sfx, f, t + i * .16, .9, .16, 'triangle')), defaite: t => [392, 330, 262, 196].forEach((f, i) => tone(sfx, f, t + i * .25, .9, .16, 'triangle')) };
A.play = (n, v = 1, gap = .05) => { if (!ctx || !A.fx || ctx.state !== 'running') return; const t = ctx.currentTime; if (t - (lastAt[n] || -9) < gap) return; lastAt[n] = t; FX[n](t + .005 + Math.random() * .02, v); };
// musique : gamme pentatonique mineure, flûte sur bourdon et tambour ; plus rythmée en Amazonie, plus tendue en guerre
const SC = [0, 3, 5, 7, 10, 12, 15, 17, 19];
function compose(t) { const am = reg === 'amazonie', war = A.war, beat = war ? .4 : am ? .5 : .62, base = am ? 293.7 : 329.6, len = beat * 8, f = d => base * Math.pow(2, SC[d] / 12);
  if (bar % 4 === 0 || !phrase.length) { phrase = []; let d = 2 + Math.floor(Math.random() * 4), b = 0; while (b < 8) { const l = [1, 1, 1.5, 2, .5][Math.floor(Math.random() * 5)]; if (Math.random() < .8) phrase.push([b, Math.min(l, 8 - b), d]); d = Math.max(0, Math.min(8, d + Math.floor(Math.random() * 5) - 2)); b += l; } }
  if (bar % 8 < 6) for (const [b, l, d] of phrase) flute(f(bar % 4 === 3 ? Math.max(0, d - 1) : d), t + b * beat, l * beat * 1.05, .2);
  if (!am || bar % 2) for (const [m, v] of [[.25, .1], [.375, .05]]) tone(mus, base * m, t, len, v, 'triangle', 0, .5);
  const hits = war ? [0, 1, 2, 3, 4, 5, 6, 6.5, 7] : am ? [0, 1.5, 2, 4, 5.5, 6, 7] : [0, 3, 4, 7]; for (const h of hits) { tone(mus, h % 4 === 0 ? 92 : 124, t + h * beat, .22, h % 4 === 0 ? .4 : .2, 'sine', .6); puff(mus, 260, t + h * beat, .05, .1, 1); }
  for (let k = am ? 0 : 1; k < 8; k += am ? 1 : 2) puff(mus, 5200, t + k * beat + beat / 2, .06, .045, 1, 'highpass');
  bar++; return len; }
// musique de fête : mode clair, mélodie reprise en chœur de flûtes, grosse caisse, tambours, maracas, mains et cris de joie
const MA = [0, 2, 4, 7, 9, 12, 14, 16, 19]; let air = [], fbar = 0;
const theme = d0 => { const L = []; let d = d0, b = 0; while (b < 8) { const l = [.5, .5, 1, 1, 1.5][Math.floor(Math.random() * 5)]; L.push([b, Math.min(l, 8 - b), d]); d = Math.max(1, Math.min(7, d + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)])); b += l; } L[L.length - 1][2] = 0; return L; };
function festive(t) { const am = reg === 'amazonie', beat = am ? .36 : .41, base = am ? 293.7 : 329.6, len = beat * 8, f = d => base * Math.pow(2, MA[d] / 12); if (fbar % 16 === 0) air = [theme(4), theme(6)];
  const M = air[(fbar >> 2) % 2], plein = fbar % 4 > 1; for (const [b, l, d] of M) { flute(f(d), t + b * beat, l * beat * .95, .19); if (plein) flute(f(Math.max(0, d - 2)), t + b * beat + .012, l * beat * .9, .11); }
  for (const h of am ? [0, 1.5, 2, 3, 4, 5.5, 6, 7, 7.5] : [0, 1, 1.5, 2, 3, 3.5, 4, 5, 5.5, 6, 7, 7.5]) { const fort = h % 2 === 0; tone(mus, fort ? 84 : 132, t + h * beat, fort ? .26 : .16, fort ? .5 : .24, 'sine', .55); puff(mus, fort ? 240 : 420, t + h * beat, .05, .13, 1); }
  for (let k = 0; k < 16; k++) puff(mus, 5600, t + k * beat / 2, .045, k % 2 ? .03 : .06, 1, 'highpass');
  if (plein) for (const h of [1, 3, 5, 7]) for (const e of [0, .012, .021]) puff(mus, 1500, t + h * beat + e, .05, .14, 1.4);
  tone(mus, base / 4, t, len, .1, 'triangle', 0, .1); tone(mus, base * .375, t + len / 2, len / 2, .06, 'triangle', 0, .1);
  if (fbar % 4 === 3) for (const k of [0, .05, .11]) tone(mus, 520 + k * 1400, t + 7 * beat + k, .3, .045, 'triangle', 1.5, .04);
  fbar++; return len; }
// changement d'ambiance : l'ancienne musique s'efface, la nouvelle part aussitôt
const swap = t => { const old = mus; old.gain.cancelScheduledValues(t); old.gain.setTargetAtTime(0, t, .15); setTimeout(() => old.disconnect(), 9000); mus = ctx.createGain(); mus.gain.value = 0; mus.connect(out); mus.gain.setTargetAtTime(A.music ? .32 : 0, t + .15, .15); nextNote = t + .3; fbar = 0; };
const bird = t => { const f = 1800 + Math.random() * 1600, n = 2 + Math.floor(Math.random() * 4), up = Math.random() < .5 ? 1.35 : .75; for (let k = 0; k < n; k++) tone(amb, f * (1 + Math.random() * .08), t + k * .15, .1, .05, 'sine', up); };
let seen = new WeakSet(), ambT = 3;
A.reset = r => { reg = r; bar = 0; phrase = []; lastMsg = G.S ? G.S.time : 0; };
A.tick = dt => { if (!ctx || ctx.state !== 'running' || !G.S) return; const S = G.S, R = G.R3, t = ctx.currentTime; A.war = S.time - (S.lastFight ?? -99) < 20;
  const fete = !A.war && ((S.players[0].alive && S.players[0].feast > 0) || G.evIs('solstice')); if (fete !== !!A.fete) { A.fete = fete; swap(t); }
  if (A.music && nextNote < t + .4) nextNote = Math.max(t + .05, nextNote) + (A.fete ? festive : compose)(Math.max(t + .05, nextNote)); if (!A.music) nextNote = t + .2;
  for (const m of S.msgs) if (!seen.has(m)) { seen.add(m); if (S.time - m.time > 1) continue; A.play(/^Naissance/.test(m.t) ? 'naissance' : /[Dd]écouverte|Savoir|découvert/.test(m.t) ? 'savoir' : m.kind === 'alert' ? 'alerte' : m.kind === 'ok' ? 'ok' : m.kind === 'warn' ? 'non' : 'clic', 1, m.kind === 'alert' ? 6 : .4); }
  if (!A.fx) return; if (S.ev && (S.ev.key === 'crue' || S.ev.key === 'nino')) { A.rainT = (A.rainT || 0) - dt; if (A.rainT <= 0) { A.rainT = .5; puff(amb, 2600, t, .9, .1, .4); } } ambT -= dt; if (ambT <= 0) { ambT = (reg === 'amazonie' ? 2 : 5) + Math.random() * 6; bird(t + .05); }
  evT -= dt; if (evT > 0) return; evT = .16; const c = R.cam, vol = Math.max(.12, Math.min(1, 16 / c.dist)), r = Math.min(22, c.dist * .7); let wet = 0;
  for (let j = -6; j <= 6; j += 3) for (let i = -6; i <= 6; i += 3) if (G.sail(Math.floor(c.tx + i), Math.floor(c.ty + j))) wet++; water.gain.setTargetAtTime(Math.min(.1, wet * .012) * vol, t, .5);
  if ((S.fires || []).some(id => { const e = S.ents.get(id); return e && Math.abs(e.x - c.tx) < r && Math.abs(e.y - c.ty) < r; })) A.play('feu', vol, .35);
  const near = []; for (const u of S.movs.values()) if (u.cat === 'u' && Math.abs(u.x - c.tx) < r && Math.abs(u.y - c.ty) < r && G.seen(u)) near.push(u); if (!near.length) return;
  for (let k = 0; k < 2; k++) { const u = near[Math.floor(Math.random() * near.length)], v = vol * (.5 + Math.random() * .4); if (u.swing > 0 && u.state !== 'gather') { S.lastFight = u.state === 'attack' ? S.time : S.lastFight; A.play(G.UNITS[u.type].ranged || u.state === 'hunt' ? 'trait' : 'choc', v, .12); }
    else if (G.isBoat(u)) { if (Math.random() < .25) A.play('eau', v, .5); } else if (u.state === 'loisir' && u.funT > 0 && u.fun < 2) A.play('fluteF', v, .9); else if (u.state === 'mill' && u.working > 0) A.play('terre', v * .5, .3); else if (u.state === 'build' && u.working > 0) A.play('marteau', v * .7, .2);
    else if (u.state === 'gather' && u.working > 0) { const y = u.task && u.task.type; A.play(y === 'arbre' ? 'bois' : y === 'pierre' || y === 'or' ? 'pierre' : y === 'champ' ? 'terre' : y === 'poisson' ? 'eau' : y === 'paillettes' ? 'lave' : 'feuille', v * .6, y === 'poisson' ? .8 : .28); } } };
}
