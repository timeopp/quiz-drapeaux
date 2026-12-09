// Données des 196 pays : code ; nom ; autres noms acceptés ; capitale ; continent ; moyen mnémotechnique
const REG={E:"Europe",S:"Asie",A:"Afrique",N:"Amériques",O:"Océanie"};
// code ; nom ; autres noms acceptés ; capitale ; continent ; mémotechnique
const RAW=`al;Albanie;;Tirana;E;Aigle noir à deux têtes sur fond rouge. En albanais le pays s'appelle Shqipëria, « le pays des aigles ».
ad;Andorre;;Andorre-la-Vieille;E;Bleu-jaune-rouge vertical avec un blason au centre. Andorre a deux co-princes, un français et un espagnol : bleu-rouge de la France + jaune-rouge de l'Espagne. Le blason la distingue de la Roumanie et du Tchad.
at;Autriche;;Vienne;E;Rouge-blanc-rouge horizontal. Légende : la tunique blanche du duc Léopold fut entièrement tachée de sang, sauf sous sa ceinture. Le Liban a les mêmes bandes avec un cèdre, la Lettonie un rouge plus foncé.
by;Biélorussie;Belarus;Minsk;E;Rouge (large) et vert horizontal, avec une bande de broderie rouge et blanche contre le mât : la broderie traditionnelle biélorusse.
be;Belgique;;Bruxelles;E;Noir-jaune-rouge en bandes verticales. Mêmes couleurs que l'Allemagne mais debout : « la Belgique est debout, l'Allemagne est couchée ».
ba;Bosnie-Herzégovine;Bosnie;Sarajevo;E;Fond bleu, grand triangle jaune et une diagonale d'étoiles blanches. Le triangle évoque la forme du pays, les étoiles et le bleu rappellent l'Europe.
bg;Bulgarie;;Sofia;E;Blanc-vert-rouge horizontal. B comme Bulgarie, B comme Blanc en haut. La Hongrie a le rouge en haut.
hr;Croatie;;Zagreb;E;Rouge-blanc-bleu horizontal avec un damier rouge et blanc au centre (la šahovnica), comme le maillot de l'équipe de foot.
cy;Chypre;;Nicosie;E;Fond blanc avec la silhouette de l'île en orange cuivré et deux rameaux d'olivier. Chypre vient du mot cuivre (cuprum), d'où la couleur de l'île.
cz;Tchéquie;République tchèque;Prague;E;Blanc en haut, rouge en bas et un triangle bleu à gauche. C'est la Pologne à laquelle on a ajouté un triangle bleu.
dk;Danemark;;Copenhague;E;Croix blanche décalée vers le mât sur fond rouge. Le Dannebrog, plus vieux drapeau national, tombé du ciel en 1219 selon la légende. La Suisse a une croix centrée sur un drapeau carré.
ee;Estonie;;Tallinn;E;Bleu-noir-blanc horizontal : le ciel bleu, la terre noire, la neige blanche. Lu de haut en bas comme un paysage.
fi;Finlande;;Helsinki;E;Croix bleue sur fond blanc : les lacs bleus sur la neige blanche, au pays des mille lacs. La Suède a une croix jaune sur bleu.
fr;France;;Paris;E;Bleu-blanc-rouge vertical, le bleu contre le mât. Le blanc du roi entre le bleu et le rouge de Paris.
de;Allemagne;;Berlin;E;Noir-rouge-or horizontal, du plus sombre au plus clair. La Belgique a les mêmes couleurs, mais verticales.
gr;Grèce;;Athènes;E;Neuf bandes bleues et blanches et une croix blanche sur un carré bleu. 9 bandes = 9 syllabes de la devise « Eleftheria i thanatos » (la liberté ou la mort).
hu;Hongrie;;Budapest;E;Rouge-blanc-vert horizontal : c'est l'Italie couchée. La Bulgarie a le blanc en haut.
is;Islande;;Reykjavik;E;Croix rouge bordée de blanc sur fond bleu : le feu des volcans, la glace et l'océan. La Norvège a les mêmes couleurs, mais sur fond rouge.
ie;Irlande;Eire;Dublin;E;Vert-blanc-orange vertical, le vert du trèfle contre le mât. La Côte d'Ivoire est l'inverse (orange contre le mât), l'Italie a du rouge au lieu de l'orange.
it;Italie;;Rome;E;Vert-blanc-rouge vertical : basilic, mozzarella, tomate, comme une pizza margherita. Le Mexique a les mêmes bandes avec un aigle.
lv;Lettonie;;Riga;E;Rouge foncé, fine bande blanche, rouge foncé. Comme l'Autriche, mais un rouge bordeaux et un blanc tout fin.
li;Liechtenstein;;Vaduz;E;Bleu et rouge horizontal avec une couronne dorée en haut à gauche. La couronne a été ajoutée après les JO de 1936, où l'on a découvert que le drapeau était identique à celui d'Haïti.
lt;Lituanie;;Vilnius;E;Jaune-vert-rouge horizontal : le soleil, les forêts, le sang versé. Un feu tricolore où le vert serait au milieu.
lu;Luxembourg;;Luxembourg;E;Rouge-blanc-bleu clair horizontal. Comme les Pays-Bas, mais avec un bleu ciel : « Lux, la lumière, éclaircit le bleu ».
mt;Malte;;La Valette;E;Blanc et rouge vertical, avec une petite croix de Saint-Georges grise en haut à gauche, décoration offerte par le roi britannique.
md;Moldavie;;Chișinău|Chisinau;E;Bleu-jaune-rouge vertical avec un aigle au centre : la Roumanie, sa sœur de langue, plus un aigle.
mc;Monaco;;Monaco;E;Rouge en haut, blanc en bas : les couleurs des Grimaldi. Identique à l'Indonésie (seules les proportions changent). La Pologne est l'inverse.
me;Monténégro;;Podgorica;E;Fond rouge avec une bordure dorée et un aigle bicéphale doré : la bordure dorée est sa signature.
nl;Pays-Bas;Hollande;Amsterdam;E;Rouge-blanc-bleu horizontal. À l'origine la bande du haut était orange (Maison d'Orange), d'où le maillot orange. Le Luxembourg a un bleu plus clair.
mk;Macédoine du Nord;Macédoine;Skopje;E;Un soleil jaune à 8 grands rayons sur fond rouge, qui touchent les bords du drapeau.
no;Norvège;;Oslo;E;Croix bleue bordée de blanc sur fond rouge. « La mère des drapeaux nordiques » : on y voit le Danemark (croix blanche sur rouge) et la Finlande/Suède en bleu. L'Islande est l'inverse (fond bleu, croix rouge).
pl;Pologne;;Varsovie;E;Blanc en haut, rouge en bas : la neige polonaise au-dessus. Monaco et l'Indonésie sont l'inverse.
pt;Portugal;;Lisbonne;E;Vert (étroit) et rouge vertical avec une sphère armillaire dorée : l'instrument des grands navigateurs portugais.
ro;Roumanie;;Bucarest;E;Bleu-jaune-rouge vertical, sans rien dessus. Presque identique au Tchad : le bleu roumain est plus clair. Astuce : Roumanie = Europe = bleu ciel de l'Europe.
rs;Serbie;;Belgrade;E;Rouge-bleu-blanc horizontal avec un blason à l'aigle. C'est le drapeau russe retourné, plus un blason.
ru;Russie;Fédération de Russie;Moscou;E;Blanc-bleu-rouge horizontal. Retiens « BBR » de haut en bas : Blanc, Bleu, Rouge. La Slovaquie et la Slovénie ajoutent un blason.
sm;Saint-Marin;;Saint-Marin;E;Blanc et bleu ciel horizontal avec un blason aux trois tours : les trois tours du mont Titano.
sk;Slovaquie;;Bratislava;E;Blanc-bleu-rouge avec un blason (double croix blanche sur trois collines bleues) décalé vers le mât. Slovaquie = croix double ; Slovénie = montagne Triglav.
si;Slovénie;;Ljubljana;E;Blanc-bleu-rouge avec un petit blason en haut à gauche : le mont Triglav (3 pics) sous trois étoiles. Slovénie = montagne ; Slovaquie = double croix.
es;Espagne;;Madrid;E;Rouge, jaune (double), rouge horizontal, avec un blason : « sangre y oro », le sang et l'or.
se;Suède;;Stockholm;E;Croix jaune sur fond bleu : les couleurs d'IKEA. La Finlande a une croix bleue sur blanc.
ch;Suisse;;Berne;E;Croix blanche sur fond rouge, drapeau carré. La Croix-Rouge, fondée en Suisse, a pris l'inverse : croix rouge sur blanc.
ua;Ukraine;;Kiev|Kyiv;E;Bleu en haut, jaune en bas : le ciel bleu au-dessus des champs de blé.
gb;Royaume-Uni;Angleterre|Grande-Bretagne|UK;Londres;E;L'Union Jack : croix rouge de l'Angleterre + croix blanche en X de l'Écosse + croix rouge en X de l'Irlande, sur bleu. On le retrouve dans le coin des drapeaux australien, néo-zélandais, fidjien, tuvaluan.
va;Vatican;Saint-Siège|Cité du Vatican;Vatican;E;Jaune et blanc vertical, drapeau carré, avec les clés de saint Pierre : l'or et l'argent des clés du paradis.
af;Afghanistan;;Kaboul;S;Noir-rouge-vert vertical avec l'emblème d'une mosquée au centre (drapeau de la République). Les talibans utilisent un drapeau blanc avec la profession de foi.
am;Arménie;;Erevan;S;Rouge-bleu-orange horizontal : rouge sang, bleu ciel, orange abricot. L'abricot est le fruit emblème de l'Arménie.
az;Azerbaïdjan;;Bakou;S;Bleu-rouge-vert horizontal avec un croissant et une étoile à 8 branches blancs : bleu turc, rouge du progrès, vert de l'islam.
sa;Arabie saoudite;Arabie;Riyad;S;Fond vert avec la profession de foi écrite en blanc et un sabre dessous. Le seul drapeau qu'on ne met jamais en berne, à cause du texte sacré.
bh;Bahreïn;;Manama;S;Blanc contre le mât, rouge vif à droite, séparés par 5 dents de scie (5 piliers de l'islam). Le Qatar est bordeaux avec 9 pointes.
bd;Bangladesh;;Dacca;S;Disque rouge sur fond vert, légèrement décalé vers le mât : le soleil levant sur le Bengale verdoyant. Le Japon, c'est le disque rouge sur blanc.
bt;Bhoutan;;Thimphou;S;Coupé en diagonale jaune et orange avec un dragon blanc. Bhoutan = « Druk Yul », le pays du Dragon-Tonnerre.
mm;Birmanie;Myanmar;Naypyidaw;S;Jaune-vert-rouge horizontal avec une grande étoile blanche au centre. Comme la Lituanie avec une étoile.
bn;Brunei;;Bandar Seri Begawan;S;Fond jaune barré de deux bandes diagonales blanche et noire, avec un emblème rouge. Jaune = couleur du sultan.
kh;Cambodge;;Phnom Penh;S;Bleu-rouge-bleu horizontal avec le temple d'Angkor Vat en blanc : le seul drapeau avec un monument.
cn;Chine;;Pékin|Beijing;S;Fond rouge avec une grande étoile jaune et 4 petites qui la regardent : le Parti et les 4 classes du peuple. Le Vietnam n'a qu'une étoile.
kp;Corée du Nord;;Pyongyang;S;Bleu-rouge-bleu avec de fins liserés blancs et une étoile rouge dans un disque blanc côté mât.
kr;Corée du Sud;Corée;Séoul;S;Fond blanc avec le taegeuk (yin-yang rouge et bleu) et 4 trigrammes noirs aux coins.
ae;Émirats arabes unis;EAU|Emirats;Abou Dabi;S;Bande rouge verticale contre le mât, puis vert-blanc-noir horizontal. Le Koweït a les mêmes couleurs, avec un trapèze noir.
ge;Géorgie;;Tbilissi;S;Fond blanc avec une grande croix rouge et 4 petites croix dans les coins : le « drapeau aux cinq croix », façon croisés.
in;Inde;;New Delhi;S;Safran-blanc-vert horizontal avec une roue bleue à 24 rayons (chakra). Le Niger a un disque orange à la place de la roue.
id;Indonésie;;Jakarta;S;Rouge en haut, blanc en bas. Identique à Monaco. La Pologne est l'inverse.
iq;Irak;;Bagdad;S;Rouge-blanc-noir avec « Allahu akbar » écrit en vert au centre. Même fond que l'Égypte (aigle), le Yémen (rien) et l'ancienne Syrie (étoiles).
ir;Iran;;Téhéran;S;Vert-blanc-rouge horizontal avec un emblème rouge au centre et l'inscription « Allahu akbar » répétée 22 fois en bordure des bandes.
il;Israël;;Jérusalem;S;Étoile de David bleue entre deux bandes bleues sur fond blanc, comme un châle de prière (tallit).
jp;Japon;;Tokyo;S;Disque rouge sur fond blanc : le soleil levant (Nippon = « l'origine du soleil »). Le Bangladesh est sur fond vert, les Palaos ont une lune jaune.
jo;Jordanie;;Amman;S;Noir-blanc-vert avec un triangle rouge et une étoile blanche à 7 branches. La Palestine est la même chose sans l'étoile.
kz;Kazakhstan;;Astana;S;Bleu ciel avec un soleil doré, un aigle des steppes et un ornement doré contre le mât.
kg;Kirghizistan;;Bichkek;S;Fond rouge avec un soleil jaune à 40 rayons et le toit d'une yourte au centre : 40 rayons pour les 40 tribus kirghizes.
kw;Koweït;;Koweït;S;Vert-blanc-rouge horizontal avec un trapèze noir contre le mât. Les Émirats ont une simple bande rouge verticale.
la;Laos;;Vientiane;S;Rouge-bleu (large)-rouge avec un disque blanc : la pleine lune au-dessus du Mékong.
lb;Liban;;Beyrouth;S;Un cèdre vert entre deux bandes rouges : le cèdre du Liban. Sans l'arbre, ce serait l'Autriche.
my;Malaisie;;Kuala Lumpur;S;14 bandes rouges et blanches et un canton bleu avec croissant et étoile jaunes. Ressemble aux États-Unis, mais avec un croissant.
mv;Maldives;;Malé;S;Rectangle vert avec un croissant blanc, dans un large cadre rouge : l'île au milieu de l'océan.
mn;Mongolie;;Oulan-Bator;S;Rouge-bleu-rouge vertical avec le soyombo jaune (symbole de feu, soleil et lune) côté mât.
np;Népal;;Katmandou;S;Le seul drapeau qui n'est pas rectangulaire : deux triangles empilés, comme deux sommets de l'Himalaya, avec la lune et le soleil.
om;Oman;;Mascate;S;Bande rouge verticale avec l'emblème (deux sabres et une dague) puis blanc, rouge, vert horizontaux.
uz;Ouzbékistan;;Tachkent;S;Bleu-blanc-vert avec de fins liserés rouges, un croissant et 12 étoiles en haut à gauche.
pk;Pakistan;;Islamabad;S;Vert avec croissant et étoile blancs, et une bande blanche contre le mât pour les minorités religieuses.
ps;Palestine;État de Palestine;Ramallah|Jérusalem-Est;S;Noir-blanc-vert horizontal avec un triangle rouge. La Jordanie ajoute une étoile blanche, le Soudan a un triangle vert.
ph;Philippines;;Manille;S;Bleu en haut, rouge en bas, triangle blanc avec un soleil à 8 rayons et 3 étoiles. En temps de guerre, on le retourne : rouge en haut !
qa;Qatar;;Doha;S;Bordeaux avec une bande blanche en dents de scie (9 pointes). Le Bahreïn est rouge vif avec 5 pointes.
sg;Singapour;;Singapour;S;Rouge en haut, blanc en bas, avec un croissant et 5 étoiles blanches en haut à gauche.
lk;Sri Lanka;;Colombo|Sri Jayawardenapura Kotte;S;Lion doré tenant un sabre sur fond bordeaux, avec deux bandes verte et orange : le lion, comme dans « Singhalais » (peuple du lion).
sy;Syrie;;Damas;S;Depuis 2025 : vert-blanc-noir avec 3 étoiles rouges (drapeau de l'indépendance). L'ancien était rouge-blanc-noir avec 2 étoiles vertes.
tj;Tadjikistan;;Douchanbé;S;Rouge-blanc (large)-vert avec une couronne et 7 étoiles dorées au centre.
tw;Taïwan;;Taipei;S;Fond rouge avec un canton bleu et un soleil blanc à 12 rayons : « ciel bleu, soleil blanc, terre rouge ».
th;Thaïlande;;Bangkok;S;Rouge-blanc-bleu (double)-blanc-rouge horizontal. Le Costa Rica a le même schéma avec le rouge au centre.
tl;Timor oriental;Timor-Leste|Timor;Dili;S;Fond rouge avec un triangle jaune, un triangle noir et une étoile blanche côté mât.
tm;Turkménistan;;Achgabat;S;Fond vert avec une bande verticale de 5 motifs de tapis : le pays est célèbre pour ses tapis.
tr;Turquie;;Ankara;S;Croissant et étoile blancs sur fond rouge. La Tunisie met le croissant rouge dans un disque blanc.
vn;Vietnam;Viêt Nam;Hanoï;S;Une étoile jaune sur fond rouge. La Chine en a cinq.
ye;Yémen;;Sanaa;S;Rouge-blanc-noir, et rien d'autre. Le plus simple de la famille : l'Égypte a un aigle, l'Irak une inscription.
za;Afrique du Sud;;Pretoria;A;Un Y vert couché bordé de blanc et d'or, triangle noir, rouge en haut, bleu en bas : la « nation arc-en-ciel », 6 couleurs qui se rejoignent.
dz;Algérie;;Alger;A;Vert et blanc vertical avec un croissant et une étoile rouges au centre.
ao;Angola;;Luanda;A;Rouge et noir horizontal avec une demi-roue dentée et une machette jaunes, qui rappellent la faucille et le marteau.
bj;Bénin;;Porto-Novo;A;Bande verte verticale contre le mât, puis jaune et rouge horizontaux.
bw;Botswana;;Gaborone;A;Bleu clair avec une bande noire bordée de blanc : la pluie (pula) et le zèbre.
bf;Burkina Faso;Burkina;Ouagadougou;A;Rouge en haut, vert en bas, avec une étoile jaune au centre.
bi;Burundi;;Gitega;A;Croix blanche en X, rouge et vert, avec un disque blanc et 3 étoiles rouges : les 3 ethnies.
cv;Cap-Vert;;Praia;A;Fond bleu, bandes blanc-rouge-blanc et un cercle de 10 étoiles : les 10 îles de l'archipel.
cm;Cameroun;;Yaoundé;A;Vert-rouge-jaune vertical avec une étoile jaune au centre (sur le rouge). Le Sénégal est vert-jaune-rouge avec une étoile verte.
cf;Centrafrique;République centrafricaine|RCA;Bangui;A;4 bandes horizontales (bleu, blanc, vert, jaune) coupées par une bande rouge verticale, plus une étoile jaune : couleurs de la France + couleurs africaines.
km;Comores;;Moroni;A;4 bandes (jaune, blanc, rouge, bleu) et un triangle vert avec un croissant et 4 étoiles : les 4 îles.
cg;Congo;Congo-Brazzaville|République du Congo;Brazzaville;A;Une diagonale jaune entre un triangle vert et un triangle rouge. Le « petit » Congo, aux couleurs panafricaines.
cd;RD Congo;République démocratique du Congo|RDC|Congo-Kinshasa;Kinshasa;A;Bleu ciel avec une diagonale rouge bordée de jaune et une étoile jaune en haut à gauche.
ci;Côte d'Ivoire;;Yamoussoukro;A;Orange-blanc-vert vertical, l'orange contre le mât : la savane du nord. L'Irlande est l'inverse.
dj;Djibouti;;Djibouti;A;Bleu ciel et vert horizontal avec un triangle blanc et une étoile rouge.
eg;Égypte;;Le Caire;A;Rouge-blanc-noir avec l'aigle doré de Saladin au centre. Même fond que le Yémen (rien) et l'Irak (inscription).
er;Érythrée;;Asmara;A;Grand triangle rouge pointant vers la droite avec un rameau d'olivier doré, au-dessus vert, en dessous bleu.
sz;Eswatini;Swaziland;Mbabane;A;Bleu, jaune et large bande rouge avec un bouclier noir et blanc et deux lances : le bouclier des guerriers swazis.
et;Éthiopie;;Addis-Abeba;A;Vert-jaune-rouge horizontal avec un disque bleu et une étoile. L'Éthiopie, jamais colonisée, a inspiré les couleurs panafricaines.
ga;Gabon;;Libreville;A;Vert-jaune-bleu horizontal : la forêt, l'équateur, la mer. Le Gabon est traversé par l'équateur.
gm;Gambie;;Banjul;A;Rouge-bleu-vert horizontal avec de fins liserés blancs : le fleuve Gambie (bleu) qui coupe le pays en deux.
gh;Ghana;;Accra;A;Rouge-jaune-vert horizontal avec une étoile noire au centre : « l'étoile noire de l'Afrique ».
gn;Guinée;;Conakry;A;Rouge-jaune-vert vertical. Le Mali est l'inverse (vert contre le mât). Astuce : Guinée → G comme Ghana, qui commence aussi par le rouge.
gw;Guinée-Bissau;;Bissau;A;Bande rouge verticale avec une étoile noire, puis jaune et vert horizontaux.
gq;Guinée équatoriale;;Malabo;A;Vert-blanc-rouge horizontal avec un triangle bleu et un blason avec un arbre au centre.
ke;Kenya;;Nairobi;A;Noir-rouge-vert avec liserés blancs et un bouclier masaï avec deux lances au centre.
ls;Lesotho;;Maseru;A;Bleu-blanc-vert horizontal avec un chapeau basotho noir au centre (le mokorotlo).
lr;Liberia;;Monrovia;A;11 bandes rouges et blanches et un canton bleu avec une seule étoile : fondé par d'anciens esclaves américains, il copie les États-Unis.
ly;Libye;;Tripoli;A;Rouge, noir (large), vert, avec un croissant et une étoile blancs sur le noir.
mg;Madagascar;;Antananarivo|Tananarive;A;Bande blanche verticale contre le mât, puis rouge en haut et vert en bas.
mw;Malawi;;Lilongwe;A;Noir-rouge-vert horizontal avec un soleil levant rouge sur la bande noire.
ml;Mali;;Bamako;A;Vert-jaune-rouge vertical, sans rien. La Guinée est l'inverse, le Sénégal ajoute une étoile verte.
ma;Maroc;;Rabat;A;Étoile verte à 5 branches entrelacées (sceau de Salomon) sur fond rouge.
mu;Maurice;Île Maurice;Port-Louis;A;4 bandes horizontales : rouge, bleu, jaune, vert. Retiens « RBJV », comme un arc-en-ciel incomplet.
mr;Mauritanie;;Nouakchott;A;Fond vert avec croissant et étoile jaunes, et deux bandes rouges en haut et en bas.
mz;Mozambique;;Maputo;A;Le seul drapeau avec une kalachnikov, croisée avec une houe sur un livre ouvert, dans un triangle rouge.
na;Namibie;;Windhoek;A;Diagonale rouge bordée de blanc, bleu en haut avec un soleil jaune, vert en bas.
ne;Niger;;Niamey;A;Orange-blanc-vert horizontal avec un disque orange au centre. C'est l'Inde, mais le disque orange (le soleil) remplace la roue bleue.
ng;Nigeria;;Abuja;A;Vert-blanc-vert vertical, sans rien. Le plus simple d'Afrique, comme le maillot des Super Eagles.
ug;Ouganda;;Kampala;A;6 bandes noir-jaune-rouge répétées deux fois et une grue royale dans un disque blanc.
rw;Rwanda;;Kigali;A;Bleu ciel (large), jaune, vert avec un soleil doré en haut à droite.
st;Sao Tomé-et-Principe;Sao Tome;Sao Tomé;A;Vert-jaune-vert avec un triangle rouge et 2 étoiles noires : les 2 îles.
sn;Sénégal;;Dakar;A;Vert-jaune-rouge vertical avec une étoile verte au centre : c'est le Mali avec une étoile.
sc;Seychelles;;Victoria;A;5 rayons obliques qui partent du coin en bas à gauche (bleu, jaune, rouge, blanc, vert), comme un soleil qui se lève.
sl;Sierra Leone;;Freetown;A;Vert-blanc-bleu horizontal : les collines, la justice, l'océan.
so;Somalie;;Mogadiscio;A;Une étoile blanche sur fond bleu ciel : le bleu de l'ONU, qui a aidé à son indépendance.
sd;Soudan;;Khartoum;A;Rouge-blanc-noir avec un triangle vert contre le mât. La Palestine a un triangle rouge.
ss;Soudan du Sud;;Djouba;A;Noir-rouge-vert avec liserés blancs et un triangle bleu avec une étoile jaune.
tz;Tanzanie;;Dodoma;A;Diagonale noire bordée de jaune, vert en haut, bleu en bas : le vert du Tanganyika et le bleu de Zanzibar.
td;Tchad;;N'Djamena;A;Bleu-jaune-rouge vertical, presque identique à la Roumanie : le bleu tchadien est plus foncé (bleu nuit du désert).
tg;Togo;;Lomé;A;5 bandes vertes et jaunes avec un carré rouge et une étoile blanche en haut à gauche.
tn;Tunisie;;Tunis;A;Croissant et étoile rouges dans un disque blanc, sur fond rouge. La Turquie n'a pas de disque.
zm;Zambie;;Lusaka;A;Fond vert avec un aigle orange et trois bandes rouge-noir-orange en bas à droite (côté battant, pas côté mât).
zw;Zimbabwe;;Harare;A;7 bandes vert-jaune-rouge-noir et un triangle blanc avec l'oiseau du Zimbabwe et une étoile rouge.
ag;Antigua-et-Barbuda;Antigua;Saint John's;N;Un V rouge, et au centre un soleil jaune qui se lève sur du noir, du bleu et du blanc : le soleil sur la mer et le sable.
ar;Argentine;;Buenos Aires;N;Bleu ciel-blanc-bleu ciel avec le soleil de Mai au centre : le maillot de Messi.
bs;Bahamas;;Nassau;N;Aigue-marine, or, aigue-marine horizontal avec un triangle noir : la mer turquoise et le sable doré.
bb;Barbade;;Bridgetown;N;Bleu-or-bleu vertical avec un trident noir cassé : le trident de Neptune, manche brisé pour la rupture avec le Royaume-Uni.
bz;Belize;;Belmopan;N;Fond bleu avec deux bandes rouges et un gros blason où l'on voit deux bûcherons : un des rares drapeaux avec des humains.
bo;Bolivie;;Sucre|La Paz;N;Rouge-jaune-vert horizontal (avec un blason sur le drapeau d'État). Comme le Ghana sans l'étoile.
br;Brésil;;Brasília;N;Losange jaune sur fond vert, globe bleu étoilé avec la devise « Ordem e Progresso ». Les étoiles montrent le ciel de Rio le 15 novembre 1889.
ca;Canada;;Ottawa;N;Feuille d'érable rouge sur un carré blanc entre deux bandes rouges : le sirop d'érable.
cl;Chili;;Santiago;N;Blanc en haut, rouge en bas et un carré bleu avec une étoile blanche en haut à gauche. Le Texas a presque le même, mais avec une bande bleue verticale.
co;Colombie;;Bogota;N;Jaune (moitié du drapeau), bleu, rouge. L'Équateur a les mêmes bandes plus un blason, le Venezuela des bandes égales et des étoiles.
cr;Costa Rica;;San José;N;Bleu-blanc-rouge (double)-blanc-bleu horizontal. La Thaïlande a le même schéma, avec le bleu au centre.
cu;Cuba;;La Havane;N;5 bandes bleues et blanches et un triangle rouge avec une étoile blanche. Porto Rico a les couleurs inversées.
dm;Dominique;;Roseau;N;Fond vert, croix jaune-noir-blanc, disque rouge au centre avec un perroquet sisserou et 10 étoiles vertes.
do;République dominicaine;Dominicaine;Saint-Domingue;N;Croix blanche qui découpe 4 rectangles bleus et rouges, avec un blason et une bible ouverte au centre.
ec;Équateur;;Quito;N;Jaune (moitié), bleu, rouge avec un blason au condor. C'est la Colombie plus un blason.
sv;Salvador;El Salvador;San Salvador;N;Bleu-blanc-bleu horizontal avec un blason en triangle et la devise. Le Nicaragua a un arc-en-ciel dans son triangle.
us;États-Unis;USA|Etats-Unis d'Amérique|Amérique;Washington;N;50 étoiles pour les 50 États et 13 bandes pour les 13 colonies fondatrices. Le Liberia n'a qu'une étoile.
gd;Grenade;;Saint-Georges;N;Cadre rouge avec 6 étoiles, triangles jaunes et verts, et une noix de muscade : la Grenade est « l'île aux épices ».
gt;Guatemala;;Guatemala;N;Bleu ciel-blanc-bleu ciel vertical avec un blason et un quetzal (l'oiseau qui a donné son nom à la monnaie).
gy;Guyana;;Georgetown;N;La « pointe de flèche dorée » : un triangle jaune et un triangle rouge sur fond vert.
ht;Haïti;;Port-au-Prince;N;Bleu en haut, rouge en bas, avec un blason : les révolutionnaires ont retiré le blanc du drapeau français. Le Liechtenstein a une couronne.
hn;Honduras;;Tegucigalpa;N;Bleu-blanc-bleu horizontal avec 5 étoiles bleues : les 5 pays de l'ancienne Amérique centrale unie.
jm;Jamaïque;;Kingston;N;Croix jaune en X, triangles verts et noirs : le seul drapeau sans rouge, blanc ni bleu.
mx;Mexique;;Mexico;N;Vert-blanc-rouge vertical avec un aigle mangeant un serpent sur un cactus. Sans l'aigle, c'est l'Italie.
ni;Nicaragua;;Managua;N;Bleu-blanc-bleu horizontal avec un triangle contenant des volcans et un arc-en-ciel.
pa;Panama;;Panama;N;4 quartiers : blanc avec étoile bleue, rouge, bleu, blanc avec étoile rouge. Les deux partis politiques réunis.
py;Paraguay;;Asuncion|Asunción;N;Rouge-blanc-bleu horizontal avec un emblème au centre, différent recto et verso : le seul drapeau comme ça.
pe;Pérou;;Lima;N;Rouge-blanc-rouge vertical : San Martín aurait vu des flamants aux ailes rouges et au ventre blanc.
kn;Saint-Christophe-et-Niévès;Saint-Kitts-et-Nevis|Saint-Kitts;Basseterre;N;Diagonale noire bordée de jaune avec 2 étoiles blanches (les 2 îles), vert en haut et rouge en bas.
lc;Sainte-Lucie;;Castries;N;Fond bleu ciel avec un triangle noir et blanc posé sur un triangle jaune : les deux pitons volcaniques de l'île.
vc;Saint-Vincent-et-les-Grenadines;Saint-Vincent;Kingstown;N;Bleu-jaune-vert vertical avec 3 losanges verts formant un V pour Vincent.
sr;Suriname;;Paramaribo;N;Vert-blanc-rouge (large)-blanc-vert avec une étoile jaune au centre.
tt;Trinité-et-Tobago;Trinidad;Port-d'Espagne;N;Bande noire en diagonale bordée de blanc sur fond rouge.
uy;Uruguay;;Montevideo;N;9 bandes blanches et bleues avec le soleil de Mai dans le coin. L'Argentine a le soleil au centre.
ve;Venezuela;;Caracas;N;Jaune-bleu-rouge en bandes égales avec un arc de 8 étoiles blanches. La Colombie a une bande jaune double.
au;Australie;;Canberra;O;Union Jack, une grande étoile à 7 branches et la Croix du Sud en étoiles blanches. La Nouvelle-Zélande a 4 étoiles rouges.
fj;Fidji;;Suva;O;Bleu ciel avec l'Union Jack et un blason : le bleu clair le distingue des autres drapeaux avec l'Union Jack.
ki;Kiribati;;Tarawa;O;Une frégate dorée au-dessus d'un soleil levant, et des vagues bleues et blanches en bas.
mh;Îles Marshall;Marshall;Majuro;O;Fond bleu avec deux bandes diagonales orange et blanche qui s'élargissent, et une étoile à 24 branches.
fm;Micronésie;;Palikir;O;Bleu ciel avec 4 étoiles blanches en losange : les 4 États fédérés.
nr;Nauru;;Yaren;O;Bleu, avec une fine ligne jaune (l'équateur) et une étoile blanche à 12 branches juste en dessous : l'île est juste sous l'équateur.
nz;Nouvelle-Zélande;;Wellington;O;Union Jack et 4 étoiles rouges bordées de blanc (la Croix du Sud). L'Australie a des étoiles blanches.
pw;Palaos;Palau;Ngerulmud;O;Disque jaune légèrement décalé sur bleu ciel : la pleine lune sur l'océan. Un cousin du Japon.
pg;Papouasie-Nouvelle-Guinée;Papouasie;Port Moresby;O;Coupé en diagonale : noir avec la Croix du Sud, rouge avec un oiseau de paradis doré.
sb;Îles Salomon;Salomon;Honiara;O;Diagonale jaune entre un triangle bleu avec 5 étoiles et un triangle vert.
ws;Samoa;;Apia;O;Fond rouge avec un canton bleu qui porte la Croix du Sud (5 étoiles blanches).
to;Tonga;;Nuku'alofa;O;Fond rouge avec un canton blanc portant une croix rouge : le christianisme.
tv;Tuvalu;;Funafuti;O;Bleu ciel avec l'Union Jack et 9 étoiles jaunes : les 9 îles disposées comme sur la carte.
vu;Vanuatu;;Port-Vila;O;Un Y jaune bordé de noir, rouge et vert, avec une dent de sanglier recourbée et deux feuilles.`;

