// ===== Interface : accueil, commandes souris/clavier/tactile, panneaux, diplomatie =====
{
const $ = id => document.getElementById(id), B = G.BUILDINGS, U = G.UNITS, T = G.TECHS, R = G.R3;
const cv = $('game'), ovc = $('ov2d'), mini = $('mini');
const ui = G.ui = { sel: new Set(), place: null, mouse: null, drag: null, ping: null, groups: {}, speed: 1, paused: true, keys: {}, mode: null };
const opt = { civ: 'tiwanaku', diff: 1, ais: 2, speed: 1, q: 1, auto: 0, posture: 0, victory: 0, ev: 1, tuto: G.pref.get('tuto', '1') === '1' ? 1 : 0 };
const POST_KEYS = ['defensive', 'agressive', 'commerciale'], VIC_KEYS = ['toutes', 'militaire', 'economique', 'territoriale'];
const DPR = Math.min(2, window.devicePixelRatio || 1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let started = false, miniBase = null;

// ---------- icônes 2D ----------
function icon(cvs, kind, type, color, sex, region) { const c = cvs.getContext('2d'), w = cvs.width, h = cvs.height; c.clearRect(0, 0, w, h);
  c.fillStyle = '#3b2c22'; c.fillRect(0, 0, w, h);
  if (kind === 'u' && U[type].boat) { const an = region === 'andes', big = type === 'pirogue'; c.fillStyle = '#2b6c8c'; c.fillRect(0, h * .66, w, h * .34); c.fillStyle = an ? '#d9bb66' : '#7d5232'; c.beginPath(); c.moveTo(w * .08, h * (an ? .42 : .52)); c.quadraticCurveTo(w * .5, h * 1.02, w * .92, h * (an ? .42 : .52)); c.quadraticCurveTo(w * .5, h * .74, w * .08, h * (an ? .42 : .52)); c.fill();
    c.fillStyle = color; for (const x of big ? [.32, .5, .68] : [.42]) { c.fillRect(w * (x - .05), h * .42, w * .1, h * .24); c.fillStyle = '#9a6440'; c.beginPath(); c.arc(w * x, h * .36, w * .06, 0, 7); c.fill(); c.fillStyle = color; }
    c.strokeStyle = '#efe3c6'; c.lineWidth = w * .03; c.beginPath(); if (big) { c.moveTo(w * .8, h * .3); c.lineTo(w * .74, h * .86); } else { c.moveTo(w * .5, h * .42); c.lineTo(w * .82, h * .22); c.lineTo(w * .82, h * .72); } c.stroke(); return; }
  if (kind === 'u') { const cat = U[type].cat, skin = '#9a6440';
    c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(w / 2, h * .9, w * .25, h * .05, 0, 0, 7); c.fill();
    c.fillStyle = sex === 'f' ? M_shade(color, -.3) : color; c.beginPath(); if (sex === 'f') { c.moveTo(w * .36, h * .4); c.lineTo(w * .64, h * .4); c.lineTo(w * .72, h * .88); c.lineTo(w * .28, h * .88); } else { c.moveTo(w * .34, h * .4); c.lineTo(w * .66, h * .4); c.lineTo(w * .64, h * .72); c.lineTo(w * .36, h * .72); } c.fill();
    if (sex !== 'f') { c.fillStyle = skin; c.fillRect(w * .4, h * .72, w * .07, h * .16); c.fillRect(w * .53, h * .72, w * .07, h * .16); }
    c.fillStyle = '#efe3c6'; c.fillRect(w * .36, h * .52, w * .28, h * .04);
    c.fillStyle = skin; c.beginPath(); c.arc(w / 2, h * .3, w * .12, 0, 7); c.fill(); c.fillStyle = '#15100c'; c.beginPath(); c.arc(w / 2, h * .27, w * .12, Math.PI, 0); c.fill();
    if (sex === 'f') c.fillRect(w * .37, h * .27, w * .05, h * .25);
    const acc = { soldat: '#c8c4bb', religieux: '#e8c33a', sante: '#6dbf5a', commerce: '#d9a05a', travailleur: '#a57a4a' }[cat]; c.strokeStyle = acc; c.lineWidth = w * .05;
    c.beginPath(); if (cat === 'soldat') { c.moveTo(w * .7, h * .75); c.lineTo(w * .82, h * .25); } else if (cat === 'religieux') { c.moveTo(w * .75, h * .88); c.lineTo(w * .75, h * .2); } else if (cat === 'sante') { c.moveTo(w * .78, h * .2); c.lineTo(w * .78, h * .4); c.moveTo(w * .68, h * .3); c.lineTo(w * .88, h * .3); } else { c.moveTo(w * .68, h * .8); c.lineTo(w * .82, h * .45); } c.stroke();
    if (U[type].unique) { c.fillStyle = '#f2c230'; c.beginPath(); c.arc(w * .2, h * .2, w * .07, 0, 7); c.fill(); } }
  else if (kind === 'b') { const andes = region === 'andes', st = andes ? '#a89f90' : '#7a5532', th = '#c9a24a';
    c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(w * .12, h * .82, w * .8, h * .06);
    if (type === 'embarcadere') { c.fillStyle = '#2b6c8c'; c.fillRect(0, h * .6, w, h * .4); c.fillStyle = '#8a6a44'; c.fillRect(w * .1, h * .52, w * .8, h * .09); for (const x of [.16, .48, .78]) c.fillRect(w * x, h * .52, w * .06, h * .34); c.fillStyle = th; c.beginPath(); c.moveTo(w * .16, h * .32); c.lineTo(w * .38, h * .12); c.lineTo(w * .6, h * .32); c.fill(); c.fillRect(w * .22, h * .3, w * .03, h * .22); c.fillRect(w * .5, h * .3, w * .03, h * .22); c.fillStyle = color; c.fillRect(w * .74, h * .18, w * .14, h * .1); c.fillRect(w * .72, h * .18, w * .03, h * .34); }
    else if (type === 'champ') { for (let k = 0; k < 4; k++) { c.fillStyle = '#6b4a2e'; c.fillRect(w * .12, h * (.3 + k * .14), w * .76, h * .08); c.fillStyle = '#5a9a2e'; for (let j = 0; j < 6; j++) c.fillRect(w * (.16 + j * .12), h * (.24 + k * .14), w * .03, h * .08); } }
    else if (type === 'place') { c.fillStyle = andes ? '#b8ae9c' : '#a5794a'; c.beginPath(); c.ellipse(w / 2, h * .66, w * .4, h * .2, 0, 0, 7); c.fill(); c.fillStyle = color; for (const x of [.16, .8]) c.fillRect(w * x, h * .3, w * .05, h * .36); c.fillStyle = '#ff8a1e'; c.beginPath(); c.moveTo(w * .4, h * .7); c.quadraticCurveTo(w * .42, h * .45, w * .5, h * .3); c.quadraticCurveTo(w * .6, h * .48, w * .6, h * .7); c.fill(); c.fillStyle = '#ffe27a'; c.beginPath(); c.arc(w * .5, h * .64, w * .06, 0, 7); c.fill(); }
    else if (type === 'temple' || type === 'monument') { for (let k = 0; k < 4; k++) { c.fillStyle = k % 2 ? st : '#c9bfae'; c.fillRect(w * (.12 + k * .08), h * (.78 - k * .14), w * (.76 - k * .16), h * .14); } c.fillStyle = color; c.fillRect(w * .44, h * .2, w * .12, h * .1); }
    else if (type === 'tour') { c.fillStyle = st; c.fillRect(w * .35, h * .2, w * .3, h * .65); c.fillStyle = color; c.fillRect(w * .48, h * .06, w * .14, h * .1); }
    else if (type === 'porte') { c.fillStyle = st; for (const x of [.18, .7]) c.fillRect(w * x, h * .2, w * .12, h * .65); c.fillRect(w * .14, h * .18, w * .72, h * .09); c.fillStyle = '#a87a48'; c.fillRect(w * .31, h * .32, w * .185, h * .53); c.fillRect(w * .51, h * .32, w * .185, h * .53); c.fillStyle = color; for (const x of [.28, .46, .64]) c.fillRect(w * x, h * .195, w * .07, h * .06); }
    else if (type === 'palissade') { c.fillStyle = st; for (let k = 0; k < 5; k++) { c.fillRect(w * (.14 + k * .15), h * .4, w * .1, h * .45); } }
    else if (!andes || type === 'grenier' || type === 'soins') { c.fillStyle = th; c.beginPath(); c.ellipse(w / 2, h * .82, w * .38, h * .5, 0, Math.PI, 0); c.fill(); c.fillStyle = '#2a1d14'; c.fillRect(w * .45, h * .62, w * .1, h * .2); c.fillStyle = color; c.fillRect(w * .15, h * .82, w * .7, h * .05); }
    else { c.fillStyle = st; c.fillRect(w * .18, h * .5, w * .64, h * .35); c.fillStyle = th; c.beginPath(); c.moveTo(w * .12, h * .52); c.lineTo(w / 2, h * .18); c.lineTo(w * .88, h * .52); c.fill(); c.fillStyle = '#2a1d14'; c.fillRect(w * .45, h * .65, w * .1, h * .2); c.fillStyle = color; c.fillRect(w * .18, h * .82, w * .64, h * .05); }
    if (type === 'moulin') { c.fillStyle = '#8c8a83'; c.beginPath(); c.arc(w * .74, h * .72, w * .15, 0, 7); c.fill(); c.fillStyle = '#f6ecd2'; c.beginPath(); c.arc(w * .74, h * .72, w * .06, 0, 7); c.fill(); c.beginPath(); c.moveTo(w * .1, h * .86); c.lineTo(w * .24, h * .66); c.lineTo(w * .38, h * .86); c.fill(); }
    if (type === 'marche') { c.fillStyle = '#f1c40f'; c.beginPath(); c.arc(w * .78, h * .3, w * .1, 0, 7); c.fill(); }
    if (type === 'caserne') { c.strokeStyle = '#ddd'; c.lineWidth = 3; c.beginPath(); c.moveTo(w * .75, h * .15); c.lineTo(w * .9, h * .45); c.stroke(); }
    if (type === 'savoirs') { for (let k = 0; k < 5; k++) { c.fillStyle = ['#b8322a', '#e0a526', '#efe3c6', '#2f6f8f', '#7bc96f'][k]; c.fillRect(w * (.2 + k * .13), h * .08, w * .04, h * .28); } }
    if (type === 'soins') { c.fillStyle = '#6dbf5a'; c.fillRect(w * .72, h * .12, w * .06, h * .2); c.fillRect(w * .65, h * .19, w * .2, h * .06); } }
  else if (kind === 'up') { c.fillStyle = { T: '#8a5a20', P: '#2f6f5a', C: '#7a3428' }[type]; c.beginPath(); c.roundRect(w * .16, h * .1, w * .68, h * .62, w * .1); c.fill(); c.fillStyle = c.strokeStyle = '#f3e6c8'; c.lineWidth = w * .045;
    if (type === 'T') { c.beginPath(); c.arc(w * .5, h * .41, w * .13, 0, 7); c.stroke(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.moveTo(w * .5 + Math.cos(a) * w * .15, h * .41 + Math.sin(a) * w * .15); c.lineTo(w * .5 + Math.cos(a) * w * .22, h * .41 + Math.sin(a) * w * .22); c.stroke(); } }
    else if (type === 'P') { c.beginPath(); c.arc(w * .5, h * .28, w * .09, 0, 7); c.fill(); c.beginPath(); c.moveTo(w * .32, h * .64); c.quadraticCurveTo(w * .34, h * .4, w * .5, h * .4); c.quadraticCurveTo(w * .66, h * .4, w * .68, h * .64); c.fill(); }
    else { c.beginPath(); c.moveTo(w * .28, h * .42); c.lineTo(w * .5, h * .2); c.lineTo(w * .72, h * .42); c.fill(); c.fillRect(w * .34, h * .42, w * .32, h * .21); c.fillStyle = '#7a3428'; c.fillRect(w * .46, h * .5, w * .08, h * .13); } }
  else { c.fillStyle = color; c.beginPath(); c.arc(w / 2, h / 2, w * .32, 0, 7); c.fill(); c.fillStyle = '#f3e6c8'; c.font = `800 ${w * .32}px Alegreya, serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(type, w / 2, h / 2 + 1); } }
const M_shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.round(Math.max(0, Math.min(255, k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };

// ---------- accueil ----------
function buildStart() { const reg = r => Object.entries(G.CIVS).filter(([, C]) => C.region === r).map(([k, C]) => `<button class="civ${k === opt.civ ? ' on' : ''}" data-civ="${k}" style="--c:${C.color}">
    <div class="band">${G.emblem(k, 88)}</div><h2>${C.name}</h2><div class="where">${C.where}</div><p class="motif">${G.EMBLEMS[k]}</p><p><span class="k">Bonus :</span> ${C.bonus}</p><p><span class="k">Unité unique :</span> ${U[C.unique].name}</p><p class="hist">${C.histoire}</p></button>`).join('');
  $('civsA').innerHTML = reg('andes'); $('civsB').innerHTML = reg('amazonie');
  document.querySelectorAll('.civ').forEach(b => b.onclick = () => { opt.civ = b.dataset.civ; document.querySelectorAll('.civ').forEach(x => x.classList.toggle('on', x === b)); });
  for (const id of ['diff', 'ais', 'speed', 'q', 'auto', 'posture', 'victory', 'ev', 'tuto']) { const box = $(id === 'tuto' ? 'tutoOpt' : id); box.querySelectorAll('button').forEach(b => { b.classList.toggle('on', +b.dataset.v === opt[id]); b.onclick = () => { opt[id] = +b.dataset.v; box.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); }; }); }
  $('tipday').textContent = 'Le savais-tu ? ' + G.TIPS[Math.floor(Math.random() * G.TIPS.length)]; }
buildStart();
$('go').onclick = () => { G.A.start(); $('start').hidden = true; startGame(); };
$('cont').onclick = () => { G.A.start(); if (!G.loadSave()) { $('contInfo').textContent = 'Cette sauvegarde est illisible. Commence une nouvelle partie.'; G.clearSave(); $('cont').disabled = true; return; } $('start').hidden = true; startGame(true); };
const ago = m => m < 1 ? 'à l’instant' : m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.floor(m / 60)} h` : `il y a ${Math.floor(m / 1440)} j`;
function drawCont() { const s = G.saved(); $('contBox').hidden = !(s && G.CIVS[s.civ]); $('cont').disabled = false; if (s && G.CIVS[s.civ]) $('contInfo').textContent = `${G.CIVS[s.civ].name}, ${Math.floor(s.time / 60)} min de jeu, sauvegardée ${ago(Math.floor((Date.now() - s.at) / 60000))}. Une nouvelle partie la remplacera.`; }
drawCont();
const saveNow = () => { if (!started || !G.S || G.S.over) return false; const ok = G.save(); saveT = 0; return ok; }; let saveT = 0;
$('bSave').onclick = () => { $('saveMsg').textContent = saveNow() ? 'Partie sauvegardée dans ce navigateur.' : 'Ce navigateur refuse la sauvegarde.'; };
$('menu').onclick = () => { if (!saveNow()) { $('saveMsg').textContent = 'Ce navigateur refuse la sauvegarde : la partie reste ouverte.'; return; } $('pause').hidden = true; G.Tuto.i = -1; $('tuto').hidden = true; $('start').hidden = false; drawCont(); };
addEventListener('visibilitychange', () => { const h = document.visibilityState === 'hidden'; if (h) saveNow(); G.A.sleep(h); }); addEventListener('pagehide', saveNow);
const langUI = () => document.querySelectorAll('[data-lang]').forEach(b => { b.classList.toggle('on', b.dataset.lang === G.lang); b.setAttribute('aria-pressed', b.dataset.lang === G.lang); });
G.startLang(); langUI(); document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { G.setLang(b.dataset.lang); langUI(); lastSig = ''; });
const sndUI = () => { $('sMus').textContent = 'Musique : ' + (G.A.music ? 'oui' : 'non'); $('sFx').textContent = 'Bruitages : ' + (G.A.fx ? 'oui' : 'non'); $('sMus').classList.toggle('on', G.A.music); $('sFx').classList.toggle('on', G.A.fx); };
const nuitUI = () => { $('sNuit').textContent = 'Jour et nuit : ' + (G.D.cycle ? 'oui' : 'non'); $('sNuit').classList.toggle('on', G.D.cycle); }; G.D.cycle = G.pref.get('nuit', '1') === '1'; nuitUI(); $('sNuit').onclick = () => { G.D.cycle = !G.D.cycle; G.pref.set('nuit', G.D.cycle ? '1' : '0'); nuitUI(); };
$('sMus').onclick = () => { G.A.music = !G.A.music; G.A.start(); sndUI(); }; $('sFx').onclick = () => { G.A.fx = !G.A.fx; G.A.start(); sndUI(); }; sndUI();
const toggleSound = () => { const on = !(G.A.music || G.A.fx); G.A.music = G.A.fx = on; G.A.start(); sndUI(); G.msg(on ? 'Son activé.' : 'Son coupé (touche M).', 'info'); };
// petit écran : panneaux compacts, menu repliable
const small = () => document.body.classList.toggle('sm', innerWidth <= 820 || innerHeight <= 480); small(); addEventListener('resize', small);
$('bMenu').onclick = () => { const o = $('tools').classList.toggle('open'); $('bMenu').setAttribute('aria-expanded', o); };
$('tools').addEventListener('click', e => { if (e.target.closest('.tbtn') && document.body.classList.contains('sm')) $('tools').classList.remove('open'); });
$('bBox').onclick = () => { ui.boxMode = !ui.boxMode; $('bBox').classList.toggle('on', ui.boxMode); if (ui.boxMode) G.msg('Trace un cadre autour des personnages à sélectionner.', 'info'); };
$('bDesel').onclick = () => { if (ui.place || ui.mode) { ui.place = null; ui.mode = null; ui.wallStart = null; } else ui.sel.clear(); lastSig = ''; };
$('again').onclick = () => { $('end').hidden = true; $('start').hidden = false; buildStart(); drawCont(); };
$('stay').onclick = () => { G.stayOn(); $('end').hidden = true; ui.endShown = false; ui.paused = false; ui.sel.clear(); lastSig = ''; saveT = 0; $('diplo').hidden = true; G.msg(G.S.players[0].alive ? 'La partie continue sans vainqueur : toute la carte est visible et ton village se gère seul (touche T pour reprendre la main).' : 'Tu observes maintenant les autres peuples : toute la carte est visible.', 'info'); };
// explication du jeu, depuis l'accueil ou la pause
const guide = v => { $('guide').hidden = !v; if (v) { $('guide').scrollTop = 0; $('guideX').focus(); } }; $('bGuide').onclick = $('bGuide2').onclick = () => guide(true); $('guideX').onclick = $('guideOk').onclick = () => guide(false);
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('guide').hidden) { guide(false); e.stopImmediatePropagation(); } }, true);
$('resume').onclick = () => togglePause(false);
$('quit').onclick = () => { $('pause').hidden = true; G.endGame('lose', 'Tu as abandonné la partie.'); ui.paused = false; };

