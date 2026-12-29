# Os caminhos do Peabirú

Jeu de stratégie en temps réel, en 3D, sur les civilisations d'Amérique du Sud vers l'an 1000. Il se joue dans le navigateur, sur ordinateur ou téléphone, en français, portugais du Brésil et espagnol.

Le Peabirú est un ancien réseau de chemins qui reliait la côte atlantique aux Andes. Dans le jeu, il traverse la carte : on y voyage plus vite, on y commerce et on s'en dispute les étapes.

## Jouer

Télécharge le dossier (bouton **Code**, puis **Download ZIP**), décompresse-le et ouvre `index.html`. Il n'y a rien à installer. Sans connexion, seules les polices d'écriture changent.

Pour jouer en ligne depuis ce dépôt : **Settings > Pages > Deploy from a branch**, branche `main`, dossier `/ (root)`.

## Les peuples

- **Andes** : Tiwanaku, Wari, Chimú, Muisca
- **Brésil** : Marajoara, Tapajó, Tupi-Guarani

## Dans le jeu

- Villageois, soldats, religieux, guérisseurs et familles, autonomes ou dirigés à la main
- Trois âges, un arbre des savoirs, des améliorations pour chaque bâtiment
- Guerre, commerce, alliances, marché avec inflation
- Pêche, transport fluvial, palissades, feu, rituels, événements climatiques
- Victoire militaire, économique ou territoriale
- Sauvegarde automatique dans le navigateur

## Organisation du code

JavaScript sans étape de compilation ; les fichiers sont chargés dans l'ordre indiqué à la fin de `index.html`.

| Fichiers | Rôle |
|---|---|
| `data.js`, `techs.js`, `ameliorations.js` | Peuples, unités, bâtiments, savoirs, améliorations |
| `engine.js`, `units.js`, `world.js`, `ai.js` | Carte, règles, comportements, ordinateurs |
| `peabiru.js`, `vie.js`, `rythme.js`, `marche.js` | Chemin et événements, vie du village, jour et nuit, marché |
| `guerre.js`, `rallie.js`, `rempart.js` | Combats, redditions, palissades |
| `models.js`, `batiments.js`, `annexes.js`, `murs.js`, `personnages.js`, `faune.js`, `sites.js`, `decor.js`, `feu.js` | Modèles 3D, dessinés par le code |
| `render3d.js`, `ui.js`, `tuto.js`, `emblemes.js`, `audio.js` | Affichage, interface, tutoriel, emblèmes, sons |
| `i18n.js`, `save.js` | Traductions, sauvegarde |

## Créateur

Jeu imaginé et créé par **M. Fingermann**, avec l'aide de Claude (Anthropic) pour le code.

## Sources et crédits

Le jeu s'inspire de l'archéologie et de l'histoire, mais il simplifie et invente : ce n'est pas un document historique. Les emblèmes sont des dessins originaux.

L'affichage 3D utilise [three.js](https://threejs.org) r128, sous licence MIT (`lib/LICENSE-three.txt`).