const SIM={ro:"td ad md",td:"ro ad md",ad:"ro td md",md:"ro ad",id:"mc pl",mc:"id pl",pl:"mc id",ie:"ci it",ci:"ie it",it:"mx ie hu",mx:"it",hu:"it bg",bg:"hu",nl:"lu",lu:"nl",ru:"sk si rs",sk:"si ru",si:"sk ru",rs:"ru",at:"lv lb",lv:"at",lb:"at",ml:"sn gn",sn:"ml cm",gn:"ml",cm:"sn",au:"nz",nz:"au",ve:"co ec",co:"ec ve",ec:"co ve",ne:"in",in:"ne",jp:"bd pw",bd:"jp",pw:"jp",tr:"tn",tn:"tr",eg:"ye iq",iq:"ye eg",ye:"eg iq",ps:"jo sd",jo:"ps",sd:"ps",us:"lr my",lr:"us my",my:"us lr",no:"is",is:"no",dk:"ch",ch:"dk",qa:"bh",bh:"qa",sv:"ni hn",ni:"sv hn",hn:"sv ni",gh:"bo",bo:"gh lt",lt:"bo mm",mm:"lt",ht:"li",li:"ht",be:"de",de:"be",th:"cr",cr:"th",ae:"kw",kw:"ae",se:"fi",fi:"se",ar:"uy",uy:"ar",cz:"pl",cl:"cz",kp:"la",ss:"ke",ke:"ss",ga:"sl",sl:"ga"};