function startGame(load) { if (!started) { R.init(cv, ovc, opt.q); started = true; } else if (R.q !== opt.q) { location.hash = ''; R.q = opt.q; }
  if (load) { opt.civ = G.S.players[0].civ; ui.speed = opt.speed; } else { G.clearSave(); G.newGame({ civ: opt.civ, diff: opt.diff, ais: opt.ais, posture: POST_KEYS[opt.posture], victory: VIC_KEYS[opt.victory] }); G.S.players[0].autoCiv = !!opt.auto; G.S.noEv = !opt.ev; } R.build(); miniBase = R.minimapBase(); ui.sel.clear(); ui.place = null; ui.groups = {}; ui.paused = false; ui.endShown = false; setSpeed(opt.speed);
  resize(); const c = G.S.players[0].start; R.centerOn(c[0] + .5, c[1] + 2); lastSig = ''; ui.orders = 0; saveT = 0; small(); G.A.reset(G.S.players[0].region); if (!load && opt.tuto) G.Tuto.go(0); else { G.Tuto.i = -1; $('tuto').hidden = true; } if (load) G.msg('Partie reprise.', 'ok'); else G.msg('Bienvenue, peuple ' + G.CIVS[opt.civ].name + ' ! Tes villageois travaillent déjà en autonomie.', 'info'); }
function resize() { if (!started) return; R.resize(innerWidth, innerHeight, DPR); }
addEventListener('resize', resize);

// ---------- sélection et ordres ----------
const selList = () => [...ui.sel].map(id => G.S.ents.get(id)).filter(Boolean);
const myUnits = () => selList().filter(e => e.cat === 'u' && e.owner === 0);
function command(sx, sy, attackMove) { const g = R.ground(sx, sy), units = myUnits(), e = R.pick(sx, sy); if (!g && !e) return false; if (units.length) { ui.orders = (ui.orders || 0) + 1; G.A.play('ordre'); }
  if (units.length) {
    if (ui.mode === 'bridge' && g) { ui.mode = null; const w = units.filter(u => !G.isBoat(u)), u = w.sort((a, b) => Math.hypot(a.x - g.x, a.y - g.y) - Math.hypot(b.x - g.x, b.y - g.y))[0]; if (u) { if (G.startBridge(u, g.x, g.y, 10)) { u.ordered = true; ui.ping = { x: g.x, y: g.y, t: 0, c: '#e0a526' }; } else G.msg('Pas de pont utile vers cet endroit (10 cases d’eau au plus).', 'warn'); } return true; }
    if (ui.mode === 'convert' && e && e.cat === 'u' && e.owner !== 0) { const pr = units.filter(u => G.ucat(u) === 'religieux'); G.orderTarget(pr, e); ui.mode = null; ui.ping = { x: e.x, y: e.y, t: 0, c: '#e8c3ff' }; return true; }
    ui.mode = null;
    if (e && !(e.cat === 'u' && e.owner === 0 && !(e.hp < G.stat(e).hp && units.some(u => G.ucat(u) === 'sante' || G.ucat(u) === 'religieux')))) {
      if (e.cat === 'u' && e.owner > 0 && !G.hostile(0, e.owner) && units.some(u => G.ucat(u) === 'soldat') && !G.allied(0, e.owner)) G.msg('Attaquer un peuple neutre déclare la guerre.', 'warn');
      G.orderTarget(units, e); const c = G.center(e); ui.ping = { x: c.x, y: c.y, t: 0, c: e.owner > 0 && G.hostile(0, e.owner) ? '#ff5a4a' : '#f5e7a0' }; }
    else if (e && e.cat === 'u' && e.owner === 0) { G.orderTarget(units, e); ui.ping = { x: e.x, y: e.y, t: 0, c: '#6dff8a' }; }
    else { G.orderMove(units, g.x, g.y, attackMove, ui.form); ui.ping = { x: g.x, y: g.y, t: 0, c: attackMove ? '#ff9a6a' : '#9dff9d' }; }
    return true; }
  const b = selList().find(x => x.cat === 'b' && x.owner === 0 && B[x.type].train); if (b && g) { b.rally = e && (e.cat === 'n' || e.cat === 'b') ? { x: G.center(e).x, y: G.center(e).y, id: e.id } : { x: g.x, y: g.y }; ui.ping = { x: g.x, y: g.y, t: 0, c: '#fff' }; return true; }
  return false; }
