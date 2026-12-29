// ===== Données : civilisations, catégories, unités, bâtiments, technologies =====
window.G = window.G || {};
G.RES = { f: 'Nourriture', b: 'Bois', p: 'Pierre', o: 'Or' };
G.CATS = { travailleur: 'Travailleur', soldat: 'Soldat', religieux: 'Religieux', sante: 'Santé', commerce: 'Commerce', fleuve: 'Navigateur', dirigeant: 'Chef', enfant: 'Enfant' };
G.GROW = 150; // secondes pour qu'un enfant devienne adulte (soigné)

// région : andes (hautes terres, à l'ouest) ou amazonie (basses terres, à l'est)
G.CIVS = {
  tiwanaku: { name: 'Tiwanaku', region: 'andes', where: 'Altiplano, lac Titicaca (Bolivie)', color: '#c0392b', stone: '#a79e8e',
    bonus: 'Champs surélevés (suka kollus) : récoltes des champs +25 %.', unique: 'chachapuma', monument: 'Pyramide d’Akapana', relig: 'h',
    histoire: 'Grande cité de pierre près du lac Titicaca. Ses paysans cultivent pommes de terre et quinoa sur des champs surélevés entourés de canaux, qui protègent du gel nocturne.' },
  wari: { name: 'Wari', region: 'andes', where: 'Andes centrales, Ayacucho (Pérou)', color: '#d4a017', stone: '#b3a58c',
    bonus: 'Routes et administration : unités +15 % de vitesse, caravanes +20 % d’or.', unique: 'pikillacta', monument: 'Enceinte de Pikillacta', relig: 'h',
    histoire: 'L’État Wari a relié les Andes par des routes et des centres administratifs. Il comptait déjà avec des quipus. Vers l’an 1000, son pouvoir décline.' },
  chimu: { name: 'Chimú', region: 'andes', where: 'Côte désertique du nord (Pérou)', color: '#2471a3', stone: '#cdb48a',
    bonus: 'Canaux et adobe : nourriture +15 %, bâtiments −20 % de bois.', unique: 'chanchan', monument: 'Citadelle de Chan Chan', relig: 'h',
    histoire: 'Sur la côte désertique, les Chimú creusent de longs canaux d’irrigation. Leur royaume, le Chimor, naît vers 900 ; Chan Chan deviendra la plus grande ville de terre crue d’Amérique.' },
  muisca: { name: 'Muisca', region: 'andes', where: 'Hauts plateaux de Colombie', color: '#1e8449', stone: '#b79a74',
    bonus: 'Orfèvrerie et sel : or +30 %, commerce +20 %.', unique: 'guecha', monument: 'Temple du Soleil de Suamox', relig: 'h',
    histoire: 'Les Muisca commercent le sel, les émeraudes et le coton. Leurs orfèvres fondent des tunjos en or offerts aux dieux, à l’origine de la légende de l’Eldorado.' },
  marajoara: { name: 'Marajoara', region: 'amazonie', where: 'Île de Marajó, embouchure de l’Amazone (Brésil)', color: '#e67e22', stone: '#b5835a',
    bonus: 'Tertres (tesos) : bâtiments +25 % de points de vie ; céramique : commerce +20 %.', unique: 'arqueiro', monument: 'Grand tertre de Camutins', relig: 'hf',
    histoire: 'Les Marajoara élèvent de grands tertres de terre au-dessus des crues. Leurs urnes peintes et leurs nombreuses figurines féminines suggèrent un rôle important des femmes, peut-être dans la vie religieuse.' },
  tapajo: { name: 'Tapajó', region: 'amazonie', where: 'Confluence du Tapajós et de l’Amazone, Santarém (Brésil)', color: '#8e44ad', stone: '#9c7a5b',
    bonus: 'Terra preta : champs +30 % ; les champs poussent plus vite.', unique: 'flecheiro', monument: 'Grande place de Santarém', relig: 'h',
    histoire: 'Autour de Santarém, une grande population vit sur la terra preta, une terre noire fertile créée par l’homme avec charbon et déchets. Ses céramiques à cariatides sont célèbres ; les chroniqueurs redoutaient ses flèches empoisonnées.' },
  tupi: { name: 'Tupi-Guarani', region: 'amazonie', where: 'Forêts et côte atlantique (Brésil)', color: '#16a085', stone: '#a98d6b',
    bonus: 'Migrations et pirogues : unités +10 % de vitesse, chasse +25 %.', unique: 'tacape', monument: 'Grand village aux malocas', relig: 'h',
    histoire: 'Les peuples tupi-guarani étendent leurs villages de grandes maisons collectives (malocas) le long des fleuves et de la côte. Ils cultivent le manioc et voyagent en pirogue. Le pajé guide la vie spirituelle.' }
};

