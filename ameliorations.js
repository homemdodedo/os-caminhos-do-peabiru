// ===== Améliorations proposées par chaque bâtiment : technique (T), personnages (P), construction (C) =====
{
const B = G.BUILDINGS, T = G.TECHS;
G.UPS = {
  t_centre: { name: 'Conseil des lignages', cost: { f: 150, b: 80 }, time: 30, up: 'T', of: 'centre', desc: 'Le centre forme ses habitants 30 % plus vite, savoir +0,4/s.' },
  p_centre: { name: 'Hottes et paniers', cost: { f: 200, b: 60 }, time: 30, up: 'P', of: 'centre', desc: 'Chaque villageois porte 5 unités de plus et gagne 20 % de points de vie.' },
  c_centre: { name: 'Grande cour pavée', cost: { b: 200, p: 120 }, time: 36, age: 2, up: 'C', of: 'centre', desc: 'Centre : points de vie +30 %, attaque +2, loge 5 habitants de plus.' },
  t_maison: { name: 'Métiers à tisser', cost: { f: 120, b: 100 }, time: 30, up: 'T', of: 'maison', desc: 'Artisanat 30 % plus rapide.' },
  p_maison: { name: 'Hamacs et berceaux', cost: { f: 180 }, time: 30, up: 'P', of: 'maison', desc: 'Naissances +20 %, les enfants grandissent 25 % plus vite.' },
  c_maison: { name: 'Toits épais et étage', cost: { b: 200, p: 80 }, time: 36, up: 'C', of: 'maison', desc: 'Chaque maison loge 1 habitant de plus, points de vie +30 %.' },
  t_grenier: { name: 'Séchage et fumage', cost: { f: 100, b: 80 }, time: 30, up: 'T', of: 'grenier', desc: 'Pêche et viande de chasse +20 %.' },
  p_grenier: { name: 'Cueilleuses expertes', cost: { f: 120 }, time: 30, up: 'P', of: 'grenier', desc: 'Cueillette +25 %.' },
  c_grenier: { name: 'Silos ventilés', cost: { b: 140, p: 60 }, time: 36, up: 'C', of: 'grenier', desc: 'Le peuple consomme 10 % de nourriture en moins, grenier : points de vie +30 %.' },
  t_entrepot: { name: 'Coins et leviers', cost: { f: 120, p: 60 }, time: 30, up: 'T', of: 'entrepot', desc: 'Récolte de bois, de pierre et d’or +10 %.' },
  p_entrepot: { name: 'Porteurs entraînés', cost: { f: 140 }, time: 30, up: 'P', of: 'entrepot', desc: 'Les villageois chargés marchent 20 % plus vite.' },
  c_entrepot: { name: 'Aires de tri', cost: { b: 150, p: 50 }, time: 36, up: 'C', of: 'entrepot', desc: 'Chaque dépôt de bois, de pierre ou d’or rapporte 5 % de plus, entrepôt : points de vie +30 %.' },
  t_champ: { name: 'Semences choisies', cost: { f: 160 }, time: 30, up: 'T', of: 'champ', desc: 'Récolte des champs +10 %.' },
  p_champ: { name: 'Chants de travail', cost: { f: 120, b: 40 }, time: 30, up: 'P', of: 'champ', desc: 'Travail aux champs 10 % plus rapide.' },
  c_champ: { name: 'Rigoles et billons', cost: { b: 160, p: 60 }, time: 36, up: 'C', of: 'champ', desc: 'Les champs poussent 15 % plus vite.' },
  c_caserne: { name: 'Cour d’armes', cost: { b: 220, p: 100 }, time: 36, up: 'C', of: 'caserne', desc: 'La caserne forme les soldats 20 % plus vite, points de vie +30 %.' },
  t_soins: { name: 'Contrepoisons', cost: { f: 120, b: 60 }, time: 30, up: 'T', of: 'soins', desc: 'Le poison agit trois fois moins longtemps sur tes habitants.' },
  p_soins: { name: 'Guérisseurs itinérants', cost: { f: 180, o: 40 }, time: 30, up: 'P', of: 'soins', desc: 'Guérisseurs : points de vie +30 %, soins +20 %.' },
  c_soins: { name: 'Jardin de simples', cost: { b: 130, p: 60 }, time: 36, up: 'C', of: 'soins', desc: 'La maison des remèdes soigne deux fois plus vite autour d’elle, points de vie +30 %.' },
  t_marche: { name: 'Poids et mesures', cost: { f: 150, o: 80 }, time: 30, up: 'T', of: 'marche', desc: 'Chaque voyage de commerce rapporte 15 % d’or en plus.' },
  p_marche: { name: 'Caravaniers aguerris', cost: { f: 180, b: 60 }, time: 30, up: 'P', of: 'marche', desc: 'Caravanes : points de vie +40 %, vitesse +15 %.' },
  c_marche: { name: 'Étals couverts', cost: { b: 200, p: 80 }, time: 36, up: 'C', of: 'marche', desc: 'Frais d’échange réduits de 20 à 12 %, marché : points de vie +30 %.' },
  t_embarcadere: { name: 'Filets et nasses', cost: { b: 120, f: 60 }, time: 30, up: 'T', of: 'embarcadere', desc: 'Pêche +20 %.' },
  p_embarcadere: { name: 'Équipages aguerris', cost: { f: 160, b: 60 }, time: 30, up: 'P', of: 'embarcadere', desc: 'Bateaux : points de vie +30 %, attaque des pêcheurs +2.' },
  c_embarcadere: { name: 'Quai renforcé', cost: { b: 200, p: 60 }, time: 36, up: 'C', of: 'embarcadere', desc: 'Bateaux construits 25 % plus vite, embarcadère : points de vie +30 %.' },
  t_temple: { name: 'Offrandes', cost: { f: 200, o: 100 }, time: 30, age: 2, up: 'T', of: 'temple', desc: 'Conversion 20 % plus rapide, savoir +5 %.' },
  p_temple: { name: 'Tenues rituelles', cost: { f: 220, o: 60 }, time: 30, age: 2, up: 'P', of: 'temple', desc: 'Religieux : points de vie +40 %, vitesse +10 %.' },
  c_temple: { name: 'Grand autel', cost: { b: 120, p: 220 }, time: 36, age: 2, up: 'C', of: 'temple', desc: 'Le temple soigne deux fois plus vite autour de lui, points de vie +30 %.' },
  t_tour: { name: 'Réserves de traits', cost: { b: 120, p: 120 }, time: 30, up: 'T', of: 'tour', desc: 'Tours : attaque +3.' },
  p_tour: { name: 'Guetteurs exercés', cost: { f: 180 }, time: 30, up: 'P', of: 'tour', desc: 'Tours : portée +1.' },
  c_tour: { name: 'Parapet épais', cost: { b: 80, p: 200 }, time: 36, up: 'C', of: 'tour', desc: 'Tours : points de vie +30 %.' },
  t_moulin: { name: 'Farine fine', cost: { f: 150, p: 60 }, time: 30, up: 'T', of: 'moulin', desc: 'Tant que tu as un moulin, tout le peuple travaille 3 % plus vite.' },
  p_moulin: { name: 'Meunières habiles', cost: { f: 140 }, time: 30, up: 'P', of: 'moulin', desc: 'Mouture 30 % plus rapide.' },
  c_moulin: { name: 'Jarres à farine', cost: { b: 120, p: 100 }, time: 36, up: 'C', of: 'moulin', desc: 'Réserve de farine +50 %, moulin : points de vie +30 %.' },
  t_place: { name: 'Tambours et flûtes', cost: { f: 120, b: 80 }, time: 30, up: 'T', of: 'place', desc: 'Rituels possibles 30 % plus souvent.' },
  p_place: { name: 'Maîtres de danse', cost: { f: 180 }, time: 30, up: 'P', of: 'place', desc: 'Après un loisir, le regain de force dure 40 % de plus.' },
  c_place: { name: 'Grand foyer', cost: { b: 120, p: 120 }, time: 36, up: 'C', of: 'place', desc: 'On guérit deux fois plus vite pendant les loisirs, place : points de vie +30 %.' },
  t_palissade: { name: 'Fondations tassées', cost: { b: 120, p: 40 }, time: 30, up: 'T', of: 'palissade', desc: 'Palissades et portes se construisent 40 % plus vite.' },
  p_palissade: { name: 'Équipes de bâtisseurs', cost: { f: 160, b: 60 }, time: 30, up: 'P', of: 'palissade', desc: 'Tous les chantiers avancent 10 % plus vite.' },
  c_palissade: { name: 'Pieux doublés', cost: { b: 250, p: 80 }, time: 36, up: 'C', of: 'palissade', desc: 'Palissades et portes : points de vie +50 %, plus hautes.' },
  t_savoirs: { name: 'Récits copiés', cost: { f: 150, o: 60 }, time: 30, up: 'T', of: 'savoirs', desc: 'Les savoirs coûtent 6 % de moins.' },
  p_savoirs: { name: 'Jeunes apprentis', cost: { f: 200 }, time: 30, up: 'P', of: 'savoirs', desc: 'Chaque enfant rapporte 0,05 savoir par seconde.' },
  c_savoirs: { name: 'Salle des quipus', cost: { b: 180, p: 100 }, time: 36, up: 'C', of: 'savoirs', desc: 'Chaque maison des savoirs donne 0,5 savoir de plus par seconde, points de vie +30 %.' },
  t_monument: { name: 'Alignement des astres', cost: { f: 200, o: 150 }, time: 30, age: 2, up: 'T', of: 'monument', desc: 'Savoir +10 %.' },
  p_monument: { name: 'Pèlerins', cost: { f: 300 }, time: 30, age: 2, up: 'P', of: 'monument', desc: 'Naissances +15 %.' },
  c_monument: { name: 'Socle taillé', cost: { b: 200, p: 300 }, time: 36, age: 2, up: 'C', of: 'monument', desc: 'Monument : points de vie +30 %.' }
};
G.UPCAT = { T: 'Techno', P: 'Peuple', C: 'Bâti' }; G.UPNOTE = { T: 'Amélioration technique', P: 'Amélioration des personnages', C: 'Amélioration du bâtiment' };
for (const k in G.UPS) { T[k] = G.UPS[k]; const b = B[T[k].of]; if (b.techs) b.techs.push(k); else b.techs = [k]; }
B.porte.techs = B.palissade.techs;
G.upsOf = type => (B[type].techs || []).filter(k => T[k].up);
const has = (P, k) => P.techs.has(k), fam = t => t === 'porte' ? 'palissade' : t;
G.upBuilt = (P, type) => !!P && has(P, 'c_' + fam(type));

// ---------- unités (appelé par G.stat) ----------
G.upStat = (P, e, st) => { const v = (k, x) => { if (has(P, k)) st.hp = Math.round(st.hp * x); };
  if (e.type === 'villageois') v('p_centre', 1.2); if (st.cat === 'sante') v('p_soins', 1.3);
  if (e.type === 'caravane' && has(P, 'p_marche')) { v('p_marche', 1.4); st.speed *= 1.15; } if (st.boat && has(P, 'p_embarcadere')) { v('p_embarcadere', 1.3); if (st.atk) st.atk += 2; }
  if (st.cat === 'religieux' && has(P, 'p_temple')) { v('p_temple', 1.4); st.speed *= 1.1; } };
G.upRate = (P, task, u) => { let r = 1; const y = task.type; if ((y === 'poisson' || y === 'carcasse') && has(P, 't_grenier')) r *= 1.2; if (y === 'poisson' && has(P, 't_embarcadere')) r *= 1.2; if (y === 'baies' && has(P, 'p_grenier')) r *= 1.25; if (y === 'champ' && has(P, 'p_champ')) r *= 1.1; if (task.res !== 'f' && has(P, 't_entrepot')) r *= 1.1; return r; };
G.upCap = u => u.type === 'villageois' && has(G.S.players[u.owner], 'p_centre') ? 5 : 0;
const pace0 = G.pace; G.pace = u => pace0(u) * (u.carry && u.state === 'return' && u.type === 'villageois' && has(G.S.players[u.owner], 'p_entrepot') ? 1.2 : 1);

// ---------- bâtiments et production ----------
const mh0 = G.bmaxhp; G.bmaxhp = b => { const P = G.S.players[b.owner]; return mh0(b) * (G.upBuilt(P, b.type) ? B[b.type].wall ? 1.5 : 1.3 : 1); };
G.upTrain = (P, b, q) => q.tech ? 1 : (b.type === 'centre' && has(P, 't_centre') ? 1.3 : 1) * (b.type === 'caserne' && has(P, 'c_caserne') ? 1.2 : 1) * (b.type === 'embarcadere' && has(P, 'c_embarcadere') ? 1.25 : 1);
G.upHeal = (P, b) => (b.type === 'soins' || b.type === 'temple') && has(P, 'c_' + b.type) ? 2 : 1;
G.upBuild = (P, d) => (has(P, 'p_palissade') ? 1.1 : 1) * (d.wall && has(P, 't_palissade') ? 1.4 : 1);
G.upHouse = (P, b) => (b.type === 'maison' && has(P, 'c_maison') ? 1 : 0) + (b.type === 'centre' && has(P, 'c_centre') ? 5 : 0);
G.upBirth = P => (has(P, 'p_maison') ? 1.2 : 1) * (has(P, 'p_monument') ? 1.15 : 1);
G.upFee = P => P && has(P, 'c_marche') ? .88 : .8;
const gk0 = G.growK; G.growK = P => gk0(P) * (has(P, 'c_champ') ? 1.15 : 1);
const fu0 = G.foodUse; G.foodUse = P => fu0(P) * (has(P, 'c_grenier') ? .9 : 1);
const wk0 = G.workK; G.workK = (P, u) => wk0(P, u) * (P.mills && has(P, 't_moulin') ? 1.03 : 1);
const cn0 = G.convNeed; G.convNeed = (P, t) => cn0(P, t) * (has(P, 't_temple') ? .8 : 1);
const ts0 = G.towerStat; G.towerStat = b => { const s = ts0(b), P = G.S.players[b.owner]; if (has(P, 't_tour')) s.atk += 3; if (has(P, 'p_tour')) s.range += 1; return s; };
const sr0 = G.sciRate; G.sciRate = P => { let r = sr0(P) * (has(P, 't_temple') ? 1.05 : 1) * (has(P, 't_monument') ? 1.1 : 1); if (has(P, 't_centre')) r += .4; if (has(P, 'p_savoirs')) r += (P.cats.enfant || 0) * .05; if (has(P, 'c_savoirs')) for (const b of G.S.blds.values()) if (b.owner === P.id && b.type === 'savoirs' && b.built) r += .5; return r; };
const sc0 = G.sciCost; G.sciCost = (P, k) => { const c = sc0(P, k); return has(P, 't_savoirs') ? Math.round(c * .94) : c; };
// à la fin d'une amélioration, personnages et bâtiments gardent la même proportion de points de vie
G.upSnap = P => { const L = []; for (const u of G.S.movs.values()) if (u.cat === 'u' && u.owner === P.id) L.push([u, u.hp / G.stat(u).hp, 0]); for (const b of G.S.blds.values()) if (b.owner === P.id && b.built) L.push([b, b.hp / G.bmaxhp(b), 1]); return () => { for (const [e, k, b] of L) e.hp = k * (b ? G.bmaxhp(e) : G.stat(e).hp); }; };

// ---------- l'ordinateur (et ton peuple en autonomie) améliore un bâtiment à la fois, sans vider ses réserves ----------
G.upAI = (P, mine, saving, hoard) => { const S = G.S; if (saving || P.upT > S.time || S.time < 240) return; const L = []; for (const b of mine) { if (b.cat !== 'b' || !b.built || b.queue.some(q => q.tech) || b.queue.length > 2) continue; for (const k of G.upsOf(b.type)) { const t = T[k]; if (P.techs.has(k) || P.researching.has(k) || (t.age && P.age < t.age)) continue; const c = G.techCost(t); if (hoard && c.o) continue; if (Object.keys(c).every(r => P.res[r] >= c[r] * 1.7 + (r === 'f' ? 100 : 60))) L.push([b, k]); } }
  if (!L.length) { P.upT = S.time + 8; return; } const [b, k] = L[Math.floor(S.rand() * L.length)]; if (G.train(b, k)) P.upT = S.time + 55; };
}