// double-clic : toutes les unités du même type visibles à l'écran (on retient l'unité du premier clic, car elle peut avoir bougé)
function selectSame(id, add) { const e = G.S.ents.get(id); if (!e || e.cat !== 'u' || e.owner !== 0) return false; if (!add) ui.sel.clear(); const y0 = $('top').offsetHeight, y1 = $('panel').getBoundingClientRect().top;
  for (const u of G.S.movs.values()) if (u.cat === 'u' && u.owner === 0 && u.type === e.type && !u.inside && R.onScreen(u)) { const p = R.project(u.x, u.y, .5); if (p.y > y0 && p.y < y1) ui.sel.add(u.id); } ui.sel.add(e.id); G.A.play('clic'); return true; }
function selectAt(sx, sy, add) { const e = R.pick(sx, sy); if (!add) ui.sel.clear(); if (!e) return; G.A.play('clic');
  if (add && ui.sel.has(e.id)) ui.sel.delete(e.id); else ui.sel.add(e.id); }
function boxSelect(d, add) { if (!add) ui.sel.clear(); const inBox = R.boxPick(Math.min(d.x0, d.x1), Math.min(d.y0, d.y1), Math.max(d.x0, d.x1), Math.max(d.y0, d.y1));
  const army = inBox.filter(u => G.ucat(u) === 'soldat'); for (const u of (army.length && army.length < inBox.length && !add ? army : inBox)) ui.sel.add(u.id); }
function placeTile(sx, sy) { const g = R.ground(sx, sy); if (!g) return null; const s = B[ui.place].size; return { x: Math.floor(g.x - s / 2 + .5), y: Math.floor(g.y - s / 2 + .5) }; }
function tryPlace(sx, sy, shift) { const p = placeTile(sx, sy); if (!p) return; const builders = myUnits();
  if (G.placeBuilding(G.S.players[0], ui.place, p.x, p.y, builders)) { G.A.play('poser'); if (!shift) ui.place = null; } }

// ---------- tracé d'une palissade : on appuie, on dessine, on relâche (ou un clic au début, un clic à la fin) ----------
const line = (a, b) => a && b ? G.wallLine(a, b) : null;
function wallDown(x, y) { const p = placeTile(x, y); if (!p) return; ui.trace = ui.wallStart ? G.wallLine(ui.wallStart, p) : [p]; down = { x, y, wall: true }; }
function wallMove(x, y) { const T = ui.trace, p = placeTile(x, y); if (!T || !p) return; const z = T[T.length - 1]; if (p.x === z.x && p.y === z.y) return; for (let k = T.length - 2; k >= Math.max(0, T.length - 7); k--) if (T[k].x === p.x && T[k].y === p.y) { T.length = k + 1; return; } if (T.length < 400) T.push(...G.wallLine(z, p).slice(1)); }
function wallEnd(x, y, shift) { const T = ui.trace; ui.trace = null; if (!T) return; if (T.length === 1 && !ui.wallStart) { ui.wallStart = T[0]; G.msg('Clique à l’autre bout de la palissade, ou dessine en gardant le bouton enfoncé.', 'info'); return; } ui.wallStart = null; if (G.traceWall(G.S.players[0], T, myUnits()).length) G.A.play('poser'); if (!shift) ui.place = null; lastSig = ''; }

// ---------- pointeur ----------
let down = null, lastClick = { t: 0, x: 0, y: 0, id: 0 }; const touches = new Map();
cv.addEventListener('contextmenu', e => e.preventDefault());
cv.addEventListener('pointerdown', e => { if (!G.S || ui.paused) return; cv.setPointerCapture(e.pointerId); const x = e.offsetX, y = e.offsetY; ui.mouse = { x, y };
  if (e.pointerType === 'touch' && ui.place === 'palissade' && !touches.size) { touches.set(e.pointerId, { x, y }); wallDown(x, y); return; }
  if (e.pointerType === 'touch') { ui.trace = null; touches.set(e.pointerId, { x, y }); down = { x, y, touch: true, moved: false }; if (touches.size === 2) { const [a, b] = [...touches.values()]; down.pinch = Math.hypot(a.x - b.x, a.y - b.y); down.dist = R.cam.dist; down.ang = Math.atan2(b.y - a.y, b.x - a.x); down.yaw = R.cam.yaw; } return; }
  if (e.button === 1 || (e.button === 0 && e.altKey)) { down = { x, y, lx: x, ly: y, pan: e.button === 1, rot: e.altKey }; return; }
  if (e.button === 2) { if (ui.place) { ui.place = null; ui.wallStart = null; return; } command(x, y, e.ctrlKey || e.metaKey); return; }
  if (ui.place) { if (ui.place === 'palissade') { wallDown(x, y); return; } tryPlace(x, y, e.shiftKey); return; }
  down = { x, y }; });
cv.addEventListener('pointermove', e => { const x = e.offsetX, y = e.offsetY; ui.mouse = { x, y }; if (!down) return;
  if (down.touch) { touches.set(e.pointerId, { x, y });
    if (touches.size >= 2 && down.pinch) { const [a, b] = [...touches.values()]; R.cam.dist = down.dist * down.pinch / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)); R.cam.yaw = down.yaw - (Math.atan2(b.y - a.y, b.x - a.x) - down.ang); down.moved = true; return; }
    if (Math.hypot(x - down.x, y - down.y) > 12) down.moved = true; if (ui.boxMode && touches.size === 1) { if (down.moved) ui.drag = { x0: down.x, y0: down.y, x1: x, y1: y }; return; } if (down.moved && touches.size === 1) { R.pan(x - (down.lx ?? down.x), y - (down.ly ?? down.y)); down.lx = x; down.ly = y; } return; }
  if (down.pan) { R.pan(x - down.lx, y - down.ly); down.lx = x; down.ly = y; return; }
  if (down.rot) { R.cam.yaw -= (x - down.lx) * .008; R.cam.pitch = Math.max(.55, Math.min(1.35, R.cam.pitch + (y - down.ly) * .005)); down.lx = x; down.ly = y; return; }
  if (down.wall) { if (touches.has(e.pointerId)) touches.set(e.pointerId, { x, y }); wallMove(x, y); return; }
  if (Math.hypot(x - down.x, y - down.y) > 6) ui.drag = { x0: down.x, y0: down.y, x1: x, y1: y }; });
let clickT = 0; cv.addEventListener('pointerup', e => { const x = e.offsetX, y = e.offsetY; clickT = e.timeStamp;
  if (down && down.touch) { touches.delete(e.pointerId); if (ui.drag) { boxSelect(ui.drag, false); ui.drag = null; ui.boxMode = false; $('bBox').classList.remove('on'); } else if (!down.moved && touches.size === 0) touchTap(x, y); if (touches.size === 0) down = null; return; }
  if (down && down.wall) { touches.delete(e.pointerId); down = null; wallEnd(x, y, e.shiftKey); return; }
  if (!down || down.pan || down.rot) { down = null; return; }
  if (ui.drag) { boxSelect(ui.drag, e.shiftKey); ui.drag = null; }
  else { const now = clickT, dbl = now - lastClick.t < 450 && Math.hypot(x - lastClick.x, y - lastClick.y) < 14; if (dbl && selectSame(lastClick.id, e.shiftKey)) { lastClick.t = now; down = null; return; } const hit = R.pick(x, y); lastClick = { t: now, x, y, id: hit ? hit.id : 0 }; selectAt(x, y, e.shiftKey); }
  down = null; });
function touchTap(x, y) { if (ui.place) { tryPlace(x, y, false); return; }
  const e = R.pick(x, y), units = myUnits(), now = clickT, dbl = now - lastClick.t < 450 && Math.hypot(x - lastClick.x, y - lastClick.y) < 28; if (dbl && selectSame(lastClick.id, false)) { lastClick.t = now; return; } lastClick = { t: now, x, y, id: e ? e.id : 0 };
  if (e && e.owner === 0 && !(e.cat === 'b' && units.length && (!e.built || B[e.type].field)) && !(e.cat === 'u' && units.some(u => G.ucat(u) === 'sante')) && !(e.cat === 'u' && U[e.type].cap && units.some(u => !G.isBoat(u))) && !(e.type === 'embarcadere' && units.some(u => G.isBoat(u)))) { selectAt(x, y, false); return; }
  if (units.length || selList().some(b => b.cat === 'b' && b.owner === 0)) { if (!command(x, y)) selectAt(x, y, false); } else selectAt(x, y, false); }
cv.addEventListener('pointercancel', e => { touches.delete(e.pointerId); ui.trace = null; if (down && down.wall) down = null; ui.drag = null; if (!touches.size) down = null; });
cv.addEventListener('wheel', e => { e.preventDefault(); R.cam.dist *= e.deltaY < 0 ? 1 / 1.12 : 1.12; }, { passive: false });
// minimap
let miniDown = false;
const miniGo = e => { const r = mini.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * G.S.W, y = (e.clientY - r.top) / r.height * G.S.H;
  if (e.button === 2 && myUnits().length) { G.orderMove(myUnits(), x, y); return; } R.centerOn(x, y); };
mini.addEventListener('contextmenu', e => e.preventDefault());
mini.addEventListener('pointerdown', e => { if (!G.S) return; miniDown = true; mini.setPointerCapture(e.pointerId); miniGo(e); });
mini.addEventListener('pointermove', e => { if (miniDown && e.buttons === 1) miniGo(e); });
mini.addEventListener('pointerup', () => miniDown = false);