// sexes possibles : h, f. jobs = tâches autorisées (rôles historiques simplifiés)
G.JOBS = {
  h: ['construire', 'bois', 'pierre', 'or', 'chasse', 'champ', 'cueillette', 'peche'],
  f: ['champ', 'cueillette', 'peche']
};
G.JOB_NOTE = 'Rôles historiques : les femmes cultivent et cueillent (bonus +15 %), tout le monde pêche depuis la rive ; les hommes construisent, coupent le bois, extraient la pierre et l’or, chassent et labourent. Quand la nourriture abonde, des femmes se consacrent à l’artisanat (or).';

// stats : hp, atk, arm, range, speed (cases/s), sight, cost, time
G.UNITS = {
  villageois: { name: 'Villageois', nameF: 'Villageoise', cat: 'travailleur', sex: 'hf', hp: 25, atk: 3, arm: 0, range: .9, speed: 2.1, sight: 5, cost: { f: 50 }, time: 12, desc: 'Construit, chasse, cueille, plante et récolte.' },
  guerrier: { name: 'Guerrier à massue', cat: 'soldat', sex: 'h', hp: 60, atk: 8, arm: 1, range: .9, speed: 2, sight: 6, cost: { f: 50, b: 25 }, time: 15, desc: 'Fantassin solide. Défend la cité et peut aussi bâtir.' },
  frondeur: { name: 'Frondeur', cat: 'soldat', sex: 'h', region: 'andes', hp: 30, atk: 4, arm: 0, range: 5.5, speed: 2.1, sight: 7, cost: { f: 30, p: 25 }, time: 14, ranged: true, desc: 'Tire des pierres à la fronde (huaraca).' },
  archer: { name: 'Archer', cat: 'soldat', sex: 'h', region: 'amazonie', hp: 30, atk: 5, arm: 0, range: 6.5, speed: 2.1, sight: 7, cost: { f: 30, b: 30 }, time: 14, ranged: true, desc: 'Arc en bois de palmier et longues flèches.' },
  lancier: { name: 'Porte-bouclier', cat: 'soldat', sex: 'h', hp: 80, atk: 5, arm: 3, range: 1, speed: 1.8, sight: 6, cost: { f: 60, o: 20 }, time: 18, age: 2, desc: 'Bouclier et armure de coton matelassé.' },
  propulseur: { name: 'Lanceur de propulseur', cat: 'soldat', sex: 'h', hp: 35, atk: 8, arm: 0, range: 5, speed: 2, sight: 7, cost: { f: 40, b: 40 }, time: 16, age: 2, ranged: true, desc: 'Javelots lancés au propulseur.' },
  chachapuma: { name: 'Chachapuma', cat: 'soldat', sex: 'h', hp: 110, atk: 13, arm: 2, range: 1, speed: 2, sight: 6, cost: { f: 60, o: 60 }, time: 20, age: 2, unique: true, desc: 'Guerrier-puma de Tiwanaku.' },
  pikillacta: { name: 'Soldat de Pikillacta', cat: 'soldat', sex: 'h', hp: 90, atk: 10, arm: 3, range: 1, speed: 2.4, sight: 7, cost: { f: 60, o: 50 }, time: 18, age: 2, unique: true, desc: 'Troupe d’élite wari, rapide.' },
  chanchan: { name: 'Gardien de Chan Chan', cat: 'soldat', sex: 'h', hp: 70, atk: 9, arm: 1, range: 6.5, speed: 2, sight: 8, cost: { f: 50, o: 60 }, time: 18, age: 2, unique: true, ranged: true, desc: 'Frondeur d’élite aux pierres de cuivre.' },
  guecha: { name: 'Güecha', cat: 'soldat', sex: 'h', hp: 100, atk: 12, arm: 2, range: 1, speed: 2.2, sight: 7, cost: { f: 60, o: 50 }, time: 18, age: 2, unique: true, desc: 'Guerrier muisca d’élite des frontières.' },
  arqueiro: { name: 'Archer des tesos', cat: 'soldat', sex: 'h', hp: 60, atk: 9, arm: 1, range: 7.5, speed: 2, sight: 9, cost: { f: 50, b: 40, o: 30 }, time: 18, age: 2, unique: true, ranged: true, desc: 'Archer d’élite tirant depuis les tertres.' },
  flecheiro: { name: 'Archer au curare', cat: 'soldat', sex: 'h', hp: 50, atk: 6, arm: 0, range: 5.5, speed: 2.1, sight: 8, cost: { f: 50, o: 50 }, time: 18, age: 2, unique: true, ranged: true, poison: true, desc: 'Ses flèches empoisonnées blessent dans la durée.' },
  tacape: { name: 'Guerrier au tacape', cat: 'soldat', sex: 'h', hp: 95, atk: 12, arm: 1, range: 1, speed: 2.4, sight: 7, cost: { f: 60, b: 20, o: 40 }, time: 18, age: 2, unique: true, desc: 'Massue de bois dur décorée, frappe lourde.' },
  eclaireur: { name: 'Coureur éclaireur', cat: 'soldat', sex: 'h', hp: 35, atk: 2, arm: 0, range: .9, speed: 3.1, sight: 10, cost: { f: 60 }, time: 12, desc: 'Parcourt seul les terres inconnues, trouve les vestiges et prend contact avec les autres peuples.' },
  belier: { name: 'Bélier porté', cat: 'soldat', sex: 'h', hp: 160, atk: 18, arm: 2, range: .9, speed: 1.3, sight: 5, cost: { b: 150, f: 80 }, time: 26, age: 2, tech: 'siege', desc: 'Quatre porteurs et un tronc : dégâts ×3 contre les bâtiments.' },
  portefeu: { name: 'Porteur de feu', cat: 'soldat', sex: 'h', hp: 45, atk: 6, arm: 0, range: 3.5, speed: 1.9, sight: 7, cost: { f: 60, b: 60, o: 20 }, time: 20, age: 2, tech: 'feu', ranged: true, desc: 'Lance des pots de braises et de résine : incendie les bâtiments et brûle les ennemis.' },
  chef: { name: 'Chef de guerre', cat: 'soldat', sex: 'h', hp: 170, atk: 14, arm: 3, range: 1, speed: 2.1, sight: 8, cost: { f: 120, o: 120 }, time: 28, age: 3, desc: 'Sa présence galvanise les soldats proches : +30 % d’attaque.' },
  cacique: { name: 'Cacique', nameF: 'Cacica', cat: 'dirigeant', sex: 'h', hp: 150, atk: 9, arm: 2, range: 1, speed: 2, sight: 8, cost: { f: 100 }, time: 0, desc: 'Dirige le village : il tient conseil, fixe une priorité et répartit les tâches. Autour de lui, on travaille 10 % plus vite. S’il meurt, un successeur est choisi après une minute de deuil.' },
  pretre: { name: 'Prêtre', nameF: 'Prêtresse', cat: 'religieux', sex: 'civ', hp: 30, atk: 0, arm: 0, range: 6, speed: 1.8, sight: 8, cost: { f: 40, o: 80 }, time: 20, desc: 'Soigne, bénit les soldats, convertit les ennemis, bâtit et renforce les bâtiments.' },
  guerisseur: { name: 'Guérisseur', nameF: 'Guérisseuse', cat: 'sante', sex: 'hf', hp: 30, atk: 0, arm: 0, range: 2, speed: 2.1, sight: 8, cost: { f: 60, b: 20 }, time: 15, desc: 'Soigne vite les blessés, bâtit et renforce les bâtiments.' },
  enfant: { name: 'Garçon', nameF: 'Fille', cat: 'enfant', sex: 'hf', hp: 12, atk: 0, arm: 0, range: .5, speed: 1.7, sight: 4, cost: { f: 40 }, time: 0, desc: 'Né au village. Grandit auprès des femmes : les garçons deviennent guerriers, les filles villageoises.' },
  pecheur: { name: 'Pêcheur en balsa de totora', nameA: 'Pêcheur en pirogue', cat: 'fleuve', sex: 'h', boat: true, cap: 3, ranged: true, hp: 45, atk: 4, arm: 0, range: 5, speed: 1.9, sight: 6, cost: { b: 60 }, time: 16, desc: 'Pêche seul les bancs de poissons et rapporte ses prises à l’embarcadère. Transporte aussi 3 personnes et tire à l’arc sur les ennemis à portée.' },
  pirogue: { name: 'Grande balsa de totora', nameA: 'Grande pirogue', cat: 'fleuve', sex: 'h', boat: true, cap: 8, hp: 110, atk: 0, arm: 1, range: 1, speed: 2.8, sight: 7, cost: { b: 100, f: 30 }, time: 22, desc: 'Transporte 8 personnes sur l’eau : les tireurs embarqués peuvent tirer. Fait aussi le commerce avec l’embarcadère d’un partenaire.' },
  caravane: { name: 'Caravane de lamas', nameA: 'Porteurs', cat: 'commerce', sex: 'h', hp: 60, atk: 0, arm: 1, range: 1, speed: 1.7, sight: 5, cost: { f: 60, b: 40 }, time: 20, desc: 'Fait le commerce avec un marché partenaire et rapporte de l’or.' }
};
G.NAMES_REGION = { cacique: { tiwanaku: 'Mallku', wari: 'Curaca', chimu: 'Alaec', muisca: 'Sihipkua', tupi: 'Morubixaba' }, pretre: { tupi: 'Pajé', muisca: 'Chyquy', tapajo: 'Chamane' } };

