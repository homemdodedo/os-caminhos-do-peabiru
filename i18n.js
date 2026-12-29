// ===== Langues : français (source), portugais du Brésil, espagnol =====
// Une ligne par texte : français|português|español. {} marque une valeur variable.
{
const TABLE = String.raw`
Nourriture|Comida|Comida
Bois|Madeira|Madera
Pierre|Pedra|Piedra
Or|Ouro|Oro
Travailleur|Trabalhador|Trabajador
Travailleurs|Trabalhadores|Trabajadores
Soldat|Soldado|Soldado
Soldats|Soldados|Soldados
Religieux|Religioso|Religioso
Religieuxs|Religiosos|Religiosos
Santé|Saúde|Salud
Commerce|Comércio|Comercio
Navigateur|Navegante|Navegante
Navigateurs|Navegantes|Navegantes
Enfant|Criança|Niño
Enfants|Crianças|Niños
Altiplano, lac Titicaca (Bolivie)|Altiplano, lago Titicaca (Bolívia)|Altiplano, lago Titicaca (Bolivia)
Champs surélevés (suka kollus) : récoltes des champs +25 %.|Campos elevados (suka kollus): colheita dos campos +25%.|Camellones (suka kollus): cosecha de los campos +25 %.
Pyramide d’Akapana|Pirâmide de Akapana|Pirámide de Akapana
Grande cité de pierre près du lac Titicaca. Ses paysans cultivent pommes de terre et quinoa sur des champs surélevés entourés de canaux, qui protègent du gel nocturne.|Grande cidade de pedra perto do lago Titicaca. Seus camponeses cultivam batata e quinoa em campos elevados cercados de canais, que protegem da geada noturna.|Gran ciudad de piedra cerca del lago Titicaca. Sus campesinos cultivan papa y quinua en camellones rodeados de canales, que protegen de la helada nocturna.
Andes centrales, Ayacucho (Pérou)|Andes centrais, Ayacucho (Peru)|Andes centrales, Ayacucho (Perú)
Routes et administration : unités +15 % de vitesse, caravanes +20 % d’or.|Estradas e administração: unidades +15% de velocidade, caravanas +20% de ouro.|Caminos y administración: unidades +15 % de velocidad, caravanas +20 % de oro.
Enceinte de Pikillacta|Recinto de Pikillacta|Recinto de Pikillacta
L’État Wari a relié les Andes par des routes et des centres administratifs. Il comptait déjà avec des quipus. Vers l’an 1000, son pouvoir décline.|O Estado Wari ligou os Andes com estradas e centros administrativos. Já contava com quipus. Por volta do ano 1000, seu poder declina.|El Estado wari unió los Andes con caminos y centros administrativos. Ya contaba con quipus. Hacia el año 1000, su poder decae.
Côte désertique du nord (Pérou)|Costa desértica do norte (Peru)|Costa desértica del norte (Perú)
Canaux et adobe : nourriture +15 %, bâtiments −20 % de bois.|Canais e adobe: comida +15%, construções −20% de madeira.|Canales y adobe: comida +15 %, edificios −20 % de madera.
Citadelle de Chan Chan|Cidadela de Chan Chan|Ciudadela de Chan Chan
Sur la côte désertique, les Chimú creusent de longs canaux d’irrigation. Leur royaume, le Chimor, naît vers 900 ; Chan Chan deviendra la plus grande ville de terre crue d’Amérique.|Na costa desértica, os Chimú cavam longos canais de irrigação. Seu reino, o Chimor, nasce por volta de 900; Chan Chan será a maior cidade de barro da América.|En la costa desértica, los chimú cavan largos canales de riego. Su reino, el Chimor, nace hacia el 900; Chan Chan será la mayor ciudad de barro de América.
Hauts plateaux de Colombie|Planaltos da Colômbia|Altiplano de Colombia
Orfèvrerie et sel : or +30 %, commerce +20 %.|Ourivesaria e sal: ouro +30%, comércio +20%.|Orfebrería y sal: oro +30 %, comercio +20 %.
Temple du Soleil de Suamox|Templo do Sol de Suamox|Templo del Sol de Suamox
Les Muisca commercent le sel, les émeraudes et le coton. Leurs orfèvres fondent des tunjos en or offerts aux dieux, à l’origine de la légende de l’Eldorado.|Os Muisca comerciam sal, esmeraldas e algodão. Seus ourives fundem tunjos de ouro oferecidos aos deuses, origem da lenda do Eldorado.|Los muisca comercian sal, esmeraldas y algodón. Sus orfebres funden tunjos de oro ofrecidos a los dioses, origen de la leyenda de El Dorado.
Île de Marajó, embouchure de l’Amazone (Brésil)|Ilha de Marajó, foz do Amazonas (Brasil)|Isla de Marajó, desembocadura del Amazonas (Brasil)
Tertres (tesos) : bâtiments +25 % de points de vie ; céramique : commerce +20 %.|Tesos: construções +25% de pontos de vida; cerâmica: comércio +20%.|Montículos (tesos): edificios +25 % de puntos de vida; cerámica: comercio +20 %.
Grand tertre de Camutins|Grande teso dos Camutins|Gran montículo de Camutins
Les Marajoara élèvent de grands tertres de terre au-dessus des crues. Leurs urnes peintes et leurs nombreuses figurines féminines suggèrent un rôle important des femmes, peut-être dans la vie religieuse.|Os Marajoara erguem grandes tesos de terra acima das cheias. Suas urnas pintadas e suas muitas estatuetas femininas sugerem um papel importante das mulheres, talvez na vida religiosa.|Los marajoara levantan grandes montículos de tierra por encima de las crecidas. Sus urnas pintadas y sus numerosas figurillas femeninas sugieren un papel importante de las mujeres, quizá en la vida religiosa.
Confluence du Tapajós et de l’Amazone, Santarém (Brésil)|Encontro do Tapajós com o Amazonas, Santarém (Brasil)|Confluencia del Tapajós y el Amazonas, Santarém (Brasil)
Terra preta : champs +30 % ; les champs poussent plus vite.|Terra preta: campos +30%; os campos crescem mais rápido.|Terra preta: campos +30 %; los campos crecen más rápido.
Grande place de Santarém|Grande praça de Santarém|Gran plaza de Santarém
Autour de Santarém, une grande population vit sur la terra preta, une terre noire fertile créée par l’homme avec charbon et déchets. Ses céramiques à cariatides sont célèbres ; les chroniqueurs redoutaient ses flèches empoisonnées.|Em torno de Santarém, uma grande população vive sobre a terra preta, solo fértil criado por mãos humanas com carvão e restos. Suas cerâmicas com cariátides são célebres; os cronistas temiam suas flechas envenenadas.|Alrededor de Santarém, una gran población vive sobre la terra preta, tierra negra fértil creada por el ser humano con carbón y desechos. Sus cerámicas con cariátides son célebres; los cronistas temían sus flechas envenenadas.
Tupi-Guarani|Tupi-Guarani|Tupí-Guaraní
Forêts et côte atlantique (Brésil)|Florestas e costa atlântica (Brasil)|Selvas y costa atlántica (Brasil)
Migrations et pirogues : unités +10 % de vitesse, chasse +25 %.|Migrações e canoas: unidades +10% de velocidade, caça +25%.|Migraciones y canoas: unidades +10 % de velocidad, caza +25 %.
Grand village aux malocas|Grande aldeia de malocas|Gran aldea de malocas
Les peuples tupi-guarani étendent leurs villages de grandes maisons collectives (malocas) le long des fleuves et de la côte. Ils cultivent le manioc et voyagent en pirogue. Le pajé guide la vie spirituelle.|Os povos tupi-guarani espalham suas aldeias de grandes casas coletivas (malocas) ao longo dos rios e da costa. Cultivam mandioca e viajam em canoa. O pajé guia a vida espiritual.|Los pueblos tupí-guaraní extienden sus aldeas de grandes casas colectivas (malocas) a lo largo de los ríos y de la costa. Cultivan yuca y viajan en canoa. El pajé guía la vida espiritual.
Rôles historiques : les femmes cultivent et cueillent (bonus +15 %), tout le monde pêche depuis la rive ; les hommes construisent, coupent le bois, extraient la pierre et l’or, chassent et labourent. Quand la nourriture abonde, des femmes se consacrent à l’artisanat (or).|Papéis históricos: as mulheres cultivam e colhem (bônus +15%), todos pescam da margem; os homens constroem, cortam madeira, extraem pedra e ouro, caçam e lavram. Quando há fartura, algumas mulheres se dedicam ao artesanato (ouro).|Roles históricos: las mujeres cultivan y recolectan (bono +15 %), todos pescan desde la orilla; los hombres construyen, cortan madera, extraen piedra y oro, cazan y labran. Cuando abunda la comida, algunas mujeres se dedican a la artesanía (oro).
Villageois|Aldeão|Aldeano
Villageoise|Aldeã|Aldeana
Construit, chasse, cueille, plante et récolte.|Constrói, caça, coleta, planta e colhe.|Construye, caza, recolecta, planta y cosecha.
Guerrier à massue|Guerreiro de maça|Guerrero de maza
Fantassin solide. Défend la cité et peut aussi bâtir.|Infante resistente. Defende a cidade e também constrói.|Infante resistente. Defiende la ciudad y también construye.
Frondeur|Fundeiro|Hondero
Tire des pierres à la fronde (huaraca).|Atira pedras com a funda (huaraca).|Lanza piedras con la honda (huaraca).
Archer|Arqueiro|Arquero
Arc en bois de palmier et longues flèches.|Arco de madeira de palmeira e flechas longas.|Arco de madera de palma y flechas largas.
Porte-bouclier|Escudeiro|Escudero
Bouclier et armure de coton matelassé.|Escudo e armadura de algodão acolchoado.|Escudo y armadura de algodón acolchado.
Lanceur de propulseur|Lançador de propulsor|Lanzador de estólica
Javelots lancés au propulseur.|Dardos lançados com propulsor.|Dardos lanzados con estólica.
Guerrier-puma de Tiwanaku.|Guerreiro-puma de Tiwanaku.|Guerrero puma de Tiwanaku.
Soldat de Pikillacta|Soldado de Pikillacta|Soldado de Pikillacta
Troupe d’élite wari, rapide.|Tropa de elite wari, veloz.|Tropa de élite wari, veloz.
Gardien de Chan Chan|Guardião de Chan Chan|Guardián de Chan Chan
Frondeur d’élite aux pierres de cuivre.|Fundeiro de elite com pedras de cobre.|Hondero de élite con piedras de cobre.
Guerrier muisca d’élite des frontières.|Guerreiro muisca de elite das fronteiras.|Guerrero muisca de élite de las fronteras.
Archer des tesos|Arqueiro dos tesos|Arquero de los tesos
Archer d’élite tirant depuis les tertres.|Arqueiro de elite que atira do alto dos tesos.|Arquero de élite que dispara desde los montículos.
Archer au curare|Arqueiro do curare|Arquero del curare
Ses flèches empoisonnées blessent dans la durée.|Suas flechas envenenadas ferem aos poucos.|Sus flechas envenenadas hieren poco a poco.
Guerrier au tacape|Guerreiro do tacape|Guerrero del tacape
Massue de bois dur décorée, frappe lourde.|Maça de madeira dura enfeitada, golpe pesado.|Maza de madera dura adornada, golpe pesado.
Coureur éclaireur|Corredor batedor|Corredor explorador
Parcourt seul les terres inconnues, trouve les vestiges et prend contact avec les autres peuples.|Percorre sozinho as terras desconhecidas, acha ruínas e faz contato com os outros povos.|Recorre solo las tierras desconocidas, encuentra ruinas y hace contacto con los otros pueblos.
Bélier porté|Aríete|Ariete
Quatre porteurs et un tronc : dégâts ×3 contre les bâtiments.|Quatro carregadores e um tronco: dano ×3 contra construções.|Cuatro cargadores y un tronco: daño ×3 contra edificios.
Porteur de feu|Portador de fogo|Portador de fuego
Lance des pots de braises et de résine : incendie les bâtiments et brûle les ennemis.|Lança potes de brasa e resina: incendeia construções e queima inimigos.|Lanza vasijas de brasas y resina: incendia edificios y quema enemigos.
Chef de guerre|Chefe de guerra|Jefe de guerra
Grand cacique|Grande cacique|Gran cacique
Sa présence galvanise les soldats proches : +30 % d’attaque.|Sua presença anima os soldados próximos: +30% de ataque.|Su presencia anima a los soldados cercanos: +30 % de ataque.
Prêtre|Sacerdote|Sacerdote
Prêtresse|Sacerdotisa|Sacerdotisa
Soigne, bénit les soldats, convertit les ennemis, bâtit et renforce les bâtiments.|Cura, abençoa os soldados, converte inimigos, constrói e reforça construções.|Cura, bendice a los soldados, convierte enemigos, construye y refuerza edificios.
Guérisseur|Curandeiro|Curandero
Guérisseuse|Curandeira|Curandera
Soigne vite les blessés, bâtit et renforce les bâtiments.|Cura rápido os feridos, constrói e reforça construções.|Cura rápido a los heridos, construye y refuerza edificios.
Garçon|Menino|Niño
Fille|Menina|Niña
Né au village. Grandit auprès des femmes : les garçons deviennent guerriers, les filles villageoises.|Nascido na aldeia. Cresce junto às mulheres: os meninos viram guerreiros, as meninas aldeãs.|Nacido en la aldea. Crece junto a las mujeres: los niños se hacen guerreros, las niñas aldeanas.
Pêcheur en balsa de totora|Pescador em balsa de totora|Pescador en balsa de totora
Pêcheur en pirogue|Pescador de canoa|Pescador en canoa
Pêche seul les bancs de poissons et rapporte ses prises à l’embarcadère.|Pesca sozinho nos cardumes e leva o peixe ao embarcadouro.|Pesca solo en los cardúmenes y lleva el pescado al embarcadero.
Grande balsa de totora|Grande balsa de totora|Gran balsa de totora
Grande pirogue|Grande canoa|Gran canoa
Transporte 8 personnes sur l’eau. Fait aussi le commerce avec l’embarcadère d’un partenaire.|Leva 8 pessoas pela água. Também comercia com o embarcadouro de um parceiro.|Lleva 8 personas por el agua. También comercia con el embarcadero de un socio.
Caravane de lamas|Caravana de lhamas|Caravana de llamas
Porteurs|Carregadores|Cargadores
Fait le commerce avec un marché partenaire et rapporte de l’or.|Comercia com um mercado parceiro e traz ouro.|Comercia con un mercado socio y trae oro.
Chamane|Xamã|Chamán
Vigogne|Vicunha|Vicuña
Cerf taruca|Cervo taruca|Ciervo taruca
Tapir|Anta|Tapir
Pécari|Queixada|Pecarí
Centre du village|Centro da aldeia|Centro de la aldea
Cœur de la cité.|Coração da cidade.|Corazón de la ciudad.
Maison|Casa|Casa
+5 de population.|+5 de população.|+5 de población.
Grenier (qollqa)|Celeiro (qollqa)|Granero (qollqa)
Grenier|Celeiro|Granero
Dépôt de nourriture.|Depósito de comida.|Depósito de comida.
Entrepôt|Armazém|Almacén
Dépôt de bois, pierre et or.|Depósito de madeira, pedra e ouro.|Depósito de madera, piedra y oro.
Champ|Campo|Campo
À planter, puis récolter quand c’est mûr.|Plante e colha quando estiver maduro.|Planta y cosecha cuando esté maduro.
Caserne|Quartel|Cuartel
Forme les soldats.|Treina os soldados.|Entrena a los soldados.
Maison des remèdes|Casa dos remédios|Casa de los remedios
Forme les guérisseurs. Soigne autour d’elle.|Forma os curandeiros. Cura ao seu redor.|Forma a los curanderos. Cura a su alrededor.
Marché|Mercado|Mercado
Caravanes vers les partenaires, et échange de tes surplus.|Caravanas para os parceiros e troca dos seus excedentes.|Caravanas hacia los socios e intercambio de tus excedentes.
Embarcadère|Embarcadouro|Embarcadero
À bâtir au bord de l’eau. Dépôt de poisson, pirogues de pêche et de transport.|Construa à beira da água. Depósito de peixe, canoas de pesca e de transporte.|Se construye a la orilla del agua. Depósito de pescado, canoas de pesca y de transporte.
Temple|Templo|Templo
Forme les religieux.|Forma os religiosos.|Forma a los religiosos.
Tour de guet|Torre de vigia|Torre de vigía
Tire sur les ennemis proches.|Atira nos inimigos próximos.|Dispara a los enemigos cercanos.
Moulin à farine|Casa de farinha|Molino de harina
Meules de pierre, râpes et presses : des femmes y changent la récolte en farine. Le peuple mange mieux, consomme moins et travaille plus vite.|Mós de pedra, raladores e prensas: as mulheres transformam a colheita em farinha. O povo come melhor, consome menos e trabalha mais rápido.|Piedras de moler, ralladores y prensas: las mujeres convierten la cosecha en harina. El pueblo come mejor, consume menos y trabaja más rápido.
Place cérémonielle|Praça cerimonial|Plaza ceremonial
Danse, musique, récits et jeu de balle autour du feu. On s’y repose et on y guérit plus vite ; les rituels y prennent place.|Dança, música, histórias e jogo de bola ao redor do fogo. Ali se descansa e se cura mais rápido; os rituais acontecem ali.|Danza, música, relatos y juego de pelota alrededor del fuego. Allí se descansa y se sana más rápido; los rituales se hacen allí.
Palissade|Paliçada|Empalizada
Maison des savoirs|Casa dos saberes|Casa de los saberes
Maison des anciens|Casa dos anciãos|Casa de los ancianos
Les anciens y gardent les quipus et les récits : savoir +1,2/s.|Os anciãos guardam ali os quipus e as histórias: saber +1,2/s.|Los ancianos guardan allí los quipus y los relatos: saber +1,2/s.
Monument|Monumento|Monumento
Garde-le debout 3 minutes pour gagner.|Mantenha-o de pé por 3 minutos para vencer.|Mantenlo en pie 3 minutos para ganar.
Âge des villages|Era das Aldeias|Era de las Aldeas
Âge des cités|Era das Cidades|Era de las Ciudades
Temple, monument, unités avancées.|Templo, monumento, unidades avançadas.|Templo, monumento, unidades avanzadas.
Âge des confédérations|Era das Confederações|Era de las Confederaciones
Les villages s’unissent : chef de guerre, bronze, relais du Peabirú, terra preta. Demande un temple.|As aldeias se unem: chefe de guerra, bronze, pousos do Peabiru, terra preta. Exige um templo.|Las aldeas se unen: jefe de guerra, bronce, postas del Peabirú, terra preta. Requiere un templo.
Arbre|Árvore|Árbol
Arbuste fruitier|Arbusto frutífero|Arbusto frutal
Banc de poissons|Cardume|Cardumen
Gibier|Caça|Presa
Carrière de pierre|Pedreira|Cantera de piedra
Filon d’or|Veio de ouro|Veta de oro
Sable aurifère|Areia aurífera|Arena aurífera
maïs et pommes de terre|milho e batata|maíz y papa
maïs|milho|maíz
quinoa|quinoa|quinua
manioc|mandioca|yuca
pommes de terre|batata|papa
pomme de terre|batata|papa
pommes de terre et quinoa|batata e quinoa|papa y quinua
maïs et haricots|milho e feijão|maíz y frijoles
maïs et manioc|milho e mandioca|maíz y yuca
Arbuste de lucuma|Arbusto de lúcuma|Arbusto de lúcuma
Palmier açaí|Açaizeiro|Palmera de asaí
Guerre|Guerra|Guerra
Neutre|Neutro|Neutral
Alliance|Aliança|Alianza
En l’an 1000, l’Empire inca n’existe pas encore : il naîtra vers 1200 et s’étendra après 1438.|No ano 1000, o Império Inca ainda não existe: nascerá por volta de 1200 e se expandirá depois de 1438.|En el año 1000, el Imperio inca aún no existe: nacerá hacia 1200 y se extenderá después de 1438.
Les Andins portaient tout à dos d’homme ou de lama : ni chevaux, ni roues de transport.|Os andinos carregavam tudo nas costas ou em lhamas: sem cavalos nem rodas de transporte.|Los andinos cargaban todo a la espalda o en llamas: sin caballos ni ruedas de transporte.
La terra preta d’Amazonie est encore fertile aujourd’hui, mille ans après sa création.|A terra preta da Amazônia continua fértil hoje, mil anos depois de criada.|La terra preta de la Amazonia sigue fértil hoy, mil años después de su creación.
Le manioc amer doit être râpé et pressé pour éliminer un poison avant d’être mangé.|A mandioca-brava precisa ser ralada e prensada para eliminar um veneno antes de ser comida.|La yuca amarga debe rallarse y prensarse para eliminar un veneno antes de comerla.
Les urnes funéraires marajoara sont peintes de motifs géométriques rouges, noirs et blancs.|As urnas funerárias marajoara são pintadas com motivos geométricos vermelhos, pretos e brancos.|Las urnas funerarias marajoara están pintadas con motivos geométricos rojos, negros y blancos.
Le chuño est une pomme de terre séchée par le gel et le soleil, conservée des années.|O chuño é uma batata desidratada pela geada e pelo sol, que se conserva por anos.|El chuño es una papa deshidratada por la helada y el sol, que se conserva durante años.
Le tacape tupi était une massue de bois dur, souvent décorée de plumes.|O tacape tupi era uma maça de madeira dura, muitas vezes enfeitada com penas.|El tacape tupí era una maza de madera dura, a menudo adornada con plumas.
Champ de {}|Campo de {}|Campo de {}
Guerre déclarée avec les {} !|Guerra declarada contra os {}!|¡Guerra declarada contra los {}!
Accord commercial avec les {}.|Acordo comercial com os {}.|Acuerdo comercial con los {}.
Alliance conclue avec les {} : défense mutuelle et vision partagée.|Aliança firmada com os {}: defesa mútua e visão compartilhada.|Alianza sellada con los {}: defensa mutua y visión compartida.
Paix avec les {} (neutralité).|Paz com os {} (neutralidade).|Paz con los {} (neutralidad).
Les {} et les {} entrent en guerre.|Os {} e os {} entram em guerra.|Los {} y los {} entran en guerra.
Nous n’avons pas encore rencontré ce peuple : envoie un éclaireur.|Ainda não encontramos esse povo: envie um batedor.|Aún no hemos encontrado a ese pueblo: envía un explorador.
Une alliance demande au moins trois peuples.|Uma aliança exige pelo menos três povos.|Una alianza requiere al menos tres pueblos.
Un peuple n’a qu’un allié à la fois.|Um povo só tem um aliado por vez.|Un pueblo solo tiene un aliado a la vez.
Les {} refusent.|Os {} recusam.|Los {} se niegan.
Tribut de {} or versé.|Tributo de {} de ouro pago.|Tributo de {} de oro pagado.
Faites d’abord la paix.|Faça as pazes primeiro.|Primero haz la paz.
couper le bois|cortar madeira|cortar madera
tailler la pierre|extrair pedra|extraer piedra
extraire l’or|extrair ouro|extraer oro
{} : {} revient aux hommes chez ce peuple.|{}: {} é tarefa dos homens neste povo.|{}: {} es tarea de los hombres en este pueblo.
Il faut d’abord découvrir : {}.|É preciso descobrir antes: {}.|Primero hay que descubrir: {}.
Pas assez de ressources.|Recursos insuficientes.|Recursos insuficientes.
L’embarcadère se bâtit au bord de l’eau.|O embarcadouro se constrói à beira da água.|El embarcadero se construye a la orilla del agua.
Impossible de construire ici.|Impossível construir aqui.|Imposible construir aquí.
Arbres abattus|Árvores derrubadas|Árboles talados
Arbre abattu|Árvore derrubada|Árbol talado
{} : +{} bois.|{}: +{} de madeira.|{}: +{} de madera.
Chez ce peuple, ce sont les hommes, les soldats, les religieux et les soignants qui bâtissent.|Neste povo, quem constrói são os homens, os soldados, os religiosos e os curandeiros.|En este pueblo construyen los hombres, los soldados, los religiosos y los curanderos.
{} demande un bâtiment : {}.|{} exige uma construção: {}.|{} requiere un edificio: {}.
Ton peuple n’a plus de centre ni de villageois.|Seu povo não tem mais centro nem aldeões.|Tu pueblo ya no tiene centro ni aldeanos.
Les {} sont vaincus !|Os {} foram vencidos!|¡Los {} han sido vencidos!
Ton peuple|Seu povo|Tu pueblo
Les {}|Os {}|Los {}
Notre centre est tombé ! Rebâtis-en un en moins de 3 minutes (300 bois, 150 pierre).|Nosso centro caiu! Reconstrua um em menos de 3 minutos (300 de madeira, 150 de pedra).|¡Nuestro centro ha caído! Reconstruye uno en menos de 3 minutos (300 de madera, 150 de piedra).
Ton peuple n’a pas pu rebâtir son centre : les survivants se dispersent.|Seu povo não conseguiu reconstruir o centro: os sobreviventes se dispersam.|Tu pueblo no pudo reconstruir su centro: los supervivientes se dispersan.
{} se dispersent : ils sont vaincus !|{} se dispersam: foram vencidos!|{} se dispersan: ¡han sido vencidos!
Avec tes alliés, tous vos adversaires sont vaincus.|Com seus aliados, todos os adversários foram vencidos.|Con tus aliados, todos los adversarios han sido vencidos.
Tous tes adversaires sont vaincus.|Todos os seus adversários foram vencidos.|Todos tus adversarios han sido vencidos.
Un animal attaque les nôtres !|Um animal está atacando nossa gente!|¡Un animal ataca a los nuestros!
Nous sommes attaqués !|Estamos sob ataque!|¡Nos atacan!
Un garçon a grandi : il devient guerrier et défend la cité.|Um menino cresceu: virou guerreiro e defende a cidade.|Un niño ha crecido: se hace guerrero y defiende la ciudad.
Un garçon a grandi : le village manque de bras, il devient travailleur.|Um menino cresceu: a aldeia precisa de braços, ele vira trabalhador.|Un niño ha crecido: a la aldea le faltan brazos, se hace trabajador.
Une fille a grandi : elle rejoint les villageoises.|Uma menina cresceu: junta-se às aldeãs.|Una niña ha crecido: se une a las aldeanas.
{} terminé(e).|{}: construção concluída.|{}: construcción terminada.
Construis un {} pour déposer.|Construa um {} para descarregar.|Construye un {} para descargar.
Conversion réussie : {} rejoint ton peuple.|Conversão bem-sucedida: {} junta-se ao seu povo.|Conversión lograda: {} se une a tu pueblo.
Un des nôtres a été converti par l’ennemi !|Um dos nossos foi convertido pelo inimigo!|¡Uno de los nuestros fue convertido por el enemigo!
La pirogue est pleine ({} places).|A canoa está cheia ({} lugares).|La canoa está llena ({} plazas).
Impossible de rejoindre la pirogue d’ici.|Impossível chegar à canoa daqui.|Imposible llegar a la canoa desde aquí.
{} personnes débarquent.|{} pessoas desembarcam.|{} personas desembarcan.
{} personne débarque.|{} pessoa desembarca.|{} persona desembarca.
Renforcé|Reforçado|Reforzado
+{} or|+{} de ouro|+{} de oro
un garçon|um menino|un niño
une fille|uma menina|una niña
Naissance : {} (−40 nourriture).|Nascimento: {} (−40 de comida).|Nacimiento: {} (−40 de comida).
Le monument a tenu 3 minutes.|O monumento resistiu 3 minutos.|El monumento resistió 3 minutos.
Population maximale : construis des maisons.|População máxima: construa casas.|Población máxima: construye casas.
Nous entrons dans l’{} !|Entramos na {}!|¡Entramos en la {}!
Nous entrons dans l’{}.|Entramos na {}.|Entramos en la {}.
Technologie : {} !|Tecnologia: {}!|¡Tecnología: {}!
Les {} entrent dans l’{}.|Os {} entram na {}.|Los {} entran en la {}.
Agriculture|Agricultura|Agricultura
Le maïs, la pomme de terre et le manioc. Connu dès le départ.|Milho, batata e mandioca. Conhecida desde o início.|Maíz, papa y yuca. Conocida desde el principio.
Poterie|Cerâmica|Cerámica
Jarres et réserves : récolte des champs +15 %.|Potes e reservas: colheita dos campos +15%.|Tinajas y reservas: cosecha de los campos +15 %.
Pistage|Rastreamento|Rastreo
Lire les traces : chasse et carcasses +25 %.|Ler os rastros: caça e carcaças +25%.|Leer las huellas: caza y presas +25 %.
Taille de la pierre|Talha da pedra|Talla de la piedra
Pierre et or +20 %.|Pedra e ouro +20%.|Piedra y oro +20 %.
Tissage|Tecelagem|Tejido
Armures de coton matelassé : soldats +1 armure. Artisanat +25 %.|Armaduras de algodão acolchoado: soldados +1 de armadura. Artesanato +25%.|Armaduras de algodón acolchado: soldados +1 de armadura. Artesanía +25 %.
Calendrier|Calendário|Calendario
Suivre les saisons : les champs poussent 25 % plus vite.|Seguir as estações: os campos crescem 25% mais rápido.|Seguir las estaciones: los campos crecen un 25 % más rápido.
Mouture|Moagem|Molienda
Meules et râpes : débloque le moulin à farine.|Mós e raladores: libera a casa de farinha.|Piedras de moler y ralladores: desbloquea el molino de harina.
Torches et brûlis|Tochas e coivara|Antorchas y roza
Le feu comme outil et comme arme : les soldats peuvent incendier, champs +10 % de récolte, porteurs de feu.|O fogo como ferramenta e arma: os soldados podem incendiar, campos +10% de colheita, portadores de fogo.|El fuego como herramienta y arma: los soldados pueden incendiar, campos +10 % de cosecha, portadores de fuego.
Pains et galettes|Pães e beijus|Panes y tortas
La farine devient pain : travail +10 %, les blessés au repos se remettent.|A farinha vira pão: trabalho +10%, os feridos em repouso se recuperam.|La harina se hace pan: trabajo +10 %, los heridos en reposo se recuperan.
Boissons fermentées|Bebidas fermentadas|Bebidas fermentadas
Chicha ou cauim : cuisine de fête, travail +14 %, repos et rituels plus bénéfiques.|Chicha ou cauim: cozinha de festa, trabalho +14%, descanso e rituais mais benéficos.|Chicha o cauim: cocina de fiesta, trabajo +14 %, descanso y rituales más benéficos.
Art du siège|Arte do cerco|Arte del asedio
Débloque le bélier porté.|Libera o aríete.|Desbloquea el ariete.
Compter avec des cordelettes nouées : savoir +15 %. Débloque la Maison des savoirs.|Contar com cordões de nós: saber +15%. Libera a Casa dos saberes.|Contar con cuerdas anudadas: saber +15 %. Desbloquea la Casa de los saberes.
Terrasses|Terraços|Andenes
Champs en terrasses : travail des champs +20 %.|Campos em terraços: trabalho nos campos +20%.|Campos en terrazas: trabajo en los campos +20 %.
Plantes médicinales|Plantas medicinais|Plantas medicinales
Pharmacopée de la forêt : soins +50 %.|Farmacopeia da floresta: cura +50%.|Farmacopea de la selva: curación +50 %.
Arc et fronde|Arco e funda|Arco y honda
Tireurs : attaque +1, portée +1.|Atiradores: ataque +1, alcance +1.|Tiradores: ataque +1, alcance +1.
Haches polies|Machados polidos|Hachas pulidas
Bois +20 %.|Madeira +20%.|Madera +20 %.
Grands rites|Grandes ritos|Grandes ritos
Conversion plus rapide, portée des prêtres +2.|Conversão mais rápida, alcance dos sacerdotes +2.|Conversión más rápida, alcance de los sacerdotes +2.
Champs surélevés|Campos elevados|Camellones
Canaux et buttes de culture : récolte des champs +30 %.|Canais e canteiros: colheita dos campos +30%.|Canales y lomos de cultivo: cosecha de los campos +30 %.
Le Peabirú|O Peabiru|El Peabirú
Les grands chemins : commerce +25 %, vitesse +5 %.|Os grandes caminhos: comércio +25%, velocidade +5%.|Los grandes caminos: comercio +25 %, velocidad +5 %.
Architecture|Arquitetura|Arquitectura
Bâtiments +25 % de PV, construction +25 % plus rapide.|Construções +25% de PV, obras 25% mais rápidas.|Edificios +25 % de PV, obras un 25 % más rápidas.
Cuivre arsenical|Cobre arsenical|Cobre arsenical
Soldats +2 attaque.|Soldados +2 de ataque.|Soldados +2 de ataque.
Astronomie|Astronomia|Astronomía
Lire le ciel : savoir +20 %, conversion −2 s.|Ler o céu: saber +20%, conversão −2 s.|Leer el cielo: saber +20 %, conversión −2 s.
Mathématiques|Matemática|Matemáticas
Tours et centres : attaque +3, portée +2.|Torres e centros: ataque +3, alcance +2.|Torres y centros: ataque +3, alcance +2.
Alliage d’or et de cuivre : soldats +1 attaque, +1 armure.|Liga de ouro e cobre: soldados +1 de ataque, +1 de armadura.|Aleación de oro y cobre: soldados +1 de ataque, +1 de armadura.
Cosmologie|Cosmologia|Cosmología
Le monde d’en haut et d’en bas : débloque le monument. Prêtres : soins +50 %.|O mundo de cima e o de baixo: libera o monumento. Sacerdotes: cura +50%.|El mundo de arriba y el de abajo: desbloquea el monumento. Sacerdotes: curación +50 %.
Médecine|Medicina|Medicina
Guérisseurs +50 %. Les blessés au repos se soignent seuls.|Curandeiros +50%. Os feridos em repouso se curam sozinhos.|Curanderos +50 %. Los heridos en reposo se curan solos.
Fortifications|Fortificações|Fortificaciones
Tours et palissades ×2 PV, bâtiments −15 % de dégâts.|Torres e paliçadas ×2 PV, construções −15% de dano.|Torres y empalizadas ×2 PV, edificios −15 % de daño.
Grandes routes|Grandes estradas|Grandes caminos
Réseau de routes : toutes les unités +10 % de vitesse.|Rede de estradas: todas as unidades +10% de velocidade.|Red de caminos: todas las unidades +10 % de velocidad.
Confédération|Confederação|Confederación
Alliance des lignages (ayllus) : maisons +3 pop, naissances +50 %.|Aliança das linhagens (ayllus): casas +3 pop., nascimentos +50%.|Alianza de los linajes (ayllus): casas +3 pob., nacimientos +50 %.
Terre noire enrichie au charbon : récolte +25 %, champs protégés de la sécheresse.|Terra preta enriquecida com carvão: colheita +25%, campos protegidos da seca.|Tierra negra enriquecida con carbón: cosecha +25 %, campos protegidos de la sequía.
Relais du chemin|Pousos do caminho|Postas del camino
Tambos et porteurs : étapes du Peabirú +60 %, marche plus rapide sur le chemin.|Tambos e carregadores: etapas do Peabiru +60%, marcha mais rápida no caminho.|Tambos y cargadores: etapas del Peabirú +60 %, marcha más rápida por el camino.
Bronze à l’étain|Bronze de estanho|Bronce de estaño
Armes plus dures : soldats +2 attaque, +1 armure.|Armas mais duras: soldados +2 de ataque, +1 de armadura.|Armas más duras: soldados +2 de ataque, +1 de armadura.
Observatoires solaires|Observatórios solares|Observatorios solares
Piliers alignés sur les solstices : savoir +25 %.|Pilares alinhados com os solstícios: saber +25%.|Pilares alineados con los solsticios: saber +25 %.
Grandes pirogues|Grandes canoas|Grandes canoas
Bateaux +30 % de vitesse, commerce fluvial +30 %.|Barcos +30% de velocidade, comércio fluvial +30%.|Barcos +30 % de velocidad, comercio fluvial +30 %.
Cire perdue|Cera perdida|Cera perdida
Orfèvrerie fine : or +25 %, artisanat +50 %.|Ourivesaria fina: ouro +25%, artesanato +50%.|Orfebrería fina: oro +25 %, artesanía +50 %.
Terre sans mal|Terra sem mal|Tierra sin mal
Le pays légendaire que cherchaient les Guarani au bout du chemin : travail +15 %.|A terra lendária que os Guarani buscavam no fim do caminho: trabalho +15%.|La tierra legendaria que los guaraníes buscaban al final del camino: trabajo +15 %.
Lac sacré des totoras|Lago sagrado das totoras|Lago sagrado de las totoras
Berceau du Soleil sur le grand lac d’altitude.|Berço do Sol no grande lago das alturas.|Cuna del Sol en el gran lago de altura.
Savoir +20 %.|Saber +20%.|Saber +20 %.
Apu enneigé|Apu nevado|Apu nevado
Montagne sacrée, esprit protecteur des Andes.|Montanha sagrada, espírito protetor dos Andes.|Montaña sagrada, espíritu protector de los Andes.
Soldats +1 attaque.|Soldados +1 de ataque.|Soldados +1 de ataque.
Montagne de table aux falaises vertigineuses.|Montanha de topo plano com paredões vertiginosos.|Montaña de cima plana con paredes vertiginosas.
Savoir +10 %.|Saber +10%.|Saber +10 %.
Grandes chutes|Grandes cataratas|Grandes cataratas
Des centaines de cascades dans la brume.|Centenas de cachoeiras na névoa.|Cientos de cascadas en la bruma.
Récolte +10 %.|Colheita +10%.|Cosecha +10 %.
Samaúma géant|Samaúma gigante|Ceiba gigante
L’arbre-mère, si haut qu’il touche les nuages.|A árvore-mãe, tão alta que toca as nuvens.|El árbol madre, tan alto que toca las nubes.
Naissances +50 %.|Nascimentos +50%.|Nacimientos +50 %.
Des quipus anciens : +60 savoir|Quipus antigos: +60 de saber|Quipus antiguos: +60 de saber
Une cache d’or : +100 or|Um esconderijo de ouro: +100 de ouro|Un escondite de oro: +100 de oro
Des réserves oubliées : +120 nourriture|Reservas esquecidas: +120 de comida|Reservas olvidadas: +120 de comida
Des survivants se joignent à vous|Sobreviventes se juntam a vocês|Unos supervivientes se unen a ustedes
Une carte gravée révèle la région|Um mapa gravado revela a região|Un mapa grabado revela la región
Choisis une nouvelle découverte (bouton Savoirs, touche S).|Escolha uma nova descoberta (botão Saberes, tecla S).|Elige un nuevo descubrimiento (botón Saberes, tecla S).
Découverte : {} ! {}|Descoberta: {}! {}|¡Descubrimiento: {}! {}
Les {} maîtrisent : {}.|Os {} dominam: {}.|Los {} dominan: {}.
Vestiges anciens : {}.|Ruínas antigas: {}.|Ruinas antiguas: {}.
Vestiges anciens|Ruínas antigas|Ruinas antiguas
Vestiges !|Ruínas!|¡Ruinas!
Premiers à la trouver : {} +80 savoir.|Os primeiros a encontrá-la: {} +80 de saber.|Los primeros en encontrarla: {} +80 de saber.
Déjà connue d’un autre peuple : +30 savoir.|Já conhecida por outro povo: +30 de saber.|Ya conocida por otro pueblo: +30 de saber.
Merveille découverte : {} ! {}|Maravilha descoberta: {}! {}|¡Maravilla descubierta: {}! {}
Les {} ont découvert une merveille naturelle.|Os {} descobriram uma maravilha natural.|Los {} han descubierto una maravilla natural.
Défensive|Defensiva|Defensiva
Rondes nombreuses, tours aux frontières ; vise le territoire et n’attaque pas la première.|Muitas rondas, torres nas fronteiras; busca território e não ataca primeiro.|Muchas rondas, torres en las fronteras; busca territorio y no ataca primero.
Agressive|Agressiva|Agresiva
Armée nombreuse ; en autonomie, lance elle-même des attaques contre les peuples en guerre ; vise la conquête.|Exército numeroso; em autonomia, ataca sozinha os povos em guerra; busca a conquista.|Ejército numeroso; en autonomía, ataca por sí sola a los pueblos en guerra; busca la conquista.
Commerciale|Comercial|Comercial
Marché et caravanes tôt, épargne son or ; recherche les accords commerciaux ; les autres peuples l’apprécient davantage.|Mercado e caravanas cedo, poupa seu ouro; busca acordos comerciais; os outros povos a apreciam mais.|Mercado y caravanas pronto, ahorra su oro; busca acuerdos comerciales; los otros pueblos la aprecian más.
Toutes|Todas|Todas
Militaire|Militar|Militar
Économique|Econômica|Económica
Territoriale|Territorial|Territorial
Conquête|Conquista|Conquista
Trésor|Tesouro|Tesoro
Territoire|Território|Territorio
Les greniers sont vides : tout le monde travaille moins vite.|Os celeiros estão vazios: todos trabalham mais devagar.|Los graneros están vacíos: todos trabajan más lento.
Prochaine fête possible dans {} s.|Próxima festa possível em {} s.|Próxima fiesta posible en {} s.
Pas assez de nourriture pour une fête.|Comida insuficiente para uma festa.|No hay comida suficiente para una fiesta.
Grande fête au village : travail +15 % et naissances doublées pendant 1 minute.|Grande festa na aldeia: trabalho +15% e nascimentos em dobro por 1 minuto.|Gran fiesta en la aldea: trabajo +15 % y nacimientos dobles durante 1 minuto.
Fête !|Festa!|¡Fiesta!
Tu as réuni un trésor de {} or : victoire économique.|Você reuniu um tesouro de {} de ouro: vitória econômica.|Has reunido un tesoro de {} de oro: victoria económica.
Les {} ont réuni un trésor de {} or : victoire économique.|Os {} reuniram um tesouro de {} de ouro: vitória econômica.|Los {} han reunido un tesoro de {} de oro: victoria económica.
Les {} dominent {} % des terres : victoire territoriale dans 4 minutes !|Os {} dominam {}% das terras: vitória territorial em 4 minutos!|Los {} dominan el {} % de las tierras: ¡victoria territorial en 4 minutos!
Tu contrôles {} % des terres : tiens 4 minutes pour gagner !|Você controla {}% das terras: resista 4 minutos para vencer!|Controlas el {} % de las tierras: ¡aguanta 4 minutos para ganar!
Tu as dominé {} % des terres pendant 4 minutes : victoire territoriale.|Você dominou {}% das terras por 4 minutos: vitória territorial.|Has dominado el {} % de las tierras durante 4 minutos: victoria territorial.
Les {} ont dominé {} % des terres pendant 4 minutes : victoire territoriale.|Os {} dominaram {}% das terras por 4 minutos: vitória territorial.|Los {} han dominado el {} % de las tierras durante 4 minutos: victoria territorial.
Vallée de Cusco|Vale de Cusco|Valle del Cusco
Vallées de Cochabamba|Vales de Cochabamba|Valles de Cochabamba
Gué du Paraná|Vau do Paraná|Vado del Paraná
Étape du Peabirú tenue : {}. Or, savoir et commerce en profitent.|Etapa do Peabiru conquistada: {}. Ouro, saber e comércio ganham com isso.|Etapa del Peabirú tomada: {}. Se benefician el oro, el saber y el comercio.
Étape tenue !|Etapa conquistada!|¡Etapa tomada!
Les {} nous ont pris l’étape : {}.|Os {} nos tomaram a etapa: {}.|Los {} nos quitaron la etapa: {}.
Les {} tiennent l’étape : {}.|Os {} controlam a etapa: {}.|Los {} controlan la etapa: {}.
Sécheresse|Seca|Sequía
Les champs poussent deux fois moins vite. Champs surélevés et terra preta protègent les cultures.|Os campos crescem na metade do ritmo. Campos elevados e terra preta protegem as plantações.|Los campos crecen a la mitad del ritmo. Los camellones y la terra preta protegen los cultivos.
Grande crue|Grande cheia|Gran crecida
Le fleuve déborde : on marche plus lentement près des rives. Ensuite, le limon fait pousser les champs d’Amazonie plus vite.|O rio transborda: anda-se mais devagar perto das margens. Depois, o limo faz os campos da Amazônia crescerem mais rápido.|El río se desborda: se camina más lento cerca de las orillas. Después, el limo hace crecer más rápido los campos de la Amazonia.
Pluies violentes : le poisson se fait rare et les champs des Andes souffrent.|Chuvas violentas: o peixe fica raro e os campos dos Andes sofrem.|Lluvias violentas: el pescado escasea y los campos de los Andes sufren.
Fête du solstice|Festa do solstício|Fiesta del solsticio
Tous les peuples célèbrent le Soleil : travail +15 %, naissances doublées, relations meilleures.|Todos os povos celebram o Sol: trabalho +15%, nascimentos em dobro, relações melhores.|Todos los pueblos celebran el Sol: trabajo +15 %, nacimientos dobles, mejores relaciones.
Étoile nouvelle|Estrela nova|Estrella nueva
Une étoile brille en plein jour, comme en l’an 1006 : le savoir avance deux fois plus vite.|Uma estrela brilha em pleno dia, como no ano 1006: o saber avança em dobro.|Una estrella brilla en pleno día, como en el año 1006: el saber avanza al doble.
L’eau se retire : le limon enrichit les champs d’Amazonie pendant 2 minutes.|A água recua: o limo enriquece os campos da Amazônia por 2 minutos.|El agua se retira: el limo enriquece los campos de la Amazonia durante 2 minutos.
{} : c’est fini.|{}: acabou.|{}: se acabó.
Farine de quinoa et chuño|Farinha de quinoa e chuño|Harina de quinua y chuño
Galettes de quinoa|Bolinhos de quinoa|Tortas de quinua
Chicha de quinoa|Chicha de quinoa|Chicha de quinua
Farine de maïs|Farinha de milho|Harina de maíz
Pains de maïs humitas|Pamonhas (humitas)|Humitas de maíz
Farine de maïs et de caroube|Farinha de milho e alfarroba|Harina de maíz y algarroba
Tamales au poisson|Tamales de peixe|Tamales de pescado
Arepas de maïs|Arepas de milho|Arepas de maíz
Chicha de maïs|Chicha de milho|Chicha de maíz
Farine de manioc|Farinha de mandioca|Harina de yuca
Galettes de manioc (beiju)|Beiju de mandioca|Casabe (beiju)
Bière de manioc|Cauim de mandioca|Cerveza de yuca
Farine de maïs et de manioc|Farinha de milho e mandioca|Harina de maíz y yuca
Beiju aux noix du Brésil|Beiju com castanha-do-pará|Casabe con nuez de Brasil
Boisson de maïs fermenté|Bebida de milho fermentado|Bebida de maíz fermentado
Farine de manioc (farinha)|Farinha de mandioca|Harina de yuca (farinha)
Beiju et paçoca|Beiju e paçoca|Beiju y paçoca
Grillades et cueillette|Assados e coleta|Asados y recolección
Farine|Farinha|Harina
Cuisine de fête|Cozinha de festa|Cocina de fiesta
Nouvelle cuisine : {}. Le peuple travaille mieux.|Nova cozinha: {}. O povo trabalha melhor.|Nueva cocina: {}. El pueblo trabaja mejor.
Au feu ! {} brûle : les habitants proches courent chercher de l’eau.|Fogo! {} em chamas: os moradores próximos correm para buscar água.|¡Fuego! {} en llamas: los habitantes cercanos corren a buscar agua.
{} : détruit par le feu.|{}: destruição pelo fogo.|{}: destrucción por el fuego.
Offrande à la Pachamama|Oferenda à Pachamama|Ofrenda a la Pachamama
Libation aux ancêtres|Libação aos ancestrais|Libación a los ancestros
Fête de la Lune et de la mer|Festa da Lua e do mar|Fiesta de la Luna y el mar
Cérémonie de la lagune sacrée|Cerimônia da lagoa sagrada|Ceremonia de la laguna sagrada
Danse des urnes ancestrales|Dança das urnas ancestrais|Danza de las urnas ancestrales
Danse des masques|Dança das máscaras|Danza de las máscaras
Danse du maracá|Dança do maracá|Danza del maracá
Danse|Dança|Danza
Musique et flûte|Música e flauta|Música y flauta
Récits au coin du feu|Histórias ao pé do fogo|Relatos junto al fuego
Jeu de balle|Jogo de bola|Juego de pelota
Prochain rituel possible dans {} s.|Próximo ritual possível em {} s.|Próximo ritual posible en {} s.
{} isolé(e) : un petit pont est en construction.|{} sem saída: uma pequena ponte está em construção.|{} sin salida: se construye un pequeño puente.
Le feu est éteint : {}.|O fogo foi apagado: {}.|El fuego se apagó: {}.
Rituel : {}. Les participants guérissent et reprennent des forces.|Ritual: {}. Os participantes se curam e recuperam as forças.|Ritual: {}. Los participantes sanan y recuperan fuerzas.
Mêlée|Corpo a corpo|Cuerpo a cuerpo
Bouclier|Escudo|Escudo
Tireur|Atirador|Tirador
Siège|Cerco|Asedio
Fort contre les boucliers et les engins de siège, faible face aux tireurs.|Forte contra escudos e máquinas de cerco, fraco contra atiradores.|Fuerte contra escudos y máquinas de asedio, débil ante los tiradores.
Fort contre les tireurs, faible face aux guerriers de mêlée.|Forte contra atiradores, fraco contra o corpo a corpo.|Fuerte contra tiradores, débil ante el cuerpo a cuerpo.
Fort contre les guerriers de mêlée, faible face aux boucliers.|Forte contra o corpo a corpo, fraco contra escudos.|Fuerte contra el cuerpo a cuerpo, débil ante los escudos.
Fait pour abattre les bâtiments ; à protéger des guerriers.|Feito para derrubar construções; proteja-o dos guerreiros.|Hecho para derribar edificios; protégelo de los guerreros.
Libre|Livre|Libre
Groupe simple, sans bonus.|Grupo simples, sem bônus.|Grupo simple, sin bono.
Ligne|Linha|Línea
Mêlée devant, tireurs derrière : tireurs +20 % d’attaque.|Corpo a corpo na frente, atiradores atrás: atiradores +20% de ataque.|Cuerpo a cuerpo delante, tiradores detrás: tiradores +20 % de ataque.
Coin|Cunha|Cuña
Pointe d’assaut : mêlée +20 % d’attaque.|Ponta de assalto: corpo a corpo +20% de ataque.|Punta de asalto: cuerpo a cuerpo +20 % de ataque.
Cercle|Círculo|Círculo
Boucliers au bord, fragiles au centre : −20 % de dégâts reçus.|Escudos na borda, frágeis no centro: −20% de dano recebido.|Escudos al borde, frágiles al centro: −20 % de daño recibido.
Colonne|Coluna|Columna
File de marche : vitesse +12 %.|Fila de marcha: velocidade +12%.|Fila de marcha: velocidad +12 %.
Notre cité est assiégée : vivres rationnés, plus de naissances. Brise le siège !|Nossa cidade está cercada: comida racionada, sem nascimentos. Rompa o cerco!|Nuestra ciudad está sitiada: víveres racionados, sin nacimientos. ¡Rompe el asedio!
Le siège est levé.|O cerco acabou.|El asedio ha terminado.
Premier contact avec les {}.|Primeiro contato com os {}.|Primer contacto con los {}.
L’éclaireur a parcouru toutes les terres connues.|O batedor percorreu todas as terras conhecidas.|El explorador ha recorrido todas las tierras conocidas.
L’abri est plein.|O abrigo está cheio.|El refugio está lleno.
Nos alliés {} sont attaqués par les {} : nous entrons en guerre à leurs côtés.|Nossos aliados {} foram atacados pelos {}: entramos na guerra ao lado deles.|Nuestros aliados {} son atacados por los {}: entramos en guerra a su lado.
Nos alliés {} envoient {} soldats à notre secours.|Nossos aliados {} enviam {} soldados em nosso socorro.|Nuestros aliados {} envían {} soldados en nuestro auxilio.
Les {} nous déclarent la guerre !|Os {} nos declaram guerra!|¡Los {} nos declaran la guerra!
Les {} proposent la paix… et l’acceptent.|Os {} propõem a paz… e a aceitam.|Los {} proponen la paz… y la aceptan.
Les {} proposent une alliance (voir Diplomatie).|Os {} propõem uma aliança (veja Diplomacia).|Los {} proponen una alianza (ver Diplomacia).
Les {} proposent un accord commercial (voir Diplomatie).|Os {} propõem um acordo comercial (veja Diplomacia).|Los {} proponen un acuerdo comercial (ver Diplomacia).
Une armée {} marche sur ta cité !|Um exército {} marcha sobre sua cidade!|¡Un ejército {} marcha sobre tu ciudad!
Posture agressive : ton armée part à l’assaut des {} ({} soldats).|Postura agressiva: seu exército parte para atacar os {} ({} soldados).|Postura agresiva: tu ejército parte al asalto de los {} ({} soldados).
À planter|Para plantar|Por plantar
Pousse {} %|Cresce {}%|Crece {} %
Mûr : {}|Maduro: {}|Maduro: {}
Regarder autour|Olhar ao redor|Mirar alrededor
Glisse un doigt pour déplacer la vue. Écarte deux doigts pour zoomer.|Deslize um dedo para mover a vista. Afaste dois dedos para dar zoom.|Desliza un dedo para mover la vista. Separa dos dedos para acercar.
Déplace la vue avec les flèches ou en poussant la souris au bord de l’écran. La molette zoome.|Mova a vista com as setas ou levando o mouse até a borda da tela. A roda dá zoom.|Mueve la vista con las flechas o llevando el ratón al borde de la pantalla. La rueda acerca y aleja.
Choisir un habitant|Escolher um morador|Elegir un habitante
Touche un villageois. Le panneau montre ce qu’il fait et ce qu’il sait bâtir.|Toque num aldeão. O painel mostra o que ele faz e o que sabe construir.|Toca un aldeano. El panel muestra lo que hace y lo que sabe construir.
Clique sur un villageois. Le panneau montre ce qu’il fait et ce qu’il sait bâtir.|Clique num aldeão. O painel mostra o que ele faz e o que sabe construir.|Haz clic en un aldeano. El panel muestra lo que hace y lo que sabe construir.
Donner un ordre|Dar uma ordem|Dar una orden
Villageois sélectionné, touche un arbre, des baies ou des rochers : il ira y travailler.|Com o aldeão selecionado, toque numa árvore, frutas ou rochas: ele irá trabalhar lá.|Con el aldeano seleccionado, toca un árbol, bayas o rocas: irá a trabajar allí.
Villageois sélectionné, fais un clic droit sur un arbre, des baies ou des rochers : il ira y travailler.|Com o aldeão selecionado, clique com o botão direito numa árvore, frutas ou rochas: ele irá trabalhar lá.|Con el aldeano seleccionado, haz clic derecho en un árbol, bayas o rocas: irá a trabajar allí.
Bâtir une maison|Construir uma casa|Construir una casa
Sélectionne un villageois (un homme), choisis la maison dans le panneau et pose-la près du centre. Plus de maisons, plus d’habitants.|Selecione um aldeão (homem), escolha a casa no painel e coloque-a perto do centro. Mais casas, mais moradores.|Selecciona un aldeano (hombre), elige la casa en el panel y colócala cerca del centro. Más casas, más habitantes.
Agrandir le village|Aumentar a aldeia|Agrandar la aldea
Sélectionne le centre du village (touche H) et forme un nouveau villageois.|Selecione o centro da aldeia (tecla H) e forme um novo aldeão.|Selecciona el centro de la aldea (tecla H) y forma un nuevo aldeano.
Sélectionne le centre du village et forme un nouveau villageois.|Selecione o centro da aldeia e forme um novo aldeão.|Selecciona el centro de la aldea y forma un nuevo aldeano.
Choisir un savoir|Escolher um saber|Elegir un saber
Ouvre le menu ≡ puis Savoirs|Abra o menu ≡ e depois Saberes|Abre el menú ≡ y luego Saberes
Ouvre Savoirs (touche S)|Abra Saberes (tecla S)|Abre Saberes (tecla S)
{} et choisis une découverte. La recherche avance toute seule.|{} e escolha uma descoberta. A pesquisa avança sozinha.|{} y elige un descubrimiento. La investigación avanza sola.
Pêcher|Pescar|Pescar
Bâtis un embarcadère au bord de l’eau : il forme des pêcheurs et de grandes pirogues qui transportent 8 personnes. Un villageois peut aussi pêcher depuis la rive.|Construa um embarcadouro à beira da água: ele forma pescadores e grandes canoas que levam 8 pessoas. Um aldeão também pode pescar da margem.|Construye un embarcadero a la orilla del agua: forma pescadores y grandes canoas que llevan 8 personas. Un aldeano también puede pescar desde la orilla.
Moudre la farine|Fazer farinha|Moler la harina
Découvre la Mouture dans l’arbre des savoirs, puis bâtis un moulin : des femmes y feront la farine et le peuple travaillera mieux.|Descubra a Moagem na árvore dos saberes e construa uma casa de farinha: as mulheres farão a farinha e o povo trabalhará melhor.|Descubre la Molienda en el árbol de los saberes y construye un molino: las mujeres harán la harina y el pueblo trabajará mejor.
Se défendre|Defender-se|Defenderse
Bâtis une caserne et forme un guerrier. Les soldats gardent la cité et font des rondes.|Construa um quartel e treine um guerreiro. Os soldados guardam a cidade e fazem rondas.|Construye un cuartel y entrena a un guerrero. Los soldados guardan la ciudad y hacen rondas.
Suivre le Peabirú|Seguir o Peabiru|Seguir el Peabirú
Le grand chemin traverse le continent : on y marche plus vite. Envoie quelques soldats à une étape (carré blanc sur la minicarte) et laisse-les y monter la garde : elle rapporte or et savoir.|O grande caminho atravessa o continente: nele se anda mais rápido. Envie alguns soldados a uma etapa (quadrado branco no minimapa) e deixe-os de guarda: ela rende ouro e saber.|El gran camino atraviesa el continente: por él se camina más rápido. Envía algunos soldados a una etapa (cuadrado blanco en el minimapa) y déjalos de guardia: da oro y saber.
Parler aux voisins|Falar com os vizinhos|Hablar con los vecinos
Ouvre le menu ≡ puis Diplomatie|Abra o menu ≡ e depois Diplomacia|Abre el menú ≡ y luego Diplomacia
Ouvre Diplomatie (touche D)|Abra Diplomacia (tecla D)|Abre Diplomacia (tecla D)
{} : posture, commerce, guerre, et où en est chacun dans la course à la victoire.|{}: postura, comércio, guerra e a situação de cada um na corrida pela vitória.|{}: postura, comercio, guerra y cómo va cada uno en la carrera por la victoria.
À toi de jouer|Agora é com você|Ahora te toca a ti
Avec l’Autonomie (touche T), la cité se gère seule et tu gardes l’offensive. La partie se sauvegarde toute seule.|Com a Autonomia (tecla T), a cidade se governa sozinha e você cuida da ofensiva. O jogo é salvo automaticamente.|Con la Autonomía (tecla T), la ciudad se gobierna sola y tú diriges la ofensiva. La partida se guarda sola.
Avec l’Autonomie, la cité se gère seule et tu gardes l’offensive. La partie se sauvegarde toute seule.|Com a Autonomia, a cidade se governa sozinha e você cuida da ofensiva. O jogo é salvo automaticamente.|Con la Autonomía, la ciudad se gobierna sola y tú diriges la ofensiva. La partida se guarda sola.
Terminer|Concluir|Terminar
Passer l’étape|Pular esta etapa|Saltar este paso
Quitter le tutoriel|Sair do tutorial|Salir del tutorial
Bonus :|Bônus:|Bono:
Bonus|Bônus|Bono
Unité unique :|Unidade única:|Unidad única:
Unité unique|Unidade única|Unidad única
Le savais-tu ? {}|Você sabia? {}|¿Sabías que…? {}
Cette sauvegarde est illisible. Commence une nouvelle partie.|Este jogo salvo não pode ser lido. Comece um novo jogo.|Esta partida guardada no se puede leer. Empieza una nueva.
à l’instant|agora mesmo|ahora mismo
il y a {} min|há {} min|hace {} min
il y a {} h|há {} h|hace {} h
il y a {} j|há {} d|hace {} d
{}, {} min de jeu, sauvegardée {}. Une nouvelle partie la remplacera.|{}, {} min de jogo, salvo {}. Um novo jogo vai substituí-lo.|{}, {} min de juego, guardada {}. Una partida nueva la reemplazará.
Partie sauvegardée dans ce navigateur.|Jogo salvo neste navegador.|Partida guardada en este navegador.
Ce navigateur refuse la sauvegarde.|Este navegador não permite salvar.|Este navegador no permite guardar.
Ce navigateur refuse la sauvegarde : la partie reste ouverte.|Este navegador não permite salvar: o jogo continua aberto.|Este navegador no permite guardar: la partida sigue abierta.
Jour et nuit : {}|Dia e noite: {}|Día y noche: {}
Chef|Chefe|Jefe
Chefs|Chefes|Jefes
Cacique|Cacique|Cacique
Cacica|Cacica|Cacica
Travail|Trabalho|Trabajo
Repas du soir|Refeição da noite|Comida de la tarde
Repos de la nuit|Descanso da noite|Descanso de la noche
Mange près du feu|Come perto do fogo|Come junto al fuego
Se repose|Descansa|Descansa
Tient conseil|Reúne o conselho|Celebra consejo
Bien nourri|Bem alimentado|Bien alimentado
Chantiers|Obras|Obras
Défense|Defesa|Defensa
Savoir|Saber|Saber
Plus de bras aux champs, à la cueillette et à la pêche.|Mais braços nas roças, na coleta e na pesca.|Más manos en los campos, la recolección y la pesca.
Plus de bois et de pierre ; les constructions vont 20 % plus vite.|Mais madeira e pedra; as construções avançam 20% mais rápido.|Más madera y piedra; las construcciones avanzan un 20 % más rápido.
Plus de bras à l’or ; l’artisanat rapporte 20 % de plus.|Mais braços no ouro; o artesanato rende 20% a mais.|Más manos en el oro; la artesanía rinde un 20 % más.
Davantage de rondes ; les tours tirent plus vite.|Mais rondas; as torres atiram mais rápido.|Más rondas; las torres disparan más rápido.
Les anciens enseignent : savoir +20 %.|Os anciãos ensinam: saber +20%.|Los ancianos enseñan: saber +20 %.
Dirige le village : il tient conseil, fixe une priorité et répartit les tâches. Autour de lui, on travaille 10 % plus vite. S’il meurt, un successeur est choisi après une minute de deuil.|Dirige a aldeia: reúne o conselho, fixa uma prioridade e distribui as tarefas. Perto dele, trabalha-se 10% mais rápido. Se morrer, um sucessor é escolhido após um minuto de luto.|Dirige la aldea: celebra consejo, fija una prioridad y reparte las tareas. Cerca de él se trabaja un 10 % más rápido. Si muere, se elige un sucesor tras un minuto de luto.
Tire sur les ennemis proches. De 1 à 5 guerriers peuvent s’y réfugier : elle tire alors plus fort, plus loin et sur plusieurs cibles, et son armure augmente de 10 % par guerrier.|Atira nos inimigos próximos. De 1 a 5 guerreiros podem se refugiar nela: então atira mais forte, mais longe e em vários alvos, e sua armadura aumenta 10% por guerreiro.|Dispara a los enemigos cercanos. De 1 a 5 guerreros pueden refugiarse en ella: entonces dispara más fuerte, más lejos y a varios blancos, y su armadura aumenta un 10 % por guerrero.
Garnison {}|Guarnição {}|Guarnición {}
Tirs {}|Tiros {}|Disparos {}
Armure +{}|Armadura +{}|Armadura +{}
Guerriers {}|Guerreiros {}|Guerreros {}
Voir le chef|Ver o chefe|Ver al jefe
Priorité du village :|Prioridade da aldeia:|Prioridad de la aldea:
Priorité : {}|Prioridade: {}|Prioridad: {}
Le village attend un nouveau chef.|A aldeia espera um novo chefe.|La aldea espera un nuevo jefe.
Notre chef est mort ! Le village est en deuil : travail −8 %. Un successeur sera choisi dans une minute.|Nosso chefe morreu! A aldeia está de luto: trabalho −8%. Um sucessor será escolhido em um minuto.|¡Nuestro jefe ha muerto! La aldea está de luto: trabajo −8 %. Se elegirá un sucesor en un minuto.
Le conseil des anciens a choisi : {} prend la tête du village.|O conselho dos anciãos escolheu: {} assume a chefia da aldeia.|El consejo de ancianos ha elegido: {} toma el mando de la aldea.
Conseil du chef : priorité « {} ».|Conselho do chefe: prioridade “{}”.|Consejo del jefe: prioridad «{}».
Le chef ordonne la retraite : l’ennemi est trop nombreux.|O chefe ordena a retirada: o inimigo é numeroso demais.|El jefe ordena la retirada: el enemigo es demasiado numeroso.
Le soir tombe : tout le monde rentre manger près des maisons.|A noite cai: todos voltam para comer perto das casas.|Cae la tarde: todos vuelven a comer junto a las casas.
Le jour se lève : au travail !|O dia nasce: ao trabalho!|Amanece: ¡a trabajar!
Conseil libre|Conselho livre|Consejo libre
Le chef décide|O chefe decide|El jefe decide
Il choisit lui-même la priorité selon les besoins du village.|Ele mesmo escolhe a prioridade conforme as necessidades da aldeia.|Él mismo elige la prioridad según las necesidades de la aldea.
Appeler un guerrier|Chamar um guerreiro|Llamar a un guerrero
Le guerrier le plus proche s’abrite dans la tour, jusqu’à 5. Chacun donne : attaque +1,2 et armure +10 %. Un tir de plus à 2 et à 4 guerriers, une portée plus longue à 3 et à 5.|O guerreiro mais próximo se abriga na torre, até 5. Cada um dá: ataque +1,2 e armadura +10%. Um tiro a mais com 2 e com 4 guerreiros, alcance maior com 3 e com 5.|El guerrero más cercano se refugia en la torre, hasta 5. Cada uno da: ataque +1,2 y armadura +10 %. Un disparo más con 2 y con 4 guerreros, mayor alcance con 3 y con 5.
La tour est pleine, ou aucun guerrier n’est disponible.|A torre está cheia ou não há guerreiro disponível.|La torre está llena o no hay ningún guerrero disponible.
Clique ensuite sur un ennemi (clic droit). La conversion prend quelques secondes : les blessés et les travailleurs cèdent plus vite, l’élite résiste, un chef ne se convertit pas. Elle déclare la guerre à un peuple neutre.|Depois clique num inimigo (botão direito). A conversão leva alguns segundos: feridos e trabalhadores cedem mais rápido, a elite resiste, um chefe não se converte. Ela declara guerra a um povo neutro.|Luego haz clic en un enemigo (clic derecho). La conversión tarda unos segundos: los heridos y los trabajadores ceden antes, la élite resiste, un jefe no se convierte. Declara la guerra a un pueblo neutral.
Dans le bâtiment le plus proche : centre (12 places), caserne (10), temple (6) ou tour (5). On y guérit, et des guerriers dans une tour la renforcent.|No edifício mais próximo: centro (12 lugares), quartel (10), templo (6) ou torre (5). Ali se recuperam, e guerreiros numa torre a reforçam.|En el edificio más cercano: centro (12 plazas), cuartel (10), templo (6) o torre (5). Allí se curan, y los guerreros en una torre la refuerzan.
La journée|O dia|La jornada
: on travaille le jour, on mange le soir autour du feu près des maisons, puis on dort. Le repas soigne et donne des forces jusqu’au lendemain. Quelques soldats montent la garde.|: trabalha-se de dia, come-se à noitinha em volta do fogo perto das casas, depois dorme-se. A refeição cura e dá forças até o dia seguinte. Alguns soldados montam guarda.|: se trabaja de día, se come al atardecer alrededor del fuego junto a las casas y luego se duerme. La comida cura y da fuerzas hasta el día siguiente. Algunos soldados montan guardia.
: chaque village a le sien (cacique, morubixaba, mallku…). Il fixe une priorité, répartit les tâches et choisit le moment d’attaquer. Touche|: cada aldeia tem o seu (cacique, morubixaba, mallku…). Ele fixa uma prioridade, distribui as tarefas e escolhe a hora de atacar. Tecla|: cada aldea tiene el suyo (cacique, morubixaba, mallku…). Fija una prioridad, reparte las tareas y elige el momento de atacar. Tecla
pour le trouver.|para encontrá-lo.|para encontrarlo.
Tours|Torres|Torres
: de 1 à 5 guerriers à l’intérieur la rendent plus puissante et plus résistante.|: de 1 a 5 guerreiros dentro dela a tornam mais poderosa e resistente.|: de 1 a 5 guerreros dentro la hacen más poderosa y resistente.
Conversion|Conversão|Conversión
: en guerre, les religieux convertissent d’eux-mêmes les ennemis proches.|: em guerra, os religiosos convertem sozinhos os inimigos próximos.|: en guerra, los religiosos convierten por sí solos a los enemigos cercanos.
Figure aux bâtons de la Porte du Soleil|Figura dos cetros da Porta do Sol|Figura de los báculos de la Puerta del Sol
Œil divisé et grecque à degrés des tuniques|Olho dividido e grega escalonada das túnicas|Ojo partido y greca escalonada de las túnicas
Oiseau, poissons et filet des frises de Chan Chan|Ave, peixes e rede dos frisos de Chan Chan|Ave, peces y red de los frisos de Chan Chan
Tunjo, figurine d’offrande en or|Tunjo, estatueta de oferenda em ouro|Tunjo, figurilla de ofrenda en oro
Visage et spirales des urnes funéraires|Rosto e espirais das urnas funerárias|Rostro y espirales de las urnas funerarias
Muiraquitã, amulette-grenouille de pierre verte|Muiraquitã, amuleto-rã de pedra verde|Muiraquitã, amuleto-rana de piedra verde
Lignes peintes de la céramique tupi-guarani|Linhas pintadas da cerâmica tupi-guarani|Líneas pintadas de la cerámica tupí-guaraní
Comment jouer ?|Como jogar?|¿Cómo se juega?
J’ai compris|Entendi|Entendido
Tu guides un peuple d’Amérique du Sud vers l’an 1000. Tu fais grandir son village, tu explores, tu commerces ou tu combats, jusqu’à la victoire. Tes habitants savent travailler seuls : commence par les regarder vivre.|Você guia um povo da América do Sul por volta do ano 1000. Faça a aldeia crescer, explore, comercie ou lute, até a vitória. Seus habitantes sabem trabalhar sozinhos: comece observando-os.|Guías a un pueblo de Sudamérica hacia el año 1000. Haces crecer su aldea, exploras, comercias o combates, hasta la victoria. Tus habitantes saben trabajar solos: empieza por verlos vivir.
Tes premières minutes|Seus primeiros minutos|Tus primeros minutos
Choisis un peuple|Escolha um povo|Elige un pueblo
et clique sur « Commencer ». Le tutoriel t’accompagne pas à pas.|e clique em “Começar”. O tutorial acompanha você passo a passo.|y haz clic en «Empezar». El tutorial te acompaña paso a paso.
Récolte|Colete|Recolecta
: la nourriture nourrit et fait naître les habitants, le bois et la pierre servent à bâtir, l’or paie les soldats et le commerce.|: a comida alimenta e faz nascer os habitantes, a madeira e a pedra servem para construir, o ouro paga os soldados e o comércio.|: la comida alimenta y hace nacer habitantes, la madera y la piedra sirven para construir, el oro paga los soldados y el comercio.
Bâtis des maisons|Construa casas|Construye casas
: chacune permet d’avoir plus d’habitants, jusqu’à 300.|: cada uma permite ter mais habitantes, até 300.|: cada una permite tener más habitantes, hasta 300.
Choisis un savoir|Escolha um saber|Elige un saber
dans l’arbre : chaque découverte améliore ton peuple ou débloque un bâtiment.|na árvore: cada descoberta melhora seu povo ou libera uma construção.|en el árbol: cada descubrimiento mejora tu pueblo o desbloquea un edificio.
Forme des soldats|Treine soldados|Forma soldados
à la caserne et place-en dans une tour : les autres peuples ne restent pas toujours calmes.|no quartel e coloque alguns numa torre: os outros povos nem sempre ficam calmos.|en el cuartel y coloca algunos en una torre: los otros pueblos no siempre están tranquilos.
Passe à l’âge suivant|Avance de era|Pasa a la era siguiente
au centre du village, puis vise une victoire : militaire, économique ou territoriale.|no centro da aldeia, depois busque uma vitória: militar, econômica ou territorial.|en el centro de la aldea, luego busca una victoria: militar, económica o territorial.
Tu préfères regarder ?|Prefere assistir?|¿Prefieres mirar?
Active l’autonomie totale (touche|Ative a autonomia total (tecla|Activa la autonomía total (tecla
) : ton village se développe seul, et tu gardes la main sur l’offensive.|): sua aldeia se desenvolve sozinha, e você mantém o controle do ataque.|): tu aldea se desarrolla sola, y tú mantienes el control de la ofensiva.
Rester sur la carte|Ficar no mapa|Quedarse en el mapa
Tu peux aussi rester : le monde continue, toute la carte est visible, et tu regardes comment les peuples évoluent.|Você também pode ficar: o mundo continua, todo o mapa fica visível, e você observa como os povos evoluem.|También puedes quedarte: el mundo continúa, todo el mapa es visible y observas cómo evolucionan los pueblos.
La partie continue sans vainqueur : toute la carte est visible et ton village se gère seul (touche T pour reprendre la main).|O jogo continua sem vencedor: todo o mapa está visível e sua aldeia se administra sozinha (tecla T para retomar o controle).|La partida continúa sin vencedor: todo el mapa es visible y tu aldea se gestiona sola (tecla T para retomar el control).
Tu observes maintenant les autres peuples : toute la carte est visible.|Agora você observa os outros povos: todo o mapa está visível.|Ahora observas a los otros pueblos: todo el mapa es visible.
Où en sont les peuples|Como estão os povos|Cómo van los pueblos
Rentre au port|Volta ao porto|Vuelve al puerto
Par 3|De 3 em 3|De 3 en 3
Former par 3|Treinar de 3 em 3|Formar de 3 en 3
Chaque clic forme un lot de 3 soldats, 20 % plus vite que séparément. Ils sortent ensemble. Raccourci : maintiens Maj en cliquant.|Cada clique treina um grupo de 3 soldados, 20% mais rápido do que separadamente. Eles saem juntos. Atalho: segure Shift ao clicar.|Cada clic forma un grupo de 3 soldados, un 20 % más rápido que por separado. Salen juntos. Atajo: mantén Mayús al hacer clic.
Maj + clic : un lot de 3, formé 20 % plus vite.|Shift + clique: um grupo de 3, treinado 20% mais rápido.|Mayús + clic: un grupo de 3, formado un 20 % más rápido.
Par lot|Em grupo|En grupo
: à la caserne,|: no quartel,|: en el cuartel,
+clic forme 3 soldats d’un coup, plus vite.|+clique treina 3 soldados de uma vez, mais rápido.|+clic forma 3 soldados de una vez, más rápido.
Forme les soldats et améliore leurs armes, leurs protections et leur entraînement.|Forma os soldados e melhora suas armas, proteções e treinamento.|Forma a los soldados y mejora sus armas, protecciones y entrenamiento.
Massues durcies au feu|Bordunas endurecidas no fogo|Mazas endurecidas al fuego
Haches et têtes de pierre polie|Machados e cabeças de pedra polida|Hachas y cabezas de piedra pulida
Armes des maîtres artisans|Armas dos mestres artesãos|Armas de los maestros artesanos
Boucliers de cuir et de vannerie|Escudos de couro e cestaria|Escudos de cuero y cestería
Pectoraux et casques|Peitorais e capacetes|Pectorales y cascos
Pointes taillées|Pontas lascadas|Puntas talladas
Arcs et frondes de maître|Arcos e fundas de mestre|Arcos y hondas de maestro
Entraînement au combat|Treinamento de combate|Entrenamiento de combate
Guerriers vétérans|Guerreiros veteranos|Guerreros veteranos
Armes I|Armas I|Armas I
Armes II|Armas II|Armas II
Armes III|Armas III|Armas III
Armure I|Escudo I|Escudo I
Armure II|Escudo II|Escudo II
Tir I|Tiro I|Tiro I
Tir II|Tiro II|Tiro II
Combat I|Combate I|Combate I
Combat II|Combate II|Combate II
Combattants au corps à corps : attaque +1.|Combatentes corpo a corpo: ataque +1.|Combatientes cuerpo a cuerpo: ataque +1.
Combattants au corps à corps : attaque +2.|Combatentes corpo a corpo: ataque +2.|Combatientes cuerpo a cuerpo: ataque +2.
Combattants au corps à corps : attaque +3.|Combatentes corpo a corpo: ataque +3.|Combatientes cuerpo a cuerpo: ataque +3.
Tous les soldats : armure +1.|Todos os soldados: armadura +1.|Todos los soldados: armadura +1.
Tireurs : attaque +1.|Atiradores: ataque +1.|Tiradores: ataque +1.
Tireurs : attaque +1, distance de tir +1.|Atiradores: ataque +1, distância de tiro +1.|Tiradores: ataque +1, distancia de tiro +1.
Tous les soldats : points de vie +15 %.|Todos os soldados: pontos de vida +15%.|Todos los soldados: puntos de vida +15 %.
Tous les soldats : points de vie +15 %, vitesse +5 %.|Todos os soldados: pontos de vida +15%, velocidade +5%.|Todos los soldados: puntos de vida +15 %, velocidad +5 %.
Tir de loin|Tiro de longe|Tiro de lejos
Tir moyen|Tiro médio|Tiro medio
Tir de près|Tiro de perto|Tiro de cerca
Distance : {} cases|Distância: {} casas|Distancia: {} casillas
De près, chaque tir est plus précis et fait plus de dégâts : +12 % en tir moyen, +25 % en tir de près. Une flèche enflammée porte moins loin.|De perto, cada tiro é mais preciso e causa mais dano: +12% no tiro médio, +25% no tiro de perto. Uma flecha em chamas tem alcance menor.|De cerca, cada tiro es más preciso y hace más daño: +12 % en tiro medio, +25 % en tiro de cerca. Una flecha encendida llega menos lejos.
Améliorations|Melhorias|Mejoras
: la caserne améliore les armes, les protections, le tir et l’entraînement de tous tes soldats.|: o quartel melhora as armas, as proteções, o tiro e o treinamento de todos os seus soldados.|: el cuartel mejora las armas, las protecciones, el tiro y el entrenamiento de todos tus soldados.
Distance de tir|Distância de tiro|Distancia de tiro
: de loin, moyenne ou de près. Plus un tireur est proche, plus il fait de dégâts.|: de longe, média ou de perto. Quanto mais perto o atirador, mais dano ele causa.|: de lejos, media o de cerca. Cuanto más cerca está el tirador, más daño hace.
Se rend|Rende-se|Se rinde
Rallie des captifs|Reúne os rendidos|Reúne a los rendidos
Tire depuis le bateau|Atira do barco|Dispara desde el barco
Un des nôtres a échappé à ses gardiens.|Um dos nossos escapou dos guardas.|Uno de los nuestros escapó de sus guardianes.
Des villageois ennemis encerclés se rendent : ton chef peut les rallier (clic droit sur eux).|Aldeões inimigos cercados se rendem: seu chefe pode reuni-los (clique direito neles).|Aldeanos enemigos rodeados se rinden: tu jefe puede reunirlos (clic derecho sobre ellos).
Des nôtres sont encerclés et se rendent : libère-les avant l’arrivée du chef ennemi !|Os nossos estão cercados e se rendem: liberte-os antes da chegada do chefe inimigo!|Los nuestros están rodeados y se rinden: ¡libéralos antes de que llegue el jefe enemigo!
{} : se soumet à notre chef et rejoint le village.|{}: submete-se ao nosso chefe e se junta à aldeia.|{}: se somete a nuestro jefe y se une a la aldea.
Le chef ennemi a soumis un des nôtres.|O chefe inimigo submeteu um dos nossos.|El jefe enemigo ha sometido a uno de los nuestros.
Cette cible est trop loin de l’eau pour nos bateaux.|Esse alvo está longe demais da água para os nossos barcos.|Ese objetivo está demasiado lejos del agua para nuestros barcos.
Pêche seul les bancs de poissons et rapporte ses prises à l’embarcadère. Transporte aussi 3 personnes et tire à l’arc sur les ennemis à portée.|Pesca sozinho nos cardumes e leva o peixe ao embarcadouro. Também transporta 3 pessoas e atira flechas nos inimigos ao alcance.|Pesca solo en los bancos de peces y lleva sus capturas al embarcadero. También transporta a 3 personas y dispara flechas a los enemigos a su alcance.
Transporte 8 personnes sur l’eau : les tireurs embarqués peuvent tirer. Fait aussi le commerce avec l’embarcadère d’un partenaire.|Transporta 8 pessoas pela água: os atiradores a bordo podem atirar. Também comercia com o embarcadouro de um parceiro.|Transporta a 8 personas por el agua: los tiradores a bordo pueden disparar. También comercia con el embarcadero de un socio.
Reddition|Rendição|Rendición
: encerclés par au moins 6 guerriers, les villageois et les enfants ennemis se rendent. Ton chef vient alors les rallier.|: cercados por pelo menos 6 guerreiros, os aldeões e as crianças inimigos se rendem. Seu chefe vem então reuni-los.|: rodeados por al menos 6 guerreros, los aldeanos y los niños enemigos se rinden. Tu jefe viene entonces a reunirlos.
Bateaux|Barcos|Barcos
: les bateaux de pêche portent 3 personnes et tirent à l’arc. Clic droit sur un ennemi proche de l’eau pour l’attaquer.|: os barcos de pesca levam 3 pessoas e atiram flechas. Clique direito num inimigo perto da água para atacá-lo.|: los barcos de pesca llevan a 3 personas y disparan flechas. Clic derecho en un enemigo cerca del agua para atacarlo.
Elles tissent ou façonnent des céramiques à la maison, puis portent leur production au centre ou au marché, où elle devient de l’or (+15 % au marché). En autonomie, elles le font d’elles-mêmes quand les greniers débordent.|Elas tecem ou fazem cerâmica em casa e depois levam a produção ao centro ou ao mercado, onde ela vira ouro (+15% no mercado). Em autonomia, fazem isso sozinhas quando os celeiros transbordam.|Tejen o hacen cerámica en casa y luego llevan su producción al centro o al mercado, donde se convierte en oro (+15 % en el mercado). En autonomía, lo hacen solas cuando los graneros rebosan.
Porte sa production au marché|Leva sua produção ao mercado|Lleva su producción al mercado
Étoffes {} %|Tecidos {}%|Telas {} %
Céramiques {} %|Cerâmicas {}%|Cerámicas {} %
: les femmes cultivent et cueillent, les hommes construisent, coupent, extraient et chassent. Les artisanes fabriquent étoffes et céramiques à la maison, puis les portent au centre ou au marché pour gagner de l’or.|: as mulheres cultivam e colhem, os homens constroem, cortam, extraem e caçam. As artesãs fazem tecidos e cerâmicas em casa e os levam ao centro ou ao mercado para ganhar ouro.|: las mujeres cultivan y recolectan, los hombres construyen, talan, extraen y cazan. Las artesanas hacen telas y cerámicas en casa y las llevan al centro o al mercado para ganar oro.
Guanaco|Guanaco|Guanaco
Alpaga|Alpaca|Alpaca
Viscache|Viscacha|Vizcacha
Renard des Andes|Raposa-andina|Zorro andino
Suri (nandou)|Suri (ema-andina)|Suri (ñandú)
Flamant des Andes|Flamingo-andino|Flamenco andino
Ours à lunettes|Urso-de-óculos|Oso de anteojos
Puma|Onça-parda|Puma
Capybara|Capivara|Capibara
Agouti|Cutia|Agutí
Tatou|Tatu|Armadillo
Grand fourmilier|Tamanduá-bandeira|Oso hormiguero gigante
Jaguar|Onça-pintada|Jaguar
Caïman|Jacaré|Caimán
Monolithe oublié|Monólito esquecido|Monolito olvidado
Tour funéraire en ruine|Torre funerária em ruínas|Torre funeraria en ruinas
Porte brisée|Portal quebrado|Puerta rota
Sanctuaire enfoui|Santuário enterrado|Santuario enterrado
Champ d’urnes|Campo de urnas|Campo de urnas
Cercle de pierres levées|Círculo de megálitos|Círculo de megalitos
Rocher gravé|Rocha gravada|Roca grabada
Idole envahie par la forêt|Ídolo tomado pela floresta|Ídolo invadido por la selva
Clique, puis dessine le tracé en gardant le bouton enfoncé : les travailleurs le bâtissent. Arrête les ennemis tant qu’elle n’est pas détruite.|Clique e desenhe o traçado mantendo o botão pressionado: os trabalhadores constroem. Barra os inimigos enquanto não for destruída.|Haz clic y dibuja el trazado manteniendo el botón pulsado: los trabajadores la construyen. Detiene a los enemigos mientras no sea destruida.
Porte|Portão|Puerta
S’ouvre pour ton peuple et ceux avec qui tu n’es pas en guerre, reste fermée aux ennemis. Se place seule ou sur une palissade.|Abre para o seu povo e para quem não está em guerra com você; fica fechado aos inimigos. Pode ser colocado sozinho ou sobre uma paliçada.|Se abre para tu pueblo y para quienes no están en guerra contigo; queda cerrada a los enemigos. Se coloca sola o sobre una empalizada.
L’enceinte est fermée : une porte a été ajoutée pour ton peuple.|A cerca está fechada: um portão foi adicionado para o seu povo.|El recinto está cerrado: se ha añadido una puerta para tu pueblo.
Palissade tracée : {} morceaux, {} bois en tout.|Paliçada traçada: {} partes, {} de madeira no total.|Empalizada trazada: {} partes, {} de madera en total.
Palissade : {} morceaux, {} bois|Paliçada: {} partes, {} de madeira|Empalizada: {} partes, {} de madera
La palissade attend du bois.|A paliçada espera madeira.|La empalizada espera madera.
Clique à l’autre bout de la palissade, ou dessine en gardant le bouton enfoncé.|Clique na outra ponta da paliçada, ou desenhe mantendo o botão pressionado.|Haz clic en el otro extremo de la empalizada, o dibuja manteniendo el botón pulsado.
Changer en porte|Virar portão|Cambiar a puerta
Une porte s’ouvre pour ton peuple et reste fermée aux ennemis.|Um portão abre para o seu povo e fica fechado aos inimigos.|Una puerta se abre para tu pueblo y queda cerrada a los enemigos.
Démonter|Desmon­tar|Desmon­tar
Retire ce morceau et ouvre le passage. La moitié du bois est récupérée.|Retira esta parte e abre a passagem. Metade da madeira é recuperada.|Retira esta parte y abre el paso. Se recupera la mitad de la madera.
Rend service|Presta um serviço|Ayuda al pueblo
Balaie devant la maison|Varre em frente à casa|Barre delante de la casa
Arrose les cultures|Rega as plantações|Riega los cultivos
Ramasse du bois mort|Recolhe lenha|Recoge leña
Entretient un bâtiment|Cuida de uma construção|Mantiene un edificio
S’entraîne au combat|Treina para o combate|Entrena para el combate
Prie pour le village|Reza pela aldeia|Reza por la aldea
Prépare des remèdes|Prepara remédios|Prepara remedios
: clique sur son bouton, puis dessine le tracé en gardant le bouton enfoncé. Les travailleurs la bâtissent. Elle arrête les ennemis, qui doivent la détruire pour passer ; les portes s’ouvrent pour ton peuple.|: clique no botão dela e desenhe o traçado mantendo o botão pressionado. Os trabalhadores a constroem. Ela barra os inimigos, que precisam destruí-la para passar; os portões abrem para o seu povo.|: haz clic en su botón y dibuja el trazado manteniendo el botón pulsado. Los trabajadores la construyen. Detiene a los enemigos, que deben destruirla para pasar; las puertas se abren para tu pueblo.
Rien à faire ?|Nada para fazer?|¿Nada que hacer?
On danse, ou on rend service : balayer, arroser les cultures, ramasser du bois mort, entretenir les bâtiments, s’entraîner, prier.|Dança-se ou presta-se um serviço: varrer, regar, recolher lenha, cuidar das construções, treinar, rezar.|Se baila o se ayuda: barrer, regar los cultivos, recoger leña, mantener los edificios, entrenar, rezar.
Je vends|Vendo|Vendo
J’achète|Compro|Compro
Quantité|Quantidade|Cantidad
Échanger|Trocar|Cambiar
{} or|{} de ouro|{} de oro
Prix pour 100 unités, avant les frais de {} %. Inflation : +{} %|Preço por 100 unidades, antes da taxa de {}%. Inflação: +{}%|Precio por 100 unidades, antes de la comisión del {} %. Inflación: +{} %
Vendre fait baisser un cours, acheter le fait monter. Les autres peuples aussi font bouger les prix.|Vender baixa o preço, comprar o aumenta. Os outros povos também mexem nos preços.|Vender baja el precio, comprar lo sube. Los otros pueblos también mueven los precios.
Il faut {} {} pour échanger.|São necessários {} de {} para trocar.|Hacen falta {} de {} para intercambiar.
Inflation : l’or circule beaucoup et perd de sa valeur. Les prix montent au marché, les savoirs et les techniques aussi.|Inflação: há muito ouro circulando e ele perde valor. Os preços sobem no mercado, e os saberes e as técnicas também.|Inflación: circula mucho oro y pierde valor. Suben los precios en el mercado, y también los saberes y las técnicas.
: achète et vends vivres, bois, pierre et or. Vendre fait baisser un cours, acheter le fait monter. Plus il circule d’or, plus l’|: compre e venda alimentos, madeira, pedra e ouro. Vender baixa o preço, comprar o aumenta. Quanto mais ouro circula, mais a |: compra y vende víveres, madera, piedra y oro. Vender baja el precio, comprar lo sube. Cuanto más oro circula, más sube la 
inflation|inflação|inflación
monte : au marché, l’or achète moins, et les savoirs et les techniques coûtent plus cher.|sobe: compra-se menos com o mesmo ouro, e os saberes e as técnicas ficam mais caros.|: se compra menos con el mismo oro, y los saberes y las técnicas se encarecen.
Conseil des lignages|Conselho das linhagens|Consejo de los linajes
Le centre forme ses habitants 30 % plus vite, savoir +0,4/s.|O centro forma seus habitantes 30% mais rápido, saber +0,4/s.|El centro forma a sus habitantes un 30 % más rápido, saber +0,4/s.
Hottes et paniers|Cestos cargueiros|Cestos de carga
Chaque villageois porte 5 unités de plus et gagne 20 % de points de vie.|Cada aldeão carrega 5 unidades a mais e ganha 20% de pontos de vida.|Cada aldeano lleva 5 unidades más y gana un 20 % de puntos de vida.
Grande cour pavée|Grande pátio calçado|Gran patio empedrado
Centre : points de vie +30 %, attaque +2, loge 5 habitants de plus.|Centro: pontos de vida +30%, ataque +2, abriga mais 5 habitantes.|Centro: puntos de vida +30 %, ataque +2, aloja a 5 habitantes más.
Métiers à tisser|Teares|Telares
Artisanat 30 % plus rapide.|Artesanato 30% mais rápido.|Artesanía un 30 % más rápida.
Hamacs et berceaux|Redes e berços|Hamacas y cunas
Naissances +20 %, les enfants grandissent 25 % plus vite.|Nascimentos +20%, as crianças crescem 25% mais rápido.|Nacimientos +20 %, los niños crecen un 25 % más rápido.
Toits épais et étage|Tetos espessos e jirau|Techos gruesos y altillo
Chaque maison loge 1 habitant de plus, points de vie +30 %.|Cada casa abriga mais 1 habitante, pontos de vida +30%.|Cada casa aloja a 1 habitante más, puntos de vida +30 %.
Séchage et fumage|Secagem e defumação|Secado y ahumado
Pêche et viande de chasse +20 %.|Pesca e carne de caça +20%.|Pesca y carne de caza +20 %.
Cueilleuses expertes|Coletoras experientes|Recolectoras expertas
Cueillette +25 %.|Coleta de frutos +25%.|Recolección de frutos +25 %.
Silos ventilés|Silos ventilados|Silos ventilados
Le peuple consomme 10 % de nourriture en moins, grenier : points de vie +30 %.|O povo consome 10% menos comida, celeiro: pontos de vida +30%.|El pueblo consume un 10 % menos de comida, granero: puntos de vida +30 %.
Coins et leviers|Cunhas e alavancas|Cuñas y palancas
Récolte de bois, de pierre et d’or +10 %.|Extração de madeira, pedra e ouro +10%.|Extracción de madera, piedra y oro +10 %.
Porteurs entraînés|Carregadores treinados|Cargadores entrenados
Les villageois chargés marchent 20 % plus vite.|Os aldeões carregados andam 20% mais rápido.|Los aldeanos cargados caminan un 20 % más rápido.
Aires de tri|Pátios de triagem|Zonas de clasificación
Chaque dépôt de bois, de pierre ou d’or rapporte 5 % de plus, entrepôt : points de vie +30 %.|Cada entrega de madeira, pedra ou ouro rende 5% a mais, armazém: pontos de vida +30%.|Cada entrega de madera, piedra u oro rinde un 5 % más, almacén: puntos de vida +30 %.
Semences choisies|Sementes selecionadas|Semillas escogidas
Récolte des champs +10 %.|Colheita dos campos +10%.|Cosecha de los campos +10 %.
Chants de travail|Cantos de trabalho|Cantos de trabajo
Travail aux champs 10 % plus rapide.|Trabalho nos campos 10% mais rápido.|Trabajo en los campos un 10 % más rápido.
Rigoles et billons|Valas e leiras|Acequias y surcos
Les champs poussent 15 % plus vite.|Os campos crescem 15% mais rápido.|Los campos crecen un 15 % más rápido.
Cour d’armes|Pátio de armas|Patio de armas
La caserne forme les soldats 20 % plus vite, points de vie +30 %.|O quartel forma os soldados 20% mais rápido, pontos de vida +30%.|El cuartel forma a los soldados un 20 % más rápido, puntos de vida +30 %.
Contrepoisons|Antídotos|Antídotos
Le poison agit trois fois moins longtemps sur tes habitants.|O veneno dura três vezes menos nos seus habitantes.|El veneno dura tres veces menos en tus habitantes.
Guérisseurs itinérants|Curandeiros itinerantes|Curanderos itinerantes
Guérisseurs : points de vie +30 %, soins +20 %.|Curandeiros: pontos de vida +30%, cura +20%.|Curanderos: puntos de vida +30 %, curación +20 %.
Jardin de simples|Jardim de ervas|Jardín de hierbas
La maison des remèdes soigne deux fois plus vite autour d’elle, points de vie +30 %.|A casa dos remédios cura duas vezes mais rápido ao redor, pontos de vida +30%.|La casa de los remedios cura el doble de rápido a su alrededor, puntos de vida +30 %.
Poids et mesures|Pesos e medidas|Pesos y medidas
Chaque voyage de commerce rapporte 15 % d’or en plus.|Cada viagem de comércio rende 15% mais ouro.|Cada viaje de comercio rinde un 15 % más de oro.
Caravaniers aguerris|Caravaneiros experientes|Caravaneros curtidos
Caravanes : points de vie +40 %, vitesse +15 %.|Caravanas: pontos de vida +40%, velocidade +15%.|Caravanas: puntos de vida +40 %, velocidad +15 %.
Étals couverts|Barracas cobertas|Puestos cubiertos
Frais d’échange réduits de 20 à 12 %, marché : points de vie +30 %.|Taxa de troca reduzida de 20 para 12%, mercado: pontos de vida +30%.|Comisión de cambio reducida del 20 al 12 %, mercado: puntos de vida +30 %.
Filets et nasses|Redes e covos|Redes y nasas
Pêche +20 %.|Pesca +20%.|Pesca +20 %.
Équipages aguerris|Tripulações experientes|Tripulaciones curtidas
Bateaux : points de vie +30 %, attaque des pêcheurs +2.|Barcos: pontos de vida +30%, ataque dos pescadores +2.|Barcos: puntos de vida +30 %, ataque de los pescadores +2.
Quai renforcé|Cais reforçado|Muelle reforzado
Bateaux construits 25 % plus vite, embarcadère : points de vie +30 %.|Barcos construídos 25% mais rápido, embarcadouro: pontos de vida +30%.|Barcos construidos un 25 % más rápido, embarcadero: puntos de vida +30 %.
Offrandes|Oferendas|Ofrendas
Conversion 20 % plus rapide, savoir +5 %.|Conversão 20% mais rápida, saber +5%.|Conversión un 20 % más rápida, saber +5 %.
Tenues rituelles|Trajes rituais|Trajes rituales
Religieux : points de vie +40 %, vitesse +10 %.|Religiosos: pontos de vida +40%, velocidade +10%.|Religiosos: puntos de vida +40 %, velocidad +10 %.
Grand autel|Grande altar|Gran altar
Le temple soigne deux fois plus vite autour de lui, points de vie +30 %.|O templo cura duas vezes mais rápido ao redor, pontos de vida +30%.|El templo cura el doble de rápido a su alrededor, puntos de vida +30 %.
Réserves de traits|Reservas de projéteis|Reservas de proyectiles
Tours : attaque +3.|Torres: ataque +3.|Torres: ataque +3.
Guetteurs exercés|Vigias treinados|Vigías entrenados
Tours : portée +1.|Torres: alcance +1.|Torres: alcance +1.
Parapet épais|Parapeito espesso|Parapeto grueso
Tours : points de vie +30 %.|Torres: pontos de vida +30%.|Torres: puntos de vida +30 %.
Farine fine|Farinha fina|Harina fina
Tant que tu as un moulin, tout le peuple travaille 3 % plus vite.|Enquanto você tiver um moinho, todo o povo trabalha 3% mais rápido.|Mientras tengas un molino, todo el pueblo trabaja un 3 % más rápido.
Meunières habiles|Moleiras hábeis|Molineras hábiles
Mouture 30 % plus rapide.|Moagem 30% mais rápida.|Molienda un 30 % más rápida.
Jarres à farine|Potes de farinha|Tinajas de harina
Réserve de farine +50 %, moulin : points de vie +30 %.|Reserva de farinha +50%, moinho: pontos de vida +30%.|Reserva de harina +50 %, molino: puntos de vida +30 %.
Tambours et flûtes|Tambores e flautas|Tambores y flautas
Rituels possibles 30 % plus souvent.|Rituais possíveis 30% mais vezes.|Rituales posibles un 30 % más a menudo.
Maîtres de danse|Mestres de dança|Maestros de danza
Après un loisir, le regain de force dure 40 % de plus.|Depois do lazer, o ganho de força dura 40% a mais.|Tras el ocio, el impulso de fuerza dura un 40 % más.
Grand foyer|Grande fogueira|Gran hoguera
On guérit deux fois plus vite pendant les loisirs, place : points de vie +30 %.|Cura-se duas vezes mais rápido durante o lazer, praça: pontos de vida +30%.|Se cura el doble de rápido durante el ocio, plaza: puntos de vida +30 %.
Fondations tassées|Fundações compactadas|Cimientos apisonados
Palissades et portes se construisent 40 % plus vite.|Paliçadas e portões são construídos 40% mais rápido.|Empalizadas y puertas se construyen un 40 % más rápido.
Équipes de bâtisseurs|Equipes de construtores|Equipos de constructores
Tous les chantiers avancent 10 % plus vite.|Todas as obras avançam 10% mais rápido.|Todas las obras avanzan un 10 % más rápido.
Pieux doublés|Estacas duplas|Estacas dobles
Palissades et portes : points de vie +50 %, plus hautes.|Paliçadas e portões: pontos de vida +50%, mais altos.|Empalizadas y puertas: puntos de vida +50 %, más altas.
Récits copiés|Relatos copiados|Relatos copiados
Les savoirs coûtent 6 % de moins.|Os saberes custam 6% menos.|Los saberes cuestan un 6 % menos.
Jeunes apprentis|Jovens aprendizes|Jóvenes aprendices
Chaque enfant rapporte 0,05 savoir par seconde.|Cada criança rende 0,05 de saber por segundo.|Cada niño aporta 0,05 de saber por segundo.
Salle des quipus|Sala dos quipos|Sala de los quipus
Chaque maison des savoirs donne 0,5 savoir de plus par seconde, points de vie +30 %.|Cada casa dos saberes dá mais 0,5 de saber por segundo, pontos de vida +30%.|Cada casa de los saberes da 0,5 de saber más por segundo, puntos de vida +30 %.
Alignement des astres|Alinhamento dos astros|Alineación de los astros
Pèlerins|Peregrinos|Peregrinos
Naissances +15 %.|Nascimentos +15%.|Nacimientos +15 %.
Socle taillé|Base talhada|Base tallada
Monument : points de vie +30 %.|Monumento: pontos de vida +30%.|Monumento: puntos de vida +30 %.
Techno|Técnica|Técnica
Bâti|Obra|Obra
Amélioration technique|Melhoria técnica|Mejora técnica
Amélioration des personnages|Melhoria dos personagens|Mejora de los personajes
Amélioration du bâtiment|Melhoria da construção|Mejora del edificio
Amélioration : {} !|Melhoria: {}!|¡Mejora: {}!
Améliorations {}/{}|Melhorias {}/{}|Mejoras {}/{}
✓ {}|✓ {}|✓ {}
: clique sur un bâtiment. Chacun propose des progrès de technique, de personnages ou de construction, qui valent pour tout ton peuple.|: clique em uma construção. Cada uma oferece avanços de técnica, de personagens ou de construção, válidos para todo o seu povo.|: haz clic en un edificio. Cada uno ofrece avances de técnica, de personajes o de construcción, válidos para todo tu pueblo.
Musique : {}|Música: {}|Música: {}
Bruitages : {}|Efeitos sonoros: {}|Efectos de sonido: {}
oui|sim|sí
non|não|no
Son activé.|Som ligado.|Sonido activado.
Son coupé (touche M).|Som desligado (tecla M).|Sonido apagado (tecla M).
Trace un cadre autour des personnages à sélectionner.|Desenhe um quadro ao redor dos personagens que quer selecionar.|Traza un marco alrededor de los personajes que quieres seleccionar.
Tu as abandonné la partie.|Você abandonou o jogo.|Has abandonado la partida.
Partie reprise.|Jogo retomado.|Partida reanudada.
Bienvenue, peuple {} ! Tes villageois travaillent déjà en autonomie.|Bem-vindo, povo {}! Seus aldeões já trabalham com autonomia.|¡Bienvenido, pueblo {}! Tus aldeanos ya trabajan con autonomía.
Pas de pont utile vers cet endroit (10 cases d’eau au plus).|Nenhuma ponte útil até esse lugar (no máximo 10 casas de água).|No hay puente útil hacia ese lugar (10 casillas de agua como máximo).
Attaquer un peuple neutre déclare la guerre.|Atacar um povo neutro declara guerra.|Atacar a un pueblo neutral declara la guerra.
Groupe {} créé.|Grupo {} criado.|Grupo {} creado.
({} requis)|(exige {})|(requiere {})
{} ({} requis)|{} (exige {})|{} (requiere {})
{} ({} requis) — Requiert : {}|{} (exige {}) — Exige: {}|{} (requiere {}) — Requiere: {}
Allié|Aliado|Aliado
— Requiert : {}|— Exige: {}|— Requiere: {}
{} — Requiert : {}|{} — Exige: {}|{} — Requiere: {}
{} demande l’{} : la recherche attendra.|{} exige a {}: a pesquisa vai esperar.|{} requiere la {}: la investigación esperará.
En cours : {} ({} %)|Em andamento: {} ({}%)|En curso: {} ({} %)
Clique une découverte pour la rechercher ; les prérequis sont ajoutés automatiquement.|Clique numa descoberta para pesquisá-la; os pré-requisitos entram automaticamente.|Haz clic en un descubrimiento para investigarlo; los requisitos se añaden automáticamente.
En autonomie totale, la cité choisit seule si tu ne choisis pas.|Em autonomia total, a cidade escolhe sozinha se você não escolher.|En autonomía total, la ciudad elige sola si tú no eliges.
Savoir : {} (+{}/s)|Saber: {} (+{}/s)|Saber: {} (+{}/s)
{} découvertes|{} descobertas|{} descubrimientos
Bonus (premiers découvreurs) : {}|Bônus (primeiros descobridores): {}|Bono (primeros descubridores): {}
Découverte d’abord par un autre peuple.|Descoberta antes por outro povo.|Descubierta antes por otro pueblo.
Inconnue|Desconhecida|Desconocida
Explore la carte : la première civilisation à la découvrir reçoit un bonus durable.|Explore o mapa: a primeira civilização a descobri-la recebe um bônus duradouro.|Explora el mapa: la primera civilización en descubrirla recibe un bono duradero.
Envoie une unité sur des ruines pour une récompense : savoir, or, nourriture, survivants ou carte.|Envie uma unidade às ruínas para ganhar uma recompensa: saber, ouro, comida, sobreviventes ou mapa.|Envía una unidad a unas ruinas para una recompensa: saber, oro, comida, supervivientes o mapa.
Autonomie totale : la cité se développe seule. Les guerriers défendent ; à toi de mener l’offensive.|Autonomia total: a cidade se desenvolve sozinha. Os guerreiros defendem; você comanda a ofensiva.|Autonomía total: la ciudad se desarrolla sola. Los guerreros defienden; tú diriges la ofensiva.
Autonomie totale désactivée : tu reprends la gestion de la cité.|Autonomia total desativada: você retoma a gestão da cidade.|Autonomía total desactivada: retomas la gestión de la ciudad.
(agit surtout en autonomie totale ; les rondes, elles, s’appliquent toujours.)|(vale sobretudo em autonomia total; as rondas valem sempre.)|(actúa sobre todo en autonomía total; las rondas se aplican siempre.)
Posture de ta civilisation|Postura da sua civilização|Postura de tu civilización
Posture : {}.|Postura: {}.|Postura: {}.
Posture : {}|Postura: {}|Postura: {}
Territoire / {} %|Território / {}%|Territorio / {} %
Trésor / {}|Tesouro / {}|Tesoro / {}
Toi|Você|Tú
Peuple inconnu|Povo desconhecido|Pueblo desconocido
Course à la victoire|Corrida pela vitória|Carrera por la victoria
Peuple|Povo|Pueblo
But|Objetivo|Objetivo
Étapes|Etapas|Etapas
Amical|Amistoso|Amistoso
Bienveillant|Favorável|Favorable
Méfiant|Desconfiado|Desconfiado
Hostile|Hostil|Hostil
Très hostile|Muito hostil|Muy hostil
vaincus|vencidos|vencidos
Envoie un éclaireur : le centre du village en forme.|Envie um batedor: o centro da aldeia os forma.|Envía un explorador: el centro de la aldea los forma.
Amazonie|Amazônia|Amazonia
allié : {}|aliado: {}|aliado: {}
assiégés|sitiados|sitiados
Offrir 100 or|Dar 100 de ouro|Regalar 100 de oro
un accord commercial|um acordo comercial|un acuerdo comercial
une alliance|uma aliança|una alianza
Les {} proposent {}.|Os {} propõem {}.|Los {} proponen {}.
Accepter|Aceitar|Aceptar
Refuser|Recusar|Rechazar
Pas assez d’or.|Ouro insuficiente.|Oro insuficiente.
Cadeau envoyé.|Presente enviado.|Regalo enviado.
Inactif|Parado|Inactivo
En marche|Caminhando|En marcha
Marche d’attaque|Marcha de ataque|Marcha de ataque
Travaille|Trabalhando|Trabajando
Dépose|Descarregando|Descargando
Construit|Construindo|Construyendo
Combat|Combatendo|Combatiendo
Chasse|Caçando|Cazando
Soigne|Curando|Curando
Bénit|Abençoando|Bendiciendo
Convertit|Convertendo|Convirtiendo
Garde les enfants|Cuidando das crianças|Cuidando a los niños
Artisanat (tissage, céramique)|Artesanato (tecelagem, cerâmica)|Artesanía (tejido, cerámica)
Renforce|Reforçando|Reforzando
Fait sa ronde|Fazendo a ronda|Haciendo la ronda
Embarque|Embarcando|Embarcando
Va débarquer|Indo desembarcar|Va a desembarcar
Moud la farine|Fazendo farinha|Moliendo harina
Combat le feu|Apagando o fogo|Apagando el fuego
Se détend|Descansando|Descansando
Mène un rituel|Conduzindo um ritual|Dirigiendo un ritual
Construit un petit pont|Construindo uma pequena ponte|Construyendo un pequeño puente
Se met à l’abri|Indo se abrigar|Buscando refugio
Explore|Explorando|Explorando
bâtiment|construção|edificio
bâtiments|construções|edificios
{} sélectionnés|{} selecionados|{} seleccionados
{} restant : {}|{} restante: {}|{} restante: {}
agressif|agressivo|agresivo
s’enfuit|foge|huye
se défend|defende-se|se defiende
Gibier : {} nourriture|Caça: {} de comida|Presa: {} de comida
Ennemi|Inimigo|Enemigo
Allié|Aliado|Aliado
Partenaire|Parceiro|Socio
Femme|Mulher|Mujer
Homme|Homem|Hombre
Pêche|Pescando|Pescando
(sans soins : lentement)|(sem cuidados: devagar)|(sin cuidados: lentamente)
grandit {} % {}|cresce {}% {}|crece {} % {}
grandit {} %|cresce {}%|crece {} %
{} (autonome)|{} (autônomo)|{} (autónomo)
{} (manuel)|{} (manual)|{} (manual)
(autonome)|(autônomo)|(autónomo)
(manuel)|(manual)|(manual)
en construction {} %|em construção {}%|en construcción {} %
renforcé|reforçado|reforzado
en feu|em chamas|en llamas
PV {}/{}|PV {}/{}|PV {}/{}
PV {}|PV {}|PV {}
Attaque {}|Ataque {}|Ataque {}
Armure {}|Armadura {}|Armadura {}
Portée {}|Alcance {}|Alcance {}
Porte {} {}|Carrega {} de {}|Lleva {} de {}
À bord {}/{}|A bordo {}/{}|A bordo {}/{}
Béni|Abençoado|Bendecido
Plein d’entrain|Cheio de ânimo|Lleno de ánimo
Épuisé|Exausto|Agotado
Fatigué|Cansado|Cansado
À l’abri {}/{}|Abrigados {}/{}|Refugiados {}/{}
Farine {}/{}|Farinha {}/{}|Harina {}/{}
Victoire dans {} s|Vitória em {} s|Victoria en {} s
Elle cultive et cueille (+15 %).|Ela cultiva e colhe (+15%).|Ella cultiva y recolecta (+15 %).
Il construit, coupe, extrait, chasse.|Ele constrói, corta, extrai, caça.|Él construye, corta, extrae, caza.
Nécessite l’{}|Exige a {}|Requiere la {}
Découverte requise : {}|Descoberta exigida: {}|Descubrimiento requerido: {}
Rôles|Papéis|Roles
Rôles historiques|Papéis históricos|Roles históricos
Défensif|Defen­sivo|Defen­sivo
Offensif|Ofensivo|Ofensivo
Ronde|Ronda|Ronda
Défensif : garde son poste et y revient. Offensif : poursuit tout ennemi aperçu. Ronde : patrouille autour du village et intercepte les intrus.|Defensivo: guarda seu posto e volta a ele. Ofensivo: persegue qualquer inimigo avistado. Ronda: patrulha ao redor da aldeia e intercepta invasores.|Defensivo: guarda su puesto y vuelve a él. Ofensivo: persigue a todo enemigo avistado. Ronda: patrulla alrededor de la aldea e intercepta a los intrusos.
Clic : passer à « {} ».|Clique: mudar para “{}”.|Clic: cambiar a «{}».
Bénir|Abençoar|Bendecir
Les soldats proches gagnent +30 % d’attaque pendant 20 s. Recharge 25 s.|Os soldados próximos ganham +30% de ataque por 20 s. Recarga de 25 s.|Los soldados cercanos ganan +30 % de ataque durante 20 s. Recarga de 25 s.
Aucun soldat proche ou bénédiction en recharge.|Nenhum soldado próximo ou bênção em recarga.|Ningún soldado cercano o bendición en recarga.
Convertir|Conver­ter|Conver­tir
Clique ensuite sur un ennemi (clic droit). La conversion prend quelques secondes ; elle déclare la guerre à un peuple neutre.|Depois clique num inimigo (botão direito). A conversão leva alguns segundos; ela declara guerra a um povo neutro.|Luego haz clic en un enemigo (clic derecho). La conversión tarda unos segundos; declara la guerra a un pueblo neutral.
Choisis l’unité à convertir (clic droit).|Escolha a unidade a converter (botão direito).|Elige la unidad a convertir (clic derecho).
Prosélyte|Prose­litista|Prose­litista
Pacifique|Pacífico|Pacífico
Conversion automatique|Conversão automática|Conversión automática
Prosélyte : convertit seul les ennemis proches.|Proselitista: converte sozinho os inimigos próximos.|Proselitista: convierte solo a los enemigos cercanos.
Formation : {}|Formação: {}|Formación: {}
S’applique au prochain déplacement. Le bonus vaut tant que le groupe reste serré.|Vale a partir do próximo deslocamento. O bônus dura enquanto o grupo ficar unido.|Se aplica en el próximo desplazamiento. El bono dura mientras el grupo siga unido.
Torches|Tochas|Antor­chas
Torches et flèches enflammées : {}|Tochas e flechas em chamas: {}|Antorchas y flechas encendidas: {}
Les soldats mettent le feu aux bâtiments qu’ils attaquent.|Os soldados põem fogo nas construções que atacam.|Los soldados prenden fuego a los edificios que atacan.
Rituel ({} s)|Ritual ({} s)|Ritual ({} s)
Rituel|Ritual|Ritual
Le peuple se rassemble : guérison de tous ceux qui sont autour, puis travail +20 % et attaque +15 % pendant 3 minutes.|O povo se reúne: cura todos ao redor, depois trabalho +20% e ataque +15% por 3 minutos.|El pueblo se reúne: sana a todos los que están alrededor, luego trabajo +20 % y ataque +15 % durante 3 minutos.
Se détendre|Descan­sar|Descan­sar
Temps de loisir|Tempo de lazer|Tiempo de ocio
Danse, musique, récits ou jeu de balle : guérit, efface la fatigue, puis travail +20 % et attaque +15 % pendant 2 min 30. Plus rapide sur une place cérémonielle.|Dança, música, histórias ou jogo de bola: cura, tira o cansaço, depois trabalho +20% e ataque +15% por 2 min 30. Mais rápido numa praça cerimonial.|Danza, música, relatos o juego de pelota: sana, quita el cansancio, luego trabajo +20 % y ataque +15 % durante 2 min 30. Más rápido en una plaza ceremonial.
Il faut un centre du village ou une place cérémonielle.|É preciso um centro da aldeia ou uma praça cerimonial.|Hace falta un centro de la aldea o una plaza ceremonial.
S’abriter|Abrigar-se|Refu­giarse
Se mettre à l’abri|Ir para o abrigo|Ponerse a cubierto
Dans le bâtiment le plus proche : centre (12 places), caserne (10), tour ou temple (6). On y guérit, et une tour occupée tire plus fort.|Na construção mais próxima: centro (12 lugares), quartel (10), torre ou templo (6). Ali se cura, e uma torre ocupada atira mais forte.|En el edificio más cercano: centro (12 plazas), cuartel (10), torre o templo (6). Allí se sana, y una torre ocupada dispara más fuerte.
Petit pont|Pequena ponte|Pequeño puente
Choisis ensuite l’autre rive (clic droit) : le premier personnage bâtit une passerelle, 5 bois par case, jusqu’à 10 cases d’eau. Un personnage isolé le fait aussi de lui-même.|Depois escolha a outra margem (botão direito): o primeiro personagem constrói uma passarela, 5 de madeira por casa, até 10 casas de água. Um personagem isolado também faz isso por conta própria.|Luego elige la otra orilla (clic derecho): el primer personaje construye una pasarela, 5 de madera por casilla, hasta 10 casillas de agua. Un personaje aislado también lo hace por su cuenta.
Choisis l’autre rive (clic droit).|Escolha a outra margem (botão direito).|Elige la otra orilla (clic derecho).
Artisanat|Artesa­nato|Artesa­nía
Tisser ou façonner des céramiques près d’une maison : produit de l’or. En autonomie, elles le font d’elles-mêmes quand les greniers débordent.|Tecer ou modelar cerâmica perto de uma casa: produz ouro. Em autonomia, elas fazem isso por conta própria quando os celeiros transbordam.|Tejer o modelar cerámica cerca de una casa: produce oro. En autonomía, lo hacen por su cuenta cuando los graneros rebosan.
Débarquer|Desem­barcar|Desem­barcar
Dépose tout le monde sur la rive la plus proche. Tu peux aussi désigner une rive : la pirogue s’y rend et débarque ses passagers.|Deixa todos na margem mais próxima. Você também pode indicar uma margem: a canoa vai até lá e desembarca os passageiros.|Deja a todos en la orilla más cercana. También puedes señalar una orilla: la canoa va hasta allí y desembarca a sus pasajeros.
Autonome|Autô­nomo|Autó­nomo
Manuel|Manual|Manual
activée|ativada|activada
désactivée|desativada|desactivada
Autonomie : {}|Autonomia: {}|Autonomía: {}
Autonome : chacun choisit seul sa tâche (récolte, garde, soins…) et la reprend après tes ordres. Manuel : il attend tes ordres.|Autônomo: cada um escolhe sozinho sua tarefa (colheita, guarda, cura…) e a retoma depois das suas ordens. Manual: espera suas ordens.|Autónomo: cada uno elige solo su tarea (cosecha, guardia, curación…) y la retoma después de tus órdenes. Manual: espera tus órdenes.
Arrêter|Parar|Parar
Âge|Era|Era
En cours…|Em andamento…|En curso…
Faire sortir|Fazer sair|Hacer salir
Tous ceux qui sont à l’abri sortent.|Todos os abrigados saem.|Todos los refugiados salen.
Fête en cours|Festa em andamento|Fiesta en curso
Fête ({} s)|Festa ({} s)|Fiesta ({} s)
Fête|Festa|Fiesta
Grande fête|Grande festa|Gran fiesta
Pendant 1 minute : travail +15 %, naissances doublées. Une fête toutes les 3 minutes.|Por 1 minuto: trabalho +15%, nascimentos em dobro. Uma festa a cada 3 minutos.|Durante 1 minuto: trabajo +15 %, nacimientos dobles. Una fiesta cada 3 minutos.
Vivres|Víveres|Víveres
Ralliement|Reunião|Reunión
Point de ralliement|Ponto de encontro|Punto de reunión
Clic droit sur la carte : les nouvelles unités s’y rendent (ou y travaillent).|Clique com o botão direito no mapa: as novas unidades vão para lá (ou trabalham lá).|Clic derecho en el mapa: las nuevas unidades van allí (o trabajan allí).
Nourriture : le peuple en mange {} par minute. Farine : {}. Cuisine : {}|Comida: o povo come {} por minuto. Farinha: {}. Cozinha: {}|Comida: el pueblo come {} por minuto. Harina: {}. Cocina: {}
Terres {} %|Terras {}%|Tierras {} %
Victoire !|Vitória!|¡Victoria!
Défaite|Derrota|Derrota
Durée|Duração|Duración
Ressources récoltées|Recursos coletados|Recursos recolectados
Population finale|População final|Población final
Unités perdues|Unidades perdidas|Unidades perdidas
Ennemis vaincus|Inimigos vencidos|Enemigos vencidos
Inactifs|Parados|Inactivos
Savoirs|Saberes|Saberes
Autonomie|Autonomia|Autonomía
Diplomatie|Diplomacia|Diplomacia
Pause|Pausa|Pausa
Cadre|Quadro|Marco
Fermer|Fechar|Cerrar
Arbre des savoirs|Árvore dos saberes|Árbol de los saberes
Fermer (Échap)|Fechar (Esc)|Cerrar (Esc)
Merveilles naturelles|Maravilhas naturais|Maravillas naturales
do Peabirú|do Peabiru|do Peabirú
Le Peabirú, ce sont les anciens chemins qui reliaient la côte du Brésil aux Andes. Amérique du Sud, vers l’an 1000. Des Andes à l’Amazonie, sept peuples bâtissent, commercent, prient, soignent et se font la guerre. Chacun de tes habitants vit sa vie : tu peux le laisser faire ou le diriger.|O Peabiru são os antigos caminhos que ligavam a costa do Brasil aos Andes. América do Sul, por volta do ano 1000. Dos Andes à Amazônia, sete povos constroem, comerciam, rezam, curam e guerreiam. Cada um dos seus moradores vive sua vida: você pode deixá-lo agir ou comandá-lo.|El Peabirú son los antiguos caminos que unían la costa de Brasil con los Andes. América del Sur, hacia el año 1000. De los Andes a la Amazonia, siete pueblos construyen, comercian, rezan, curan y guerrean. Cada uno de tus habitantes vive su vida: puedes dejarlo actuar o dirigirlo.
Continuer la partie|Continuar o jogo|Continuar la partida
Les Andes|Os Andes|Los Andes
L’Amazonie et la côte du Brésil|A Amazônia e a costa do Brasil|La Amazonia y la costa de Brasil
Langue|Idioma|Idioma
Difficulté|Dificuldade|Dificultad
Facile|Fácil|Fácil
Normal|Normal|Normal
Difficile|Difícil|Difícil
Adversaires|Adversários|Adversarios
Vitesse|Velocidade|Velocidad
Graphismes|Gráficos|Gráficos
Bas|Baixo|Bajo
Moyen|Médio|Medio
Élevé|Alto|Alto
Posture|Postura|Postura
Victoire|Vitória|Victoria
Autonomie totale|Autonomia total|Autonomía total
Non|Não|No
Oui|Sim|Sí
Événements|Eventos|Eventos
Tutoriel|Tutorial|Tutorial
Commencer|Começar|Empezar
Commander|Comandar|Mandar
Clic gauche : sélectionner, glisser pour un cadre, double-clic sur une unité : toutes les unités du même type à l’écran.|Botão esquerdo: selecionar, arrastar para um quadro, clique duplo numa unidade: todas as unidades do mesmo tipo na tela.|Clic izquierdo: seleccionar, arrastrar para un marco, doble clic en una unidad: todas las unidades del mismo tipo en pantalla.
Clic droit : déplacer, récolter, construire, attaquer, soigner.|Botão direito: mover, coletar, construir, atacar, curar.|Clic derecho: mover, recolectar, construir, atacar, curar.
+clic droit : marche d’attaque.|+botão direito: marcha de ataque.|+clic derecho: marcha de ataque.
Caméra : flèches ou bords d’écran, molette pour zoomer,|Câmera: setas ou bordas da tela, roda para dar zoom,|Cámara: flechas o bordes de la pantalla, rueda para acercar,
ou|ou|o
+glisser pour tourner, clic molette pour déplacer.|+arrastar para girar, clique da roda para mover.|+arrastrar para girar, clic de rueda para mover.
Quatre catégories|Quatro categorias|Cuatro categorías
: les femmes cultivent et cueillent, les hommes construisent, coupent, extraient et chassent.|: as mulheres cultivam e colhem, os homens constroem, cortam, extraem e caçam.|: las mujeres cultivan y recolectan, los hombres construyen, cortan, extraen y cazan.
: défendent la cité, font des rondes, attaquent, bâtissent.|: defendem a cidade, fazem rondas, atacam, constroem.|: defienden la ciudad, hacen rondas, atacan, construyen.
: soignent, bénissent, convertissent, bâtissent et renforcent les bâtiments.|: curam, abençoam, convertem, constroem e reforçam as construções.|: curan, bendicen, convierten, construyen y refuerzan los edificios.
: soignent vite, bâtissent et renforcent.|: curam rápido, constroem e reforçam.|: curan rápido, construyen y refuerzan.
Familles|Famílias|Familias
: les couples ont des enfants, gardés par les femmes ; les garçons deviennent guerriers, ou travailleurs si le village manque de bras.|: os casais têm filhos, cuidados pelas mulheres; os meninos viram guerreiros, ou trabalhadores se faltarem braços na aldeia.|: las parejas tienen hijos, cuidados por las mujeres; los niños se hacen guerreros, o trabajadores si a la aldea le faltan brazos.
: quand les greniers débordent, des femmes tissent ou font de la céramique, ce qui rapporte de l’or.|: quando os celeiros transbordam, mulheres tecem ou fazem cerâmica, o que rende ouro.|: cuando los graneros rebosan, algunas mujeres tejen o hacen cerámica, lo que da oro.
Le grand chemin relie les Andes à la côte : on y marche 35 % plus vite.|O grande caminho liga os Andes à costa: nele se anda 35% mais rápido.|El gran camino une los Andes con la costa: por él se camina un 35 % más rápido.
Une|Uma|Una
étape|etapa|etapa
se prend en y laissant du monde quelques secondes. Tenue, elle rapporte or, savoir, territoire et +6 % de commerce.|é conquistada deixando gente nela por alguns segundos. Mantida, rende ouro, saber, território e +6% de comércio.|se toma dejando gente en ella unos segundos. Mientras la tengas, da oro, saber, territorio y +6 % de comercio.
Sécheresse, crue, El Niño, solstice : des|Seca, cheia, El Niño, solstício: os|Sequía, crecida, El Niño, solsticio: los
événements|eventos|eventos
touchent tous les peuples.|afetam todos os povos.|afectan a todos los pueblos.
Au centre du village, passe à l’Âge des cités puis à l’|No centro da aldeia, avance para a Era das Cidades e depois para a|En el centro de la aldea, avanza a la Era de las Ciudades y luego a la
Vivre au village|Viver na aldeia|Vivir en la aldea
Cuisine|Cozinha|Cocina
: la Mouture débloque le moulin à farine (maïs, quinoa ou manioc selon ton peuple), puis viennent les pains et les boissons fermentées. Mieux nourri, le peuple travaille plus.|: a Moagem libera a casa de farinha (milho, quinoa ou mandioca, conforme o povo); depois vêm os pães e as bebidas fermentadas. Bem alimentado, o povo trabalha mais.|: la Molienda desbloquea el molino de harina (maíz, quinua o yuca según tu pueblo); luego vienen los panes y las bebidas fermentadas. Mejor alimentado, el pueblo trabaja más.
Feu|Fogo|Fuego
: un bâtiment en feu perd ses PV. Tout le monde peut l’éteindre avec de l’eau : clic droit sur le bâtiment.|: uma construção em chamas perde PV. Todos podem apagar o fogo com água: botão direito na construção.|: un edificio en llamas pierde PV. Todos pueden apagarlo con agua: clic derecho en el edificio.
Repos|Descanso|Descanso
: danse, musique et rituels guérissent et donnent de l’entrain.|: dança, música e rituais curam e dão ânimo.|: la danza, la música y los rituales sanan y dan ánimo.
: une passerelle de bois libère un personnage isolé.|: uma passarela de madeira liberta um personagem isolado.|: una pasarela de madera libera a un personaje aislado.
La mêlée bat les boucliers, les boucliers battent les tireurs, les tireurs battent la mêlée.|O corpo a corpo vence os escudos, os escudos vencem os atiradores, os atiradores vencem o corpo a corpo.|El cuerpo a cuerpo vence a los escudos, los escudos a los tiradores, los tiradores al cuerpo a cuerpo.
Formations|Formações|Formaciones
: ligne, coin, cercle, colonne, à choisir avec au moins trois soldats.|: linha, cunha, círculo, coluna; escolha com pelo menos três soldados.|: línea, cuña, círculo, columna; elige con al menos tres soldados.
: une cité encerclée manque de vivres et n’a plus de naissances. Béliers et porteurs de feu abattent les bâtiments.|: uma cidade cercada fica sem víveres e sem nascimentos. Aríetes e portadores de fogo derrubam construções.|: una ciudad sitiada se queda sin víveres y sin nacimientos. Arietes y portadores de fuego derriban edificios.
Abri|Abrigo|Refugio
: centre, caserne, tour et temple protègent ceux qui s’y réfugient.|: centro, quartel, torre e templo protegem quem se refugia neles.|: centro, cuartel, torre y templo protegen a quienes se refugian en ellos.
Un|Um|Un
éclaireur|batedor|explorador
prend contact avec les autres peuples.|faz contato com os outros povos.|hace contacto con los otros pueblos.
allié|aliado|aliado
partage sa vision et entre en guerre à tes côtés.|compartilha sua visão e entra na guerra ao seu lado.|comparte su visión y entra en guerra a tu lado.
Chaque peuple est en guerre, neutre ou en commerce ou allié avec toi.|Cada povo está em guerra, neutro, em comércio ou aliado com você.|Cada pueblo está en guerra, neutral, en comercio o aliado contigo.
Chaque peuple est en guerre, neutre, en commerce ou allié avec toi.|Cada povo está em guerra, neutro, em comércio ou aliado com você.|Cada pueblo está en guerra, neutral, en comercio o aliado contigo.
Construis un marché et des caravanes pour commercer.|Construa um mercado e caravanas para comerciar.|Construye un mercado y caravanas para comerciar.
Fleuve et lac|Rio e lago|Río y lago
: un embarcadère au bord de l’eau forme des pêcheurs et de grandes pirogues. Clic droit sur la pirogue pour embarquer, puis sur une rive pour débarquer. Le soir, les bateaux rentrent au port.|: um embarcadouro à beira da água forma pescadores e grandes canoas. Botão direito na canoa para embarcar, depois numa margem para desembarcar. À noitinha, os barcos voltam ao porto.|: un embarcadero a la orilla del agua forma pescadores y grandes canoas. Clic derecho en la canoa para embarcar, luego en una orilla para desembarcar. Al atardecer, los barcos vuelven al puerto.
Au marché, échange tes surplus contre ce qui te manque.|No mercado, troque seus excedentes pelo que lhe falta.|En el mercado, cambia tus excedentes por lo que te falta.
Un peuple proche de la victoire se fait des ennemis.|Um povo perto da vitória faz inimigos.|Un pueblo cercano a la victoria se gana enemigos.
Gagner|Vencer|Ganar
: vaincre tous les autres peuples. Un peuple sans centre pendant 3 minutes est vaincu.|: vencer todos os outros povos. Um povo sem centro por 3 minutos é vencido.|: vencer a todos los otros pueblos. Un pueblo sin centro durante 3 minutos queda vencido.
: réunir un trésor de {} or.|: reunir um tesouro de {} de ouro.|: reunir un tesoro de {} de oro.
: contrôler {} % des terres pendant 4 minutes.|: controlar {}% das terras por 4 minutos.|: controlar el {} % de las tierras durante 4 minutos.
Avec « Toutes », garder son monument debout 3 minutes gagne aussi.|Com “Todas”, manter o monumento de pé por 3 minutos também vence.|Con «Todas», mantener el monumento en pie 3 minutos también gana.
arbre des savoirs : découvertes, merveilles naturelles.|árvore dos saberes: descobertas, maravilhas naturais.|árbol de los saberes: descubrimientos, maravillas naturales.
autonomie totale : la cité se gère seule, à toi l’offensive.|autonomia total: a cidade se governa sozinha, você cuida da ofensiva.|autonomía total: la ciudad se gobierna sola, tú diriges la ofensiva.
centre|centro|centro
WebGL indisponible|WebGL indisponível|WebGL no disponible
Ce jeu en 3D a besoin de WebGL. Active l’accélération matérielle de ton navigateur ou essaie un autre navigateur.|Este jogo em 3D precisa de WebGL. Ative a aceleração de hardware do navegador ou tente outro navegador.|Este juego en 3D necesita WebGL. Activa la aceleración por hardware de tu navegador o prueba otro navegador.
Reprendre|Retomar|Reanudar
Sauvegarder|Salvar|Guardar
Sauvegarder et revenir au menu|Salvar e voltar ao menu|Guardar y volver al menú
Abandonner|Abandonar|Abandonar
La partie se sauvegarde toute seule toutes les 45 secondes, dans ce navigateur seulement.|O jogo é salvo automaticamente a cada 45 segundos, só neste navegador.|La partida se guarda sola cada 45 segundos, solo en este navegador.
coupe le son.|desliga o som.|apaga el sonido.
Nouvelle partie|Novo jogo|Nueva partida
Population|População|Población
Part des terres contrôlées (victoire territoriale à 45 % tenus 4 minutes)|Parte das terras controladas (vitória territorial com 45% mantidos por 4 minutos)|Parte de las tierras controladas (victoria territorial con 45 % mantenido 4 minutos)
Menu|Menu|Menú
Vitesse du jeu (touches + et −)|Velocidade do jogo (teclas + e −)|Velocidad del juego (teclas + y −)
Villageois inactif (touche .)|Aldeão parado (tecla .)|Aldeano inactivo (tecla .)
Arbre des savoirs (S)|Árvore dos saberes (S)|Árbol de los saberes (S)
Autonomie totale (T) : ta civilisation se développe seule, tu gardes l’offensive|Autonomia total (T): sua civilização se desenvolve sozinha, você cuida da ofensiva|Autonomía total (T): tu civilización se desarrolla sola, tú diriges la ofensiva
Diplomatie (D)|Diplomacia (D)|Diplomacia (D)
Pause, sauvegarde et son (P)|Pausa, salvar e som (P)|Pausa, guardar y sonido (P)
Sélectionner plusieurs personnages avec un cadre|Selecionar vários personagens com um quadro|Seleccionar varios personajes con un marco
Désélectionner|Desmarcar|Deseleccionar
{} → {}|{} → {}|{} → {}
{} !|{}!|¡{}!
({})|({})|({})
`;
const LANGS = { fr: 0, pt: 1, es: 2 }; let col = 0, exact = new Map(), pats = [], memo = new Map(); const miss = G.trMiss = new Set();
const ROWS = TABLE.trim().split('\n').map(l => l.split('|')); G.trBad = ROWS.filter(r => r.length !== 3 || r.some(x => (x.match(/\{\}/g) || []).length !== (r[0].match(/\{\}/g) || []).length)).map(r => r[0]);
const load = l => { col = LANGS[l] || 0; G.lang = col ? l : 'fr'; exact.clear(); memo.clear(); pats = []; if (!col) return;
  for (const r of ROWS) { if (r[0].includes('{}')) pats.push({ n: r[0].replace(/\{\}/g, '').length, re: new RegExp('^' + r[0].split('{}').map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)') + '$', 's'), out: r[col] }); else exact.set(r[0], r[col]); }
  pats.sort((a, b) => b.n - a.n); };
const low = s => s.charAt(0).toLowerCase() + s.slice(1), up = s => s.charAt(0).toUpperCase() + s.slice(1);
// renvoie null si rien n'est connu
const find = (s, depth) => { if (exact.has(s)) return exact.get(s); if (!/[A-Za-zÀ-ÿ]{2}/.test(s)) return s; const U = up(s); if (U !== s && exact.has(U)) return low(exact.get(U)); const L = low(s); if (L !== s && exact.has(L)) return up(exact.get(L)); if (depth > 4) return null;
  for (const p of pats) { const m = p.re.exec(s); if (m) { let i = 1; return p.out.replace(/\{\}/g, () => { const x = m[i++]; return find(x, depth + 1) ?? x; }); } }
  for (const [sep, o] of [[' · ', ' · '], [' : ', ': '], [', ', ', '], [' (', ' (']]) { if (!s.includes(sep)) continue; const cut = s.indexOf(sep), a = sep === ' : ' ? [s.slice(0, cut), s.slice(cut + 3)] : s.split(sep), b = a.map(x => sep === ' (' && x.endsWith(')') ? ((f => f === null ? null : f + ')')(find(x.slice(0, -1), depth + 1))) : find(x, depth + 1)); if (b.some(x => x !== null)) return b.map((x, i) => x ?? a[i]).join(o); }
  const st = s.split(/(?<=[.!?…]) (?=\S)/); if (st.length > 1) { const b = st.map(x => find(x, depth + 1)); if (b.some(x => x !== null)) return b.map((x, i) => x ?? st[i]).join(' '); }
  const m = /^([·+−×\d ,.%:]+)(.+)$/.exec(s) || /^(.+?)( ?[·:\d][·:\d ,.%\/]*)$/.exec(s); if (m) { const a = find(m[1].trim(), depth + 1), b = find(m[2].trim(), depth + 1); if (/[A-Za-zÀ-ÿ]{2}/.test(m[1]) ? a !== null : b !== null) return (a ?? m[1].trim()) + (/ $/.test(m[1]) || /^ /.test(m[2]) ? ' ' : '') + (b ?? m[2].trim()); }
  return null; };
G.tr = s => { if (!col || !s) return s; const c = memo.get(s); if (c !== undefined) return c; const k = s.replace(/\u00ad/g, '').replace(/[\s\u00a0\u202f]+/g, ' ').trim(); let r = s; if (k) { const f = find(k, 0); if (f === null) { if (miss.size < 400) miss.add(k); } else r = (/^\s/.test(s) && !/^[:;,.]/.test(f) ? ' ' : '') + f + (/\s$/.test(s) ? ' ' : ''); }
  if (memo.size > 6000) memo.clear(); memo.set(s, r); return r; };
if (typeof document !== 'undefined' && typeof MutationObserver !== 'undefined') {
  // chaque texte garde son original français : on peut changer de langue à tout moment
  const src = new WeakMap(), asrc = new WeakMap(), SKIP = new Set(['SCRIPT', 'STYLE', 'KBD']);
  const text = n => { const p = n.parentNode; if (p && (SKIP.has(p.nodeName) || (p.closest && p.closest('[data-notr]')))) return; const v = n.nodeValue, o = src.get(n); const fr = o && o.out === v ? o.fr : v, out = G.tr(fr); if (out !== v) n.nodeValue = out; src.set(n, { fr, out }); };
  const attr = (e, a) => { const v = e.getAttribute(a); if (v === null) return; const m = asrc.get(e) || {}, o = m[a], fr = o && o.out === v ? o.fr : v, out = G.tr(fr); if (out !== v) e.setAttribute(a, out); m[a] = { fr, out }; asrc.set(e, m); };
  const walk = r => { if (r.nodeType === 3) { text(r); return; } if (r.nodeType !== 1 || SKIP.has(r.nodeName)) return; for (const a of ['title', 'aria-label']) if (r.hasAttribute(a)) attr(r, a); for (let c = r.firstChild; c; c = c.nextSibling) walk(c); };
  const mo = new MutationObserver(L => { if (!col) return; for (const m of L) { if (m.type === 'characterData') text(m.target); else if (m.type === 'attributes') attr(m.target, m.attributeName); else for (const n of m.addedNodes) if (n.isConnected) walk(n); } });
  mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['title', 'aria-label'] });
  G.setLang = l => { load(l); document.documentElement.lang = l === 'pt' ? 'pt-BR' : l; walk(document.body); G.pref.set('lang', l); };
  const nav = (navigator.language || 'fr').slice(0, 2); G.startLang = () => { const l = G.pref.get('lang', nav in LANGS ? nav : 'fr'); G.setLang(l in LANGS ? l : 'fr'); return G.lang; };
} else G.setLang = load;
}
