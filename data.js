// Données des 125 pays et territoires de GeoGuessr : code ; nom ; autres noms acceptés ; capitale ; continent ; moyen mnémotechnique
const REG={E:"Europe",S:"Asie",A:"Afrique",N:"Amériques",O:"Océanie"};
// code ; nom ; autres noms acceptés ; capitale ; continent ; mémotechnique
const RAW=`al;Albanie;;Tirana;E;Aigle noir à deux têtes sur fond rouge. En albanais le pays s'appelle Shqipëria, « le pays des aigles ».
de;Allemagne;;Berlin;E;Noir-rouge-or horizontal, du plus sombre au plus clair. La Belgique a les mêmes couleurs, mais verticales.
ad;Andorre;;Andorre-la-Vieille;E;Bleu-jaune-rouge vertical avec un blason au centre. Andorre a deux co-princes, un français et un espagnol : bleu-rouge de la France + jaune-rouge de l'Espagne. Le blason la distingue de la Roumanie et du Tchad.
at;Autriche;;Vienne;E;Rouge-blanc-rouge horizontal. Légende : la tunique blanche du duc Léopold fut entièrement tachée de sang, sauf sous sa ceinture. Le Liban a les mêmes bandes avec un cèdre, la Lettonie un rouge plus foncé.
be;Belgique;;Bruxelles;E;Noir-jaune-rouge en bandes verticales. Mêmes couleurs que l'Allemagne mais debout : « la Belgique est debout, l'Allemagne est couchée ».
ba;Bosnie-Herzégovine;Bosnie;Sarajevo;E;Fond bleu, grand triangle jaune et une diagonale d'étoiles blanches. Le triangle évoque la forme du pays, les étoiles et le bleu rappellent l'Europe.
bg;Bulgarie;;Sofia;E;Blanc-vert-rouge horizontal. B comme Bulgarie, B comme Blanc en haut. La Hongrie a le rouge en haut.
cy;Chypre;;Nicosie;E;Fond blanc avec la silhouette de l'île en orange cuivré et deux rameaux d'olivier. Chypre vient du mot cuivre (cuprum), d'où la couleur de l'île.
hr;Croatie;;Zagreb;E;Rouge-blanc-bleu horizontal avec un damier rouge et blanc au centre (la šahovnica), comme le maillot de l'équipe de foot.
dk;Danemark;;Copenhague;E;Croix blanche décalée vers le mât sur fond rouge. Le Dannebrog, plus vieux drapeau national, tombé du ciel en 1219 selon la légende. La Suisse a une croix centrée sur un drapeau carré.
es;Espagne;;Madrid;E;Rouge, jaune (double), rouge horizontal, avec un blason : « sangre y oro », le sang et l'or.
ee;Estonie;;Tallinn;E;Bleu-noir-blanc horizontal : le ciel bleu, la terre noire, la neige blanche. Lu de haut en bas comme un paysage.
fi;Finlande;;Helsinki;E;Croix bleue sur fond blanc : les lacs bleus sur la neige blanche, au pays des mille lacs. La Suède a une croix jaune sur bleu.
fr;France;;Paris;E;Bleu-blanc-rouge vertical, le bleu contre le mât. Le blanc du roi entre le bleu et le rouge de Paris.
gi;Gibraltar;;Gibraltar;E;Blanc au-dessus, bande rouge en bas, avec un château rouge et une clé dorée : Gibraltar, la « clé » de la Méditerranée.
gr;Grèce;;Athènes;E;Neuf bandes bleues et blanches et une croix blanche sur un carré bleu. 9 bandes = 9 syllabes de la devise « Eleftheria i thanatos » (la liberté ou la mort).
hu;Hongrie;;Budapest;E;Rouge-blanc-vert horizontal : c'est l'Italie couchée. La Bulgarie a le blanc en haut.
ie;Irlande;Eire;Dublin;E;Vert-blanc-orange vertical, le vert du trèfle contre le mât. La Côte d'Ivoire est l'inverse (orange contre le mât), l'Italie a du rouge au lieu de l'orange.
is;Islande;;Reykjavik;E;Croix rouge bordée de blanc sur fond bleu : le feu des volcans, la glace et l'océan. La Norvège a les mêmes couleurs, mais sur fond rouge.
it;Italie;;Rome;E;Vert-blanc-rouge vertical : basilic, mozzarella, tomate, comme une pizza margherita. Le Mexique a les mêmes bandes avec un aigle.
je;Jersey;;Saint-Hélier;E;Croix rouge en X (sautoir) sur fond blanc, avec un petit blason aux trois lions surmonté d'une couronne en haut.
xk;Kosovo;;Pristina;E;Fond bleu avec la carte dorée du pays et six étoiles blanches en arc au-dessus : un des rares drapeaux à montrer la forme de son territoire (comme Chypre).
lv;Lettonie;;Riga;E;Rouge foncé, fine bande blanche, rouge foncé. Comme l'Autriche, mais un rouge bordeaux et un blanc tout fin.
li;Liechtenstein;;Vaduz;E;Bleu et rouge horizontal avec une couronne dorée en haut à gauche. La couronne a été ajoutée après les JO de 1936, où l'on a découvert que le drapeau était identique à celui d'Haïti.
lt;Lituanie;;Vilnius;E;Jaune-vert-rouge horizontal : le soleil, les forêts, le sang versé. Un feu tricolore où le vert serait au milieu.
lu;Luxembourg;;Luxembourg;E;Rouge-blanc-bleu clair horizontal. Comme les Pays-Bas, mais avec un bleu ciel : « Lux, la lumière, éclaircit le bleu ».
mk;Macédoine du Nord;Macédoine;Skopje;E;Un soleil jaune à 8 grands rayons sur fond rouge, qui touchent les bords du drapeau.
mt;Malte;;La Valette;E;Blanc et rouge vertical, avec une petite croix de Saint-Georges grise en haut à gauche, décoration offerte par le roi britannique.
mc;Monaco;;Monaco;E;Rouge en haut, blanc en bas : les couleurs des Grimaldi. Identique à l'Indonésie (seules les proportions changent). La Pologne est l'inverse.
me;Monténégro;;Podgorica;E;Fond rouge avec une bordure dorée et un aigle bicéphale doré : la bordure dorée est sa signature.
no;Norvège;;Oslo;E;Croix bleue bordée de blanc sur fond rouge. « La mère des drapeaux nordiques » : on y voit le Danemark (croix blanche sur rouge) et la Finlande/Suède en bleu. L'Islande est l'inverse (fond bleu, croix rouge).
nl;Pays-Bas;Hollande;Amsterdam;E;Rouge-blanc-bleu horizontal. À l'origine la bande du haut était orange (Maison d'Orange), d'où le maillot orange. Le Luxembourg a un bleu plus clair.
pl;Pologne;;Varsovie;E;Blanc en haut, rouge en bas : la neige polonaise au-dessus. Monaco et l'Indonésie sont l'inverse.
pt;Portugal;;Lisbonne;E;Vert (étroit) et rouge vertical avec une sphère armillaire dorée : l'instrument des grands navigateurs portugais.
ro;Roumanie;;Bucarest;E;Bleu-jaune-rouge vertical, sans rien dessus. Presque identique au Tchad : le bleu roumain est plus clair. Astuce : Roumanie = Europe = bleu ciel de l'Europe.
gb;Royaume-Uni;Angleterre|Grande-Bretagne|UK;Londres;E;L'Union Jack : croix rouge de l'Angleterre + croix blanche en X de l'Écosse + croix rouge en X de l'Irlande, sur bleu. On le retrouve dans le coin des drapeaux australien, néo-zélandais, fidjien, tuvaluan.
ru;Russie;Fédération de Russie;Moscou;E;Blanc-bleu-rouge horizontal. Retiens « BBR » de haut en bas : Blanc, Bleu, Rouge. La Slovaquie et la Slovénie ajoutent un blason.
sm;Saint-Marin;;Saint-Marin;E;Blanc et bleu ciel horizontal avec un blason aux trois tours : les trois tours du mont Titano.
rs;Serbie;;Belgrade;E;Rouge-bleu-blanc horizontal avec un blason à l'aigle. C'est le drapeau russe retourné, plus un blason.
sk;Slovaquie;;Bratislava;E;Blanc-bleu-rouge avec un blason (double croix blanche sur trois collines bleues) décalé vers le mât. Slovaquie = croix double ; Slovénie = montagne Triglav.
si;Slovénie;;Ljubljana;E;Blanc-bleu-rouge avec un petit blason en haut à gauche : le mont Triglav (3 pics) sous trois étoiles. Slovénie = montagne ; Slovaquie = double croix.
ch;Suisse;;Berne;E;Croix blanche sur fond rouge, drapeau carré. La Croix-Rouge, fondée en Suisse, a pris l'inverse : croix rouge sur blanc.
se;Suède;;Stockholm;E;Croix jaune sur fond bleu : les couleurs d'IKEA. La Finlande a une croix bleue sur blanc.
cz;Tchéquie;République tchèque;Prague;E;Blanc en haut, rouge en bas et un triangle bleu à gauche. C'est la Pologne à laquelle on a ajouté un triangle bleu.
ua;Ukraine;;Kiev|Kyiv;E;Bleu en haut, jaune en bas : le ciel bleu au-dessus des champs de blé.
ax;Åland;Aland|Îles Åland|Iles Aland|Ahvenanmaa;Mariehamn;E;Le drapeau suédois (bleu à croix jaune) avec une croix rouge par-dessus : Åland est finlandaise mais parle suédois, d'où le mélange des deux.
im;Île de Man;Ile de Man|Isle of Man|Man;Douglas;E;Trois jambes en armure qui tournent (le triskèle) sur fond rouge : impossible à confondre, l'île « marche » dans les trois directions.
fo;Îles Féroé;Feroe|Féroé|Iles Feroe|Faroe|Faeroe;Tórshavn;E;Croix rouge bordée de bleu sur fond blanc : la Norvège en négatif, fond blanc comme l'écume qui frappe les falaises des Féroé.
bd;Bangladesh;;Dacca;S;Disque rouge sur fond vert, légèrement décalé vers le mât : le soleil levant sur le Bengale verdoyant. Le Japon, c'est le disque rouge sur blanc.
bt;Bhoutan;;Thimphou;S;Coupé en diagonale jaune et orange avec un dragon blanc. Bhoutan = « Druk Yul », le pays du Dragon-Tonnerre.
kh;Cambodge;;Phnom Penh;S;Bleu-rouge-bleu horizontal avec le temple d'Angkor Vat en blanc : le seul drapeau avec un monument.
kr;Corée du Sud;Corée;Séoul;S;Fond blanc avec le taegeuk (yin-yang rouge et bleu) et 4 trigrammes noirs aux coins.
ge;Géorgie;;Tbilissi;S;Fond blanc avec une grande croix rouge et 4 petites croix dans les coins : le « drapeau aux cinq croix », façon croisés.
hk;Hong Kong;Hongkong;Hong Kong;S;Fond rouge avec une fleur de bauhinia blanche à 5 pétales, chacun avec une petite étoile rouge : le rouge de la Chine, la fleur de Hong Kong.
in;Inde;;New Delhi;S;Safran-blanc-vert horizontal avec une roue bleue à 24 rayons (chakra). Le Niger a un disque orange à la place de la roue.
id;Indonésie;;Jakarta;S;Rouge en haut, blanc en bas. Identique à Monaco. La Pologne est l'inverse.
il;Israël;;Jérusalem;S;Étoile de David bleue entre deux bandes bleues sur fond blanc, comme un châle de prière (tallit).
jp;Japon;;Tokyo;S;Disque rouge sur fond blanc : le soleil levant (Nippon = « l'origine du soleil »). Le Bangladesh est sur fond vert, les Palaos ont une lune jaune.
jo;Jordanie;;Amman;S;Noir-blanc-vert avec un triangle rouge et une étoile blanche à 7 branches. La Palestine est la même chose sans l'étoile.
kz;Kazakhstan;;Astana;S;Bleu ciel avec un soleil doré, un aigle des steppes et un ornement doré contre le mât.
kg;Kirghizistan;;Bichkek;S;Fond rouge avec un soleil jaune à 40 rayons et le toit d'une yourte au centre : 40 rayons pour les 40 tribus kirghizes.
la;Laos;;Vientiane;S;Rouge-bleu (large)-rouge avec un disque blanc : la pleine lune au-dessus du Mékong.
lb;Liban;;Beyrouth;S;Un cèdre vert entre deux bandes rouges : le cèdre du Liban. Sans l'arbre, ce serait l'Autriche.
mo;Macao;Macau;Macao;S;Fond vert avec une fleur de lotus blanche au-dessus d'un pont et de l'eau, et 5 étoiles dorées en arc : vert comme le jade, lotus pour Macao.
my;Malaisie;;Kuala Lumpur;S;14 bandes rouges et blanches et un canton bleu avec croissant et étoile jaunes. Ressemble aux États-Unis, mais avec un croissant.
mn;Mongolie;;Oulan-Bator;S;Rouge-bleu-rouge vertical avec le soyombo jaune (symbole de feu, soleil et lune) côté mât.
np;Népal;;Katmandou;S;Le seul drapeau qui n'est pas rectangulaire : deux triangles empilés, comme deux sommets de l'Himalaya, avec la lune et le soleil.
om;Oman;;Mascate;S;Bande rouge verticale avec l'emblème (deux sabres et une dague) puis blanc, rouge, vert horizontaux.
ph;Philippines;;Manille;S;Bleu en haut, rouge en bas, triangle blanc avec un soleil à 8 rayons et 3 étoiles. En temps de guerre, on le retourne : rouge en haut !
qa;Qatar;;Doha;S;Bordeaux avec une bande blanche en dents de scie (9 pointes). Le Bahreïn est rouge vif avec 5 pointes.
sg;Singapour;;Singapour;S;Rouge en haut, blanc en bas, avec un croissant et 5 étoiles blanches en haut à gauche.
lk;Sri Lanka;;Colombo|Sri Jayawardenapura Kotte;S;Lion doré tenant un sabre sur fond bordeaux, avec deux bandes verte et orange : le lion, comme dans « Singhalais » (peuple du lion).
tw;Taïwan;;Taipei;S;Fond rouge avec un canton bleu et un soleil blanc à 12 rayons : « ciel bleu, soleil blanc, terre rouge ».
th;Thaïlande;;Bangkok;S;Rouge-blanc-bleu (double)-blanc-rouge horizontal. Le Costa Rica a le même schéma avec le rouge au centre.
tr;Turquie;;Ankara;S;Croissant et étoile blancs sur fond rouge. La Tunisie met le croissant rouge dans un disque blanc.
vn;Vietnam;Viêt Nam;Hanoï;S;Une étoile jaune sur fond rouge. La Chine en a cinq.
ae;Émirats arabes unis;EAU|Emirats;Abou Dabi;S;Bande rouge verticale contre le mât, puis vert-blanc-noir horizontal. Le Koweït a les mêmes couleurs, avec un trapèze noir.
cx;Île Christmas;Ile Christmas|Christmas|Christmas Island;Flying Fish Cove;S;Coupé en diagonale bleu et vert, Croix du Sud sur le bleu, oiseau doré (paille-en-queue) sur le vert et carte jaune au centre.
cc;Îles Cocos;Cocos|Iles Cocos|Keeling|Îles Cocos (Keeling)|Iles Cocos Keeling;West Island;S;Fond vert avec un palmier dans un disque doré, un croissant et la Croix du Sud en jaune : des cocotiers pour les îles Cocos.
za;Afrique du Sud;;Pretoria;A;Un Y vert couché bordé de blanc et d'or, triangle noir, rouge en haut, bleu en bas : la « nation arc-en-ciel », 6 couleurs qui se rejoignent.
bw;Botswana;;Gaborone;A;Bleu clair avec une bande noire bordée de blanc : la pluie (pula) et le zèbre.
sz;Eswatini;Swaziland;Mbabane;A;Bleu, jaune et large bande rouge avec un bouclier noir et blanc et deux lances : le bouclier des guerriers swazis.
gh;Ghana;;Accra;A;Rouge-jaune-vert horizontal avec une étoile noire au centre : « l'étoile noire de l'Afrique ».
ke;Kenya;;Nairobi;A;Noir-rouge-vert avec liserés blancs et un bouclier masaï avec deux lances au centre.
re;La Réunion;Réunion|Reunion|La Reunion|Île de la Réunion|Ile de la Reunion;Saint-Denis;A;Le « Lo Mahavéli » : un volcan rouge (le Piton de la Fournaise) sous un ciel bleu, avec des rayons de soleil jaunes qui partent du sommet.
ls;Lesotho;;Maseru;A;Bleu-blanc-vert horizontal avec un chapeau basotho noir au centre (le mokorotlo).
mg;Madagascar;;Antananarivo|Tananarive;A;Bande blanche verticale contre le mât, puis rouge en haut et vert en bas.
na;Namibie;;Windhoek;A;Diagonale rouge bordée de blanc, bleu en haut avec un soleil jaune, vert en bas.
ng;Nigeria;;Abuja;A;Vert-blanc-vert vertical, sans rien. Le plus simple d'Afrique, comme le maillot des Super Eagles.
ug;Ouganda;;Kampala;A;6 bandes noir-jaune-rouge répétées deux fois et une grue royale dans un disque blanc.
rw;Rwanda;;Kigali;A;Bleu ciel (large), jaune, vert avec un soleil doré en haut à droite.
sn;Sénégal;;Dakar;A;Vert-jaune-rouge vertical avec une étoile verte au centre : c'est le Mali avec une étoile.
tn;Tunisie;;Tunis;A;Croissant et étoile rouges dans un disque blanc, sur fond rouge. La Turquie n'a pas de disque.
eg;Égypte;;Le Caire;A;Rouge-blanc-noir avec l'aigle doré de Saladin au centre. Même fond que le Yémen (rien) et l'Irak (inscription).
ar;Argentine;;Buenos Aires;N;Bleu ciel-blanc-bleu ciel avec le soleil de Mai au centre : le maillot de Messi.
bm;Bermudes;Bermuda|Bermudes;Hamilton;N;Drapeau ROUGE avec l'Union Jack et un lion tenant un bouclier avec un navire naufragé : les Bermudes sont le territoire britannique au fond rouge, pas bleu.
bo;Bolivie;;Sucre|La Paz;N;Rouge-jaune-vert horizontal (avec un blason sur le drapeau d'État). Comme le Ghana sans l'étoile.
br;Brésil;;Brasília;N;Losange jaune sur fond vert, globe bleu étoilé avec la devise « Ordem e Progresso ». Les étoiles montrent le ciel de Rio le 15 novembre 1889.
ca;Canada;;Ottawa;N;Feuille d'érable rouge sur un carré blanc entre deux bandes rouges : le sirop d'érable.
cl;Chili;;Santiago;N;Blanc en haut, rouge en bas et un carré bleu avec une étoile blanche en haut à gauche. Le Texas a presque le même, mais avec une bande bleue verticale.
co;Colombie;;Bogota;N;Jaune (moitié du drapeau), bleu, rouge. L'Équateur a les mêmes bandes plus un blason, le Venezuela des bandes égales et des étoiles.
cr;Costa Rica;;San José;N;Bleu-blanc-rouge (double)-blanc-bleu horizontal. La Thaïlande a le même schéma, avec le bleu au centre.
cw;Curaçao;Curacao;Willemstad;N;Fond bleu (mer et ciel) traversé par une bande jaune (le soleil) sous le milieu, et deux étoiles blanches en haut à gauche.
gl;Groenland;Greenland|Kalaallit Nunaat;Nuuk;N;Moitié blanche en haut, rouge en bas, avec un disque aux couleurs inversées : le soleil rouge qui se couche sur la glace blanche.
gt;Guatemala;;Guatemala;N;Bleu ciel-blanc-bleu ciel vertical avec un blason et un quetzal (l'oiseau qui a donné son nom à la monnaie).
gs;Géorgie du Sud-et-les îles Sandwich du Sud;Géorgie du Sud|Georgie du Sud|Georgie du Sud et les iles Sandwich du Sud|South Georgia;King Edward Point;N;Pavillon bleu à Union Jack avec un blason où un renne et un manchot entourent un bouclier : des manchots, donc tout au sud de l'Atlantique.
mq;Martinique;;Fort-de-France;N;Triangle rouge contre le mât, puis deux bandes vert et noir : les couleurs rouge-vert-noir de la Martinique.
mx;Mexique;;Mexico;N;Vert-blanc-rouge vertical avec un aigle mangeant un serpent sur un cactus. Sans l'aigle, c'est l'Italie.
pa;Panama;;Panama;N;4 quartiers : blanc avec étoile bleue, rouge, bleu, blanc avec étoile rouge. Les deux partis politiques réunis.
py;Paraguay;;Asuncion|Asunción;N;Rouge-blanc-bleu horizontal avec un emblème au centre, différent recto et verso : le seul drapeau comme ça.
pr;Porto Rico;Puerto Rico;San Juan;N;Rayures rouges et blanches avec un triangle bleu et une étoile blanche : comme Cuba mais couleurs inversées (Cuba : rayures bleues, triangle rouge).
pe;Pérou;;Lima;N;Rouge-blanc-rouge vertical : San Martín aurait vu des flamants aux ailes rouges et au ventre blanc.
do;République dominicaine;Dominicaine;Saint-Domingue;N;Croix blanche qui découpe 4 rectangles bleus et rouges, avec un blason et une bible ouverte au centre.
pm;Saint-Pierre-et-Miquelon;Saint Pierre et Miquelon|Saint-Pierre|St Pierre et Miquelon;Saint-Pierre;N;Un grand navire jaune sur la mer bleue, avec à gauche trois petits drapeaux (basque, breton, normand) : les origines des pêcheurs de l'archipel.
uy;Uruguay;;Montevideo;N;9 bandes blanches et bleues avec le soleil de Mai dans le coin. L'Argentine a le soleil au centre.
ec;Équateur;;Quito;N;Jaune (moitié), bleu, rouge avec un blason au condor. C'est la Colombie plus un blason.
us;États-Unis;USA|Etats-Unis d'Amérique|Amérique;Washington;N;50 étoiles pour les 50 États et 13 bandes pour les 13 colonies fondatrices. Le Liberia n'a qu'une étoile.
vi;Îles Vierges des États-Unis;Iles Vierges des Etats-Unis|Îles Vierges américaines|Iles Vierges americaines|US Virgin Islands|Iles Vierges;Charlotte Amalie;N;Fond blanc avec un aigle doré façon États-Unis, tenant des flèches, entre les lettres V et I.
au;Australie;;Canberra;O;Union Jack, une grande étoile à 7 branches et la Croix du Sud en étoiles blanches. La Nouvelle-Zélande a 4 étoiles rouges.
gu;Guam;Guahan;Hagåtña;O;Bleu foncé avec un liseré rouge et au centre un ovale avec un cocotier, une pirogue à voile et le mot « GUAM » en lettres rouges.
nz;Nouvelle-Zélande;;Wellington;O;Union Jack et 4 étoiles rouges bordées de blanc (la Croix du Sud). L'Australie a des étoiles blanches.
as;Samoa américaines;Samoa americaines|American Samoa|Samoa americaine;Pago Pago;O;Fond bleu avec un grand triangle blanc bordé de rouge pointé vers le mât, et un aigle tenant un casse-tête et un chasse-mouche.
vu;Vanuatu;;Port-Vila;O;Un Y jaune bordé de noir, rouge et vert, avec une dent de sanglier recourbée et deux feuilles.
mp;Îles Mariannes du Nord;Mariannes du Nord|Iles Mariannes du Nord|Mariannes|Northern Mariana Islands;Saipan;O;Fond bleu avec une étoile blanche posée sur une pierre « latte » grise, entourée d'une couronne de fleurs.
pn;Îles Pitcairn;Pitcairn|Iles Pitcairn;Adamstown;O;Pavillon bleu à Union Jack avec un blason vert : une ancre et une Bible (celles du Bounty), une brouette et une plante au sommet.`;

const SIM={ro:"ad",ad:"ro",id:"mc pl",mc:"id pl",pl:"mc id gl",ie:"it",it:"mx ie hu",mx:"it",hu:"it bg",bg:"hu",nl:"lu",lu:"nl",ru:"sk si rs",sk:"si ru",si:"sk ru",rs:"ru",at:"lv lb",lv:"at",lb:"at",au:"nz cx",nz:"au pn",co:"ec",ec:"co",jp:"bd",bd:"jp",tr:"tn hk",tn:"tr",us:"my",my:"us",no:"is fo",is:"no fo",dk:"ch fo",ch:"dk",gh:"bo",bo:"gh lt",lt:"bo",be:"de",de:"be",th:"cr",cr:"th",se:"ax fi",fi:"se",ar:"uy",uy:"ar",cz:"pl",cl:"cz",fo:"is no dk",ax:"se fi",pn:"gs nz au",gs:"pn nz au",bm:"gs pn",cx:"au",hk:"tr",gl:"pl",cw:"ee",pr:"pa",pa:"pr",mo:"ng",gi:"mt",mt:"gi"};