// hp, viande, vitesse ; flee : s'enfuit ; aggro : attaque à cette distance ; dmg : morsure ; sinon l'animal se défend
G.FAUNA = {
  vigogne: { name: 'Vigogne', region: 'andes', hp: 12, food: 120, speed: 2.6, flee: true },
  guanaco: { name: 'Guanaco', region: 'andes', hp: 18, food: 150, speed: 2.7, flee: true },
  alpaga: { name: 'Alpaga', region: 'andes', hp: 14, food: 130, speed: 1.7, flee: true },
  taruca: { name: 'Cerf taruca', region: 'andes', hp: 18, food: 160, speed: 3, flee: true },
  viscache: { name: 'Viscache', region: 'andes', hp: 5, food: 40, speed: 2.8, flee: true },
  renard: { name: 'Renard des Andes', region: 'andes', hp: 10, food: 40, speed: 3, flee: true },
  suri: { name: 'Suri (nandou)', region: 'andes', hp: 14, food: 110, speed: 3.1, flee: true },
  flamant: { name: 'Flamant des Andes', region: 'andes', hp: 5, food: 40, speed: 2.4, flee: true },
  ours: { name: 'Ours à lunettes', region: 'andes', hp: 55, food: 240, speed: 1.9, flee: false, dmg: 6 },
  puma: { name: 'Puma', region: 'andes', hp: 38, food: 100, speed: 2.7, flee: false, aggro: 3, dmg: 5 },
  tapir: { name: 'Tapir', region: 'amazonie', hp: 40, food: 300, speed: 1.6, flee: false, dmg: 4 },
  pecari: { name: 'Pécari', region: 'amazonie', hp: 20, food: 140, speed: 2.4, flee: false, aggro: 3, dmg: 3 },
  capybara: { name: 'Capybara', region: 'amazonie', hp: 18, food: 170, speed: 2, flee: true },
  agouti: { name: 'Agouti', region: 'amazonie', hp: 5, food: 45, speed: 2.8, flee: true },
  tatou: { name: 'Tatou', region: 'amazonie', hp: 16, food: 60, speed: 1.4, flee: true },
  fourmilier: { name: 'Grand fourmilier', region: 'amazonie', hp: 32, food: 150, speed: 1.5, flee: false, dmg: 5 },
  jaguar: { name: 'Jaguar', region: 'amazonie', hp: 48, food: 110, speed: 2.8, flee: false, aggro: 3.2, dmg: 6 },
  caiman: { name: 'Caïman', region: 'amazonie', hp: 45, food: 150, speed: 1.5, flee: false, aggro: 2, dmg: 6 }
};