// ---------- clavier ----------
addEventListener('keydown', e => { if (!G.S || e.target.tagName === 'INPUT') return; ui.keys[e.key.toLowerCase()] = true; const k = e.key.toLowerCase();
  if (k === 'escape') { if (ui.place || ui.mode) { ui.place = null; ui.mode = null; ui.wallStart = null; } else if (!$('techs').hidden) $('techs').hidden = true; else if (!$('diplo').hidden) $('diplo').hidden = true; else ui.sel.clear(); }
  if (k === 'p') togglePause();
  if (k === 'h') { const c = [...G.S.ents.values()].find(x => x.owner === 0 && x.type === 'centre'); if (c) { ui.sel = new Set([c.id]); R.centerOn(c.x + 1.5, c.y + 1.5); } }
  if (k === '.' || k === ';') idleVillager();
  if (k === 'c' && !e.ctrlKey && !e.metaKey) toChief();
  if (k === 'd') toggleDiplo();
  if (k === 'm') toggleSound();
  if (k === 't') toggleAuto();
  if (k === 's' && !ui.keys.control) toggleTech();
  if (k === ' ' && G.S.alertAt) { e.preventDefault(); R.centerOn(G.S.alertAt.x, G.S.alertAt.y); }
  if (k === '+' || k === '=') setSpeed(SPEEDS[Math.min(SPEEDS.length - 1, SPEEDS.indexOf(ui.speed) + 1)]);
  if (k === '-') setSpeed(SPEEDS[Math.max(0, SPEEDS.indexOf(ui.speed) - 1)]);
  const digit = e.code && e.code.startsWith('Digit') ? e.code.slice(5) : null;
  if (digit && digit !== '0') { if (e.ctrlKey || e.metaKey) { e.preventDefault(); ui.groups[digit] = [...ui.sel]; G.msg('Groupe ' + digit + ' créé.', 'info'); }
    else if (ui.groups[digit]) { ui.sel = new Set(ui.groups[digit].filter(id => G.S.ents.has(id))); if (lastDigit === digit && performance.now() - lastDigitT < 400) { const f = selList()[0]; if (f) R.centerOn(f.x, f.y); } lastDigit = digit; lastDigitT = performance.now(); } }
  if (k.startsWith('arrow')) e.preventDefault(); });
let lastDigit = null, lastDigitT = 0;
addEventListener('keyup', e => { ui.keys[e.key.toLowerCase()] = false; });
function toChief() { const c = G.chief(G.S.players[0]); if (!c) { G.msg('Le village attend un nouveau chef.', 'warn'); return; } if (G.S.movs.has(c.id)) ui.sel = new Set([c.id]); R.centerOn(c.x, c.y); }
function idleVillager() { const idle = [...G.S.ents.values()].filter(u => u.owner === 0 && u.type === 'villageois' && (G.isFree(u) || u.danse)); if (!idle.length) return;
  ui.idleIdx = ((ui.idleIdx || 0) + 1) % idle.length; const v = idle[ui.idleIdx]; ui.sel = new Set([v.id]); R.centerOn(v.x, v.y); }
$('bIdle').onclick = idleVillager; $('bPause').onclick = () => togglePause(); $('bDiplo').onclick = () => toggleDiplo(); $('bAuto').onclick = () => toggleAuto(); $('bTech').onclick = () => toggleTech(); $('techClose').onclick = () => toggleTech(false);
function toggleTech(v) { const d = $('techs'); d.hidden = v === undefined ? !d.hidden : !v; if (!d.hidden) drawTech(); }
const TW = 196, TH = 66, TTOP = 40;
function drawTech() { const S = G.S, P = S.players[0], T2 = G.TREE, keys = Object.keys(T2);
  const pos = k => ({ x: 12 + T2[k].col * TW, y: TTOP + T2[k].row * TH });
  const w = 12 + 9 * TW, h = TTOP + 8 * TH + 8;
  let svg = `<svg width="${w}" height="${h}">`;
  for (const k of keys) for (const r of T2[k].req) { const a = pos(r), b = pos(k), x1 = a.x + 176, y1 = a.y + 29, x2 = b.x, y2 = b.y + 29, mx = (x1 + x2) / 2;
    svg += `<path d="M${x1} ${y1} C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}" fill="none" stroke="${P.techs.has(r) ? '#e0a526' : '#5a4330'}" stroke-width="2"/>`; }
  svg += '</svg>';
  const eras = G.ERAS.map(e => `<div class="era" style="left:${e.cols[0] * TW}px;width:${e.cols.length * TW + (e.cols[0] ? 12 : 12)}px">${e.name}</div>`).join('');
  const q = P.resQueue || [];
  const nodes = keys.map(k => { const t = T2[k], p = pos(k), known = P.techs.has(k), cur = P.research === k, avail = G.techAvail(P, k), qi = q.indexOf(k);
    const cls = known ? 'known' : cur ? 'cur' : avail ? 'avail' : 'locked', why = !known && t.age && P.age < t.age ? ' (' + G.AGES[t.age] + ' requis)' : '';
    return `<div class="tn ${cls}" data-k="${k}" style="left:${p.x}px;top:${p.y}px" title="${esc(t.name + ' : ' + t.desc + why + (t.req.length ? ' — Requiert : ' + t.req.map(r => T2[r].name).join(', ') : ''))}"><b>${esc(t.name)}</b><span class="c">${known ? '✓' : G.sciCost(P, k)}</span><div class="d">${esc(t.desc)}</div>${cur ? `<div class="bar" style="width:${Math.min(100, P.sci / G.sciCost(P, k) * 100)}%"></div>` : ''}${!known && qi > 0 ? `<span class="q">${qi + 1}</span>` : ''}</div>`; }).join('');
  const tr = $('tree'); tr.style.width = w + 'px'; tr.style.height = h + 'px'; tr.innerHTML = svg + eras + nodes;
  tr.querySelectorAll('.tn').forEach(n => n.onclick = () => { const k = n.dataset.k; if (P.techs.has(k)) return; G.setResearch(P, k); const t = G.TREE[k];
    if (t.age && P.age < t.age) G.msg(t.name + ' demande l’' + G.AGES[t.age] + ' : la recherche attendra.', 'warn'); drawTech(); });
  const cur = P.research && T2[P.research];
  $('techSub').textContent = `Savoir : ${Math.floor(P.sci)} (+${(P.sciRateV || 0).toFixed(1)}/s) · ${keys.filter(k => P.techs.has(k)).length - 1}/${keys.length - 1} découvertes · ` + (cur ? `En cours : ${cur.name} (${Math.min(100, Math.floor(P.sci / G.sciCost(P, P.research) * 100))} %)` : 'Clique une découverte pour la rechercher ; les prérequis sont ajoutés automatiquement.') + (P.autoCiv ? ' · En autonomie totale, la cité choisit seule si tu ne choisis pas.' : '');
  $('wonders').innerHTML = (S.sites || []).filter(s => s.kind === 'wonder').map(s => { const w = G.WONDERS[s.key], known = s.found.includes(0), mine = P.wonders.has(s.key);
    return known ? `<div class="${mine ? 'mine' : ''}"><b>${esc(w.name)}</b>${esc(w.desc)}<br>${mine ? 'Bonus (premiers découvreurs) : ' + esc(w.bonus) : 'Découverte d’abord par un autre peuple.'}</div>` : `<div><b>Inconnue</b>Explore la carte : la première civilisation à la découvrir reçoit un bonus durable.</div>`; }).join('') + `<div><b>Vestiges anciens</b>Envoie une unité sur des ruines pour une récompense : savoir, or, nourriture, survivants ou carte.</div>`; }
function toggleAuto() { const P = G.S.players[0]; P.autoCiv = !P.autoCiv; G.msg(P.autoCiv ? 'Autonomie totale : la cité se développe seule. Les guerriers défendent ; à toi de mener l’offensive.' : 'Autonomie totale désactivée : tu reprends la gestion de la cité.', 'info'); }
const SPEEDS = [.5, 1, 1.5, 2, 3];
function setSpeed(v) { ui.speed = v; $('speed2').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.v === v)); }
$('speed2').querySelectorAll('button').forEach(b => b.onclick = () => setSpeed(+b.dataset.v));
function togglePause(v) { if (!G.S || G.S.over) return; ui.paused = v === undefined ? !ui.paused : v; $('pause').hidden = !ui.paused; $('saveMsg').textContent = '';
  if (ui.paused) { const C = G.CIVS[G.S.players[0].civ]; $('pauseCiv').textContent = C.name + ' : ' + C.histoire; } }

// ---------- diplomatie ----------
function toggleDiplo(v) { const d = $('diplo'); d.hidden = v === undefined ? !d.hidden : !v; if (!d.hidden) drawDiplo(); }
function drawRace() { const S = G.S, v = S.victory, P0 = S.players[0];
  $('postureBox').innerHTML = `<b style="color:var(--ink)">Posture de ta civilisation</b><div class="seg">${POST_KEYS.map(k => `<button data-post="${k}" class="${P0.posture === k ? 'on' : ''}">${G.POSTURES[k].name}</button>`).join('')}</div><div>${G.POSTURES[P0.posture].desc}${P0.autoCiv ? '' : ' (agit surtout en autonomie totale ; les rondes, elles, s’appliquent toujours.)'}</div>`;
  $('postureBox').querySelectorAll('[data-post]').forEach(b => b.onclick = () => { P0.posture = b.dataset.post; G.msg('Posture : ' + G.POSTURES[P0.posture].name + '.', 'info'); drawDiplo(); });
  const eco = v === 'toutes' || v === 'economique', ter = v === 'toutes' || v === 'territoriale', pct = x => Math.round(x * 100);
  $('raceBox').innerHTML = `<h4>${S.free ? 'Où en sont les peuples' : 'Course à la victoire'} <small style="color:var(--mute);font:13px 'Alegreya Sans'">(${G.VICTORIES[v]})</small></h4><table><tr><th>Peuple</th><th>But</th><th>Étapes</th>${ter ? '<th>Territoire / ' + Math.round(G.TERR_WIN * 100) + ' %</th>' : ''}${eco ? '<th>Trésor / ' + G.GOLD_WIN + '</th>' : ''}</tr>` +
    S.players.map(P => `<tr style="${P.alive ? '' : 'opacity:.4'}"><td><span class="dot" style="background:${P.color};display:inline-block;width:9px;height:9px;border-radius:50%"></span> ${P.id === 0 ? '<b>Toi</b>' : G.hasMet(0, P.id) ? G.CIVS[P.civ].name : 'Peuple inconnu'}</td><td>${G.GOALS[G.goalOf(P)]}</td><td>${P.etapes || 0}/${G.etapes().length}</td>${ter ? `<td>${pct(P.terrPct || 0)} %${P.terrHold ? ' · ' + (G.TERR_HOLD - P.terrHold) + ' s' : ''}<div class="bar"><i style="width:${Math.min(100, (P.terrPct || 0) / G.TERR_WIN * 100)}%"></i></div></td>` : ''}${eco ? `<td>${Math.floor(P.res.o)}<div class="bar"><i style="width:${Math.min(100, P.res.o / G.GOLD_WIN * 100)}%"></i></div></td>` : ''}</tr>`).join('') + '</table>'; }
