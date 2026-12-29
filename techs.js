// ===== Arbre des savoirs (inspiré de Civilization V), merveilles naturelles et vestiges =====
{
// col : colonne de l'arbre, row : ligne ; req : prérequis ; age : âge requis
G.TREE = {
  agriculture: { name: 'Agriculture', col: 0, row: 3.5, req: [], cost: 0, desc: 'Le maïs, la pomme de terre et le manioc. Connu dès le départ.' },
  poterie: { name: 'Poterie', col: 1, row: 1, req: ['agriculture'], cost: 60, desc: 'Jarres et réserves : récolte des champs +15 %.' },
  pistage: { name: 'Pistage', col: 1, row: 3.5, req: ['agriculture'], cost: 60, desc: 'Lire les traces : chasse et carcasses +25 %.' },
  outils: { name: 'Taille de la pierre', col: 1, row: 5.5, req: ['agriculture'], cost: 60, desc: 'Pierre et or +20 %.' },
  coton: { name: 'Tissage', col: 1, row: 7, req: ['agriculture'], cost: 60, desc: 'Armures de coton matelassé : soldats +1 armure. Artisanat +25 %.' },
  calendrier: { name: 'Calendrier', col: 2, row: 0, req: ['poterie'], cost: 120, desc: 'Suivre les saisons : les champs poussent 25 % plus vite.' },
  mouture: { name: 'Mouture', col: 1, row: 2.25, req: ['agriculture'], cost: 60, desc: 'Meules et râpes : débloque le moulin à farine.' },
  feu: { name: 'Torches et brûlis', col: 2, row: 6.6, req: ['outils'], cost: 120, desc: 'Le feu comme outil et comme arme : les soldats peuvent incendier, champs +10 % de récolte, porteurs de feu.' },
  galettes: { name: 'Pains et galettes', col: 3, row: 3, req: ['mouture'], cost: 350, age: 2, desc: 'La farine devient pain : travail +10 %, les blessés au repos se remettent.' },
  chicha: { name: 'Boissons fermentées', col: 4, row: 4, req: ['galettes'], cost: 520, age: 2, desc: 'Chicha ou cauim : cuisine de fête, travail +14 %, repos et rituels plus bénéfiques.' },
  siege: { name: 'Art du siège', col: 4, row: 5.5, req: ['architecture'], cost: 520, age: 2, desc: 'Débloque le bélier porté.' },
  quipu: { name: 'Quipu', col: 2, row: 1, req: ['poterie'], cost: 120, desc: 'Compter avec des cordelettes nouées : savoir +15 %. Débloque la Maison des savoirs.' },
  terrasses: { name: 'Terrasses', col: 2, row: 2, req: ['poterie'], cost: 120, desc: 'Champs en terrasses : travail des champs +20 %.' },
  plantes: { name: 'Plantes médicinales', col: 2, row: 3, req: ['pistage'], cost: 120, desc: 'Pharmacopée de la forêt : soins +50 %.' },
  fronde: { name: 'Arc et fronde', col: 2, row: 4, req: ['pistage'], cost: 120, desc: 'Tireurs : attaque +1, portée +1.' },
  haches: { name: 'Haches polies', col: 2, row: 5.5, req: ['outils'], cost: 120, desc: 'Bois +20 %.' },
  rites: { name: 'Grands rites', col: 3, row: 0, req: ['calendrier'], cost: 350, age: 2, desc: 'Conversion plus rapide, portée des prêtres +2.' },
  hydraulique: { name: 'Champs surélevés', col: 3, row: 2, req: ['terrasses'], cost: 350, age: 2, desc: 'Canaux et buttes de culture : récolte des champs +30 %.' },
  sentiers: { name: 'Le Peabirú', col: 3, row: 4, req: ['pistage'], cost: 350, age: 2, desc: 'Les grands chemins : commerce +25 %, vitesse +5 %.' },
  architecture: { name: 'Architecture', col: 3, row: 5.5, req: ['haches'], cost: 350, age: 2, desc: 'Bâtiments +25 % de PV, construction +25 % plus rapide.' },
  cuivre: { name: 'Cuivre arsenical', col: 3, row: 7, req: ['haches'], cost: 350, age: 2, desc: 'Soldats +2 attaque.' },
  astronomie: { name: 'Astronomie', col: 4, row: 0.5, req: ['calendrier', 'quipu'], cost: 520, age: 2, desc: 'Lire le ciel : savoir +20 %, conversion −2 s.' },
  mathematiques: { name: 'Mathématiques', col: 4, row: 2.5, req: ['quipu'], cost: 520, age: 2, desc: 'Tours et centres : attaque +3, portée +2.' },
  alliage: { name: 'Tumbaga', col: 4, row: 7, req: ['cuivre', 'coton'], cost: 520, age: 2, desc: 'Alliage d’or et de cuivre : soldats +1 attaque, +1 armure.' },
  cosmologie: { name: 'Cosmologie', col: 5, row: 0, req: ['rites', 'astronomie'], cost: 700, age: 2, desc: 'Le monde d’en haut et d’en bas : débloque le monument. Prêtres : soins +50 %.' },
  medecine: { name: 'Médecine', col: 5, row: 2, req: ['plantes', 'astronomie'], cost: 700, age: 2, desc: 'Guérisseurs +50 %. Les blessés au repos se soignent seuls.' },
  fortif: { name: 'Fortifications', col: 5, row: 4, req: ['architecture', 'mathematiques'], cost: 700, age: 2, desc: 'Tours et palissades ×2 PV, bâtiments −15 % de dégâts.' },
  routes: { name: 'Grandes routes', col: 5, row: 5.5, req: ['sentiers', 'architecture'], cost: 700, age: 2, desc: 'Réseau de routes : toutes les unités +10 % de vitesse.' },
  confederation: { name: 'Confédération', col: 6, row: 3, req: ['cosmologie', 'routes'], cost: 900, age: 3, desc: 'Alliance des lignages (ayllus) : maisons +3 pop, naissances +50 %.' },
  terrapreta: { name: 'Terra preta', col: 6, row: 1, req: ['hydraulique'], cost: 900, age: 3, desc: 'Terre noire enrichie au charbon : récolte +25 %, champs protégés de la sécheresse.' },
  tambos: { name: 'Relais du chemin', col: 6, row: 5, req: ['routes'], cost: 900, age: 3, desc: 'Tambos et porteurs : étapes du Peabirú +60 %, marche plus rapide sur le chemin.' },
  bronze: { name: 'Bronze à l’étain', col: 6, row: 7, req: ['alliage'], cost: 900, age: 3, desc: 'Armes plus dures : soldats +2 attaque, +1 armure.' },
  solaire: { name: 'Observatoires solaires', col: 7, row: 0, req: ['cosmologie'], cost: 1100, age: 3, desc: 'Piliers alignés sur les solstices : savoir +25 %.' },
  navigation: { name: 'Grandes pirogues', col: 7, row: 4, req: ['tambos'], cost: 1100, age: 3, desc: 'Bateaux +30 % de vitesse, commerce fluvial +30 %.' },
  orfevrerie: { name: 'Cire perdue', col: 7, row: 6.5, req: ['bronze'], cost: 1100, age: 3, desc: 'Orfèvrerie fine : or +25 %, artisanat +50 %.' },
  terresansmal: { name: 'Terre sans mal', col: 8, row: 3, req: ['confederation', 'solaire'], cost: 1500, age: 3, desc: 'Le pays légendaire que cherchaient les Guarani au bout du chemin : travail +15 %.' }
};
G.ERAS = [{ name: 'Âge des villages', cols: [0, 1, 2] }, { name: 'Âge des cités', cols: [3, 4, 5] }, { name: 'Âge des confédérations', cols: [6, 7, 8] }];
const AI_ORDER = ['poterie', 'mouture', 'outils', 'pistage', 'quipu', 'haches', 'calendrier', 'terrasses', 'coton', 'plantes', 'fronde', 'feu', 'cuivre', 'galettes', 'architecture', 'hydraulique', 'siege', 'sentiers', 'rites', 'astronomie', 'alliage', 'mathematiques', 'medecine', 'chicha', 'cosmologie', 'fortif', 'routes', 'terrapreta', 'tambos', 'bronze', 'confederation', 'orfevrerie', 'solaire', 'navigation', 'terresansmal'];

// merveilles naturelles : le premier peuple qui les découvre reçoit un bonus durable
G.WONDERS = {
  titicaca: { name: 'Lac sacré des totoras', region: 0, desc: 'Berceau du Soleil sur le grand lac d’altitude.', bonus: 'Savoir +20 %.' },
  apu: { name: 'Apu enneigé', region: 0, desc: 'Montagne sacrée, esprit protecteur des Andes.', bonus: 'Soldats +1 attaque.' },
  tepui: { name: 'Tepuy', region: 1, desc: 'Montagne de table aux falaises vertigineuses.', bonus: 'Savoir +10 %.' },
  chutes: { name: 'Grandes chutes', region: 1, desc: 'Des centaines de cascades dans la brume.', bonus: 'Récolte +10 %.' },
  samauma: { name: 'Samaúma géant', region: 1, desc: 'L’arbre-mère, si haut qu’il touche les nuages.', bonus: 'Naissances +50 %.' }
};
const RUIN_GIFTS = [
  { txt: 'Des quipus anciens : +60 savoir', f: P => { P.sci += 60; } },
  { txt: 'Une cache d’or : +100 or', f: P => { P.res.o += 100; } },
  { txt: 'Des réserves oubliées : +120 nourriture', f: P => { P.res.f += 120; } },
  { txt: 'Des survivants se joignent à vous', f: (P, s) => { G.addUnit('villageois', P.id, s.x + .5, s.y + 1.5); } },
  { txt: 'Une carte gravée révèle la région', f: (P, s) => { if (P.id === 0) { const S = G.S; for (let y = s.y - 14; y <= s.y + 14; y++) for (let x = s.x - 14; x <= s.x + 14; x++) if (x >= 0 && y >= 0 && x < S.W && y < S.H && (x - s.x) ** 2 + (y - s.y) ** 2 < 196) S.explored[y * S.W + x] = 1; } else P.sci += 30; } }
];

G.techAvail = (P, k) => { const t = G.TREE[k]; return !P.techs.has(k) && t.req.every(r => P.techs.has(r)) && (!t.age || P.age >= t.age); };
// choisir une recherche : les prérequis manquants sont mis en file, comme dans Civilization
G.setResearch = (P, k) => { if (P.techs.has(k)) return; const path = [], seen = new Set();
  const visit = x => { if (P.techs.has(x) || seen.has(x)) return; seen.add(x); for (const r of G.TREE[x].req) visit(r); path.push(x); }; visit(k);
  P.resQueue = path; P.research = path[0]; };
G.sciRate = P => { const S = G.S; let r = .3 + P.pop * .015;
  for (const e of S.blds.values()) if (e.owner === P.id && e.built) { if (e.type === 'temple') r += .6; else if (e.type === 'savoirs') r += 1.2; else if (e.type === 'centre') r += .3; }
  r += P.cats.religieux * .1;
  r *= 1 + (P.techs.has('quipu') ? .15 : 0) + (P.techs.has('astronomie') ? .2 : 0) + (P.techs.has('solaire') ? .25 : 0) + (P.wonders.has('titicaca') ? .2 : 0) + (P.wonders.has('tepui') ? .1 : 0);
  if (G.evIs('etoile')) r *= 2; if (P.ai) r *= [.85, 1, 1.15][S.diff]; return r; };
G.science = (P, dt) => { P.sciT = (P.sciT || 0) - dt; if (P.sciT > 0) return; const step = 1 - P.sciT; P.sciT = 1;
  P.sciRateV = G.sciRate(P); P.sci += P.sciRateV * step;
  if (!P.research || P.techs.has(P.research) || !G.techAvail(P, P.research)) { P.resQueue = (P.resQueue || []).filter(k => !P.techs.has(k)); P.research = P.resQueue.find(k => G.techAvail(P, k)) || null;
    if (!P.research && (P.ai || P.autoCiv)) { const k = AI_ORDER.find(k => G.techAvail(P, k)); if (k) G.setResearch(P, k); }
    if (!P.research) { if (P.id === 0 && !P.nagged && Object.keys(G.TREE).some(k => G.techAvail(P, k))) { P.nagged = true; G.msg('Choisis une nouvelle découverte (bouton Savoirs, touche S).', 'info'); } return; } }
  const t = G.TREE[P.research]; const prix = G.sciCost(P, P.research); if (P.sci < prix) return;
  P.sci -= prix; P.rc = null; P.techs.add(P.research); P.nagged = false; const done = P.research;
  if (P.id === 0) G.msg('Découverte : ' + t.name + ' ! ' + t.desc, 'ok'); else if (t.col >= 5) G.msg('Les ' + G.CIVS[P.civ].name + ' maîtrisent : ' + t.name + '.', 'info');
  P.resQueue = (P.resQueue || []).filter(k => k !== done); P.research = P.resQueue.find(k => G.techAvail(P, k)) || null; };

// ---------- sites : merveilles naturelles et vestiges ----------
G.placeSites = () => { const S = G.S, W = S.W, H = S.H, rand = S.rand; S.sites = [];
  const far = (x, y, r) => S.players.every(P => Math.hypot(x - P.start[0], y - P.start[1]) > r) && S.sites.every(s => Math.hypot(x - s.x, y - s.y) > 10);
  const free2 = (x, y, n) => { for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (!G.freeTile(x + i, y + j)) return false; return true; };
  const nearWater = (x, y) => { for (let j = -2; j < 4; j++) for (let i = -2; i < 4; i++) { const xx = x + i, yy = y + j; if (xx >= 0 && yy >= 0 && xx < W && yy < H && S.tiles[yy * W + xx] === 1) return true; } return false; };
  for (const k in G.WONDERS) { const w = G.WONDERS[k];
    for (let tr = 0; tr < 3000; tr++) { const x = 3 + Math.floor(rand() * (W - 8)), y = 3 + Math.floor(rand() * (H - 8));
      if (S.region[y * W + x] !== w.region || !far(x, y, 16) || !free2(x, y, 2)) continue;
      if (k === 'titicaca' && tr < 2500 && !(nearWater(x, y) && G.th(x, y) > 1.5)) continue;
      if (k === 'chutes' && tr < 2500 && !nearWater(x, y)) continue;
      if (k === 'apu' && tr < 2500 && G.th(x, y) < 3.4) continue;
      S.sites.push({ id: 's' + S.sites.length, kind: 'wonder', key: k, x, y, found: [] });
      for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) S.block[(y + j) * W + x + i] = -1; break; } }
  for (let n = 0; n < 9; n++) for (let tr = 0; tr < 400; tr++) { const x = 3 + Math.floor(rand() * (W - 6)), y = 3 + Math.floor(rand() * (H - 6));
    if (!far(x, y, 13) || !G.freeTile(x, y)) continue; S.sites.push({ id: 's' + S.sites.length, kind: 'ruin', x, y, reg: S.region[y * W + x], taken: false }); break; } };