G.BUILDINGS = {
  centre: { name: 'Centre du village', size: 3, hp: 2000, cost: { b: 300, p: 150 }, time: 90, pop: 10, drop: 'fbpo', sight: 9, atk: 5, range: 6, train: ['villageois', 'eclaireur'], techs: ['age2', 'age3'], desc: 'Cœur de la cité.' },
  maison: { name: 'Maison', nameA: 'Maloca', size: 2, hp: 400, cost: { b: 30 }, time: 15, pop: 5, sight: 3, desc: '+5 de population.' },
  grenier: { name: 'Grenier (qollqa)', nameA: 'Grenier', size: 2, hp: 600, cost: { b: 80 }, time: 25, drop: 'f', sight: 4, desc: 'Dépôt de nourriture.' },
  entrepot: { name: 'Entrepôt', size: 2, hp: 600, cost: { b: 80 }, time: 25, drop: 'bpo', sight: 4, desc: 'Dépôt de bois, pierre et or.' },
  champ: { name: 'Champ', size: 2, hp: 100, cost: { b: 60 }, time: 10, field: true, sight: 1, desc: 'À planter, puis récolter quand c’est mûr.' },
  caserne: { name: 'Caserne', size: 3, hp: 1200, cost: { b: 150 }, time: 40, sight: 5, military: true, train: ['guerrier', 'TIR', 'lancier', 'propulseur', 'UNIQUE', 'chef', 'belier', 'portefeu'], techs: ['armes1', 'armes2', 'armes3', 'armure1', 'armure2', 'tir1', 'tir2', 'entr1', 'entr2'], desc: 'Forme les soldats et améliore leurs armes, leurs protections et leur entraînement.' },
  soins: { name: 'Maison des remèdes', size: 2, hp: 600, cost: { b: 100 }, time: 30, sight: 5, heal: 1.5, train: ['guerisseur'], desc: 'Forme les guérisseurs. Soigne autour d’elle.' },
  marche: { name: 'Marché', size: 3, hp: 1000, cost: { b: 175 }, time: 40, sight: 5, market: true, train: ['caravane'], desc: 'Caravanes vers les partenaires, et échange de tes surplus.' },
  embarcadere: { name: 'Embarcadère', size: 2, hp: 700, cost: { b: 110 }, time: 30, drop: 'f', sight: 6, shore: true, train: ['pecheur', 'pirogue'], desc: 'À bâtir au bord de l’eau. Dépôt de poisson, pirogues de pêche et de transport.' },
  temple: { name: 'Temple', size: 3, hp: 1500, cost: { p: 200, o: 50 }, time: 50, age: 2, sight: 6, heal: 1, train: ['pretre'], desc: 'Forme les religieux.' },
  tour: { name: 'Tour de guet', size: 2, hp: 900, cost: { p: 120, b: 40 }, time: 35, sight: 9, atk: 7, range: 7, military: true, desc: 'Tire sur les ennemis proches. De 1 à 5 guerriers peuvent s’y réfugier : elle tire alors plus fort, plus loin et sur plusieurs cibles, et son armure augmente de 10 % par guerrier.' },
  moulin: { name: 'Moulin à farine', size: 2, hp: 500, cost: { b: 70, p: 40 }, time: 25, sight: 4, tech: 'mouture', desc: 'Meules de pierre, râpes et presses : des femmes y changent la récolte en farine. Le peuple mange mieux, consomme moins et travaille plus vite.' },
  place: { name: 'Place cérémonielle', nameA: 'Terreiro', size: 3, hp: 300, cost: { b: 50, p: 40 }, time: 20, sight: 4, open: true, desc: 'Danse, musique, récits et jeu de balle autour du feu. On s’y repose et on y guérit plus vite ; les rituels y prennent place.' },
  palissade: { name: 'Palissade', size: 1, hp: 300, cost: { b: 8 }, time: 4, sight: 1, military: true, wall: true, desc: 'Clique, puis dessine le tracé en gardant le bouton enfoncé : les travailleurs le bâtissent. Arrête les ennemis tant qu’elle n’est pas détruite.' },
  savoirs: { name: 'Maison des savoirs', nameA: 'Maison des anciens', size: 2, hp: 700, cost: { b: 120, p: 60 }, time: 35, sight: 5, tech: 'quipu', desc: 'Les anciens y gardent les quipus et les récits : savoir +1,2/s.' },
  monument: { name: 'Monument', size: 4, hp: 4000, cost: { b: 600, p: 800, o: 600 }, time: 150, age: 2, tech: 'cosmologie', sight: 8, desc: 'Garde-le debout 3 minutes pour gagner.' }
};
G.BUILD_ORDER = ['maison', 'champ', 'grenier', 'moulin', 'place', 'entrepot', 'caserne', 'soins', 'marche', 'embarcadere', 'temple', 'savoirs', 'tour', 'palissade', 'porte', 'centre', 'monument'];