function drawDiplo() { drawRace(); const S = G.S, att = a => a > 40 ? 'Amical' : a > 10 ? 'Bienveillant' : a > -15 ? 'Méfiant' : a > -40 ? 'Hostile' : 'Très hostile';
  $('diploList').innerHTML = S.players.slice(1).map(O => { const C = G.CIVS[O.civ], r = S.rel[0][O.id], a = S.att[O.id][0];
    if (!G.hasMet(0, O.id)) return `<div class="drow dead"><span class="dot"></span><div class="dn"><b>Peuple inconnu</b><small>Envoie un éclaireur : le centre du village en forme.</small></div></div>`;
    return `<div class="drow${O.alive ? '' : ' dead'}">${G.emblem(O.civ, 34)}<div class="dn"><b>${C.name}</b><small>${C.region === 'andes' ? 'Andes' : 'Amazonie'} · ${O.alive ? att(a) + ' · ' + G.POSTURES[O.posture].name.toLowerCase() + (G.allyOf(O.id) ? ' · allié : ' + (G.allyOf(O.id).id === 0 ? 'toi' : G.CIVS[G.allyOf(O.id).civ].name) : '') + (O.siege ? ' · assiégés' : '') : 'vaincus'}</small></div>
    <div class="seg dseg">${['guerre', 'neutre', 'commerce', 'allie'].map(k => `<button data-p="${O.id}" data-r="${k}" class="${r === k ? 'on ' + k : ''}" ${O.alive ? '' : 'disabled'}>${G.DIPLO[k]}</button>`).join('')}</div>
    <button class="tbtn" data-gift="${O.id}" ${O.alive ? '' : 'disabled'}>Offrir 100 or</button></div>`; }).join('') +
    (S.offer ? `<p class="offer">Les ${G.CIVS[S.players[S.offer.from].civ].name} proposent ${S.offer.kind === 'allie' ? 'une alliance' : 'un accord commercial'}. <button class="tbtn" id="accOffer">Accepter</button> <button class="tbtn" id="refOffer">Refuser</button></p>` : '');
  $('diploList').querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const id = +b.dataset.p, r = b.dataset.r; if (G.S.rel[0][id] !== r) G.propose(id, r); drawDiplo(); });
  $('diploList').querySelectorAll('[data-gift]').forEach(b => b.onclick = () => { const id = +b.dataset.gift, P = G.S.players[0]; if (P.res.o < 100) { G.msg('Pas assez d’or.', 'warn'); return; } P.res.o -= 100; G.S.players[id].res.o += 100; G.S.att[id][0] += 12; G.msg('Cadeau envoyé.', 'ok'); drawDiplo(); });
  if (S.offer) { $('accOffer').onclick = () => { G.setRel(0, S.offer.from, S.offer.kind || 'commerce'); S.offer = null; drawDiplo(); }; $('refOffer').onclick = () => { S.att[S.offer.from][0] -= 10; S.offer = null; drawDiplo(); }; } }
$('diploClose').onclick = () => toggleDiplo(false);

// ---------- panneau ----------
const costHTML = (c, P) => '<div class="cost">' + Object.entries(c).map(([k, v]) => `<span class="res r-${k}${P.res[k] < v ? ' bad' : ''}"><i></i>${v}</span>`).join('') + '</div>';
function showTip(btn, html) { const tip = $('tip'); tip.innerHTML = html; tip.hidden = false; const r = btn.getBoundingClientRect();
  tip.style.left = Math.max(8, Math.min(innerWidth - tip.offsetWidth - 8, r.left + r.width / 2 - tip.offsetWidth / 2)) + 'px'; tip.style.top = Math.max(8, r.top - tip.offsetHeight - 8) + 'px'; }
function mkBtn(kind, type, label, tipHTML, onClick, state, sex) { const b = document.createElement('button'); b.className = 'cb' + (state === 'off' ? ' off' : state === 'poor' ? ' poor' : state === 'on' ? ' act' : '');
  if (kind === 'txt') b.innerHTML = `<span class="txt">${label}</span>`; else { const c = document.createElement('canvas'); c.width = 96; c.height = 96; b.appendChild(c); const P = G.S.players[0]; icon(c, kind, type, P.color, sex, P.region); if (label) b.insertAdjacentHTML('beforeend', `<span class="lbl">${label}</span>`); }
  b.onpointerenter = () => showTip(b, tipHTML); b.onpointerleave = () => $('tip').hidden = true;
  b.onclick = e => { e.stopPropagation(); if (state !== 'off') onClick(e); lastSig = ''; if (matchMedia('(hover:none)').matches) { showTip(b, tipHTML); clearTimeout(b._t); b._t = setTimeout(() => $('tip').hidden = true, 1800); } };
  return b; }
function qIcon(kind, type, frac, blk, onClick, owner = 0, sex, n = 1) { const d = document.createElement('div'); d.className = 'qi' + (blk ? ' blk' : ''); const c = document.createElement('canvas'); c.width = 72; c.height = 72; d.appendChild(c);
  const P = G.S.players[owner]; icon(c, kind, type, P.color, sex, P.region); if (frac !== undefined) { const b = document.createElement('b'); b.style.width = (frac * 100) + '%'; d.appendChild(b); } if (n > 1) d.insertAdjacentHTML('beforeend', `<i class="qn">×${n}</i>`); if (onClick) d.onclick = onClick; return d; }
const STATES = { idle: 'Inactif', move: 'En marche', amove: 'Marche d’attaque', gather: 'Travaille', return: 'Dépose', build: 'Construit', attack: 'Combat', hunt: 'Chasse', heal: 'Soigne', bless: 'Bénit', convert: 'Convertit', trade: 'Commerce', care: 'Garde les enfants', craft: 'Artisanat (tissage, céramique)', fortify: 'Renforce', patrol: 'Fait sa ronde', board: 'Embarque', unload: 'Va débarquer', mill: 'Moud la farine', douse: 'Combat le feu', loisir: 'Se détend', rituel: 'Mène un rituel', bridge: 'Construit un petit pont', abri: 'Se met à l’abri', repas: 'Mange près du feu', dort: 'Se repose', port: 'Rentre au port', soumis: 'Se rend', submit: 'Rallie des captifs', abord: 'Tire depuis le bateau', conseil: 'Tient conseil', corvee: 'Rend service', explore: 'Explore' };
let lastSig = ''; const R4 = ['f', 'b', 'p', 'o'];
// marché : ce qu'on donne, ce qu'on reçoit, la quantité
function marketBox(P) { const a = ui.sell = ui.sell || 'f', b = ui.buy = ui.buy || 'o', n = ui.lotM = ui.lotM || 100, q = G.quote(P, a, b, n), box = document.createElement('div'); box.className = 'mkt';
  const row = (lab, cur, set) => `<div class="mr"><span>${lab}</span>${R4.map(r => `<button data-set="${set}" data-r="${r}" class="res r-${r}${cur === r ? ' on' : ''}" title="${G.RES[r]}" aria-label="${G.RES[r]}" aria-pressed="${cur === r}"><i></i></button>`).join('')}</div>`;
  box.innerHTML = row('Je vends', a, 'sell') + row('J’achète', b, 'buy') + `<div class="mr"><span>Quantité</span>${[100, 500].map(k => `<button data-n="${k}" class="${k === n ? 'on' : ''}" aria-pressed="${k === n}">${k}</button>`).join('')}<button aria-label="Échanger" class="troc${P.res[a] < n ? ' poor' : ''}"><span class="res r-${a}"><i></i>${n}</span> → <span class="res r-${b}"><i></i>${q}</span> <b>Échanger</b></button></div>`;
  box.querySelectorAll('[data-set]').forEach(x => x.onclick = () => { const k = x.dataset.set, o = k === 'sell' ? 'buy' : 'sell', r = x.dataset.r; if (ui[o] === r) ui[o] = ui[k]; ui[k] = r; lastSig = ''; }); box.querySelectorAll('[data-n]').forEach(x => x.onclick = () => { ui.lotM = +x.dataset.n; lastSig = ''; });
  box.querySelector('.troc').onclick = () => { if (G.exchange(P, a, b, n)) G.A.play('poser'); lastSig = ''; }; return box; }