G.checkSites = dt => { const S = G.S; S.siteT = (S.siteT || 0) - dt; if (S.siteT > 0) return; S.siteT = .5;
  for (const s of S.sites) { if (s.taken || s.kind === 'etape') continue; const cx = s.x + (s.kind === 'wonder' ? 1 : .5), cy = s.y + (s.kind === 'wonder' ? 1 : .5);
    for (const u of S.movs.values()) { if (u.cat !== 'u' || u.owner < 0) continue; const P = S.players[u.owner], d = Math.hypot(u.x - cx, u.y - cy);
      if (s.kind === 'ruin') { if (d < 1.3) { s.taken = true; const g = RUIN_GIFTS[Math.floor(S.rand() * RUIN_GIFTS.length)]; g.f(P, s);
          if (u.owner === 0) { G.msg('Vestiges anciens : ' + g.txt + '.', 'ok'); S.fx.push({ kind: 'txt', x: cx, y: cy, t: 0, life: 2.5, txt: 'Vestiges !' }); } break; } continue; }
      if (s.found.includes(u.owner) || d > G.UNITS[u.type].sight + 1) continue;
      const first = !s.found.length, w = G.WONDERS[s.key]; s.found.push(u.owner);
      P.sci += first ? 80 : 30; if (first) { P.wonders.add(s.key); P.res.o += 50; }
      if (u.owner === 0) G.msg('Merveille découverte : ' + w.name + ' ! ' + (first ? 'Premiers à la trouver : ' + w.bonus + ' +80 savoir.' : 'Déjà connue d’un autre peuple : +30 savoir.'), 'ok');
      else if (first && S.players[0].alive) G.msg('Les ' + G.CIVS[P.civ].name + ' ont découvert une merveille naturelle.', 'info'); } } };
}