G.TECHS = {
  age2: { name: 'Âge des cités', cost: { f: 500, o: 200 }, time: 45, desc: 'Temple, monument, unités avancées.' },
  age3: { name: 'Âge des confédérations', cost: { f: 900, o: 500, p: 250 }, time: 60, age: 2, need: 'temple', desc: 'Les villages s’unissent : chef de guerre, bronze, relais du Peabirú, terra preta. Demande un temple.' },
  // améliorations de la caserne : chaque niveau demande le précédent
  armes1: { name: 'Massues durcies au feu', short: 'Armes I', cost: { f: 120, b: 100 }, time: 30, mil: true, desc: 'Combattants au corps à corps : attaque +1.' },
  armes2: { name: 'Haches et têtes de pierre polie', short: 'Armes II', cost: { f: 250, p: 150, o: 60 }, time: 40, age: 2, prev: 'armes1', mil: true, desc: 'Combattants au corps à corps : attaque +2.' },
  armes3: { name: 'Armes des maîtres artisans', short: 'Armes III', cost: { f: 450, b: 200, o: 200 }, time: 50, age: 3, prev: 'armes2', mil: true, desc: 'Combattants au corps à corps : attaque +3.' },
  armure1: { name: 'Boucliers de cuir et de vannerie', short: 'Armure I', cost: { f: 150, b: 80 }, time: 30, mil: true, desc: 'Tous les soldats : armure +1.' },
  armure2: { name: 'Pectoraux et casques', short: 'Armure II', cost: { f: 300, b: 120, o: 120 }, time: 45, age: 2, prev: 'armure1', mil: true, desc: 'Tous les soldats : armure +1.' },
  tir1: { name: 'Pointes taillées', short: 'Tir I', cost: { b: 120, p: 80 }, time: 30, mil: true, desc: 'Tireurs : attaque +1.' },
  tir2: { name: 'Arcs et frondes de maître', short: 'Tir II', cost: { f: 200, b: 200, o: 80 }, time: 40, age: 2, prev: 'tir1', mil: true, desc: 'Tireurs : attaque +1, distance de tir +1.' },
  entr1: { name: 'Entraînement au combat', short: 'Combat I', cost: { f: 200 }, time: 30, mil: true, desc: 'Tous les soldats : points de vie +15 %.' },
  entr2: { name: 'Guerriers vétérans', short: 'Combat II', cost: { f: 400, o: 100 }, time: 45, age: 2, prev: 'entr1', mil: true, desc: 'Tous les soldats : points de vie +15 %, vitesse +5 %.' },
};