const cours = () => `<div class="cours">${['f', 'b', 'p'].map(r => { const t = G.trend(r); return `<span class="res r-${r}" title="${G.RES[r]}"><i></i>${(G.price(r) * 100).toFixed(0)} or ${t > 0 ? '<b class="up">▲</b>' : t < 0 ? '<b class="dn">▼</b>' : ''}</span>`; }).join('')}</div><div class="sub">Prix pour 100 unités, avant les frais de ${Math.round((1 - G.upFee(G.S.players[0])) * 100)} %. Inflation : +${Math.round((G.inflation() - 1) * 100)} %</div><div class="sub">Vendre fait baisser un cours, acheter le fait monter. Les autres peuples aussi font bouger les prix.</div>`;
function panel() { const S = G.S, P = S.players[0], sel = selList(); for (const id of [...ui.sel]) if (!S.ents.has(id)) ui.sel.delete(id);
  const sig = sel.map(e => [e.id, e.owner, e.state, Math.round(e.hp), e.queue ? ui.lot + e.queue.map(q => q.key + (q.n || 1) + Math.floor(q.t / q.time * 20) + (q.blocked ? 'b' : '')).join() : '', e.built, e.fstate, Math.floor(e.amount || 0), e.carry ? Math.floor(e.carry.n) : '', e.auto, e.stance, e.tir, e.selling, e.goods && Math.floor(e.goods.n), e.task && e.task.type, Math.floor((e.age || 0) / 8), e.fort > 0, (e.cargo || []).length, (e.garn || []).length, e.garnHold, Math.round((e.fire || 0) * 10), e.zeal > 0, (e.fat || 0) > 100, e.torch, e.fun].join(':')).join('|') + '#' + P.age + Object.values(P.res).map(v => Math.floor(v / 10)).join() + [...P.techs].join() + ui.place + ui.mode + (ui.form || '') + P.diet + P.plan + P.planFix + P.leader + (sel.some(e => e.type === 'marche') ? R4.map(r => G.price(r).toFixed(2) + G.trend(r)).join() + G.inflation().toFixed(2) + ui.sell + ui.buy + ui.lotM : '') + G.moment() + Math.floor((P.flour || 0) / 20) + Math.ceil((P.ritCd || 0) / 5) + Math.ceil((P.feastCd || 0) / 5) + (P.feast > 0);
  if (sig === lastSig) return; lastSig = sig; const info = $('info'), cmds = $('cmds'); info.innerHTML = ''; cmds.innerHTML = '';
  $('bDesel').hidden = !sel.length && !ui.place; document.body.classList.toggle('nosel', !sel.length && !ui.place); if (!sel.length) { const C = G.CIVS[P.civ]; info.innerHTML = `<h3>${C.name}</h3><div class="sub">${C.bonus}</div><div class="sub">${G.JOB_NOTE}</div><div class="sub">${P.leader ? `<button class="tbtn" id="goChef">Voir le chef</button> Priorité du village : <b>${G.PLANS[P.plan || 'vivres'].name}</b>` : 'Le village attend un nouveau chef.'}</div>`; if ($('goChef')) $('goChef').onclick = toChief; return; }
  const e = sel[0];
  if (sel.length > 1) { const counts = {}; sel.forEach(u => { const k = u.cat === 'u' ? G.ucat(u) : 'bâtiment'; counts[k] = (counts[k] || 0) + 1; });
    info.innerHTML = `<h3>${sel.length} sélectionnés</h3><div class="sub">${Object.entries(counts).map(([k, n]) => n + ' ' + (G.CATS[k] || k).toLowerCase() + (n > 1 && !['religieux', 'sante', 'commerce'].includes(k) ? 's' : '')).join(' · ')}</div>`;
    const m = document.createElement('div'); m.className = 'multi'; for (const u of sel.slice(0, 40)) m.appendChild(qIcon(u.cat === 'u' ? 'u' : 'b', u.type, u.hp / (u.cat === 'u' ? G.stat(u).hp : G.bmaxhp(u)), false, () => { ui.sel = new Set([u.id]); lastSig = ''; }, u.owner, u.sex)); info.appendChild(m); }
  else if (e.cat === 'n') { info.innerHTML = `<h3>${e.type === 'baies' ? G.FRUIT[S.region[e.y * S.W + e.x] ? 'amazonie' : 'andes'] : G.NODES[e.type].name}</h3><div class="sub">${G.RES[e.res]} restant : ${Math.floor(e.amount)}</div>`; }
  else if (e.cat === 'a') { const f = G.FAUNA[e.type]; info.innerHTML = `<h3>${f.name}</h3><div class="sub">Gibier : ${f.food} nourriture${f.aggro ? ' · agressif' : f.flee ? ' · s’enfuit' : ' · se défend'}</div><div class="hpbar"><b style="width:${e.hp / f.hp * 100}%"></b></div>`; }
  else { const own = e.owner === 0, Pe = S.players[e.owner], isU = e.cat === 'u', st = isU ? G.stat(e) : B[e.type], max = isU ? st.hp : G.bmaxhp(e), tw = e.type === 'tour' && e.built ? G.towerStat(e) : null;
    const name = isU ? G.unitName(e.type, e.sex, Pe.civ) : G.bldName(e.type, Pe.civ), rel = own ? '' : (G.hostile(0, e.owner) ? 'Ennemi' : S.rel[0][e.owner] === 'allie' ? 'Allié' : S.rel[0][e.owner] === 'commerce' ? 'Partenaire' : 'Neutre') + ' · ';
    info.innerHTML = `<h3>${esc(name)}</h3><div class="sub">${rel}${G.CIVS[Pe.civ].name}${isU ? ' · ' + (e.type === 'enfant' ? 'Enfant' : (e.sex === 'f' ? 'Femme' : 'Homme') + ' · ' + G.CATS[G.ucat(e)]) + ' · ' + (e.state === 'gather' && e.task && e.task.type === 'poisson' ? 'Pêche' : e.state === 'loisir' && e.funT > 0 ? G.LEISURE[e.fun] : e.state === 'corvee' && e.ch ? G.CHORES[e.ch.k] : (e.selling && e.state === 'craft' ? 'Porte sa production au marché' : STATES[e.state]) || '') + (e.type === 'enfant' ? ' · grandit ' + Math.floor((e.age || 0) / G.GROW * 100) + ' %' + (e.cared ? '' : ' (sans soins : lentement)') : '') + (e.auto ? ' (autonome)' : ' (manuel)') : !e.built ? ' · en construction ' + Math.floor(e.prog * 100) + ' %' : e.fort > 0 ? ' · renforcé' : ''}${e.fire > 0 ? ' · <span class="bad">en feu</span>' : ''}</div>
      <div class="hpbar"><b style="width:${e.hp / max * 100}%;background:${own ? 'var(--ok)' : '#e0574a'}"></b></div>
      <div class="stats"><span>PV ${Math.ceil(e.hp)}/${Math.round(max)}</span>${tw ? `<span>Guerriers ${tw.n}/5</span><span>Attaque ${tw.atk.toFixed(0)}</span><span>Armure +${Math.round(tw.arm * 100)} %</span><span>Portée ${tw.range}</span><span>Tirs ${tw.shots}</span>` : st.atk ? `<span>Attaque ${st.atk}</span>` : ''}${isU ? `<span>Armure ${st.arm}</span>` : ''}${st.range > 2 && !tw ? `<span>Portée ${st.range}</span>` : ''}${e.goods ? `<span>${e.goods.k === 't' ? 'Étoffes' : 'Céramiques'} ${Math.floor(e.goods.n / 4 * 100)} %</span>` : ''}${e.carry ? `<span>Porte ${Math.floor(e.carry.n)} ${G.RES[e.carry.r].toLowerCase()}</span>` : ''}${isU && U[e.type].cap ? `<span>À bord ${(e.cargo || []).length}/${U[e.type].cap}</span>` : ''}${e.buff > 0 ? '<span>Béni</span>' : ''}${isU && own && e.fed > S.time ? '<span>Bien nourri</span>' : ''}${isU && G.clsOf(e.type) ? `<span title="${G.CLSNOTE[G.clsOf(e.type)]}">${G.CLASSES[G.clsOf(e.type)]}</span>` : ''}${isU && own ? (e.zeal > 0 ? '<span>Plein d’entrain</span>' : (e.fat || 0) > 130 ? '<span>Épuisé</span>' : (e.fat || 0) > 80 ? '<span>Fatigué</span>' : '') : ''}${!isU && own && (e.garn || []).length ? `<span>À l’abri ${e.garn.length}/${G.GARN[e.type]}</span>` : ''}${e.type === 'moulin' && own && e.built ? `<span>Farine ${Math.floor(Pe.flour || 0)}/${Pe.flourMax || 400}</span><span>${G.dietName(Pe)}</span>` : ''}${e.type === 'monument' && e.built ? `<span>Victoire dans ${Math.max(0, Math.ceil(180 - Pe.monumentT))} s</span>` : ''}</div>
      <div class="sub">${isU ? esc(U[e.type].desc) + (e.type === 'villageois' && own ? ' ' + (e.sex === 'f' ? 'Elle cultive et cueille (+15 %).' : 'Il construit, coupe, extrait, chasse.') : '') : esc(B[e.type].desc)}</div>`;
    if (own && !isU && e.built) { const L = G.upsOf(e.type), f = L.filter(k => Pe.techs.has(k)); if (L.length) info.insertAdjacentHTML('beforeend', `<div class="sub ups"><span>Améliorations ${f.length}/${L.length}</span>${f.map(k => `<span title="${esc(T[k].desc)}">✓ ${T[k].name}</span>`).join('')}</div>`); }
    if (own && e.type === 'marche' && e.built) info.insertAdjacentHTML('beforeend', cours());
    if (!isU && own && e.queue.length) { const q = document.createElement('div'); q.className = 'queue'; e.queue.forEach((it, i) => q.appendChild(qIcon(it.tech ? T[it.key].up ? 'up' : 't' : 'u', it.tech ? T[it.key].up || '★' : it.key, it.t / it.time, it.blocked, () => { G.cancel(e, i); lastSig = ''; }, 0, it.sex, it.n))); info.appendChild(q); } }
  // commandes
  const units = myUnits(), cats = new Set(units.map(G.ucat)), add = b => { if (building && cats.has('soldat')) b.style.order = 1; cmds.appendChild(b); }; let building = false;
  if (units.length) {
    const builders = units.filter(u => G.canDo(u, 'construire')), soldiersOnly = false;
    building = true; if (builders.length) for (const k of G.BUILD_ORDER) { const d = B[k]; if (soldiersOnly && !d.military) continue; const c = G.cost(P, d), noTech = d.tech && !P.techs.has(d.tech), locked = (d.age && P.age < d.age) || noTech;
      add(mkBtn('b', k, '', `<b>${G.bldName(k, P.civ)}</b>${costHTML(c, P)}${d.age && P.age < d.age ? '<div class="warn">Nécessite l’Âge des cités</div>' : ''}${noTech ? '<div class="warn">Découverte requise : ' + G.TREE[d.tech].name + '</div>' : ''}<div>${d.desc}</div>`, () => { ui.place = k; ui.wallStart = null; }, locked ? 'off' : G.canPay(P, c) ? '' : 'poor')); }
    else if (cats.has('travailleur')) add(mkBtn('txt', '', 'Rôles', `<b>Rôles historiques</b><div>${G.JOB_NOTE}</div>`, () => {}));
    building = false; if (cats.has('soldat')) { const sol = units.filter(u => G.ucat(u) === 'soldat'), cur = sol[0].stance, nm = { defensif: 'Défensif', offensif: 'Offensif', ronde: 'Ronde' }, nxt = { defensif: 'offensif', offensif: 'ronde', ronde: 'defensif' }[cur] || 'defensif';
      add(mkBtn('txt', '', nm[cur] || 'Défensif', `<b>Posture : ${(nm[cur] || 'Défensif').toLowerCase()}</b><div>Défensif : garde son poste et y revient. Offensif : poursuit tout ennemi aperçu. Ronde : patrouille autour du village et intercepte les intrus.</div><div class="mute">Clic : passer à « ${nm[nxt]} ».</div>`, () => { for (const u of sol) { u.stance = nxt; u.pi = undefined; if (nxt === 'ronde') { u.state = 'patrol'; u.path = []; u.ordered = false; } else if (u.state === 'patrol') { u.state = 'idle'; u.path = []; } } }, cur !== 'defensif' ? 'on' : '')); }
    if (cats.has('religieux')) { const pr = units.filter(u => G.ucat(u) === 'religieux');
      add(mkBtn('txt', '', 'Bénir', '<b>Bénir</b><div>Les soldats proches gagnent +30 % d’attaque pendant 20 s. Recharge 25 s.</div>', () => { for (const u of pr) { const s = G.nearest(u, x => x.cat === 'u' && x.owner === 0 && G.ucat(x) === 'soldat', 12); if (s && (u.blessCd || 0) <= 0) { u.state = 'bless'; u.target = s.id; u.ordered = true; } else G.msg('Aucun soldat proche ou bénédiction en recharge.', 'warn'); } }));
      add(mkBtn('txt', '', 'Convertir', '<b>Convertir</b><div>Clique ensuite sur un ennemi (clic droit). La conversion prend quelques secondes : les blessés et les travailleurs cèdent plus vite, l’élite résiste, un chef ne se convertit pas. Elle déclare la guerre à un peuple neutre.</div>', () => { ui.mode = 'convert'; G.msg('Choisis l’unité à convertir (clic droit).', 'info'); }, ui.mode === 'convert' ? 'on' : ''));
      const off = pr.some(u => !u.noConv); add(mkBtn('txt', '', off ? 'Prosé&shy;lyte' : 'Pacifique', '<b>Conversion automatique</b><div>Prosélyte : convertit seul les ennemis proches.</div>', () => { for (const u of pr) u.noConv = off; }, off ? 'on' : '')); }
    if (cats.has('dirigeant')) { add(mkBtn('txt', '', 'Conseil libre', `<b>Le chef décide</b><div>Il choisit lui-même la priorité selon les besoins du village.</div>`, () => G.setPlan(P, null), P.planFix ? '' : 'on')); for (const k of Object.keys(G.PLANS)) add(mkBtn('txt', '', G.PLANS[k].name, `<b>Priorité : ${G.PLANS[k].name}</b><div>${G.PLANS[k].desc}</div>`, () => G.setPlan(P, k), P.planFix === k ? 'on' : '')); }
    const walkers = units.filter(u => !G.isBoat(u)), army = units.filter(u => G.ucat(u) === 'soldat');
    if (army.length > 2) for (const k of Object.keys(G.FORMS)) add(mkBtn('txt', '', G.FORMS[k].name, `<b>Formation : ${G.FORMS[k].name}</b><div>${G.FORMS[k].desc}</div><div class="mute">S’applique au prochain déplacement. Le bonus vaut tant que le groupe reste serré.</div>`, () => { ui.form = k; }, (ui.form || 'carre') === k ? 'on' : ''));
    const tir = army.filter(u => U[u.type].ranged); if (tir.length) { const c = tir[0].tir || 0, n = (c + 1) % 3, K = G.TIR[c]; add(mkBtn('txt', '', K.name, `<b>${K.name}</b><div>Distance : ${G.shotRange(tir[0], G.stat(tir[0])).toFixed(1).replace('.', ',')} cases</div><div>De près, chaque tir est plus précis et fait plus de dégâts : +12 % en tir moyen, +25 % en tir de près. Une flèche enflammée porte moins loin.</div><div class="mute">Clic : passer à « ${G.TIR[n].name} ».</div>`, () => { for (const u of tir) u.tir = n; }, c ? 'on' : '')); }
    if (army.length && P.techs.has('feu')) { const tor = army.some(u => u.torch !== false); add(mkBtn('txt', '', 'Torches', `<b>Torches et flèches enflammées : ${tor ? 'oui' : 'non'}</b><div>Les soldats mettent le feu aux bâtiments qu’ils attaquent.</div>`, () => { for (const u of army) u.torch = !tor; }, tor ? 'on' : '')); }
    if (cats.has('religieux')) { const cd = Math.ceil(P.ritCd || 0); add(mkBtn('txt', '', cd ? 'Rituel (' + cd + ' s)' : 'Rituel', `<b>${G.RITES[P.civ]}</b><div>Le peuple se rassemble : guérison de tous ceux qui sont autour, puis travail +20 % et attaque +15 % pendant 3 minutes.</div>`, () => { const pr = units.find(u => G.ucat(u) === 'religieux'); if (G.ritual(P, pr)) pr.ordered = true; }, cd ? 'poor' : '')); }
    if (walkers.length) { add(mkBtn('txt', '', 'Se dé&shy;tendre', '<b>Temps de loisir</b><div>Danse, musique, récits ou jeu de balle : guérit, efface la fatigue, puis travail +20 % et attaque +15 % pendant 2 min 30. Plus rapide sur une place cérémonielle.</div>', () => { let ok = 0; for (const u of walkers) if (G.goFun(u)) { u.ordered = true; ok++; } if (!ok) G.msg('Il faut un centre du village ou une place cérémonielle.', 'warn'); }));
      const sh = G.nearB(walkers[0], b => b.owner === 0 && b.built && G.GARN[b.type] && (b.garn || []).length < G.GARN[b.type], 60); if (sh) add(mkBtn('txt', '', 'S’abriter', `<b>Se mettre à l’abri</b><div>Dans le bâtiment le plus proche : centre (12 places), caserne (10), temple (6) ou tour (5). On y guérit, et des guerriers dans une tour la renforcent.</div>`, () => { for (const u of walkers) { const h = G.nearB(u, b => b.owner === 0 && b.built && G.GARN[b.type] && (b.garn || []).length < G.GARN[b.type], 60); if (h) { u.state = 'abri'; u.target = h.id; u.path = []; u.ordered = true; h.garnHold = true; } } }));
      add(mkBtn('txt', '', 'Petit pont', '<b>Petit pont</b><div>Choisis ensuite l’autre rive (clic droit) : le premier personnage bâtit une passerelle, 5 bois par case, jusqu’à 10 cases d’eau. Un personnage isolé le fait aussi de lui-même.</div>', () => { ui.mode = 'bridge'; G.msg('Choisis l’autre rive (clic droit).', 'info'); }, ui.mode === 'bridge' ? 'on' : '')); }
    const wom = units.filter(u => u.type === 'villageois' && u.sex === 'f'); if (wom.length) add(mkBtn('txt', '', 'Artisanat', '<b>Artisanat</b><div>Elles tissent ou façonnent des céramiques à la maison, puis portent leur production au centre ou au marché, où elle devient de l’or (+15 % au marché). En autonomie, elles le font d’elles-mêmes quand les greniers débordent.</div>', () => { for (const u of wom) { u.state = 'craft'; u.task = null; u.target = null; u.path = []; u.shop = null; u.ordered = true; } }, wom.every(u => u.state === 'craft') ? 'on' : ''));
    const ship = units.filter(u => U[u.type].cap && u.cargo && u.cargo.length); if (ship.length) add(mkBtn('txt', '', 'Débar&shy;quer', '<b>Débarquer</b><div>Dépose tout le monde sur la rive la plus proche. Tu peux aussi désigner une rive : la pirogue s’y rend et débarque ses passagers.</div>', () => { for (const u of ship) G.unload(u, u.x, u.y); }, 'on'));
    const auto = units.every(u => u.auto);
    add(mkBtn('txt', '', auto ? 'Auto&shy;nome' : 'Manuel', `<b>Autonomie : ${auto ? 'activée' : 'désactivée'}</b><div>Autonome : chacun choisit seul sa tâche (récolte, garde, soins…) et la reprend après tes ordres. Manuel : il attend tes ordres.</div>`, () => { for (const u of units) { u.auto = !auto; } }, auto ? 'on' : ''));
    add(mkBtn('txt', '', 'Arrêter', '<b>Arrêter</b>', () => { for (const u of units) { u.state = 'idle'; u.path = []; u.task = null; u.target = null; u.ordered = true; u.idleT = -6; } }));
  } else if (sel.length === 1 && e.cat === 'b' && e.owner === 0 && e.built) { const d = B[e.type];
    for (const k of G.unitsFor(P, e).concat((d.train || []).map(k => k === 'UNIQUE' ? G.CIVS[P.civ].unique : k === 'TIR' ? (P.region === 'andes' ? 'frondeur' : 'archer') : k).filter(k => U[k].age && P.age < U[k].age))) {
      const u = U[k], c = G.cost(P, u), locked = (u.age && P.age < u.age) || (u.tech && !P.techs.has(u.tech)), sexes = k === 'villageois' || k === 'guerisseur' ? ['h', 'f'] : k === 'pretre' ? G.CIVS[P.civ].relig.split('') : [u.sex === 'f' ? 'f' : 'h'];
      for (const sx of sexes) { const nm = G.unitName(k, sx, P.civ);
        add(mkBtn('u', k, sexes.length > 1 ? (sx === 'f' ? 'Femme' : 'Homme') : '', `<b>${nm}</b>${costHTML(c, P)}${locked ? '<div class="warn">Nécessite l’' + G.AGES[u.age] + '</div>' : ''}<div>${u.desc}</div>${G.clsOf(k) ? '<div class="mute">' + G.CLSNOTE[G.clsOf(k)] + '</div>' : ''}${u.tech && !P.techs.has(u.tech) ? '<div class="warn">Découverte requise : ' + G.TREE[u.tech].name + '</div>' : ''}<div class="mute">${G.CATS[u.cat]} · PV ${u.hp}${u.atk ? ' · Attaque ' + u.atk : ''}${u.range > 2 ? ' · Portée ' + u.range : ''}</div>${e.type === 'caserne' ? '<div class="mute">Maj + clic : un lot de 3, formé 20 % plus vite.</div>' : ''}`, ev => G.train(e, k, sx, e.type === 'caserne' && (ev.shiftKey || ui.lot) ? 3 : 1), locked ? 'off' : G.canPay(P, c) ? '' : 'poor', sx)); } }
    for (const t of d.techs || []) { if (T[t].up || P.techs.has(t) || (t === 'age3' && P.age < 2) || (T[t].prev && !P.techs.has(T[t].prev))) continue; const tt = T[t], locked = (tt.age && P.age < tt.age) || P.researching.has(t);
      add(mkBtn('t', t === 'age2' ? 'II' : t === 'age3' ? 'III' : tt.short ? '★'.repeat(+t.slice(-1)) : '★', t === 'age2' || t === 'age3' ? 'Âge' : tt.short || tt.name.split(' ')[0], `<b>${tt.name}</b>${costHTML(G.techCost(tt), P)}<div>${tt.desc}</div>${tt.age && P.age < tt.age ? '<div class="warn">Nécessite l’' + G.AGES[tt.age] + '</div>' : ''}${P.researching.has(t) ? '<div>En cours…</div>' : ''}`, () => G.train(e, t), locked ? 'off' : G.canPay(P, G.techCost(tt)) ? '' : 'poor')); }
    for (const t of G.upsOf(e.type)) { if (P.techs.has(t)) continue; const tt = T[t], busy = P.researching.has(t), wait = tt.age && P.age < tt.age; add(mkBtn('up', tt.up, G.UPCAT[tt.up], `<b>${tt.name}</b><div class="mute">${G.UPNOTE[tt.up]}</div>${costHTML(G.techCost(tt), P)}<div>${tt.desc}</div>${wait ? '<div class="warn">Nécessite l’' + G.AGES[tt.age] + '</div>' : ''}${busy ? '<div>En cours…</div>' : ''}`, () => G.train(e, t), wait || busy ? 'off' : G.canPay(P, G.techCost(tt)) ? '' : 'poor')); }
    if (e.type === 'palissade') add(mkBtn('txt', '', 'Changer en porte', '<b>Changer en porte</b>' + costHTML(B.porte.cost, P) + '<div>Une porte s’ouvre pour ton peuple et reste fermée aux ennemis.</div>', () => { G.placeBuilding(P, 'porte', e.x, e.y, []); }, G.canPay(P, B.porte.cost) ? '' : 'poor'));
    if (B[e.type].wall) add(mkBtn('txt', '', 'Démon&shy;ter', '<b>Démonter</b><div>Retire ce morceau et ouvre le passage. La moitié du bois est récupérée.</div>', () => { for (const w of selList()) if (G.isWall(w) && w.owner === 0) { if (w.paid && w.paid.b) P.res.b += Math.floor(w.paid.b / 2); G.remove(w); } }));
    if (e.type === 'caserne') add(mkBtn('txt', '', 'Par 3', '<b>Former par 3</b><div>Chaque clic forme un lot de 3 soldats, 20 % plus vite que séparément. Ils sortent ensemble. Raccourci : maintiens Maj en cliquant.</div>', () => { ui.lot = !ui.lot; }, ui.lot ? 'on' : ''));
    if (e.type === 'tour') add(mkBtn('txt', '', 'Appeler un guerrier', '<b>Appeler un guerrier</b><div>Le guerrier le plus proche s’abrite dans la tour, jusqu’à 5. Chacun donne : attaque +1,2 et armure +10 %. Un tir de plus à 2 et à 4 guerriers, une portée plus longue à 3 et à 5.</div>', () => { if (G.manTower(e, 1, u => u.state !== 'attack', 40)) e.garnHold = true; else G.msg('La tour est pleine, ou aucun guerrier n’est disponible.', 'warn'); }, (e.garn || []).length >= 5 ? 'poor' : ''));
    if ((e.garn || []).length) add(mkBtn('txt', '', 'Faire sortir', '<b>Faire sortir</b><div>Tous ceux qui sont à l’abri sortent.</div>', () => { e.garnHold = false; G.sortie(e); }, 'on'));
    if (e.type === 'centre') { const cd = Math.ceil(P.feastCd || 0); add(mkBtn('txt', '', P.feast > 0 ? 'Fête en cours' : cd ? 'Fête (' + cd + ' s)' : 'Fête', `<b>Grande fête</b>${costHTML(G.FEAST, P)}<div>Pendant 1 minute : travail +15 %, naissances doublées. Une fête toutes les 3 minutes.</div>`, () => G.feast(P), P.feast > 0 ? 'on' : cd || !G.canPay(P, G.FEAST) ? 'poor' : '')); }
    if (e.type === 'marche') cmds.prepend(marketBox(P));
    if (d.train) add(mkBtn('txt', '', 'Rallie&shy;ment', '<b>Point de ralliement</b><div>Clic droit sur la carte : les nouvelles unités s’y rendent (ou y travaillent).</div>', () => {})); }
}

