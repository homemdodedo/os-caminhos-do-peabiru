// ===== Tutoriel : quelques étapes, validées par ce que fait vraiment le joueur =====
{
const T = G.Tuto = { i: -1, base: null }; const $ = id => document.getElementById(id), mine = f => [...G.S.ents.values()].filter(e => e.owner === 0 && f(e));
const touch = () => matchMedia('(hover:none)').matches;
const STEPS = [
  { t: 'Regarder autour', d: () => touch() ? 'Glisse un doigt pour déplacer la vue. Écarte deux doigts pour zoomer.' : 'Déplace la vue avec les flèches ou en poussant la souris au bord de l’écran. La molette zoome.', ok: b => { const c = G.R3.cam; return Math.hypot(c.tx - b.tx, c.ty - b.ty) > 4 || Math.abs(c.dist - b.dist) > 4; } },
  { t: 'Choisir un habitant', d: () => (touch() ? 'Touche' : 'Clique sur') + ' un villageois. Le panneau montre ce qu’il fait et ce qu’il sait bâtir.', ok: () => [...G.ui.sel].some(id => { const e = G.S.ents.get(id); return e && e.owner === 0 && e.cat === 'u'; }) },
  { t: 'Donner un ordre', d: () => (touch() ? 'Villageois sélectionné, touche' : 'Villageois sélectionné, fais un clic droit sur') + ' un arbre, des baies ou des rochers : il ira y travailler.', ok: b => (G.ui.orders || 0) > b.orders },
  { t: 'Bâtir une maison', d: () => 'Sélectionne un villageois (un homme), choisis la maison dans le panneau et pose-la près du centre. Plus de maisons, plus d’habitants.', ok: b => mine(e => e.type === 'maison').length > b.maisons },
  { t: 'Agrandir le village', d: () => 'Sélectionne le centre du village' + (touch() ? '' : ' (touche H)') + ' et forme un nouveau villageois.', ok: b => mine(e => e.type === 'centre').some(e => e.queue.length) || G.S.players[0].vill > b.vill },
  { t: 'Choisir un savoir', d: () => (touch() ? 'Ouvre le menu ≡ puis Savoirs' : 'Ouvre Savoirs (touche S)') + ' et choisis une découverte. La recherche avance toute seule.', ok: () => !!G.S.players[0].research || G.S.players[0].techs.size > 1 },
  { t: 'Pêcher', d: () => 'Bâtis un embarcadère au bord de l’eau : il forme des pêcheurs et de grandes pirogues qui transportent 8 personnes. Un villageois peut aussi pêcher depuis la rive.', ok: () => mine(e => e.type === 'embarcadere').length > 0 || mine(e => e.task && e.task.type === 'poisson').length > 0 },
  { t: 'Moudre la farine', d: () => 'Découvre la Mouture dans l’arbre des savoirs, puis bâtis un moulin : des femmes y feront la farine et le peuple travaillera mieux.', ok: () => mine(e => e.type === 'moulin').length > 0 },
  { t: 'Se défendre', d: () => 'Bâtis une caserne et forme un guerrier. Les soldats gardent la cité et font des rondes.', ok: () => mine(e => e.type === 'caserne').length > 0 },
  { t: 'Suivre le Peabirú', d: () => 'Le grand chemin traverse le continent : on y marche plus vite. Envoie quelques soldats à une étape (carré blanc sur la minicarte) et laisse-les y monter la garde : elle rapporte or et savoir.', ok: () => (G.S.players[0].etapes || 0) > 0 },
  { t: 'Parler aux voisins', d: () => (touch() ? 'Ouvre le menu ≡ puis Diplomatie' : 'Ouvre Diplomatie (touche D)') + ' : posture, commerce, guerre, et où en est chacun dans la course à la victoire.', ok: () => !$('diplo').hidden },
  { t: 'À toi de jouer', d: () => 'Avec l’Autonomie' + (touch() ? '' : ' (touche T)') + ', la cité se gère seule et tu gardes l’offensive. La partie se sauvegarde toute seule.', ok: () => false, last: true }];
const snap = () => ({ ...G.R3.cam, orders: G.ui.orders || 0, maisons: mine(e => e.type === 'maison').length, vill: G.S.players[0].vill || 0 });
const draw = () => { const c = $('tuto'), s = STEPS[T.i]; if (!s) { c.hidden = true; return; } c.hidden = false; c.innerHTML = `<div class="th"><b>${s.t}</b><span>${T.i + 1}/${STEPS.length}</span></div><p>${s.d()}</p><div class="tb">${s.last ? '<button class="tbtn" data-a="fin">Terminer</button>' : '<button class="tbtn" data-a="suite">Passer l’étape</button><button class="tbtn" data-a="fin">Quitter le tutoriel</button>'}</div>`;
  c.querySelectorAll('button').forEach(b => b.onclick = () => b.dataset.a === 'fin' ? T.stop() : T.go(T.i + 1)); };
T.go = i => { T.i = i; T.base = snap(); T.done = 0; draw(); };
T.stop = () => { T.i = -1; $('tuto').hidden = true; G.pref.set('tuto', '0'); };
T.tick = dt => { if (T.i < 0) return; if (T.done) { T.done -= dt; if (T.done <= 0) T.go(T.i + 1); return; } T.w = (T.w || 0) - dt; if (T.w > 0) return; T.w = .3; if (STEPS[T.i].ok(T.base)) { T.done = 1; $('tuto').classList.add('ok'); G.A.play('ok'); setTimeout(() => $('tuto').classList.remove('ok'), 950); } };
}