G.NODES = {
  arbre: { name: 'Arbre', res: 'b', amount: 120 },
  baies: { name: 'Arbuste fruitier', res: 'f', amount: 150 },
  poisson: { name: 'Banc de poissons', res: 'f', amount: 350 },
  carcasse: { name: 'Gibier', res: 'f', amount: 150 },
  pierre: { name: 'Carrière de pierre', res: 'p', amount: 600 },
  or: { name: 'Filon d’or', res: 'o', amount: 600 },
  paillettes: { name: 'Sable aurifère', res: 'o', amount: 450 }
};
G.CROPS = { andes: 'maïs et pommes de terre', amazonie: 'manioc' };
G.FRUIT = { andes: 'Arbuste de lucuma', amazonie: 'Palmier açaí' };

G.DIPLO = { guerre: 'Guerre', neutre: 'Neutre', commerce: 'Commerce', allie: 'Alliance' };
G.TIPS = [
  'En l’an 1000, l’Empire inca n’existe pas encore : il naîtra vers 1200 et s’étendra après 1438.',
  'Les Andins portaient tout à dos d’homme ou de lama : ni chevaux, ni roues de transport.',
  'La terra preta d’Amazonie est encore fertile aujourd’hui, mille ans après sa création.',
  'Le manioc amer doit être râpé et pressé pour éliminer un poison avant d’être mangé.',
  'Les urnes funéraires marajoara sont peintes de motifs géométriques rouges, noirs et blancs.',
  'Le chuño est une pomme de terre séchée par le gel et le soleil, conservée des années.',
  'Le tacape tupi était une massue de bois dur, souvent décorée de plumes.'
];