// ---------- boucle ----------
function hud() { const S = G.S, P = S.players[0]; const ev = S.ev, th = $('top').offsetHeight, eb = $('evBox'), ek = ev ? ev.key : ''; if (eb.dataset.k !== ek) { eb.dataset.k = ek; eb.hidden = !ev; if (ev) { const E = G.EVENTS[ek]; eb.className = E.kind; eb.innerHTML = `<b>${E.name}</b> <span></span><div>${E.desc}</div>`; } } if (th && th !== hud.th) { hud.th = th; $('left').style.top = (th + 8) + 'px'; } if (ev) eb.querySelector('span').textContent = Math.ceil(ev.t) + ' s';
  for (const r of ['f', 'b', 'p', 'o']) $('r' + r).textContent = Math.floor(P.res[r]);
  $('rf').parentElement.title = 'Nourriture : le peuple en mange ' + Math.round(G.foodUse(P) * 60) + ' par minute. Farine : ' + Math.floor(P.flour || 0) + '. Cuisine : ' + G.dietName(P); $('rf').style.color = P.hungry ? '#ff8a7a' : '';
  $('rpop').textContent = P.pop + '/' + P.cap; $('rpop').style.color = P.pop >= P.cap ? '#ff8a7a' : ''; $('age').textContent = G.AGES[P.age];
  const c = P.cats; $('rcats').textContent = `${c.travailleur} · ${c.soldat} · ${c.religieux} · ${c.sante} · ${c.enfant}`; $('bAuto').classList.toggle('on', !!P.autoCiv); $('rterr').textContent = S.victory === 'militaire' || S.victory === 'economique' ? '' : 'Terres ' + Math.round((P.terrPct || 0) * 100) + ' %';
  if (!$('diplo').hidden) { ui.raceT = (ui.raceT || 0) - 1; if (ui.raceT <= 0) { ui.raceT = 30; drawRace(); } }
  const rt = P.research && G.TREE[P.research]; $('techMini').textContent = rt ? Math.min(99, Math.floor(P.sci / G.sciCost(P, P.research) * 100)) + ' %' : ''; $('bTech').classList.toggle('pick', !rt && Object.keys(G.TREE).some(k => G.techAvail(P, k)));
  if (!$('techs').hidden) { ui.techT = (ui.techT || 0) - 1; if (ui.techT <= 0) { ui.techT = 20; drawTech(); } }
  const t = Math.floor(S.time); $('clock').textContent = Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); const mo = G.MOMENTS[G.moment()]; if ($('moment').dataset.m !== mo) { $('moment').dataset.m = mo; $('moment').textContent = mo; }
  $('nIdle').textContent = [...S.ents.values()].filter(u => u.owner === 0 && u.type === 'villageois' && (u.state === 'corvee' || u.danse || (u.state === 'idle' && u.idleT > 3))).length;
  const war = S.players.slice(1).some(O => O.alive && G.hostile(0, O.id)); $('bDiplo').classList.toggle('war', war); $('bDiplo').classList.toggle('offer', !!S.offer);
  const m = $('msgs'), shown = S.msgs.filter(x => S.time - x.time < 9), key = shown.map(x => x.time).join(); if (m.dataset.k !== key) { m.dataset.k = key; m.innerHTML = shown.map(x => `<div class="${x.kind}">${esc(x.t)}</div>`).join(''); } }
function minimap() { const S = G.S, c = mini.getContext('2d'), k = mini.width / S.W; c.imageSmoothingEnabled = false; c.drawImage(miniBase, 0, 0, mini.width, mini.height);
  if (S.terr) { c.globalAlpha = .3; for (let i = 0; i < S.W * S.H; i++) { const o = S.terr[i]; if (!o || !S.explored[i]) continue; c.fillStyle = S.players[o - 1].color; c.fillRect((i % S.W) * k, Math.floor(i / S.W) * k, k, k); } c.globalAlpha = 1; }
  for (const e of S.ents.values()) { if (e.cat === 'n' && e.type === 'arbre') continue; const x = Math.floor(e.x), y = Math.floor(e.y); if (!S.explored[y * S.W + x]) continue; if ((e.cat === 'u' || e.cat === 'a') && !G.seen(e)) continue;
    c.fillStyle = e.owner < 0 ? (e.type === 'poisson' ? '#bfe6f2' : e.type === 'or' || e.type === 'paillettes' ? '#f5c518' : e.type === 'pierre' ? '#cfcac0' : e.cat === 'a' ? '#e6d38a' : '#e6a23c') : S.players[e.owner].color; const s = Math.max(2, G.size(e) * k); c.fillRect(e.x * k, e.y * k, e.cat === 'b' ? s : 2.5, e.cat === 'b' ? s : 2.5); }
  for (const s of G.etapes()) { if (!S.explored[s.y * S.W + s.x]) continue; c.fillStyle = '#1a1410'; c.fillRect(s.x * k - 2, s.y * k - 2, 8, 8); c.fillStyle = s.owner < 0 ? '#fff' : S.players[s.owner].color; c.fillRect(s.x * k - 1, s.y * k - 1, 6, 6); }
  const img = c.getImageData(0, 0, mini.width, mini.height); // brouillard
  for (let y = 0; y < mini.height; y++) for (let x = 0; x < mini.width; x++) { const i = Math.floor(y / k) * S.W + Math.floor(x / k), o = (y * mini.width + x) * 4; const f = S.visible[i] ? 1 : S.explored[i] ? .55 : .06; if (f < 1) { img.data[o] *= f; img.data[o + 1] *= f; img.data[o + 2] *= f; } }
  c.putImageData(img, 0, 0); const qd = R.viewQuad(); c.strokeStyle = '#fff'; c.lineWidth = 1; c.beginPath(); qd.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p.x * k, p.y * k)); c.closePath(); c.stroke(); }
function endScreen() { const S = G.S, P = S.players[0]; G.clearSave(); G.Tuto.i = -1; $('tuto').hidden = true; G.A.play(S.over.res === 'win' ? 'victoire' : 'defaite'); ui.endShown = true; $('end').hidden = false;
  $('endTitle').textContent = S.over.res === 'win' ? 'Victoire !' : 'Défaite'; $('endTitle').style.color = S.over.res === 'win' ? 'var(--ochre)' : '#ff8a7a'; $('endWhy').textContent = S.over.why;
  const t = Math.floor(S.over.time); $('endStats').innerHTML = `<tr><td>Durée</td><td>${Math.floor(t / 60)} min ${t % 60} s</td></tr><tr><td>Ressources récoltées</td><td>${Math.round(P.gathered || 0)}</td></tr><tr><td>Population finale</td><td>${P.pop}</td></tr>` +
    S.players.slice(1).map(o => `<tr><td>${G.CIVS[o.civ].name}</td><td>${o.alive ? G.DIPLO[S.rel[0][o.id]] : 'vaincus'}</td></tr>`).join(''); }
let acc = 0, stepC = 0, last = performance.now(), panelT = 0, miniT = 0, fpsA = 0, fpsN = 0;
function frame(now) { const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (G.S && started) { if (!ui.paused) { const kspd = R.cam.dist * 1.1 * dt, K = ui.keys;
      if (K.arrowleft) R.move(-kspd, 0); if (K.arrowright) R.move(kspd, 0); if (K.arrowup) R.move(0, kspd); if (K.arrowdown) R.move(0, -kspd);
      if (K.a || K.q) R.cam.yaw += dt * 1.5; if (K.e) R.cam.yaw -= dt * 1.5;
      if (ui.mouse && !down && matchMedia('(hover:hover)').matches && document.hasFocus()) { const m = ui.mouse, E = 6; if (m.x < E) R.move(-kspd, 0); if (m.x > innerWidth - E) R.move(kspd, 0); if (m.y < E) R.move(0, kspd); if (m.y > innerHeight - E) R.move(0, -kspd); }
      // quand le monde est très peuplé, on calcule moins souvent, par pas plus longs, pour garder une image fluide
      const c0 = stepC, min = c0 > 14 ? .05 : c0 > 6 ? .033 : 0; let left = acc + dt * ui.speed; acc = 0; while (left > 1e-4) { if (left < min - 1e-6) { acc = left; break; } const s = Math.min(.05, left), a = performance.now(); G.step(s); left -= s; stepC += (performance.now() - a - stepC) * .05; }
      G.Tuto.tick(dt); G.A.tick(dt); saveT += dt; if (saveT > 45) saveNow();
      if (ui.ping) { ui.ping.t += dt; if (ui.ping.t > .8) ui.ping = null; } }
    { const T = ui.place === 'palissade' && (ui.trace || (ui.wallStart && ui.mouse && !down && line(ui.wallStart, placeTile(ui.mouse.x, ui.mouse.y)))); const L = T && T.length ? G.wallPlan(0, T) : null; R.setTrace(L); const tb = $('traceTip'); tb.hidden = !L; if (L) { const ok = L.filter(t => t.ok); tb.textContent = 'Palissade : ' + ok.length + ' morceaux, ' + ok.reduce((s, t) => s + (G.cost(G.S.players[0], B[t.type]).b || 0), 0) + ' bois'; const m = ui.mouse || { x: 0, y: 0 }; tb.style.left = Math.max(4, Math.min(innerWidth - Math.max(tb.offsetWidth, 245) - 6, m.x + 16)) + 'px'; tb.style.top = (m.y + 16) + 'px'; } }
    if (ui.place && ui.mouse && !(ui.place === 'palissade' && (ui.trace || ui.wallStart))) { const p = placeTile(ui.mouse.x, ui.mouse.y); R.setGhost(p ? ui.place : null, p?.x, p?.y, p && G.canPlace(ui.place, 0, p.x, p.y)); } else R.setGhost(null);
    R.frame(dt, ui); hud(); panelT -= dt; if (panelT <= 0) { panelT = .15; panel(); } miniT -= dt; if (miniT <= 0) { miniT = .25; minimap(); }
    if (!$('diplo').hidden && Math.floor(G.S.time) % 2 === 0 && G.S.time - (ui.dT || 0) > 1) { ui.dT = G.S.time; drawDiplo(); }
    fpsA += dt; fpsN++; if (fpsA > 1) { $('fps').textContent = Math.round(fpsN / fpsA) + ' i/s'; fpsA = 0; fpsN = 0; }
    if (G.S.over && !ui.endShown) endScreen(); }
  requestAnimationFrame(frame); }
requestAnimationFrame(frame);
}
