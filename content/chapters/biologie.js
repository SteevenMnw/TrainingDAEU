// Biologie (DAEU B, Université d'Artois) : niveaux 1 et 2 du livret Programme.
const VS = "https://www.vivelessvt.com/lycee/";
const VIA = "https://www.viasvt.vivelessvt.com/";
const src = (label, site, url) => ({ label, site, url });

const S = {
  cellule: src("La cellule, unité du vivant (cours)", "vivelessvt.com", VS + "lorganisme-pluricellulaire-un-ensemble-de-cellules-specialisees-svt-2nde/"),
  metabolisme: src("Le métabolisme des cellules (cours)", "vivelessvt.com", VS + "le-metabolisme-des-cellules/"),
  replication: src("Reproduction conforme de la cellule et réplication de l'ADN (cours)", "vivelessvt.com", VS + "reproduction-conforme-de-la-cellule-et-replication-de-ladn/"),
  expression: src("L'expression du patrimoine génétique (cours)", "vivelessvt.com", VS + "lexpression-du-patrimoine-genetique-1ere-s/"),
  mutations: src("Les mutations génétiques (cours)", "vivelessvt.com", VS + "les-mutations-genetiques-1ere-s/"),
  variation: src("Variation génétique et santé (cours)", "vivelessvt.com", VS + "variation-genetique-et-sante-1ere-s/"),
  enzymes: src("Les enzymes, des biomolécules aux propriétés catalytiques (cours)", "vivelessvt.com", VS + "les-enzymes-des-biomolecules-aux-proprietes-catalytiques/"),
  glycemie: src("Glycémie et diabète (cours)", "vivelessvt.com", VS + "corps-humain-et-sante-glycemie-et-diabete-spe-svt-bac-s/"),
  puberte: src("De la fécondation à la puberté (cours)", "vivelessvt.com", VS + "de-la-fecondation-a-la-puberte-svt-2nde/"),
  procreation: src("Procréation, plaisir et sexualité (cours)", "vivelessvt.com", VS + "procreation-plaisir-sexualite-svt-2nde/"),
  pathogenes: src("Les agents pathogènes et les maladies vectorielles (cours)", "vivelessvt.com", VS + "les-agents-pathogenes-et-les-maladies-vectorielles/"),
  nerveux: src("Neurone et fibre musculaire : la communication nerveuse (cours)", "vivelessvt.com", "http://www.vivelessvt.com/lycee/neurone-et-fibre-musculaire-la-communication-nerveuse/"),
  immunite: src("Le maintien de l'intégrité de l'organisme : l'immunité (cours)", "vivelessvt.com", "https://www.vivelessvt.com/lycee/le-maintien-de-l%E2%80%99integrite-de-l%E2%80%99organisme/"),
  prog1: src("Programme de Première spécialité SVT (index des cours)", "vivelessvt.com", VS + "programme-de-1ere-specialite-svt/"),
  progT: src("Programme de Terminale spécialité SVT (index des cours)", "vivelessvt.com", VS + "programme-de-specialite-svt-en-classe-de-terminale/"),
  animMeiose: src("La méiose (animation)", "viasvt.vivelessvt.com", VIA + "anim-meiose/anim-meiose.html"),
  animInter: src("Le brassage interchromosomique (animation)", "viasvt.vivelessvt.com", VIA + "brassage-inter-ex2/brassage-inter.html"),
  animIntra: src("Le brassage intrachromosomique (animation)", "viasvt.vivelessvt.com", VIA + "brassage-intra-ex2/brassage-intra.html"),
  animFecondation: src("Conséquences de la fécondation, croisement F1 x F1 (animation)", "viasvt.vivelessvt.com", VIA + "fecondation-f1-f1/consequences-fecondation.html"),
  animMemoire: src("La mémoire immunitaire (animation)", "viasvt.vivelessvt.com", VIA + "memoire-immunitaire/memoire-immunitaire.html"),
  animReflexe: src("Le réflexe achilléen (animation)", "viasvt.vivelessvt.com", VIA + "reflexe-achileen/reflexe-achileen.html"),
  animPA: src("La propagation du potentiel d'action (animation)", "viasvt.vivelessvt.com", VIA + "potentiel-action/propagation-pa.html"),
  animGlycemie: src("La régulation de la glycémie (animation)", "viasvt.vivelessvt.com", VIA + "glycemie-regulation/regulation-glycemie.html"),
  pvImmunite: src("Système immunitaire (dossier thématique)", "planet-vie.ens.fr", "https://planet-vie.ens.fr/thematiques/systeme-immunitaire"),
  pvNerveux: src("Planet-Vie : ressources sur le système nerveux et le système hormonal", "planet-vie.ens.fr", "https://planet-vie.ens.fr/"),
  pv: src("Planet-Vie, ressources en sciences de la vie (ENS)", "planet-vie.ens.fr", "https://planet-vie.ens.fr/"),
  uelGenetique: src("Introduction à la génétique (cours en ligne)", "uel.unisciel.fr", "https://uel.unisciel.fr/biologie/introgen/introgen/index.html"),
  uelBiochimie: src("Biochimie : les enzymes (cours en ligne)", "uel.unisciel.fr", "https://uel.unisciel.fr/biologie/biochimie1/biochimie1/index.html"),
  annales: src("Annales du bac de spécialité SVT", "sujetdebac.fr", "https://www.sujetdebac.fr/annales/specialites/spe-sciences-vie-terre/"),
  livret: src("Livret Programme du DAEU (Université d'Artois)", "univ-artois.fr", "https://www.univ-artois.fr/sites/default/files/2026-07/programme_DAEU_juillet_2026_BD.pdf"),
};

const P1 = "Partie 1 · Biologie cellulaire et moléculaire";
const P2 = "Partie 2 · Fonctionnement de l'organisme";

export default [
  // ───────────────────────────── 1 ─────────────────────────────
  {
    id: "adn-replication-mitose",
    part: P1,
    title: "ADN, réplication et mitose",
    summary: "Comprendre comment l'information génétique est organisée dans la cellule, copiée puis transmise à l'identique lors de la division cellulaire.",
    minutes: 40,
    objectives: [
      "Décrire la structure de la molécule d'ADN et la complémentarité des bases",
      "Distinguer chromosome à une chromatide et chromosome à deux chromatides",
      "Situer la réplication et la mitose dans le cycle cellulaire",
      "Expliquer le mécanisme semi-conservatif de la réplication",
      "Décrire les quatre phases de la mitose et justifier l'expression « reproduction conforme »",
    ],
    lesson: String.raw`## 1. La cellule et son information génétique

Tous les êtres vivants sont faits de **cellules**. Une cellule est limitée par une **membrane plasmique** et contient un **cytoplasme**. Chez les **eucaryotes** (animaux, végétaux, champignons), l'information génétique est enfermée dans un **noyau**. Chez les **procaryotes** (bactéries), il n'y a pas de noyau : l'ADN est libre dans le cytoplasme.

L'**information génétique** est l'ensemble des instructions qui permettent à la cellule de fonctionner et de fabriquer ses protéines. Son support est une molécule : l'**ADN** (acide désoxyribonucléique). Un **gène** est une portion d'ADN qui porte une information précise, le plus souvent la « recette » d'une protéine.

## 2. La structure de l'ADN

L'ADN est une très longue molécule formée de deux **brins** enroulés en **double hélice**. Chaque brin est un enchaînement de **nucléotides**. Un nucléotide comprend trois éléments :

- un groupement **phosphate** ;
- un sucre, le **désoxyribose** ;
- une **base azotée** parmi quatre : adénine (A), thymine (T), cytosine (C), guanine (G).

Les deux brins sont reliés par leurs bases, toujours selon la même règle de **complémentarité** : **A en face de T**, **C en face de G**. Les bases sont maintenues face à face par des liaisons faibles (liaisons hydrogène).

Conséquences à retenir :

- dans une molécule d'ADN, il y a autant de A que de T, et autant de C que de G ;
- si tu connais un brin, tu peux écrire l'autre. Exemple : en face de ATTGCC, on trouve TAACGG ;
- l'information est codée par l'**ordre des bases**, que l'on appelle la **séquence**.

> Schéma à savoir refaire : une échelle. Les deux montants sont les enchaînements sucre et phosphate, les barreaux sont les paires de bases A-T et C-G. Tu tords ensuite l'échelle pour obtenir la double hélice.

## 3. Les chromosomes

Dans le noyau, chaque molécule d'ADN est associée à des protéines : l'ensemble forme un **chromosome**. L'espèce humaine possède **46 chromosomes**, soit **23 paires** : 22 paires d'autosomes et une paire de chromosomes sexuels (XX chez la femme, XY chez l'homme). L'image ordonnée des chromosomes d'une cellule s'appelle le **caryotype**.

L'aspect d'un chromosome change au cours de la vie de la cellule :

| État | Composition | Moment |
| --- | --- | --- |
| Chromosome simple | 1 chromatide = 1 molécule d'ADN | avant la réplication, et après la mitose |
| Chromosome double | 2 chromatides identiques reliées par le centromère = 2 molécules d'ADN | après la réplication, jusqu'à l'anaphase |
| Décondensé | long filament fin, invisible individuellement | interphase |
| Condensé | bâtonnet épais, visible au microscope | mitose |

## 4. Le cycle cellulaire

Le **cycle cellulaire** est la succession d'une **interphase** et d'une **mitose**.

L'interphase est la période la plus longue. Elle comprend trois phases :

1. **Phase G1** : la cellule grossit. Chaque chromosome a une seule chromatide.
2. **Phase S** (S comme synthèse) : l'ADN est **répliqué**. La quantité d'ADN double progressivement.
3. **Phase G2** : la cellule se prépare à se diviser. Chaque chromosome a deux chromatides.

Si on note Q la quantité d'ADN en G1, elle passe à 2Q à la fin de la phase S, reste à 2Q en G2, puis retombe à Q dans chaque cellule fille après la mitose.

> Schéma à savoir refaire : le graphique de la quantité d'ADN par cellule en fonction du temps. Palier à Q (G1), montée oblique (S), palier à 2Q (G2 et début de mitose), chute brutale à Q (fin de mitose).

## 5. La réplication semi-conservative

La **réplication** est la copie de l'ADN. Elle se déroule ainsi :

1. Les deux brins de la molécule s'écartent : les liaisons entre les bases se rompent.
2. Une enzyme, l'**ADN polymérase**, se place sur chaque brin ancien, qui sert de **modèle**.
3. Elle assemble des nucléotides libres en respectant la complémentarité : A en face de T, C en face de G.
4. On obtient deux molécules d'ADN identiques entre elles et identiques à la molécule de départ.

Chaque nouvelle molécule contient **un brin ancien et un brin nouveau**. On dit que la réplication est **semi-conservative** : la moitié de la molécule d'origine est conservée dans chaque copie.

Ce modèle a été démontré par **Meselson et Stahl** (1958). Des bactéries cultivées sur de l'azote lourd ont un ADN « lourd ». Placées sur de l'azote léger, elles donnent après une génération un ADN de densité intermédiaire (un brin lourd, un brin léger), puis après deux générations 50 % d'ADN intermédiaire et 50 % d'ADN léger.

Au microscope, on observe sur l'ADN en cours de copie des **yeux de réplication** : ce sont les zones où les deux brins sont écartés. Il y en a beaucoup à la fois, ce qui accélère la copie.

## 6. La mitose : une reproduction conforme

La **mitose** est la division d'une cellule mère en deux cellules filles génétiquement identiques. Elle dure environ une heure et se déroule en quatre phases.

| Phase | Ce qui se passe |
| --- | --- |
| **Prophase** | Les chromosomes à deux chromatides se condensent et deviennent visibles. L'enveloppe du noyau disparaît. |
| **Métaphase** | Les chromosomes s'alignent au centre de la cellule : c'est la plaque équatoriale. |
| **Anaphase** | Le centromère se divise. Les deux chromatides de chaque chromosome se séparent et migrent vers les pôles opposés. |
| **Télophase** | Les chromosomes à une chromatide se décondensent. Deux noyaux se reforment et le cytoplasme se partage. |

Moyen mnémotechnique : **P**ro, **M**éta, **A**na, **T**élo.

Bilan pour une cellule humaine : la cellule mère possède 46 chromosomes à deux chromatides. Chaque cellule fille reçoit 46 chromosomes à une chromatide. Le nombre de chromosomes et l'information génétique sont conservés : on parle de **reproduction conforme**. L'ensemble des cellules issues d'une même cellule par mitoses forme un **clone**.

La mitose sert à la croissance de l'organisme, au renouvellement des cellules (peau, sang) et à la cicatrisation.

## 7. À retenir pour l'examen

La réplication **prépare** la mitose : elle fabrique la deuxième chromatide. La mitose **répartit** : elle donne une chromatide de chaque chromosome à chaque cellule fille. Les deux mécanismes ensemble assurent la stabilité de l'information génétique d'une génération de cellules à la suivante.`,
    keyPoints: [
      "L'ADN est une double hélice de nucléotides ; A s'associe à T et C à G.",
      "Une cellule humaine possède 46 chromosomes (23 paires).",
      "La réplication a lieu en phase S de l'interphase ; elle est semi-conservative (un brin ancien, un brin nouveau).",
      "Après la réplication, chaque chromosome possède deux chromatides identiques.",
      "La mitose (prophase, métaphase, anaphase, télophase) donne deux cellules filles génétiquement identiques à la cellule mère.",
      "La quantité d'ADN passe de Q à 2Q en phase S puis revient à Q après la mitose.",
    ],
    pitfalls: [
      "Confondre chromosome et chromatide : un chromosome double reste UN chromosome, formé de deux chromatides.",
      "Croire que la réplication a lieu pendant la mitose : elle se fait avant, en phase S de l'interphase.",
      "Dire que la mitose divise par deux le nombre de chromosomes : c'est la quantité d'ADN qui est divisée par deux, pas le nombre de chromosomes.",
      "Écrire que semi-conservative signifie « la moitié des molécules est neuve » : chaque molécule contient un brin ancien et un brin neuf.",
    ],
    sources: [S.replication, S.cellule, S.prog1, S.livret],
    quiz: [
      { q: "Dans l'ADN, quelle base est complémentaire de l'adénine (A) ?", choices: ["La cytosine", "La thymine", "La guanine", "L'uracile"], answer: 1, explain: "Dans l'ADN, A s'associe toujours à T et C à G. L'uracile n'existe que dans l'ARN." },
      { q: "Combien de chromosomes contient une cellule de peau humaine ?", choices: ["23", "44", "46", "92"], answer: 2, explain: "Les cellules du corps humain possèdent 46 chromosomes, soit 23 paires (22 paires d'autosomes et une paire de chromosomes sexuels)." },
      { q: "À quel moment du cycle cellulaire l'ADN est-il répliqué ?", choices: ["En phase G1", "En phase G2", "Pendant la mitose", "En phase S"], answer: 3, explain: "La réplication a lieu pendant la phase S (synthèse) de l'interphase, avant la mitose." },
      { q: "Que signifie « réplication semi-conservative » ?", choices: ["Chaque molécule fille contient un brin ancien et un brin nouveau", "Une molécule fille est entièrement ancienne, l'autre entièrement nouvelle", "Seule la moitié de l'ADN de la cellule est copiée", "Chaque brin est un mélange de morceaux anciens et nouveaux"], answer: 0, explain: "Chaque brin ancien sert de modèle à un brin nouveau : chaque molécule obtenue conserve la moitié (un brin) de la molécule d'origine." },
      { q: "Pendant quelle phase de la mitose les chromatides de chaque chromosome se séparent-elles ?", choices: ["La prophase", "La métaphase", "L'anaphase", "La télophase"], answer: 2, explain: "En anaphase, le centromère se divise et les deux chromatides migrent vers les pôles opposés de la cellule." },
      { type: "input", q: "Dans une molécule d'ADN, 30 % des bases sont des adénines. Quel est le pourcentage de guanine ?", answer: 20, tolerance: 0.01, unit: "%", explain: "A = T = 30 %, donc A + T = 60 %. Il reste 40 % pour C + G, et C = G, donc G = 20 %." },
      { q: "Une cellule humaine est en métaphase de mitose. Combien de chromatides contient-elle ?", choices: ["92", "46", "23", "184"], answer: 0, explain: "En métaphase, les 46 chromosomes sont tous à deux chromatides : 46 × 2 = 92 chromatides." },
      { q: "Des bactéries à ADN « lourd » sont cultivées pendant deux générations sur un milieu « léger ». Quel résultat confirme le modèle semi-conservatif ?", choices: ["100 % d'ADN de densité intermédiaire", "50 % d'ADN intermédiaire et 50 % d'ADN léger", "50 % d'ADN lourd et 50 % d'ADN léger", "25 % d'ADN lourd et 75 % d'ADN léger"], answer: 1, explain: "Après une génération, tout l'ADN est hybride. À la deuxième, chaque molécule hybride donne une molécule hybride et une molécule légère : 50 % et 50 %. L'ADN entièrement lourd a disparu dès la première génération." },
    ],
    flashcards: [
      { q: "Nucléotide", a: "Unité de base de l'ADN : un phosphate, un sucre (désoxyribose) et une base azotée (A, T, C ou G)." },
      { q: "Règle de complémentarité des bases", a: "A en face de T, C en face de G. Elle permet de reconstituer un brin à partir de l'autre." },
      { q: "Réplication semi-conservative", a: "Copie de l'ADN en phase S : chaque molécule fille est formée d'un brin ancien (modèle) et d'un brin nouvellement synthétisé par l'ADN polymérase." },
      { q: "Chromatide", a: "Une molécule d'ADN (avec ses protéines). Un chromosome répliqué en possède deux, identiques, reliées par le centromère." },
      { q: "Les quatre phases de la mitose dans l'ordre", a: "Prophase (condensation), métaphase (alignement à l'équateur), anaphase (séparation des chromatides), télophase (deux noyaux, partage du cytoplasme)." },
      { q: "Clone cellulaire", a: "Ensemble de cellules génétiquement identiques, issues d'une même cellule par mitoses successives." },
    ],
    exercises: [
      {
        title: "Évolution de la quantité d'ADN au cours du cycle",
        statement: String.raw`On mesure la quantité d'ADN contenue dans le noyau d'une cellule en culture au cours du temps (unités arbitraires).

| Temps (heures) | 0 | 4 | 8 | 10 | 12 | 14 | 16 | 17 | 18 | 22 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Quantité d'ADN | 6,5 | 6,5 | 6,5 | 8,7 | 10,8 | 13 | 13 | 13 | 6,5 | 6,5 |

1. Délimite les phases G1, S, G2 et la mitose. Justifie.
2. Indique l'état des chromosomes (nombre de chromatides) à 4 h, à 15 h et à 20 h.
3. Explique pourquoi les deux cellules obtenues à 18 h ont la même information génétique que la cellule de départ.`,
        solution: String.raw`**1. Les phases.**

- De 0 à 8 h, la quantité d'ADN est constante à 6,5 (valeur Q) : c'est la **phase G1**.
- De 8 à 14 h, elle augmente régulièrement de 6,5 à 13, c'est-à-dire qu'elle double : c'est la **phase S**, pendant laquelle l'ADN est répliqué.
- De 14 à 16 h environ, elle reste à 13 (2Q) : c'est la **phase G2**.
- Entre 16 et 18 h, elle chute brutalement de 13 à 6,5 : c'est la **mitose**. La chute correspond à la séparation des chromatides en anaphase puis au partage en deux cellules. Les données ne permettent pas de placer précisément la limite entre G2 et le début de la mitose, car la quantité d'ADN y est la même (2Q).

**2. État des chromosomes.**

- À 4 h (G1) : chromosomes à **une chromatide**, décondensés.
- À 15 h (G2) : chromosomes à **deux chromatides** identiques, encore décondensés.
- À 20 h (G1 du cycle suivant) : chromosomes à **une chromatide**.

**3. Conservation de l'information.**

Pendant la phase S, la réplication semi-conservative produit, pour chaque chromosome, deux chromatides de séquence identique, grâce à la complémentarité des bases. Pendant l'anaphase de la mitose, ces deux chromatides se séparent et chaque cellule fille en reçoit une. Chaque cellule fille possède donc tous les chromosomes de la cellule mère, avec la même séquence : c'est une reproduction conforme.`,
      },
      {
        title: "Écrire une réplication",
        statement: String.raw`Voici un fragment d'ADN. Les brins de la molécule de départ sont notés en majuscules.

Brin 1 : T A C G G A T T C

Brin 2 : A T G C C T A A G

1. Vérifie que ce fragment respecte la règle de complémentarité.
2. Écris les deux molécules obtenues après une réplication, en notant les nouveaux brins en minuscules.
3. Combien de molécules contiennent encore un brin d'origine (en majuscules) après une deuxième réplication, et sur combien de molécules au total ?`,
        solution: String.raw`**1.** On lit les bases face à face : T-A, A-T, C-G, G-C, G-C, A-T, T-A, T-A, C-G. Chaque A est en face d'un T et chaque C en face d'un G : la règle est respectée.

**2.** Les deux brins s'écartent et chacun sert de modèle.

Molécule fille 1 :

- brin ancien : T A C G G A T T C
- brin nouveau : a t g c c t a a g

Molécule fille 2 :

- brin nouveau : t a c g g a t t c
- brin ancien : A T G C C T A A G

Les deux molécules sont identiques entre elles et identiques à la molécule de départ. Chacune contient un brin ancien et un brin nouveau : la réplication est semi-conservative.

**3.** Après la deuxième réplication, on a 4 molécules. Les deux brins d'origine existent toujours (ils ne sont pas détruits), chacun dans une molécule différente. Donc **2 molécules sur 4** contiennent un brin d'origine, les 2 autres sont entièrement formées de brins nouveaux. C'est exactement le résultat observé par Meselson et Stahl à la deuxième génération (50 % d'ADN hybride, 50 % d'ADN léger).`,
      },
    ],
  },
  // ───────────────────────────── 2 ─────────────────────────────
  {
    id: "mutations-variabilite",
    part: P1,
    title: "Mutations et variabilité de l'ADN",
    summary: "Expliquer l'origine des mutations, leurs conséquences pour la cellule et l'organisme, et leur rôle dans la diversité des allèles.",
    minutes: 30,
    objectives: [
      "Définir une mutation et reconnaître ses trois types en comparant deux séquences",
      "Distinguer mutations spontanées et mutations induites par un agent mutagène",
      "Expliquer le rôle des systèmes de réparation de l'ADN",
      "Prévoir le devenir d'une mutation selon la cellule touchée (somatique ou germinale)",
      "Relier mutations, allèles et diversité génétique",
    ],
    lesson: String.raw`## 1. L'ADN n'est pas parfaitement stable

La réplication est très fidèle, mais pas parfaite. De plus, l'ADN peut être abîmé à tout moment par l'environnement. Une **mutation** est une modification de la séquence des nucléotides de l'ADN. Elle est **rare**, **aléatoire** (elle touche n'importe quel endroit de l'ADN, sans « but ») et, si elle n'est pas corrigée, **transmise aux cellules filles** lors des mitoses suivantes.

## 2. Les trois types de mutations ponctuelles

Une mutation **ponctuelle** touche un seul nucléotide (ou quelques-uns).

| Type | Définition | Exemple (séquence normale : ATG **C**CT GAG) |
| --- | --- | --- |
| **Substitution** | un nucléotide est remplacé par un autre | ATG **G**CT GAG |
| **Délétion** | un nucléotide est perdu | ATG CTG AG... |
| **Addition** (ou insertion) | un nucléotide est ajouté | ATG **A**CC TGA G... |

Méthode pour comparer deux séquences : tu les alignes l'une sous l'autre et tu lis de gauche à droite. Si une seule lettre diffère et que la suite est identique, c'est une substitution. Si toute la suite paraît décalée d'un cran, c'est une délétion ou une addition.

## 3. L'origine des mutations

### Les mutations spontanées

Pendant la réplication, l'ADN polymérase se trompe parfois de nucléotide. Elle corrige elle-même la plupart de ses erreurs, puis d'autres enzymes contrôlent le résultat. Il reste au final environ **une erreur pour un milliard de nucléotides copiés**. C'est très peu, mais le génome humain compte plus de 3 milliards de paires de nucléotides : chaque division peut donc laisser quelques erreurs.

### Les mutations induites par des agents mutagènes

Un **agent mutagène** est un facteur de l'environnement qui augmente la fréquence des mutations.

| Agent mutagène | Nature | Effet sur l'ADN |
| --- | --- | --- |
| Rayons ultraviolets (soleil, cabines de bronzage) | physique | liaison anormale entre deux thymines voisines : **dimère de thymine**, qui déforme l'ADN |
| Rayons X, rayons gamma, radioactivité | physique | cassures de l'ADN |
| Goudrons de la fumée de tabac, benzène, amiante | chimique | modification chimique des bases, erreurs de copie |

L'effet dépend de la **dose** : plus l'exposition est forte ou longue, plus les mutations sont nombreuses.

## 4. La réparation de l'ADN

La cellule possède des **systèmes enzymatiques de réparation**. Leur fonctionnement, en simplifiant :

1. des enzymes détectent l'anomalie (par exemple la déformation due à un dimère de thymine) ;
2. elles découpent et retirent le fragment de brin abîmé ;
3. une ADN polymérase reconstruit le fragment manquant en utilisant **le brin complémentaire intact comme modèle** ;
4. le brin est refermé.

La plupart des lésions sont ainsi réparées. Une mutation n'apparaît que si la lésion **échappe à la réparation** avant la réplication suivante : l'erreur est alors copiée et devient définitive.

Exemple : dans la maladie *Xeroderma pigmentosum*, un système de réparation est défaillant. Les lésions dues aux ultraviolets ne sont plus corrigées, les mutations s'accumulent dans les cellules de la peau et les malades développent très tôt de nombreux cancers cutanés. Ils doivent éviter toute exposition au soleil.

Si les dégâts sont trop importants, la cellule peut aussi déclencher sa propre mort : cela évite de transmettre un ADN très abîmé.

## 5. Les conséquences d'une mutation

### Selon l'effet sur la protéine

Un gène commande la fabrication d'une protéine (voir le chapitre suivant). Une mutation dans un gène peut donc modifier la protéine.

- **Mutation silencieuse** : la protéine n'est pas modifiée. C'est fréquent pour les substitutions.
- **Mutation faux-sens** : un acide aminé est remplacé par un autre. La protéine peut fonctionner normalement, moins bien, ou plus du tout.
- **Mutation non-sens** : un signal « stop » apparaît trop tôt. La protéine est raccourcie, en général non fonctionnelle.
- **Décalage du cadre de lecture** : après une addition ou une délétion, toute la suite du message est lue de travers. La protéine est très modifiée.

Une mutation peut donc être **neutre**, **défavorable** ou, plus rarement, **favorable** pour l'individu.

### Selon la cellule touchée

| | Mutation somatique | Mutation germinale |
| --- | --- | --- |
| Cellule touchée | cellule du corps (peau, poumon...) | cellule à l'origine des gamètes (spermatozoïdes, ovules) |
| Devenir dans l'individu | transmise par mitose : forme un **clone** de cellules mutées | sans effet sur l'individu lui-même |
| Transmission aux enfants | **non** | **oui** : la mutation sera présente dans toutes les cellules de l'enfant |
| Exemple | accumulation de mutations dans un clone pouvant mener à un cancer | apparition d'un nouvel allèle dans une famille |

## 6. Mutations, allèles et diversité

Les différentes versions d'un même gène s'appellent des **allèles**. Deux allèles occupent le même emplacement sur le chromosome et ne diffèrent que par quelques nucléotides. **Tous les allèles sont nés de mutations** survenues au cours des générations.

Exemple à connaître : le gène de la bêta-globine, une des chaînes de l'hémoglobine. Une substitution d'un seul nucléotide (A remplacé par T) a créé l'allèle HbS. La protéine produite diffère par un seul acide aminé et provoque la **drépanocytose** chez les personnes qui possèdent deux allèles HbS.

Autre exemple : le gène des groupes sanguins ABO possède trois allèles principaux (A, B et O). L'allèle O dérive de l'allèle A par la délétion d'un nucléotide.

Les mutations sont donc la **source de la diversité génétique** des individus au sein d'une espèce. Sans mutation, il n'y aurait qu'une seule version de chaque gène.

## 7. Méthode : exploiter une expérience de mutagenèse

Expérience classique : on expose des levures aux ultraviolets pendant des durées croissantes, puis on compte les colonies. Deux observations sont attendues :

- le **nombre de colonies survivantes diminue** quand la durée augmente (les UV tuent des cellules) ;
- la **proportion de colonies mutantes augmente** (repérables par exemple à leur couleur différente).

Pense toujours à comparer avec le **témoin** non exposé : il donne la fréquence des mutations spontanées.`,
    keyPoints: [
      "Une mutation est une modification de la séquence de l'ADN : substitution, addition ou délétion.",
      "Les mutations sont spontanées (erreurs de réplication) ou induites par des agents mutagènes (UV, rayons X, substances chimiques).",
      "Des enzymes réparent la plupart des lésions en utilisant le brin complémentaire comme modèle.",
      "Une mutation somatique reste dans l'individu (clone) ; une mutation germinale peut être transmise à la descendance.",
      "Les allèles d'un gène sont issus de mutations : elles sont la source de la diversité génétique.",
    ],
    pitfalls: [
      "Dire que l'agent mutagène « choisit » le gène touché : les mutations sont aléatoires.",
      "Croire que toute mutation est grave : beaucoup sont silencieuses ou neutres.",
      "Oublier le témoin non exposé quand on analyse une expérience sur un agent mutagène.",
      "Confondre mutation somatique (non héréditaire) et mutation germinale (héréditaire).",
    ],
    sources: [S.mutations, S.variation, S.uelGenetique],
    quiz: [
      { q: "Qu'est-ce qu'une mutation ?", choices: ["Un changement du nombre de cellules", "Une modification de la séquence des nucléotides de l'ADN", "La copie de l'ADN avant la mitose", "Une modification d'une protéine par la chaleur"], answer: 1, explain: "Une mutation touche l'ADN lui-même : sa séquence de nucléotides est modifiée." },
      { q: "On compare ATGCCTGAG (normale) et ATGGCTGAG (mutée). De quel type de mutation s'agit-il ?", choices: ["Une substitution", "Une délétion", "Une addition", "Un décalage du cadre de lecture"], answer: 0, explain: "Seule la 4e lettre diffère (C remplacé par G) et la suite est identique : c'est une substitution." },
      { q: "Lequel de ces facteurs est un agent mutagène ?", choices: ["Le froid", "Le glucose", "La vitamine C", "Les rayons ultraviolets"], answer: 3, explain: "Les UV provoquent des lésions de l'ADN (dimères de thymine) et augmentent la fréquence des mutations." },
      { q: "Quelle lésion les rayons ultraviolets provoquent-ils typiquement dans l'ADN ?", choices: ["La perte de tout un chromosome", "Le remplacement de la thymine par l'uracile", "Une liaison anormale entre deux thymines voisines", "La séparation définitive des deux brins"], answer: 2, explain: "Les UV créent des dimères de thymine : deux thymines voisines d'un même brin se lient entre elles et déforment la molécule." },
      { q: "Dans quel cas une mutation peut-elle être transmise aux enfants ?", choices: ["Si elle touche une cellule de la peau", "Si elle touche une cellule à l'origine des gamètes", "Si elle est provoquée par un agent chimique", "Dans tous les cas"], answer: 1, explain: "Seules les mutations des cellules germinales se retrouvent dans les gamètes et donc dans la cellule-œuf." },
      { q: "Pour réparer un brin d'ADN abîmé, les enzymes de réparation utilisent comme modèle :", choices: ["l'ARN messager du gène", "la protéine codée par le gène", "le chromosome de l'autre parent", "le brin complémentaire resté intact"], answer: 3, explain: "Grâce à la complémentarité des bases, le brin intact permet de reconstruire exactement le fragment retiré." },
      { q: "Pourquoi la délétion d'un seul nucléotide dans un gène a-t-elle souvent des conséquences importantes ?", choices: ["Elle décale la lecture de tout le reste du message", "Elle supprime tout le chromosome", "Elle empêche la réplication de l'ADN", "Elle touche forcément une cellule germinale"], answer: 0, explain: "Le message est lu par groupes de trois nucléotides : retirer un nucléotide décale tous les groupes suivants, et la protéine est très modifiée." },
      { q: "Des levures sont exposées aux UV. Résultats : témoin, 400 colonies dont 0 mutante ; 30 s d'UV, 180 colonies dont 9 mutantes ; 60 s, 40 colonies dont 6 mutantes. Que peut-on conclure ?", choices: ["Les UV favorisent la multiplication des levures", "Le nombre de mutants est maximal à 30 s, donc les UV sont moins mutagènes à 60 s", "Les UV tuent des levures et la proportion de mutants augmente avec la durée", "Les mutations observées sont spontanées"], answer: 2, explain: "La survie chute (400, 180, 40) et la proportion de mutants passe de 0 à 5 % (9/180) puis 15 % (6/40). Il faut raisonner en proportion et non en nombre absolu." },
    ],
    flashcards: [
      { q: "Mutation", a: "Modification rare et aléatoire de la séquence des nucléotides de l'ADN (substitution, addition ou délétion)." },
      { q: "Agent mutagène", a: "Facteur physique (UV, rayons X) ou chimique (goudrons du tabac, benzène) qui augmente la fréquence des mutations." },
      { q: "Allèle", a: "Version d'un gène. Les allèles d'un même gène diffèrent par leur séquence et sont nés de mutations." },
      { q: "Mutation somatique / mutation germinale", a: "Somatique : dans une cellule du corps, non transmise aux enfants, à l'origine d'un clone. Germinale : dans une cellule à l'origine des gamètes, transmissible à la descendance." },
      { q: "Réparation de l'ADN", a: "Des enzymes repèrent la lésion, retirent le fragment abîmé et le resynthétisent en prenant le brin complémentaire comme modèle." },
    ],
    exercises: [
      {
        title: "Ultraviolets et levures",
        statement: String.raw`Une souche de levures forme normalement des colonies **rouges**. Une mutation dans un gène donné rend les colonies **blanches**. On étale la même quantité de levures sur cinq boîtes, que l'on expose aux ultraviolets pendant des durées différentes. Après trois jours, on compte les colonies.

| Durée d'exposition aux UV (s) | 0 | 15 | 30 | 45 | 60 |
| --- | --- | --- | --- | --- | --- |
| Nombre total de colonies | 500 | 420 | 250 | 100 | 25 |
| Nombre de colonies blanches | 0 | 4 | 10 | 8 | 4 |

1. Calcule le pourcentage de colonies blanches pour chaque durée.
2. Décris les deux effets des UV mis en évidence.
3. Explique pourquoi chaque colonie blanche est entièrement blanche.
4. Quel est l'intérêt de la boîte à 0 s ?`,
        solution: String.raw`**1. Pourcentages de colonies blanches.**

| Durée (s) | 0 | 15 | 30 | 45 | 60 |
| --- | --- | --- | --- | --- | --- |
| Colonies blanches (%) | 0 | 0,95 (environ 1) | 4 | 8 | 16 |

Calcul : 4/420 = 0,95 % ; 10/250 = 4 % ; 8/100 = 8 % ; 4/25 = 16 %.

**2. Deux effets.**

- Le nombre total de colonies diminue fortement quand la durée augmente (de 500 à 25) : les UV ont un **effet létal**. Ils provoquent des lésions de l'ADN trop nombreuses pour être réparées, et les cellules meurent.
- La proportion de colonies blanches, donc de mutants, augmente avec la durée (de 0 à 16 %) : les UV ont un **effet mutagène**, qui dépend de la dose reçue.

Attention : le nombre absolu de colonies blanches baisse après 30 s (10, puis 8, puis 4), simplement parce qu'il y a de moins en moins de survivants. C'est bien la proportion qu'il faut regarder.

**3.** Une colonie provient d'une seule cellule qui s'est multipliée par mitoses. La mitose étant une reproduction conforme, la mutation présente dans la cellule de départ est transmise à toutes ses descendantes : la colonie est un clone de cellules mutées, entièrement blanche.

**4.** La boîte à 0 s est le **témoin**. Elle donne le nombre de colonies sans UV (500) et montre que, sans exposition, la mutation est trop rare pour être observée ici. Elle permet d'attribuer la mortalité et les mutations aux UV et non à un autre facteur.`,
      },
      {
        title: "Question de synthèse : le devenir d'une lésion de l'ADN",
        statement: String.raw`Une cellule de la peau reçoit une forte dose de rayons ultraviolets.

En une quinzaine de lignes, explique les devenirs possibles de l'ADN de cette cellule et les conséquences pour l'individu et pour sa descendance.`,
        solution: String.raw`**Introduction.** Les ultraviolets sont un agent mutagène physique : ils provoquent dans l'ADN des lésions, notamment des dimères de thymine (deux thymines voisines liées anormalement).

**Premier cas : la lésion est réparée.** C'est le cas le plus fréquent. Des enzymes détectent la déformation de l'ADN, retirent le fragment de brin abîmé et le reconstruisent en utilisant le brin complémentaire intact comme modèle. La séquence d'origine est rétablie : il n'y a pas de mutation.

**Deuxième cas : la cellule meurt.** Si les lésions sont trop nombreuses, la cellule est éliminée. C'est ce qui se passe lors d'un coup de soleil (la peau pèle).

**Troisième cas : la lésion n'est pas réparée.** Lors de la réplication suivante, l'ADN polymérase commet une erreur en face de la lésion. La séquence est modifiée de façon définitive : c'est une mutation. Elle est transmise par mitose à toutes les cellules filles, qui forment un clone de cellules mutées.

- Si la mutation est silencieuse ou touche une zone sans importance, il n'y a aucune conséquence.
- Si elle touche un gène qui contrôle la division cellulaire, et que d'autres mutations s'y ajoutent au fil du temps, le clone peut se multiplier de façon anarchique : c'est l'origine d'un cancer de la peau.

**Conséquence pour la descendance.** La cellule touchée est une cellule somatique. La mutation ne se retrouve pas dans les gamètes : elle n'est donc **pas transmise aux enfants**.

**Conclusion.** Le risque dépend de la dose reçue et de l'efficacité de la réparation, d'où l'intérêt de se protéger du soleil.`,
      },
    ],
  },
  // ───────────────────────────── 3 ─────────────────────────────
  {
    id: "expression-genetique",
    part: P1,
    title: "L'expression de l'information génétique",
    summary: "Suivre le chemin qui mène du gène à la protéine (transcription puis traduction) et relier le génotype au phénotype.",
    minutes: 40,
    objectives: [
      "Décrire la transcription et écrire l'ARN messager à partir d'un brin d'ADN",
      "Utiliser le tableau du code génétique pour traduire un ARN messager",
      "Décrire les trois étapes de la traduction",
      "Prévoir l'effet d'une mutation sur la protéine",
      "Relier génotype et phénotype aux différentes échelles",
    ],
    lesson: String.raw`## 1. Du gène à la protéine : vue d'ensemble

Une **protéine** est une chaîne d'**acides aminés** (il en existe 20 différents) repliée dans l'espace. L'ordre des acides aminés, appelé **séquence**, détermine la forme de la protéine, et sa forme détermine sa fonction (enzyme, hormone, transporteur, anticorps...).

Un **gène** est une portion d'ADN dont la séquence de nucléotides commande la séquence d'acides aminés d'une protéine. Problème : chez les eucaryotes, l'ADN reste dans le **noyau**, alors que les protéines sont fabriquées dans le **cytoplasme**. Il faut un intermédiaire : l'**ARN messager** (ARNm).

L'expression d'un gène se fait donc en deux étapes :

**ADN → (transcription, dans le noyau) → ARN messager → (traduction, dans le cytoplasme) → protéine**

## 2. La transcription

### L'ARN, une molécule proche de l'ADN

| | ADN | ARN messager |
| --- | --- | --- |
| Nombre de brins | 2 (double hélice) | 1 seul |
| Sucre | désoxyribose | ribose |
| Bases | A, T, C, G | A, **U** (uracile), C, G |
| Taille | très longue (tout un chromosome) | courte (un gène) |
| Durée de vie | permanente | courte |
| Localisation | noyau | fabriqué dans le noyau, puis passe dans le cytoplasme |

### Le mécanisme

La **transcription** est la fabrication d'une molécule d'ARN à partir d'un gène.

1. Une enzyme, l'**ARN polymérase**, se fixe au début du gène et écarte localement les deux brins de l'ADN.
2. Elle avance le long d'un seul des deux brins, le **brin transcrit**, qui sert de modèle.
3. Elle assemble des nucléotides libres par complémentarité : C en face de G, G en face de C, A en face de T, et **U en face de A**.
4. À la fin du gène, l'ARN se détache et l'ADN se referme.

Exemple :

- brin transcrit de l'ADN : TAC AAA CCG ATT
- ARN messager obtenu : AUG UUU GGC UAA

Astuce : l'ARNm a la même séquence que l'autre brin de l'ADN (le **brin non transcrit**), en remplaçant simplement T par U.

Chez les eucaryotes, l'ARN fabriqué (ARN pré-messager) subit une **maturation** : certaines portions sont retirées et les portions restantes sont raccordées. L'ARNm mature sort ensuite du noyau par les pores de l'enveloppe nucléaire. Un même gène peut être transcrit de nombreuses fois : cela amplifie la production.

## 3. Le code génétique

L'ARNm est écrit avec 4 lettres, les protéines avec 20 acides aminés. La correspondance se fait par groupes de trois nucléotides : un **codon** est un triplet de nucléotides de l'ARNm. Il existe $4^3 = 64$ codons possibles.

Le **code génétique** est le système de correspondance entre les codons et les acides aminés. Ses propriétés :

- **61 codons** désignent un acide aminé ; **3 codons stop** (UAA, UAG, UGA) n'en désignent aucun et marquent la fin du message ;
- le codon **AUG** désigne la méthionine et sert de **codon d'initiation** : toute traduction commence par lui ;
- le code est **redondant** : plusieurs codons différents désignent le même acide aminé (exemple : GAA et GAG désignent tous deux l'acide glutamique) ;
- le code est **univoque** : un codon donné désigne toujours le même acide aminé ;
- le code est **universel** : il est le même chez presque tous les êtres vivants. C'est pourquoi une bactérie peut fabriquer une protéine humaine (insuline) si on lui transfère le gène.

Le jour de l'examen, le tableau du code génétique est fourni : tu n'as pas à l'apprendre, mais tu dois savoir t'en servir.

## 4. La traduction

La **traduction** est l'assemblage des acides aminés dans l'ordre indiqué par l'ARNm. Elle a lieu dans le cytoplasme, au niveau des **ribosomes**.

1. **Initiation** : un ribosome se fixe sur l'ARNm et se cale sur le codon AUG. Le premier acide aminé, la méthionine, est mis en place.
2. **Élongation** : le ribosome avance de codon en codon. À chaque codon, l'acide aminé correspondant est apporté et relié au précédent par une **liaison peptidique**. La chaîne s'allonge.
3. **Terminaison** : quand le ribosome arrive sur un codon stop, il se détache. La protéine est libérée.

Suite de l'exemple : AUG UUU GGC UAA se traduit par méthionine, phénylalanine, glycine, puis stop. La chaîne compte trois acides aminés.

Plusieurs ribosomes lisent le même ARNm à la file : une seule molécule d'ARNm permet de fabriquer de nombreux exemplaires de la protéine. La chaîne se replie ensuite pour prendre sa forme dans l'espace.

> Schéma à savoir refaire : une cellule avec son noyau. Dans le noyau, l'ADN et une flèche « transcription » vers l'ARNm. L'ARNm sort par un pore. Dans le cytoplasme, un ribosome posé sur l'ARNm et une flèche « traduction » vers une chaîne d'acides aminés.

## 5. L'effet des mutations sur la protéine

| Mutation de l'ADN | Effet sur l'ARNm | Effet sur la protéine | Nom |
| --- | --- | --- | --- |
| Substitution | un codon changé, qui désigne le même acide aminé | aucun | silencieuse |
| Substitution | un codon changé, qui désigne un autre acide aminé | un acide aminé remplacé | faux-sens |
| Substitution | un codon devient un codon stop | protéine raccourcie | non-sens |
| Addition ou délétion d'un nucléotide | tous les codons suivants sont modifiés | séquence très différente | décalage du cadre de lecture |

Les mutations silencieuses existent grâce à la redondance du code génétique.

## 6. Du génotype au phénotype

Le **génotype** est l'ensemble des allèles d'un individu pour le ou les gènes étudiés. Le **phénotype** est l'ensemble de ses caractères observables. Il se décrit à trois échelles, qui s'expliquent l'une par l'autre.

Exemple de la **drépanocytose** :

| Échelle | Individu sain | Individu drépanocytaire |
| --- | --- | --- |
| Génotype | allèle HbA du gène de la bêta-globine | deux allèles HbS (substitution A → T) |
| Phénotype **moléculaire** | hémoglobine A, soluble | hémoglobine S : un acide glutamique remplacé par une valine ; les molécules s'assemblent en fibres quand il y a peu de dioxygène |
| Phénotype **cellulaire** | globules rouges ronds et souples | globules rouges déformés en faucille, rigides et fragiles |
| Phénotype **macroscopique** (organisme) | circulation normale | anémie, vaisseaux bouchés, douleurs |

Le phénotype moléculaire dépend directement du génotype. Mais le phénotype dépend aussi de l'**environnement** : par exemple, chez un drépanocytaire, les crises sont favorisées par l'altitude, l'effort intense ou la déshydratation.

Enfin, toutes les cellules d'un organisme ont les mêmes gènes, mais chacune n'exprime qu'une partie d'entre eux : une cellule du pancréas fabrique de l'insuline, un globule rouge en formation fabrique de l'hémoglobine. C'est ce qui explique la **spécialisation** des cellules.`,
    keyPoints: [
      "Transcription (noyau) : l'ARN polymérase fabrique un ARNm complémentaire du brin transcrit de l'ADN, avec U à la place de T.",
      "Traduction (cytoplasme, ribosomes) : les codons de l'ARNm sont lus un à un, de AUG jusqu'à un codon stop.",
      "Le code génétique associe 61 codons à 20 acides aminés ; il est redondant, univoque et universel.",
      "Une mutation peut être silencieuse, faux-sens, non-sens ou décaler le cadre de lecture.",
      "Le phénotype se décrit aux échelles moléculaire, cellulaire et macroscopique ; il dépend du génotype et de l'environnement.",
    ],
    pitfalls: [
      "Mettre un T dans un ARN : dans l'ARN, c'est l'uracile (U) qui s'associe à A.",
      "Lire le tableau du code génétique avec les triplets de l'ADN : il se lit toujours avec les codons de l'ARNm.",
      "Compter le codon stop comme un acide aminé.",
      "Confondre transcription (ADN vers ARN, noyau) et traduction (ARN vers protéine, cytoplasme).",
    ],
    sources: [S.expression, S.variation, S.uelGenetique, S.prog1],
    quiz: [
      { q: "Dans une cellule eucaryote, où se déroule la transcription ?", choices: ["Dans le noyau", "Sur les ribosomes", "Dans les mitochondries uniquement", "À la surface de la membrane plasmique"], answer: 0, explain: "L'ADN ne quitte pas le noyau : c'est là qu'il est transcrit en ARN." },
      { q: "Quelle base de l'ARN remplace la thymine de l'ADN ?", choices: ["L'adénine", "La guanine", "L'uracile", "La cytosine"], answer: 2, explain: "L'ARN contient A, U, C, G. L'uracile s'associe à l'adénine." },
      { q: "Le brin transcrit d'un gène commence par TAC GGA. Quel est le début de l'ARN messager ?", choices: ["TAC GGA", "UAC GGA", "ATG CCT", "AUG CCU"], answer: 3, explain: "L'ARNm est complémentaire du brin transcrit : T donne A, A donne U, C donne G, G donne C. On obtient AUG CCU." },
      { q: "Qu'est-ce qu'un codon ?", choices: ["Un acide aminé de la protéine", "Un triplet de nucléotides de l'ARN messager", "Une paire de bases de l'ADN", "L'enzyme qui réalise la traduction"], answer: 1, explain: "Le message est lu trois nucléotides à la fois : chaque triplet de l'ARNm est un codon." },
      { q: "On dit que le code génétique est redondant. Cela signifie que :", choices: ["un codon peut désigner plusieurs acides aminés", "le code est le même chez tous les êtres vivants", "plusieurs codons peuvent désigner le même acide aminé", "le même gène est présent en plusieurs exemplaires"], answer: 2, explain: "Il y a 61 codons pour 20 acides aminés : la plupart des acides aminés sont désignés par plusieurs codons. Un codon ne désigne en revanche qu'un seul acide aminé." },
      { q: "Quelle structure de la cellule assemble les acides aminés pendant la traduction ?", choices: ["L'ARN polymérase", "Le ribosome", "Le noyau", "Le chromosome"], answer: 1, explain: "Le ribosome se déplace le long de l'ARNm et relie les acides aminés entre eux. L'ARN polymérase, elle, réalise la transcription." },
      { type: "input", q: "La partie codante d'un ARN messager compte 450 nucléotides, du codon AUG au codon stop inclus. Combien d'acides aminés compte la chaîne fabriquée ?", answer: 149, tolerance: 0, explain: "450 / 3 = 150 codons. Le codon stop ne désigne aucun acide aminé : 150 - 1 = 149 acides aminés (méthionine initiale comprise)." },
      { q: "Chez un malade drépanocytaire, les globules rouges prennent une forme de faucille. À quelle échelle du phénotype cette observation correspond-elle ?", choices: ["Au génotype", "À l'échelle moléculaire", "À l'échelle de l'organisme", "À l'échelle cellulaire"], answer: 3, explain: "La forme des globules rouges est un caractère de la cellule. L'échelle moléculaire est celle de l'hémoglobine S, l'échelle de l'organisme celle de l'anémie et des douleurs." },
    ],
    flashcards: [
      { q: "Transcription", a: "Synthèse d'un ARN messager par l'ARN polymérase, par complémentarité avec le brin transcrit d'un gène. Elle a lieu dans le noyau." },
      { q: "Traduction", a: "Assemblage des acides aminés par les ribosomes, dans le cytoplasme, selon la suite des codons de l'ARNm (initiation sur AUG, élongation, terminaison sur un codon stop)." },
      { q: "Codon", a: "Triplet de nucléotides de l'ARNm. 61 codons désignent un acide aminé, 3 sont des codons stop (UAA, UAG, UGA)." },
      { q: "Trois propriétés du code génétique", a: "Redondant (plusieurs codons pour un acide aminé), univoque (un codon, un seul acide aminé), universel (commun à presque tous les êtres vivants)." },
      { q: "Génotype / phénotype", a: "Génotype : allèles possédés par l'individu. Phénotype : caractères observables, aux échelles moléculaire, cellulaire et macroscopique." },
      { q: "Différences entre ADN et ARNm", a: "ARNm : un seul brin, ribose, uracile à la place de la thymine, molécule courte et à durée de vie brève, qui passe du noyau au cytoplasme." },
    ],
    exercises: [
      {
        title: "De l'allèle à la protéine : la bêta-globine",
        statement: String.raw`Voici le début du **brin non transcrit** de deux allèles du gène de la bêta-globine.

Allèle HbA : ATG GTG CAT CTG ACT CCT GAG GAG AAG

Allèle HbS : ATG GTG CAT CTG ACT CCT GTG GAG AAG

Extrait du code génétique :

| Codon | AUG | GUG | CAU | CUG | ACU | CCU | GAG | AAG |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Acide aminé | Met | Val | His | Leu | Thr | Pro | Glu | Lys |

1. Écris le brin transcrit puis l'ARN messager de l'allèle HbA.
2. Donne la séquence d'acides aminés correspondant à chaque allèle.
3. Compare les deux allèles et les deux protéines. Nomme le type de mutation.
4. Explique comment cette différence conduit au phénotype drépanocytaire.`,
        solution: String.raw`**1. Allèle HbA.**

Le brin transcrit est complémentaire du brin non transcrit :

TAC CAC GTA GAC TGA GGA CTC CTC TTC

L'ARNm est complémentaire du brin transcrit (avec U à la place de T). Il a donc la séquence du brin non transcrit, en remplaçant T par U :

AUG GUG CAU CUG ACU CCU GAG GAG AAG

**2. Séquences d'acides aminés.**

- HbA : Met - Val - His - Leu - Thr - Pro - **Glu** - Glu - Lys
- HbS : l'ARNm est AUG GUG CAU CUG ACU CCU **GUG** GAG AAG, soit Met - Val - His - Leu - Thr - Pro - **Val** - Glu - Lys

**3. Comparaison.** Les deux allèles ne diffèrent que par un nucléotide : dans le 7e triplet, le A de GAG est remplacé par un T (GTG). C'est une **substitution**. Elle change le codon GAG (acide glutamique) en GUG (valine) : un seul acide aminé de la protéine est modifié. C'est une mutation **faux-sens**.

**4. Du génotype au phénotype.** Le remplacement de l'acide glutamique par la valine modifie les propriétés de l'hémoglobine (phénotype moléculaire) : quand le dioxygène est peu abondant, les molécules d'hémoglobine S se collent les unes aux autres et forment de longues fibres rigides. Ces fibres déforment les globules rouges en faucille (phénotype cellulaire). Ces globules rouges rigides bouchent les petits vaisseaux et sont détruits plus vite, d'où des douleurs et une anémie (phénotype macroscopique). Une modification d'un seul nucléotide suffit donc à modifier le phénotype à toutes les échelles.`,
      },
      {
        title: "Une expérience historique sur le rôle de l'ARN",
        statement: String.raw`On cultive des cellules pendant quelques minutes en présence d'uracile radioactif, puis on les replace dans un milieu normal. On localise ensuite la radioactivité dans les cellules.

| Temps après le marquage | Radioactivité dans le noyau | Radioactivité dans le cytoplasme |
| --- | --- | --- |
| 15 minutes | forte | nulle |
| 90 minutes | faible | forte |

Par ailleurs, si l'on retire le noyau d'une cellule, la synthèse de protéines continue quelques heures puis s'arrête.

1. Pourquoi a-t-on choisi l'uracile radioactif ?
2. Interprète les résultats du tableau.
3. Explique l'arrêt de la synthèse des protéines dans la cellule sans noyau.`,
        solution: String.raw`**1.** L'uracile est une base présente uniquement dans l'ARN (l'ADN contient de la thymine à la place). L'uracile radioactif permet donc de marquer spécifiquement les molécules d'ARN fabriquées pendant le marquage et de les suivre.

**2.** Après 15 minutes, la radioactivité est seulement dans le noyau : l'ARN est donc **fabriqué dans le noyau**, là où se trouve l'ADN. C'est la transcription. Après 90 minutes, la radioactivité est surtout dans le cytoplasme : l'ARN fabriqué dans le noyau **a migré vers le cytoplasme**. L'ARN se comporte donc comme un messager qui transporte l'information de l'ADN (noyau) vers le lieu de synthèse des protéines (cytoplasme).

**3.** Sans noyau, il n'y a plus d'ADN, donc plus de transcription : aucun nouvel ARNm n'est produit. Les ARNm déjà présents dans le cytoplasme continuent d'être traduits par les ribosomes, ce qui explique que la synthèse de protéines se poursuive quelques heures. Mais l'ARNm a une durée de vie courte : une fois ces molécules dégradées, la traduction s'arrête faute de message.`,
      },
    ],
  },
  // ───────────────────────────── 4 ─────────────────────────────
  {
    id: "meiose-fecondation-brassage",
    part: P1,
    title: "Méiose, fécondation et brassage génétique",
    summary: "Montrer comment la méiose et la fécondation maintiennent le nombre de chromosomes de l'espèce tout en créant des individus génétiquement uniques.",
    minutes: 45,
    objectives: [
      "Situer méiose et fécondation dans le cycle de développement d'un organisme diploïde",
      "Décrire les deux divisions de la méiose et l'évolution de la quantité d'ADN",
      "Expliquer les brassages interchromosomique et intrachromosomique",
      "Interpréter les résultats d'un croisement test (gènes indépendants ou liés)",
      "Expliquer l'origine d'une anomalie du caryotype comme la trisomie 21",
    ],
    lesson: String.raw`## 1. Le cycle de développement d'un organisme diploïde

Une cellule **diploïde** possède ses chromosomes par paires : on note **2n**. Chez l'humain, 2n = 46. Les deux chromosomes d'une paire sont des **chromosomes homologues** : ils portent les mêmes gènes aux mêmes emplacements, mais pas forcément les mêmes allèles. L'un vient du père, l'autre de la mère.

Une cellule **haploïde** possède un seul chromosome de chaque paire : on note **n**. Chez l'humain, n = 23. Les **gamètes** (spermatozoïdes et ovules) sont haploïdes.

Le cycle de développement alterne deux phases :

- la **méiose** fait passer de 2n à n : elle produit les gamètes ;
- la **fécondation** fait passer de n à 2n : l'union de deux gamètes donne la **cellule-œuf** (ou zygote), qui se multiplie ensuite par mitoses.

Ces deux mécanismes se compensent : le **caryotype reste stable** de génération en génération.

## 2. La méiose

La méiose est une suite de **deux divisions** précédée d'**une seule réplication** de l'ADN. Une cellule diploïde donne **quatre cellules haploïdes**.

### Première division : séparation des chromosomes homologues

| Phase | Ce qui se passe |
| --- | --- |
| Prophase 1 | Les chromosomes à deux chromatides se condensent. Les homologues se rapprochent et **s'apparient** par paires. Leurs chromatides s'entrecroisent. |
| Métaphase 1 | Les **paires** d'homologues se placent de part et d'autre du plan équatorial. |
| Anaphase 1 | Les deux homologues de chaque paire **se séparent** et migrent vers des pôles opposés. Les chromatides restent attachées. |
| Télophase 1 | Deux cellules à **n chromosomes à deux chromatides**. |

Cette division est dite **réductionnelle** : le nombre de chromosomes est divisé par deux.

### Deuxième division : séparation des chromatides

Elle ressemble à une mitose, mais sans réplication préalable. En anaphase 2, les deux chromatides de chaque chromosome se séparent. On obtient quatre cellules à **n chromosomes à une chromatide**.

### Quantité d'ADN

Si Q est la quantité d'ADN d'une cellule haploïde : la cellule mère passe de 2Q à 4Q pendant la réplication, puis 2Q après la première division, puis Q après la seconde.

| | Mitose | Méiose |
| --- | --- | --- |
| Nombre de divisions | 1 | 2 |
| Cellules obtenues | 2 cellules diploïdes | 4 cellules haploïdes |
| Information génétique | identique à la cellule mère | différente d'une cellule à l'autre |
| Rôle | croissance, renouvellement | formation des gamètes |

## 3. Le brassage génétique pendant la méiose

### Le brassage interchromosomique

En métaphase 1, chaque paire d'homologues se place **au hasard** et **indépendamment des autres paires**. En anaphase 1, le chromosome d'origine paternelle part donc d'un côté ou de l'autre, sans lien avec ce qui se passe pour les autres paires.

Exemple avec deux gènes situés sur deux paires différentes, chez un individu de génotype (A//a ; B//b). Deux dispositions sont possibles et aussi probables l'une que l'autre. On obtient **quatre types de gamètes en proportions égales** : (A ; B), (a ; b), (A ; b), (a ; B), soit 25 % chacun.

Avec n paires de chromosomes, le nombre de combinaisons possibles est $2^n$. Chez l'humain : $2^{23}$, soit environ 8,4 millions de gamètes différents par individu.

### Le brassage intrachromosomique

En prophase 1, les chromatides des deux homologues appariés peuvent se chevaucher et **échanger des portions** : c'est un **crossing-over** (ou enjambement). Si les deux homologues ne portaient pas les mêmes allèles, on obtient des chromatides dites **recombinées**, qui portent de nouvelles associations d'allèles.

Ce brassage concerne des gènes situés **sur le même chromosome** (gènes liés). Un crossing-over entre deux gènes donnés n'a pas lieu à chaque méiose : les gamètes recombinés sont donc **moins nombreux** que les gamètes de type parental.

Le brassage intrachromosomique s'ajoute au brassage interchromosomique : le nombre de gamètes différents devient pratiquement infini.

> Schéma à savoir refaire : une paire d'homologues à deux chromatides, l'un portant A et B, l'autre a et b. Tu croises une chromatide de chacun entre les deux gènes. Résultat après échange : quatre chromatides AB, Ab, aB, ab.

## 4. La fécondation amplifie le brassage

À la fécondation, un spermatozoïde parmi des millions rencontre **au hasard** un ovule. Pour un couple humain, sans même compter les crossing-over, il y a $2^{23} \times 2^{23}$, soit environ 70 000 milliards de cellules-œufs possibles. Chaque enfant est donc **génétiquement unique** (sauf les vrais jumeaux, issus de la même cellule-œuf).

## 5. Analyser un croisement test

Pour connaître les gamètes produits par un individu hétérozygote pour deux gènes, on le croise avec un individu **double homozygote récessif**. Ce dernier ne fournit que des allèles récessifs : le phénotype de chaque descendant révèle directement le gamète reçu de l'hétérozygote.

| Résultat du croisement test | Interprétation |
| --- | --- |
| 4 phénotypes en proportions égales (25 % chacun) | gènes **indépendants**, portés par deux paires de chromosomes différentes : brassage interchromosomique |
| 2 phénotypes parentaux majoritaires et 2 phénotypes recombinés minoritaires | gènes **liés**, portés par le même chromosome : brassage intrachromosomique par crossing-over |

## 6. Les anomalies de la méiose

### Anomalies du nombre de chromosomes

Parfois, deux homologues ne se séparent pas en anaphase 1, ou deux chromatides ne se séparent pas en anaphase 2 : c'est une **non-disjonction**. Certains gamètes ont alors un chromosome en trop (n + 1), d'autres un chromosome en moins (n - 1).

Après fécondation par un gamète normal :

- gamète à 24 chromosomes + gamète à 23 : cellule-œuf à 47 chromosomes, c'est une **trisomie**. La plus fréquente est la **trisomie 21** (trois chromosomes 21) ;
- gamète à 22 chromosomes + gamète à 23 : cellule-œuf à 45 chromosomes, c'est une **monosomie**.

La plupart de ces anomalies ne sont pas viables et entraînent une fausse couche précoce.

### Crossing-over inégal

Il arrive que les deux homologues s'apparient avec un léger décalage. Après l'échange, une chromatide porte un gène **en double** et l'autre l'a perdu. Les deux copies du gène peuvent ensuite évoluer séparément par mutations : c'est l'origine des **familles de gènes** (par exemple les gènes des différentes globines). Une anomalie de la méiose peut donc aussi être une source de diversité.`,
    keyPoints: [
      "La méiose (une réplication, deux divisions) donne 4 cellules haploïdes à partir d'une cellule diploïde.",
      "La première division sépare les chromosomes homologues, la seconde sépare les chromatides.",
      "Brassage interchromosomique : répartition au hasard des homologues en anaphase 1 ($2^{23}$ combinaisons chez l'humain).",
      "Brassage intrachromosomique : échanges de portions de chromatides entre homologues (crossing-over) en prophase 1.",
      "La fécondation réunit au hasard deux gamètes et rétablit la diploïdie : le caryotype est stable, chaque individu est unique.",
      "Une non-disjonction en méiose produit des gamètes anormaux à l'origine de trisomies ou de monosomies.",
    ],
    pitfalls: [
      "Confondre séparation des homologues (anaphase 1) et séparation des chromatides (anaphase 2).",
      "Placer le crossing-over en métaphase : il a lieu en prophase 1, quand les homologues sont appariés.",
      "Croire qu'il y a une réplication entre les deux divisions de la méiose.",
      "Conclure à des gènes indépendants dès qu'il y a 4 phénotypes : il faut regarder les proportions (égales ou non).",
    ],
    sources: [S.animMeiose, S.animInter, S.animIntra, S.progT],
    quiz: [
      { q: "Que produit la méiose à partir d'une cellule diploïde ?", choices: ["Deux cellules diploïdes identiques", "Deux cellules haploïdes", "Quatre cellules diploïdes", "Quatre cellules haploïdes"], answer: 3, explain: "La méiose comporte deux divisions successives après une seule réplication : elle donne quatre cellules à n chromosomes." },
      { q: "Combien de chromosomes contient un spermatozoïde humain normal ?", choices: ["46", "23", "22", "92"], answer: 1, explain: "Les gamètes sont haploïdes : n = 23 chromosomes (22 autosomes et un chromosome sexuel)." },
      { q: "À quel moment de la méiose les chromosomes homologues se séparent-ils ?", choices: ["En anaphase 1", "En prophase 1", "En anaphase 2", "En télophase 2"], answer: 0, explain: "L'anaphase de la première division sépare les deux homologues de chaque paire. L'anaphase 2 sépare les chromatides." },
      { q: "Quand les crossing-over se produisent-ils ?", choices: ["En métaphase 1", "En anaphase 2", "En prophase 1", "Pendant la fécondation"], answer: 2, explain: "Les échanges de portions de chromatides ont lieu en prophase 1, lorsque les chromosomes homologues sont appariés." },
      { type: "input", q: "Une espèce possède 2n = 8 chromosomes. En ne tenant compte que du brassage interchromosomique, combien de gamètes génétiquement différents un individu peut-il produire ?", answer: 16, tolerance: 0, explain: "Il y a n = 4 paires de chromosomes, donc 2 × 2 × 2 × 2 = 16 combinaisons possibles." },
      { q: "Le brassage intrachromosomique permet :", choices: ["de séparer au hasard les paires de chromosomes", "de créer de nouvelles associations d'allèles sur un même chromosome", "de doubler la quantité d'ADN avant la méiose", "de créer de nouveaux allèles par mutation"], answer: 1, explain: "Le crossing-over échange des portions entre chromatides homologues : il réassocie des allèles existants pour des gènes liés, sans créer de nouvel allèle." },
      { q: "Un croisement test donne 4 phénotypes dans les proportions 25 %, 25 %, 25 %, 25 %. Que peut-on en déduire ?", choices: ["Les deux gènes sont sur le même chromosome", "Il n'y a eu aucun brassage", "Un seul gène est en jeu", "Les deux gènes sont sur deux paires de chromosomes différentes"], answer: 3, explain: "Quatre types de gamètes en proportions égales signent un brassage interchromosomique : les gènes sont indépendants." },
      { q: "Quelle est l'origine la plus fréquente d'une trisomie 21 ?", choices: ["Une non-séparation des chromosomes 21 lors de la méiose chez l'un des parents", "Une mutation ponctuelle d'un gène du chromosome 21", "La fécondation d'un ovule par deux spermatozoïdes", "Un crossing-over entre les chromosomes 21"], answer: 0, explain: "Une non-disjonction donne un gamète à deux chromosomes 21. Après fécondation par un gamète normal, la cellule-œuf en possède trois." },
    ],
    flashcards: [
      { q: "Diploïde / haploïde", a: "Diploïde (2n) : chromosomes par paires d'homologues (46 chez l'humain). Haploïde (n) : un seul chromosome de chaque paire (23 dans les gamètes)." },
      { q: "Méiose", a: "Deux divisions successives précédées d'une seule réplication : une cellule diploïde donne quatre cellules haploïdes génétiquement différentes." },
      { q: "Brassage interchromosomique", a: "Répartition aléatoire et indépendante des chromosomes homologues de chaque paire en anaphase 1. Pour deux gènes indépendants : 4 types de gamètes équiprobables." },
      { q: "Crossing-over", a: "Échange de portions de chromatides entre chromosomes homologues appariés, en prophase 1. Il produit des chromatides recombinées (brassage intrachromosomique)." },
      { q: "Croisement test", a: "Croisement d'un individu à tester avec un homozygote récessif : les phénotypes des descendants révèlent les gamètes produits par l'individu testé et leurs proportions." },
      { q: "Non-disjonction", a: "Non-séparation de deux homologues (anaphase 1) ou de deux chromatides (anaphase 2). Elle donne des gamètes à n + 1 ou n - 1 chromosomes, à l'origine de trisomies et de monosomies." },
    ],
    exercises: [
      {
        title: "Deux gènes chez la drosophile",
        statement: String.raw`Chez la drosophile, on étudie deux caractères :

- la couleur du corps : allèle **g+** (corps gris, dominant) et allèle **g** (corps noir, récessif) ;
- la longueur des ailes : allèle **l+** (ailes longues, dominant) et allèle **l** (ailes vestigiales, récessif).

On croise une lignée pure à corps gris et ailes longues avec une lignée pure à corps noir et ailes vestigiales. Tous les individus F1 ont le corps gris et les ailes longues.

On croise ensuite des femelles F1 avec des mâles à corps noir et ailes vestigiales. On obtient :

| Phénotype | Corps gris, ailes longues | Corps noir, ailes vestigiales | Corps gris, ailes vestigiales | Corps noir, ailes longues |
| --- | --- | --- | --- | --- |
| Nombre | 822 | 808 | 186 | 184 |

1. Comment appelle-t-on le second croisement ? Quel est son intérêt ?
2. Calcule le pourcentage de chaque phénotype.
3. Les deux gènes sont-ils indépendants ou liés ? Justifie.
4. Explique, par le comportement des chromosomes en méiose, l'apparition des phénotypes minoritaires.`,
        solution: String.raw`**1.** C'est un **croisement test** : un individu F1 hétérozygote pour les deux gènes est croisé avec un double homozygote récessif. Le mâle ne produit que des gamètes portant g et l. Le phénotype de chaque descendant indique donc directement les allèles apportés par le gamète de la femelle F1 : les proportions des phénotypes sont celles des gamètes de la F1.

**2.** Total : 822 + 808 + 186 + 184 = 2000.

| Phénotype | Gris, longues | Noir, vestigiales | Gris, vestigiales | Noir, longues |
| --- | --- | --- | --- | --- |
| Pourcentage | 41,1 % | 40,4 % | 9,3 % | 9,2 % |

**3.** Si les gènes étaient indépendants, le brassage interchromosomique donnerait quatre types de gamètes équiprobables, donc 25 % de chaque phénotype. Ce n'est pas le cas : les deux phénotypes **parentaux** (gris et longues, noir et vestigiales) sont très majoritaires (81,5 % au total) et les deux phénotypes **recombinés** sont minoritaires (18,5 %). Les deux gènes sont donc **liés** : ils sont portés par la même paire de chromosomes.

**4.** La femelle F1 a pour génotype (g+ l+ // g l) : un chromosome porte g+ et l+, son homologue porte g et l.

- Dans la plupart des méioses, il n'y a pas d'échange entre les deux gènes : les gamètes sont de type parental, (g+ l+) ou (g l).
- Dans certaines méioses, en prophase 1, un **crossing-over** se produit entre les deux gènes : deux chromatides homologues échangent une portion. On obtient des chromatides recombinées (g+ l) et (g l+), donc des gamètes recombinés.

Fécondés par un gamète (g l) du mâle, ces gamètes recombinés donnent les individus à corps gris et ailes vestigiales (g+ l // g l) et à corps noir et ailes longues (g l+ // g l). Comme le crossing-over entre ces deux gènes ne se produit pas à chaque méiose, ces phénotypes sont minoritaires. C'est le **brassage intrachromosomique**.`,
      },
      {
        title: "Question de synthèse : l'origine d'une trisomie 21",
        statement: String.raw`Le caryotype d'un enfant montre 47 chromosomes, dont trois chromosomes 21. Ses parents ont un caryotype normal.

Explique, en t'appuyant sur une description de schémas, comment une anomalie de la méiose chez l'un des parents peut conduire à ce caryotype. Tu ne considéreras que la paire de chromosomes 21.`,
        solution: String.raw`**Rappel du déroulement normal.** Lors de la méiose, la cellule mère possède deux chromosomes 21 à deux chromatides. En anaphase 1, les deux homologues se séparent. En anaphase 2, les chromatides se séparent. Chaque gamète reçoit **un seul** chromosome 21. Après fécondation, la cellule-œuf en possède deux.

**Première possibilité : anomalie en première division.**
Schéma à décrire : en anaphase 1, les deux chromosomes 21 migrent **vers le même pôle** au lieu de se séparer. À l'issue de la première division, une cellule contient deux chromosomes 21 et l'autre aucun. La seconde division se déroule normalement. Résultat : deux gamètes avec **deux chromosomes 21** et deux gamètes **sans chromosome 21**.

**Deuxième possibilité : anomalie en seconde division.**
Schéma à décrire : la première division est normale. En anaphase 2, dans l'une des deux cellules, les deux chromatides du chromosome 21 ne se séparent pas et partent vers le même pôle. Résultat : un gamète avec deux chromosomes 21, un gamète sans chromosome 21 et deux gamètes normaux.

**Fécondation.** Un gamète anormal portant deux chromosomes 21 (soit 24 chromosomes au total) s'unit à un gamète normal de l'autre parent (23 chromosomes, dont un 21). La cellule-œuf possède 47 chromosomes, dont **trois chromosomes 21**. Toutes les cellules de l'enfant, issues de cette cellule-œuf par mitoses, portent la même anomalie.

**Conclusion.** La trisomie 21 résulte d'une non-disjonction lors de la méiose. Elle n'est pas due à une anomalie des gènes des parents : leur caryotype est normal, c'est la répartition des chromosomes pendant la formation d'un gamète qui a été perturbée.`,
      },
    ],
  },
  // ───────────────────────────── 5 ─────────────────────────────
  {
    id: "genetique-humaine",
    part: P1,
    title: "Génétique humaine : transmission des caractères",
    summary: "Analyser un arbre généalogique, déterminer le mode de transmission d'un caractère et calculer un risque à l'aide d'un échiquier de croisement.",
    minutes: 45,
    objectives: [
      "Utiliser le vocabulaire : allèle dominant ou récessif, homozygote, hétérozygote, génotype, phénotype",
      "Construire un échiquier de croisement et en tirer des probabilités",
      "Déterminer si un allèle est dominant ou récessif à partir d'un arbre généalogique",
      "Distinguer hérédité autosomique et hérédité liée au chromosome X",
      "Calculer le risque pour un couple d'avoir un enfant atteint",
    ],
    lesson: String.raw`## 1. Le vocabulaire indispensable

Chaque cellule du corps possède deux exemplaires de chaque chromosome, donc **deux allèles de chaque gène** : un reçu du père, un reçu de la mère.

- **Homozygote** : les deux allèles sont identiques.
- **Hétérozygote** : les deux allèles sont différents.
- Allèle **dominant** : il s'exprime dans le phénotype même s'il n'est présent qu'en un exemplaire.
- Allèle **récessif** : il ne s'exprime que s'il est présent en deux exemplaires (à l'état homozygote).

**Notation.** On écrit le génotype entre parenthèses avec une double barre qui représente la paire de chromosomes, par exemple (A//a). On écrit le phénotype entre crochets, par exemple [A]. L'allèle dominant se note en général par une majuscule, l'allèle récessif par une minuscule.

| Génotype | Nom | Phénotype |
| --- | --- | --- |
| (A//A) | homozygote dominant | [A] |
| (A//a) | hétérozygote | [A] |
| (a//a) | homozygote récessif | [a] |

Un individu de phénotype [a] a forcément le génotype (a//a). Un individu de phénotype [A] peut être (A//A) ou (A//a) : c'est tout l'enjeu des exercices.

## 2. L'échiquier de croisement

À la méiose, les deux allèles d'un individu se séparent : chaque gamète n'en reçoit **qu'un**. Un hétérozygote (A//a) produit 50 % de gamètes (A) et 50 % de gamètes (a).

L'**échiquier de croisement** est un tableau qui croise les gamètes du père et ceux de la mère. Exemple : deux parents hétérozygotes (A//a).

| | Gamète (A), 1/2 | Gamète (a), 1/2 |
| --- | --- | --- |
| **Gamète (A), 1/2** | (A//A) [A], 1/4 | (A//a) [A], 1/4 |
| **Gamète (a), 1/2** | (A//a) [A], 1/4 | (a//a) [a], 1/4 |

Bilan : 3/4 des enfants sont [A] et **1/4 sont [a]**. Cette probabilité vaut pour **chaque naissance**, quel que soit le nombre d'enfants déjà nés.

## 3. L'hérédité autosomique

Le gène est porté par un **autosome** (un des chromosomes 1 à 22). Les garçons et les filles sont touchés de la même manière.

### Maladie autosomique récessive : la mucoviscidose

Le gène CFTR, sur le chromosome 7, code une protéine de la membrane des cellules. Chez les malades (m//m), la protéine ne fonctionne pas : le mucus des bronches et du tube digestif est trop épais. Les hétérozygotes (N//m) sont **porteurs sains** : ils ne sont pas malades mais peuvent transmettre l'allèle. En France, environ une personne sur 30 est hétérozygote.

Indices dans un arbre : des **parents sains ont un enfant malade** ; la maladie « saute » souvent des générations.

### Maladie autosomique dominante : la maladie de Huntington

Un seul allèle muté suffit pour être malade. Indices : **tout malade a au moins un parent malade** ; la maladie apparaît à chaque génération ; un malade hétérozygote a un risque de 1/2 de la transmettre à chaque enfant.

## 4. L'hérédité liée au sexe

Le gène est porté par le **chromosome X** et n'a pas d'équivalent sur le chromosome Y. La femme (XX) possède deux allèles du gène, l'homme (XY) **un seul**. Chez l'homme, l'allèle porté par l'unique X s'exprime toujours, qu'il soit dominant ou récessif.

Exemples de maladies récessives liées à l'X : l'**hémophilie** (défaut de coagulation du sang), le **daltonisme**, la **myopathie de Duchenne**.

Notation : on écrit l'allèle en exposant du X. Pour l'hémophilie, $X^H$ porte l'allèle normal et $X^h$ l'allèle muté.

| Génotype | Phénotype |
| --- | --- |
| ($X^H$//$X^H$) | femme saine |
| ($X^H$//$X^h$) | femme saine mais **conductrice** |
| ($X^h$//$X^h$) | femme malade (très rare) |
| ($X^H$//Y) | homme sain |
| ($X^h$//Y) | homme malade |

Règles de transmission à connaître :

- un père donne son X à **toutes ses filles** et son Y à **tous ses fils**. Un père ne transmet donc jamais à son fils une maladie liée à l'X ;
- un garçon reçoit toujours son X de **sa mère**.

Échiquier pour une femme conductrice et un homme sain :

| | Gamète ($X^H$) | Gamète (Y) |
| --- | --- | --- |
| **Gamète ($X^H$)** | fille saine | garçon sain |
| **Gamète ($X^h$)** | fille conductrice | garçon malade |

Un garçon sur deux est malade, aucune fille n'est malade, une fille sur deux est conductrice. Le risque global d'avoir un enfant malade est de 1/4.

Indices dans un arbre : la maladie touche **presque uniquement des garçons**, nés de mères saines.

## 5. Méthode pour analyser un arbre généalogique

Dans un arbre, les hommes sont représentés par des carrés, les femmes par des ronds, les individus atteints par un symbole noirci. Les générations sont numérotées en chiffres romains, les individus en chiffres arabes (exemple : II3).

**Étape 1 : dominant ou récessif ?** Cherche un couple de parents **sains** ayant un enfant **malade**. Si tu en trouves un, l'allèle responsable est **récessif** : les parents le possèdent sans l'exprimer. À l'inverse, si deux parents malades ont un enfant sain, l'allèle de la maladie est dominant.

**Étape 2 : autosome ou chromosome X ?** Fais une hypothèse et cherche une contradiction.

- Si une **fille malade** (maladie récessive) a un **père sain**, le gène ne peut pas être sur X : elle serait ($X^m$//$X^m$) et son père lui aurait donné un $X^m$, il serait donc malade. Le gène est sur un autosome.
- Si seuls des garçons sont touchés, les deux hypothèses restent souvent possibles. L'énoncé donne alors une information supplémentaire (par exemple : « le père ne possède pas l'allèle muté ») qui permet de trancher.

**Étape 3 : écrire les génotypes.** Commence par les individus dont le génotype est certain (les malades pour une maladie récessive), puis remonte vers les parents et redescends vers les enfants.

**Étape 4 : calculer le risque.** Multiplie les probabilités : probabilité que le père soit porteur × probabilité que la mère soit porteuse × probabilité que deux porteurs aient un enfant atteint.

## 6. Un calcul classique : le « 2/3 »

Un couple de parents hétérozygotes (N//m) a un enfant malade et un enfant sain. Quelle est la probabilité que l'enfant sain soit hétérozygote ?

Dans l'échiquier, les enfants **sains** correspondent à trois cases de même probabilité : (N//N), (N//m), (N//m). Deux sur trois sont hétérozygotes. La probabilité est donc **2/3** (et non 1/2, car on sait déjà que l'enfant n'est pas malade : on élimine la case (m//m)).

## 7. Autres cas

Il arrive que deux allèles s'expriment tous les deux chez l'hétérozygote : ils sont **codominants**. Exemple : les allèles A et B des groupes sanguins. Un individu (A//B) est de groupe [AB]. L'allèle O est récessif devant A et B.`,
    keyPoints: [
      "Un allèle récessif ne s'exprime qu'à l'état homozygote ; un allèle dominant s'exprime chez l'hétérozygote.",
      "Parents sains et enfant malade : l'allèle de la maladie est récessif et les deux parents (ou la mère si le gène est sur X) le portent.",
      "Deux hétérozygotes ont un risque de 1/4 à chaque naissance d'avoir un enfant homozygote récessif.",
      "Hérédité liée à l'X : l'homme n'a qu'un allèle ; un garçon reçoit son X de sa mère ; une femme conductrice transmet la maladie à un fils sur deux.",
      "Le frère ou la sœur sain d'un malade (maladie autosomique récessive) a une probabilité de 2/3 d'être hétérozygote.",
      "Un risque se calcule en multipliant les probabilités des événements successifs.",
    ],
    pitfalls: [
      "Confondre dominant avec « fréquent » : un allèle dominant peut être très rare dans la population.",
      "Écrire qu'un père transmet à son fils une maladie liée à l'X : il lui transmet son chromosome Y.",
      "Répondre 1/2 au lieu de 2/3 pour la probabilité qu'un enfant sain de parents hétérozygotes soit porteur.",
      "Croire que, si le premier enfant est malade, le risque diminue pour le suivant : il est le même à chaque naissance.",
    ],
    sources: [S.variation, S.animFecondation, S.uelGenetique, S.annales],
    quiz: [
      { q: "Un individu hétérozygote pour un gène possède :", choices: ["deux allèles identiques de ce gène", "deux allèles différents de ce gène", "un seul allèle de ce gène", "deux gènes différents"], answer: 1, explain: "Hétérozygote signifie que les deux allèles portés par les deux chromosomes homologues sont différents." },
      { q: "Un allèle récessif s'exprime dans le phénotype :", choices: ["dans tous les cas", "seulement chez les garçons", "seulement s'il est présent en deux exemplaires", "seulement chez l'hétérozygote"], answer: 2, explain: "Chez l'hétérozygote, l'allèle dominant masque l'allèle récessif. Ce dernier ne s'exprime qu'à l'état homozygote (ou chez l'homme s'il est porté par l'X)." },
      { q: "Dans un arbre généalogique, deux parents sains ont un enfant malade. Que peut-on affirmer ?", choices: ["L'allèle responsable de la maladie est récessif", "L'allèle responsable de la maladie est dominant", "Le gène est forcément porté par le chromosome X", "Il s'agit forcément d'une nouvelle mutation"], answer: 0, explain: "Les parents possèdent l'allèle (ils l'ont transmis) sans être malades : il est donc masqué chez eux, c'est un allèle récessif." },
      { type: "input", q: "Deux parents sont hétérozygotes pour la mucoviscidose (maladie autosomique récessive). Quelle est la probabilité, en pourcentage, que leur prochain enfant soit malade ?", answer: 25, tolerance: 0.01, unit: "%", explain: "Chaque parent transmet l'allèle muté avec une probabilité de 1/2. Probabilité que l'enfant en reçoive deux : 1/2 × 1/2 = 1/4, soit 25 %." },
      { q: "Une femme conductrice de l'hémophilie (récessive, liée à l'X) a des enfants avec un homme sain. Quelle affirmation est exacte ?", choices: ["Toutes leurs filles seront malades", "Tous leurs garçons seront malades", "Aucun de leurs enfants ne peut être malade", "Chaque garçon a une probabilité de 1/2 d'être malade"], answer: 3, explain: "Un garçon reçoit de sa mère soit l'X normal, soit l'X muté, avec une probabilité de 1/2. Les filles reçoivent l'X normal du père et ne sont pas malades." },
      { q: "Un homme atteint d'une maladie récessive liée à l'X peut-il la transmettre à son fils ?", choices: ["Oui, à tous ses fils", "Oui, à un fils sur deux", "Non, car il donne son chromosome Y à ses fils", "Non, car les hommes sont stériles pour ce gène"], answer: 2, explain: "Un père transmet son chromosome Y à ses fils et son chromosome X à ses filles, qui seront au moins conductrices." },
      { q: "Paul est sain. Sa sœur est atteinte de mucoviscidose et leurs parents sont sains. Quelle est la probabilité que Paul soit hétérozygote ?", choices: ["1/4", "1/2", "2/3", "3/4"], answer: 2, explain: "Les parents sont tous deux hétérozygotes. Parmi les trois cases « enfant sain » de l'échiquier, deux correspondent à un hétérozygote : 2/3." },
      { q: "Dans une famille, une fille est atteinte d'une maladie récessive alors que son père est sain. Le gène peut-il être porté par le chromosome X ?", choices: ["Non : le père lui aurait transmis un X muté et serait lui-même malade", "Oui, car la mère est forcément conductrice", "Oui, car les filles ont deux chromosomes X", "On ne peut pas savoir"], answer: 0, explain: "Si le gène était sur X, la fille malade aurait reçu un X muté de son père, qui n'a qu'un X et serait donc malade. Le gène est sur un autosome." },
    ],
    flashcards: [
      { q: "Homozygote / hétérozygote", a: "Homozygote : deux allèles identiques pour le gène. Hétérozygote : deux allèles différents." },
      { q: "Allèle dominant / allèle récessif", a: "Dominant : s'exprime même en un seul exemplaire. Récessif : ne s'exprime qu'en deux exemplaires (homozygote)." },
      { q: "Échiquier de croisement", a: "Tableau croisant les gamètes des deux parents (avec leurs probabilités) pour obtenir les génotypes possibles des enfants et leurs proportions." },
      { q: "Femme conductrice", a: "Femme hétérozygote pour une maladie récessive liée à l'X : elle est saine mais transmet l'allèle muté à un enfant sur deux. Un fils sur deux sera malade." },
      { q: "Comment reconnaître une maladie récessive dans un arbre ?", a: "Des parents sains ont un enfant malade. Les parents sont alors porteurs de l'allèle sans l'exprimer." },
      { q: "Autosome", a: "Chromosome non sexuel (paires 1 à 22). Une maladie autosomique touche autant les filles que les garçons." },
    ],
    exercises: [
      {
        title: "Analyse d'un arbre généalogique",
        statement: String.raw`La myopathie de Duchenne est une maladie qui provoque une dégénérescence des muscles. Voici la description de l'arbre généalogique d'une famille.

| Individu | Sexe | Phénotype | Parents |
| --- | --- | --- | --- |
| I1 | homme | sain | |
| I2 | femme | saine | |
| II1 | femme | saine | I1 et I2 |
| II2 | homme | **atteint** | I1 et I2 |
| II3 | femme | saine | I1 et I2 |
| II4 | homme | sain | conjoint de II3, extérieur à la famille |
| III1 | homme | **atteint** | II3 et II4 |
| III2 | femme | saine | II3 et II4 |

Une analyse génétique montre que l'homme II4 **ne possède pas** l'allèle responsable de la maladie.

1. L'allèle responsable de la maladie est-il dominant ou récessif ? Justifie.
2. Le gène est-il porté par un autosome ou par le chromosome X ? Justifie.
3. Écris les génotypes de I1, I2, II3, II4 et III1.
4. Quelle est la probabilité que III2 soit conductrice ?
5. II3 et II4 attendent un troisième enfant. Quelle est la probabilité qu'il soit atteint ?`,
        solution: String.raw`On note **M** l'allèle normal et **m** l'allèle responsable de la myopathie.

**1.** Les parents I1 et I2 sont sains et ont un fils atteint (II2). Ils possèdent donc l'allèle m sans l'exprimer (au moins l'un d'eux) : l'allèle de la maladie est **récessif**.

**2.** Hypothèse « gène porté par un autosome » : III1, malade, serait (m//m) et aurait reçu un allèle m de chacun de ses parents. Son père II4 serait donc (M//m). Or l'analyse montre que II4 ne possède pas l'allèle m. L'hypothèse est rejetée.

Hypothèse « gène porté par le chromosome X » : III1 serait ($X^m$//Y). Il a reçu Y de son père et $X^m$ de sa mère II3, qui serait conductrice. Le père n'a pas besoin de posséder l'allèle m. Cette hypothèse est cohérente avec toutes les données, et avec le fait que seuls des garçons sont atteints. Le gène est porté par le **chromosome X**.

**3. Génotypes.**

- I1, homme sain : ($X^M$//Y).
- I2, femme saine dont le fils II2 est malade : elle lui a transmis $X^m$, elle est conductrice ($X^M$//$X^m$).
- II3, femme saine dont le fils III1 est malade : conductrice ($X^M$//$X^m$).
- II4, homme sain : ($X^M$//Y).
- III1, homme atteint : ($X^m$//Y).

**4.** III2 a reçu $X^M$ de son père. De sa mère conductrice, elle a reçu $X^M$ ou $X^m$ avec la même probabilité. La probabilité qu'elle soit conductrice est **1/2**.

**5.** Échiquier du couple II3 et II4 :

| | ($X^M$) | (Y) |
| --- | --- | --- |
| **($X^M$)** | fille saine | garçon sain |
| **($X^m$)** | fille conductrice | garçon atteint |

Les quatre cases ont la même probabilité. Une seule correspond à un enfant atteint : la probabilité est **1/4** (soit 1/2 si l'on sait que c'est un garçon, et 0 si c'est une fille).`,
      },
      {
        title: "Calcul de risque pour la mucoviscidose",
        statement: String.raw`La mucoviscidose est une maladie autosomique récessive. Dans la population française, environ 1 personne sur 30 est hétérozygote.

Claire est saine. Ses parents sont sains, mais son frère est atteint de mucoviscidose. Son conjoint, Marc, est sain et n'a aucun cas connu dans sa famille.

1. Détermine le génotype des parents de Claire.
2. Calcule la probabilité que Claire soit hétérozygote.
3. Calcule le risque pour le couple d'avoir un enfant atteint.
4. Un test montre finalement que Marc est hétérozygote. Que devient ce risque ?`,
        solution: String.raw`On note **N** l'allèle normal (dominant) et **m** l'allèle muté (récessif).

**1.** Le frère de Claire est malade : son génotype est (m//m). Il a reçu un allèle m de chacun de ses parents. Les parents étant sains, ils possèdent aussi l'allèle N : ils sont tous les deux **hétérozygotes (N//m)**.

**2.** Échiquier des parents de Claire :

| | (N) | (m) |
| --- | --- | --- |
| **(N)** | (N//N) saine | (N//m) saine |
| **(m)** | (N//m) saine | (m//m) malade |

Claire est saine : on élimine la case (m//m). Il reste trois cases de même probabilité, dont deux hétérozygotes. La probabilité que Claire soit hétérozygote est **2/3**.

**3.** Pour que l'enfant soit atteint, il faut trois conditions :

- Claire est hétérozygote : probabilité 2/3 ;
- Marc est hétérozygote : sans antécédent familial, on prend la fréquence de la population, 1/30 ;
- deux parents hétérozygotes transmettent tous les deux l'allèle m : probabilité 1/4.

$$\frac{2}{3} \times \frac{1}{30} \times \frac{1}{4} = \frac{2}{360} = \frac{1}{180}$$

Le risque est de **1/180**, soit environ 0,56 %.

**4.** Si Marc est hétérozygote de façon certaine, sa probabilité passe de 1/30 à 1 :

$$\frac{2}{3} \times 1 \times \frac{1}{4} = \frac{1}{6}$$

Le risque devient **1/6**, soit environ 17 %. Un test génétique pour Claire permettrait de préciser encore : 1/4 si elle est hétérozygote, pratiquement 0 si elle ne l'est pas.`,
      },
    ],
  },
  // ───────────────────────────── 6 ─────────────────────────────
  {
    id: "enzymes",
    part: P1,
    title: "Les enzymes, catalyseurs du vivant",
    summary: "Expliquer comment les enzymes accélèrent les réactions de la cellule, pourquoi elles sont spécifiques et comment la température et le pH modifient leur activité.",
    minutes: 35,
    objectives: [
      "Définir une enzyme et énoncer ses propriétés de catalyseur",
      "Expliquer la double spécificité par la forme du site actif et le complexe enzyme-substrat",
      "Interpréter une courbe de vitesse en fonction de la concentration en substrat",
      "Expliquer l'effet de la température et du pH sur l'activité enzymatique",
      "Analyser un protocole expérimental avec ses témoins",
    ],
    lesson: String.raw`## 1. Qu'est-ce qu'une enzyme ?

Dans une cellule, des milliers de réactions chimiques se déroulent à 37 °C, très vite. Sans aide, elles seraient beaucoup trop lentes. Ce sont les **enzymes** qui les rendent possibles.

Une **enzyme** est une **protéine** qui joue le rôle de **catalyseur biologique**. Un catalyseur est une substance qui :

- **accélère** une réaction chimique (souvent plus d'un million de fois) ;
- se retrouve **intacte** à la fin de la réaction : elle n'est ni consommée ni modifiée, elle peut donc resservir ;
- agit à **très faible dose**.

Vocabulaire : la molécule transformée est le **substrat** (S), la molécule obtenue est le **produit** (P).

Exemple à connaître : l'**amylase** de la salive transforme l'**amidon** (grosse molécule formée de glucoses enchaînés) en **maltose** (petit sucre). C'est une **hydrolyse** : la molécule est coupée avec consommation d'eau. Sans enzyme, il faudrait faire bouillir l'amidon avec de l'acide pendant une heure. Avec l'amylase, quelques minutes à 37 °C suffisent.

Le nom d'une enzyme se termine en général par **-ase** : amylase, lactase, protéase, ADN polymérase.

### Deux tests pour suivre la réaction

| Réactif | Ce qu'il détecte | Résultat positif |
| --- | --- | --- |
| Eau iodée | l'amidon | coloration bleu-violet |
| Liqueur de Fehling (à chaud) | les sucres réducteurs (maltose, glucose) | précipité rouge brique |

Quand l'amylase agit, le test à l'eau iodée devient négatif (l'amidon disparaît) et le test à la liqueur de Fehling devient positif (le maltose apparaît).

## 2. La double spécificité des enzymes

### Spécificité de substrat

Une enzyme n'agit que sur **un substrat** précis (ou un petit groupe de molécules très proches). L'amylase hydrolyse l'amidon, mais pas les protéines ni le saccharose.

### Spécificité d'action

Une enzyme ne catalyse qu'**un seul type de réaction**. Une même molécule peut être transformée de façons différentes par des enzymes différentes. Par exemple, une enzyme peut ajouter un phosphate au glucose, une autre l'oxyder.

## 3. Le complexe enzyme-substrat

Cette spécificité s'explique par la **forme** de l'enzyme. La chaîne d'acides aminés est repliée dans l'espace et forme, à un endroit précis, une petite cavité : le **site actif**.

Le site actif a une forme **complémentaire** de celle du substrat, comme une serrure pour sa clé. Il comprend :

- des acides aminés qui **reconnaissent et fixent** le substrat (site de fixation) : ils expliquent la spécificité de substrat ;
- des acides aminés qui **réalisent la transformation** (site catalytique) : ils expliquent la spécificité d'action.

La catalyse se déroule en trois temps :

$$E + S \rightarrow ES \rightarrow E + P$$

1. Le substrat se fixe dans le site actif : il se forme un **complexe enzyme-substrat** (ES), qui ne dure qu'un instant.
2. Le substrat est transformé en produit.
3. Le produit se détache. L'enzyme, intacte, est prête pour une autre molécule de substrat.

> Schéma à savoir refaire : une grosse forme arrondie (l'enzyme) avec une encoche (le site actif). Une petite pièce de forme complémentaire (le substrat) vient s'y loger. Puis deux petits morceaux (les produits) s'en détachent, et l'enzyme a la même forme qu'au début.

## 4. La vitesse de la réaction et la saturation

On mesure la **vitesse initiale** de la réaction, c'est-à-dire la quantité de produit formée par unité de temps au tout début. On recommence avec des concentrations en substrat de plus en plus fortes, la quantité d'enzyme restant la même.

Résultat :

- aux faibles concentrations, la vitesse **augmente** avec la concentration en substrat : beaucoup d'enzymes sont libres, et plus il y a de substrat, plus les rencontres sont fréquentes ;
- aux fortes concentrations, la vitesse atteint un **plateau** : c'est la **vitesse maximale** (Vmax). Toutes les molécules d'enzyme sont occupées en permanence : l'enzyme est **saturée**. Ajouter du substrat ne change plus rien.

Ce plateau est une preuve de l'existence du complexe enzyme-substrat. Pour dépasser Vmax, il faut ajouter de l'enzyme : la vitesse maximale est proportionnelle à la quantité d'enzyme.

> Schéma à savoir refaire : en abscisse la concentration en substrat, en ordonnée la vitesse initiale. La courbe part de l'origine, monte vite, puis s'incurve et devient horizontale à Vmax.

## 5. L'influence de la température

| Température | Effet | Explication |
| --- | --- | --- |
| Basse (0 °C) | activité très faible ou nulle, **réversible** | les molécules bougent peu, les rencontres entre enzyme et substrat sont rares. L'enzyme n'est pas abîmée : elle est seulement **inactivée**. |
| Optimale (environ 37 °C pour les enzymes humaines) | activité maximale | agitation suffisante et forme de l'enzyme intacte |
| Élevée (au-delà de 50 à 60 °C) | activité nulle, **irréversible** | la chaleur détruit le repliement de la protéine : l'enzyme est **dénaturée**. Le site actif est déformé, le substrat ne peut plus s'y fixer. |

Application : le froid du réfrigérateur ralentit les enzymes des microbes et conserve les aliments. La cuisson les détruit définitivement.

## 6. L'influence du pH

Chaque enzyme possède un **pH optimal**. Quand on s'en éloigne, les charges électriques des acides aminés changent, la forme du site actif est modifiée et l'activité diminue. Aux pH extrêmes, l'enzyme est dénaturée.

| Enzyme | Lieu d'action | pH optimal |
| --- | --- | --- |
| Amylase salivaire | bouche | environ 7 |
| Pepsine | estomac (très acide) | environ 2 |
| Trypsine | intestin grêle | environ 8 |

Chaque enzyme est donc adaptée au milieu où elle travaille. L'amylase salivaire cesse d'agir quand les aliments arrivent dans l'estomac.

## 7. Structure dans l'espace et activité : le lien avec les gènes

L'activité d'une enzyme dépend de sa **forme dans l'espace**, qui dépend de sa **séquence d'acides aminés**, elle-même déterminée par un **gène**. Une mutation qui remplace un acide aminé du site actif peut rendre l'enzyme inactive. C'est le cas dans de nombreuses maladies génétiques : par exemple, dans l'albinisme, une enzyme nécessaire à la fabrication de la mélanine ne fonctionne pas.

## 8. Méthode : lire une expérience sur les enzymes

Dans un protocole, repère toujours :

- le **tube témoin** sans enzyme (il prouve que la réaction ne se fait pas seule) ;
- le **seul facteur** qui change d'un tube à l'autre (température, pH, substrat) ;
- les tests réalisés au début et à la fin.`,
    keyPoints: [
      "Une enzyme est une protéine qui accélère une réaction et se retrouve intacte à la fin.",
      "Double spécificité : un substrat précis, un seul type de réaction.",
      "Le substrat se fixe dans le site actif, de forme complémentaire : c'est le complexe enzyme-substrat.",
      "La vitesse initiale augmente avec la concentration en substrat puis atteint un plateau (Vmax) : l'enzyme est saturée.",
      "Froid : inactivation réversible. Chaleur : dénaturation irréversible. Chaque enzyme a une température et un pH optimaux.",
      "L'activité dépend de la forme dans l'espace, donc de la séquence d'acides aminés, donc du gène.",
    ],
    pitfalls: [
      "Dire que le froid « détruit » l'enzyme : il la rend inactive de façon réversible, seule la chaleur la dénature.",
      "Écrire que l'enzyme est consommée par la réaction : elle est intacte et réutilisable.",
      "Interpréter le plateau de vitesse comme un manque de substrat : c'est au contraire l'enzyme qui est saturée.",
      "Oublier de comparer au tube témoin sans enzyme.",
    ],
    sources: [S.enzymes, S.uelBiochimie, S.prog1],
    quiz: [
      { q: "Quelle est la nature chimique d'une enzyme ?", choices: ["Un glucide", "Un lipide", "Une protéine", "Un acide nucléique comme l'ADN"], answer: 2, explain: "Les enzymes sont des protéines : des chaînes d'acides aminés repliées dans l'espace." },
      { q: "Que devient l'enzyme à la fin de la réaction qu'elle catalyse ?", choices: ["Elle est intacte et peut agir à nouveau", "Elle est transformée en produit", "Elle est détruite", "Elle reste liée définitivement au produit"], answer: 0, explain: "Un catalyseur n'est pas consommé : après la libération du produit, l'enzyme retrouve son état initial." },
      { q: "Comment appelle-t-on la zone de l'enzyme où se fixe le substrat ?", choices: ["Le codon", "Le site actif", "Le noyau", "Le récepteur"], answer: 1, explain: "Le site actif est une cavité de forme complémentaire à celle du substrat, où a lieu la transformation." },
      { q: "L'amylase hydrolyse l'amidon mais pas les protéines. Quelle propriété cela illustre-t-il ?", choices: ["La dénaturation", "La saturation", "La spécificité d'action", "La spécificité de substrat"], answer: 3, explain: "L'enzyme ne reconnaît qu'un substrat dont la forme est complémentaire de son site actif : c'est la spécificité de substrat." },
      { type: "input", q: "Une enzyme forme 12 µmol de produit en 4 minutes, à vitesse constante. Quelle est la vitesse de la réaction en µmol par minute ?", answer: 3, tolerance: 0.01, unit: "µmol/min", explain: "Vitesse = quantité de produit / durée = 12 / 4 = 3 µmol par minute." },
      { q: "Quand on augmente la concentration en substrat, la vitesse initiale finit par atteindre un plateau. Pourquoi ?", choices: ["Il n'y a plus assez de substrat", "L'enzyme est dénaturée par le substrat", "Toutes les molécules d'enzyme sont occupées en permanence", "Le produit détruit l'enzyme"], answer: 2, explain: "À forte concentration en substrat, tous les sites actifs sont occupés : l'enzyme est saturée et travaille à sa vitesse maximale." },
      { q: "Un tube contenant de l'amylase est porté 10 minutes à 100 °C, puis refroidi à 37 °C. On ajoute de l'amidon. Que se passe-t-il ?", choices: ["L'amidon est hydrolysé normalement", "L'amidon est hydrolysé plus vite", "L'amidon est hydrolysé après un temps d'attente", "L'amidon n'est pas hydrolysé"], answer: 3, explain: "À 100 °C, l'enzyme est dénaturée : son repliement est détruit de façon irréversible. Elle reste inactive même après retour à 37 °C." },
      { q: "Un tube contenant de l'amylase est placé 10 minutes à 0 °C, puis réchauffé à 37 °C en présence d'amidon. Que se passe-t-il ?", choices: ["L'amidon n'est pas hydrolysé car l'enzyme a été détruite", "L'amidon est hydrolysé car le froid n'a fait qu'inactiver l'enzyme", "L'amidon se transforme en protéine", "L'amidon est hydrolysé uniquement si on ajoute de l'acide"], answer: 1, explain: "Le froid ralentit l'agitation des molécules sans modifier la forme de l'enzyme : l'inactivation est réversible." },
    ],
    flashcards: [
      { q: "Enzyme", a: "Protéine qui catalyse une réaction biologique : elle l'accélère fortement, agit à faible dose et se retrouve intacte en fin de réaction." },
      { q: "Site actif", a: "Zone de l'enzyme de forme complémentaire au substrat. Il comprend un site de fixation (reconnaissance) et un site catalytique (transformation)." },
      { q: "Double spécificité", a: "Spécificité de substrat (l'enzyme n'agit que sur un substrat) et spécificité d'action (elle ne catalyse qu'un type de réaction)." },
      { q: "Complexe enzyme-substrat", a: "Association temporaire de l'enzyme et de son substrat au niveau du site actif : E + S → ES → E + P." },
      { q: "Dénaturation", a: "Perte irréversible de la forme dans l'espace d'une protéine (chaleur, pH extrême). Le site actif est déformé, l'enzyme devient inactive." },
      { q: "Vitesse maximale (Vmax)", a: "Vitesse atteinte quand toutes les molécules d'enzyme sont saturées en substrat. Elle dépend de la quantité d'enzyme." },
    ],
    exercises: [
      {
        title: "Conditions d'action de l'amylase",
        statement: String.raw`On prépare six tubes contenant chacun 5 mL d'empois d'amidon. Après 15 minutes, on réalise deux tests sur chaque tube.

| Tube | Contenu ajouté | Température | pH | Eau iodée | Liqueur de Fehling |
| --- | --- | --- | --- | --- | --- |
| 1 | eau | 37 °C | 7 | bleu-violet | négatif |
| 2 | amylase | 37 °C | 7 | jaune (négatif) | rouge brique |
| 3 | amylase | 0 °C | 7 | bleu-violet | négatif |
| 4 | amylase bouillie | 37 °C | 7 | bleu-violet | négatif |
| 5 | amylase | 37 °C | 2 | bleu-violet | négatif |
| 6 | pepsine (protéase de l'estomac) | 37 °C | 2 | bleu-violet | négatif |

À la fin, le tube 3 est placé à 37 °C : après 15 minutes, le test à l'eau iodée est négatif.

1. Quel est le rôle du tube 1 ?
2. Que montre la comparaison des tubes 1 et 2 ?
3. Compare les effets du froid (tube 3) et de l'ébullition (tube 4). Explique.
4. Que montrent les tubes 5 et 6 ?`,
        solution: String.raw`**1.** Le tube 1 est le **témoin** sans enzyme. L'amidon y est toujours présent (eau iodée bleu-violet) et aucun sucre réducteur n'apparaît : en 15 minutes à 37 °C, l'amidon ne s'hydrolyse pas spontanément.

**2.** Dans le tube 2, l'amidon a disparu (eau iodée négative) et un sucre réducteur est apparu (Fehling positif). La seule différence avec le tube 1 est la présence d'amylase : **l'amylase catalyse l'hydrolyse de l'amidon** en sucre réducteur (maltose), à 37 °C et à pH 7.

**3.**

- Tube 3 (0 °C) : l'amidon n'est pas hydrolysé, l'enzyme est inactive. Mais une fois replacé à 37 °C, l'amidon est hydrolysé : l'enzyme retrouve son activité. Le froid provoque une **inactivation réversible**. À basse température, l'agitation des molécules est faible, les rencontres entre l'enzyme et le substrat sont rares, mais la forme de l'enzyme n'est pas modifiée.
- Tube 4 (amylase bouillie) : l'amidon n'est pas hydrolysé alors que le tube est à 37 °C. L'ébullition a **dénaturé** l'enzyme : la chaleur a détruit son repliement dans l'espace, le site actif est déformé et ne peut plus fixer l'amidon. Cette perte d'activité est **irréversible**.

**4.**

- Tube 5 : à pH 2, l'amylase est inactive. L'activité d'une enzyme dépend du pH : le pH optimal de l'amylase salivaire est proche de 7. En milieu très acide, la forme du site actif est modifiée.
- Tube 6 : la pepsine, placée à son pH optimal (2), n'hydrolyse pas l'amidon. Ce n'est donc pas le pH qui l'empêche d'agir : son site actif n'est pas complémentaire de l'amidon. Cela illustre la **spécificité de substrat** : la pepsine agit sur les protéines, pas sur l'amidon.`,
      },
      {
        title: "Vitesse de réaction et concentration en substrat",
        statement: String.raw`On mesure la vitesse initiale d'une réaction catalysée par une enzyme pour différentes concentrations en substrat. On réalise deux séries, avec deux quantités d'enzyme différentes.

| Concentration en substrat (mmol/L) | 0 | 1 | 2 | 5 | 10 | 20 | 40 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Vitesse initiale, série A : 1 unité d'enzyme (µmol/min) | 0 | 10 | 17 | 29 | 36 | 40 | 40 |
| Vitesse initiale, série B : 2 unités d'enzyme (µmol/min) | 0 | 20 | 34 | 58 | 72 | 80 | 80 |

1. Décris l'évolution de la vitesse initiale dans la série A.
2. Explique cette évolution à l'aide de la notion de complexe enzyme-substrat.
3. Compare les séries A et B. Qu'en conclus-tu ?`,
        solution: String.raw`**1.** Dans la série A, la vitesse initiale augmente rapidement quand la concentration en substrat passe de 0 à 5 mmol/L (de 0 à 29 µmol/min), puis de moins en moins vite (36 à 10 mmol/L). À partir de 20 mmol/L, elle n'augmente plus : elle reste à 40 µmol/min. La courbe présente un **plateau** : la vitesse maximale est de 40 µmol/min.

**2.** Pour transformer le substrat, l'enzyme doit le fixer dans son site actif et former un complexe enzyme-substrat.

- Aux faibles concentrations, beaucoup de molécules d'enzyme sont libres. Plus il y a de substrat, plus les complexes se forment souvent : la vitesse augmente.
- Aux fortes concentrations, toutes les molécules d'enzyme sont engagées en permanence dans un complexe. Dès qu'un site actif se libère, il est aussitôt occupé. L'enzyme est **saturée** : ajouter du substrat ne peut plus augmenter la vitesse. Le nombre de molécules d'enzyme limite alors la réaction.

**3.** Pour chaque concentration en substrat, la vitesse de la série B est le double de celle de la série A (par exemple 58 contre 29 à 5 mmol/L). La vitesse maximale passe de 40 à 80 µmol/min. En doublant la quantité d'enzyme, on double le nombre de sites actifs disponibles : **la vitesse maximale est proportionnelle à la quantité d'enzyme**. Cela confirme que le plateau est dû à la saturation de l'enzyme et non à un manque de substrat.`,
      },
    ],
  },
  // ───────────────────────────── 7 ─────────────────────────────
  {
    id: "atp-energie-cellulaire",
    part: P1,
    title: "ATP et énergie cellulaire : photosynthèse, respiration, fermentations",
    summary: "Comprendre comment les cellules produisent leur matière organique et régénèrent leur ATP, et comparer le rendement de la respiration et des fermentations.",
    minutes: 45,
    objectives: [
      "Expliquer le rôle de l'ATP comme intermédiaire énergétique de la cellule",
      "Localiser et décrire les deux phases de la photosynthèse et écrire son bilan",
      "Localiser et décrire les étapes de la respiration cellulaire et écrire son bilan",
      "Décrire les fermentations alcoolique et lactique",
      "Comparer les rendements énergétiques de la respiration et de la fermentation",
    ],
    lesson: String.raw`## 1. L'ATP, monnaie énergétique de la cellule

Une cellule a besoin d'énergie en permanence : pour fabriquer ses molécules, pour se contracter (muscle), pour transporter des substances à travers sa membrane. Cette énergie est toujours fournie par la même petite molécule : l'**ATP** (adénosine triphosphate).

L'ATP porte trois groupements phosphate. Quand le dernier est détaché, de l'énergie est libérée et devient utilisable par la cellule :

$$ATP + H_2O \rightarrow ADP + P_i + \text{énergie}$$

(ADP : adénosine diphosphate ; $P_i$ : phosphate inorganique.)

Point essentiel : **l'ATP n'est pas stocké**. Les réserves d'une cellule ne suffisent que pour quelques secondes d'activité. L'ATP doit donc être **régénéré en permanence** à partir d'ADP et de phosphate, grâce à l'énergie tirée des molécules organiques (surtout le glucose). C'est le rôle de la respiration et des fermentations.

Le **métabolisme** est l'ensemble des réactions chimiques de la cellule. Toutes sont catalysées par des enzymes.

## 2. La photosynthèse : produire de la matière organique

Les cellules végétales chlorophylliennes fabriquent leur matière organique à partir de matière minérale, grâce à l'énergie de la lumière. Ce sont des cellules **autotrophes**. Bilan :

$$6\,CO_2 + 6\,H_2O \rightarrow C_6H_{12}O_6 + 6\,O_2 \quad \text{(en présence de lumière)}$$

La photosynthèse a lieu dans les **chloroplastes**. Un chloroplaste est limité par deux membranes. À l'intérieur, on trouve des sacs aplatis et empilés, les **thylakoïdes**, dont la membrane contient la **chlorophylle**, et un liquide, le **stroma**.

### Phase photochimique (dans les thylakoïdes)

Elle a besoin de lumière.

1. La chlorophylle capte l'énergie lumineuse.
2. Cette énergie sert à couper des molécules d'eau : du **dioxygène** est libéré. Le dioxygène rejeté par les plantes vient donc de l'eau, pas du dioxyde de carbone.
3. Les électrons et les protons arrachés à l'eau sont pris en charge par des transporteurs, notés R, qui deviennent des **composés réduits** $RH_2$.
4. De l'**ATP** est produit.

L'énergie lumineuse est ainsi convertie en énergie chimique ($RH_2$ et ATP).

### Phase chimique (dans le stroma)

Elle n'a pas besoin directement de lumière, mais utilise les produits de la première phase.

1. Le $CO_2$ est fixé sur une molécule organique grâce à une enzyme, la **Rubisco**.
2. Une suite de réactions en boucle, le **cycle de Calvin**, réduit ce carbone en sucre. Ces réactions consomment l'**ATP** et les $RH_2$ produits par la phase photochimique.
3. Les sucres formés servent à fabriquer du glucose, puis de l'amidon (mise en réserve) et toutes les autres molécules de la plante.

Les deux phases sont **couplées** : sans lumière, plus d'ATP ni de $RH_2$, et la fixation du $CO_2$ s'arrête vite.

## 3. La respiration cellulaire : régénérer beaucoup d'ATP

Presque toutes les cellules eucaryotes respirent, y compris les cellules végétales. La respiration dégrade **complètement** le glucose en présence de dioxygène. Bilan :

$$C_6H_{12}O_6 + 6\,O_2 \rightarrow 6\,CO_2 + 6\,H_2O + \text{énergie (ATP et chaleur)}$$

Elle se déroule en trois étapes.

### Étape 1 : la glycolyse (dans le hyaloplasme)

Le hyaloplasme est le liquide du cytoplasme, hors des organites. Le glucose (6 carbones) est coupé en **2 molécules de pyruvate** (3 carbones). Cette étape produit **2 ATP** et des composés réduits $R'H_2$. Elle ne consomme pas de dioxygène.

### Étape 2 : le cycle de Krebs (dans la matrice de la mitochondrie)

La **mitochondrie** est un organite limité par deux membranes. La membrane interne forme des replis, les **crêtes**, et entoure un liquide, la **matrice**.

Le pyruvate entre dans la matrice. Il y est entièrement dégradé : ses carbones sont libérés sous forme de **$CO_2$** (décarboxylations). Cette étape produit **2 ATP** (pour un glucose) et beaucoup de composés réduits $R'H_2$.

### Étape 3 : la chaîne respiratoire (dans la membrane interne)

Les composés réduits $R'H_2$ sont réoxydés en R' : ils cèdent leurs électrons à une chaîne de transporteurs située dans les crêtes. L'accepteur final de ces électrons est le **dioxygène**, qui est réduit en **eau**. L'énergie libérée permet à une enzyme, l'**ATP synthase**, de produire une grande quantité d'ATP : environ **32 ATP** pour un glucose.

**Bilan énergétique** : 2 + 2 + 32, soit environ **36 ATP par molécule de glucose** (valeur de référence au lycée ; les mesures récentes donnent plutôt 30 à 32).

> Schéma à savoir refaire : une cellule avec une mitochondrie. Dans le hyaloplasme : glucose → 2 pyruvates (glycolyse, 2 ATP). Flèche du pyruvate vers la matrice : cycle de Krebs, rejet de $CO_2$, 2 ATP. Sur les crêtes : chaîne respiratoire, entrée d'$O_2$, sortie d'eau, 32 ATP.

## 4. Les fermentations : un peu d'ATP sans dioxygène

En l'absence de dioxygène, certaines cellules continuent à produire de l'ATP par **fermentation**. Tout se passe dans le **hyaloplasme**, sans mitochondrie.

1. La glycolyse a lieu normalement : glucose → 2 pyruvates, **2 ATP**, composés réduits $R'H_2$.
2. Le pyruvate est transformé en un déchet encore **organique**. Cette étape ne produit pas d'ATP, mais elle réoxyde les $R'H_2$ en R', ce qui permet à la glycolyse de continuer.

| | Fermentation alcoolique | Fermentation lactique |
| --- | --- | --- |
| Cellules | levures | bactéries lactiques, cellules musculaires lors d'un effort intense |
| Produits | éthanol + $CO_2$ | acide lactique (lactate) |
| Bilan | $C_6H_{12}O_6 \rightarrow 2\,C_2H_5OH + 2\,CO_2$ | $C_6H_{12}O_6 \rightarrow 2\,C_3H_6O_3$ |
| Applications | pain, vin, bière | yaourt, choucroute |

La dégradation du glucose est **incomplète** : l'éthanol et le lactate contiennent encore beaucoup d'énergie. Le bilan n'est que de **2 ATP par glucose**.

## 5. Comparaison des rendements

L'oxydation complète d'une mole de glucose libère 2 860 kJ. La régénération d'une mole d'ATP met en réserve environ 30,5 kJ.

| | Respiration | Fermentation |
| --- | --- | --- |
| Dioxygène | nécessaire | inutile |
| Localisation | hyaloplasme puis mitochondrie | hyaloplasme seulement |
| Dégradation du glucose | complète | incomplète |
| Déchets | $CO_2$ et $H_2O$ (minéraux) | éthanol + $CO_2$, ou lactate (organiques) |
| ATP par glucose | environ 36 | 2 |
| Rendement | $36 \times 30{,}5 / 2860$, soit environ 40 % | $2 \times 30{,}5 / 2860$, soit environ 2 % |

Le reste de l'énergie est dissipé sous forme de chaleur (respiration) ou reste dans les déchets organiques (fermentation).

Conséquence : pour obtenir la même quantité d'ATP, une levure privée de dioxygène doit consommer **18 fois plus de glucose** qu'une levure qui respire. Elle se multiplie donc beaucoup moins vite.

## 6. Le lien entre photosynthèse et respiration

Dans une cellule végétale chlorophyllienne, les deux organites coopèrent : le chloroplaste produit du glucose et du dioxygène, la mitochondrie les utilise pour régénérer l'ATP nécessaire aux activités de la cellule. L'ATP produit dans le chloroplaste, lui, est entièrement consommé sur place par la phase chimique.`,
    keyPoints: [
      "L'ATP fournit l'énergie de toutes les activités cellulaires ; il n'est pas stocké et doit être régénéré en permanence.",
      "Photosynthèse (chloroplaste) : phase photochimique dans les thylakoïdes ($O_2$, ATP, $RH_2$), phase chimique dans le stroma (fixation du $CO_2$, synthèse de sucres).",
      "Respiration : glycolyse (hyaloplasme, 2 ATP), cycle de Krebs (matrice, $CO_2$, 2 ATP), chaîne respiratoire (crêtes, $O_2$ réduit en eau, environ 32 ATP).",
      "Fermentations : dans le hyaloplasme, sans dioxygène, dégradation incomplète, 2 ATP par glucose.",
      "Rendement : environ 40 % pour la respiration, environ 2 % pour la fermentation.",
    ],
    pitfalls: [
      "Dire que les plantes ne respirent pas : leurs cellules respirent jour et nuit, en plus de la photosynthèse à la lumière.",
      "Écrire que le dioxygène de la photosynthèse vient du dioxyde de carbone : il vient de l'eau.",
      "Placer la glycolyse dans la mitochondrie : elle a lieu dans le hyaloplasme.",
      "Croire que le dioxygène respiré se retrouve dans le dioxyde de carbone rejeté : il est réduit en eau par la chaîne respiratoire.",
    ],
    sources: [S.metabolisme, S.cellule, S.progT, S.pv],
    quiz: [
      { q: "Quel est le rôle de l'ATP dans la cellule ?", choices: ["Porter l'information génétique", "Fournir l'énergie nécessaire aux activités cellulaires", "Catalyser les réactions chimiques", "Mettre en réserve le glucose pour plusieurs jours"], answer: 1, explain: "L'hydrolyse de l'ATP en ADP et phosphate libère l'énergie utilisée par la cellule. L'ATP n'est pas une réserve durable." },
      { q: "Dans le chloroplaste, où se déroule la phase photochimique de la photosynthèse ?", choices: ["Dans le stroma", "Dans la matrice", "Dans le hyaloplasme", "Dans les thylakoïdes"], answer: 3, explain: "La chlorophylle est située dans la membrane des thylakoïdes : c'est là que l'énergie lumineuse est captée. Le stroma est le lieu de la phase chimique." },
      { q: "D'où provient le dioxygène libéré par la photosynthèse ?", choices: ["De l'eau", "Du dioxyde de carbone", "Du glucose", "De l'ATP"], answer: 0, explain: "Pendant la phase photochimique, les molécules d'eau sont coupées grâce à l'énergie lumineuse, ce qui libère du dioxygène." },
      { q: "Où se déroule la glycolyse ?", choices: ["Dans la matrice de la mitochondrie", "Sur les crêtes de la mitochondrie", "Dans le hyaloplasme", "Dans le noyau"], answer: 2, explain: "La glycolyse a lieu dans le hyaloplasme, hors de la mitochondrie. Elle est commune à la respiration et aux fermentations." },
      { q: "Quel est le bilan de la glycolyse pour une molécule de glucose ?", choices: ["6 dioxydes de carbone et 36 ATP", "2 pyruvates, 2 ATP et des composés réduits", "2 éthanols et 2 dioxydes de carbone", "2 pyruvates et 32 ATP"], answer: 1, explain: "La glycolyse coupe le glucose en deux pyruvates et ne produit que 2 ATP, avec des composés réduits." },
      { q: "Quel est le rôle du dioxygène dans la respiration cellulaire ?", choices: ["Il se combine au carbone du glucose pour donner le dioxyde de carbone", "Il coupe le glucose en deux pyruvates", "Il active les enzymes de la glycolyse", "Il est l'accepteur final des électrons de la chaîne respiratoire et donne de l'eau"], answer: 3, explain: "Dans la membrane interne de la mitochondrie, le dioxygène reçoit les électrons des composés réduits et est réduit en eau. Le dioxyde de carbone provient des décarboxylations du cycle de Krebs." },
      { type: "input", q: "La respiration produit environ 36 ATP par glucose et la fermentation 2 ATP. Combien de fois plus de glucose une levure doit-elle consommer en fermentation pour obtenir autant d'ATP qu'en respiration ?", answer: 18, tolerance: 0.01, explain: "36 / 2 = 18 : il faut 18 molécules de glucose fermentées pour obtenir autant d'ATP qu'avec une seule molécule respirée." },
      { q: "Des levures sont placées dans un milieu sucré sans dioxygène. Que produisent-elles ?", choices: ["De l'eau et du dioxyde de carbone uniquement", "De l'acide lactique", "De l'éthanol et du dioxyde de carbone", "Du dioxygène et du glucose"], answer: 2, explain: "Les levures réalisent la fermentation alcoolique : le glucose est dégradé en éthanol et en dioxyde de carbone, avec un gain de 2 ATP." },
    ],
    flashcards: [
      { q: "ATP", a: "Adénosine triphosphate : molécule dont l'hydrolyse en ADP + phosphate fournit l'énergie des activités cellulaires. Non stockée, régénérée en continu." },
      { q: "Bilan de la photosynthèse", a: "6 CO2 + 6 H2O → C6H12O6 + 6 O2, à la lumière, dans les chloroplastes." },
      { q: "Les deux phases de la photosynthèse", a: "Phase photochimique (thylakoïdes) : la lumière permet de couper l'eau, de libérer O2 et de produire ATP et composés réduits. Phase chimique (stroma) : le CO2 est fixé (Rubisco) et réduit en sucres grâce à cet ATP et à ces composés réduits." },
      { q: "Les trois étapes de la respiration et leur localisation", a: "Glycolyse (hyaloplasme), cycle de Krebs (matrice de la mitochondrie), chaîne respiratoire (membrane interne de la mitochondrie)." },
      { q: "Fermentation", a: "Dégradation incomplète du glucose sans dioxygène, dans le hyaloplasme. Produit un déchet organique (éthanol ou lactate) et seulement 2 ATP par glucose." },
      { q: "Rendements comparés", a: "Respiration : environ 36 ATP par glucose, rendement proche de 40 %. Fermentation : 2 ATP par glucose, rendement proche de 2 %." },
    ],
    exercises: [
      {
        title: "Des levures avec ou sans dioxygène",
        statement: String.raw`On cultive la même quantité de levures dans deux flacons contenant la même solution de glucose, pendant 8 heures.

| | Flacon A (milieu aéré) | Flacon B (sans dioxygène) |
| --- | --- | --- |
| Glucose consommé (g) | 2 | 9 |
| Dioxygène consommé | oui | non |
| Dioxyde de carbone rejeté | oui | oui |
| Éthanol produit (g) | 0 | 4,4 |
| Nombre de levures en fin d'expérience (par rapport au départ) | multiplié par 20 | multiplié par 2 |
| Aspect des mitochondries au microscope | nombreuses, crêtes développées | rares, peu de crêtes |

1. Identifie le métabolisme utilisé dans chaque flacon. Justifie.
2. Dans quel flacon les levures se multiplient-elles le plus ? Dans lequel consomment-elles le plus de glucose ? Explique ce paradoxe apparent.
3. Explique la différence d'aspect des mitochondries.`,
        solution: String.raw`**1. Métabolismes.**

- Flacon A : les levures consomment du dioxygène et rejettent du dioxyde de carbone, sans produire d'éthanol. Elles réalisent la **respiration cellulaire** : le glucose est entièrement dégradé en $CO_2$ et $H_2O$.
- Flacon B : il n'y a pas de dioxygène, les levures produisent de l'éthanol et du dioxyde de carbone. Elles réalisent la **fermentation alcoolique**.

**2. Le paradoxe.** Les levures du flacon A se multiplient beaucoup plus (fois 20 contre fois 2) alors qu'elles consomment 4,5 fois moins de glucose (2 g contre 9 g).

Explication : pour se multiplier, une cellule a besoin d'ATP (synthèse de ses molécules, division).

- La respiration dégrade complètement le glucose et fournit environ 36 ATP par molécule de glucose.
- La fermentation ne dégrade le glucose que partiellement : l'éthanol est un déchet organique encore riche en énergie. Elle ne fournit que 2 ATP par glucose, soit 18 fois moins.

Les levures du flacon B obtiennent donc très peu d'ATP par gramme de glucose. Elles en consomment beaucoup, et malgré cela disposent de moins d'énergie pour se multiplier. Le rendement énergétique de la fermentation (environ 2 %) est très inférieur à celui de la respiration (environ 40 %).

**3. Mitochondries.** Les étapes de la respiration qui produisent l'essentiel de l'ATP (cycle de Krebs dans la matrice, chaîne respiratoire sur les crêtes) ont lieu dans les mitochondries. En milieu aéré, les mitochondries sont actives, nombreuses et riches en crêtes. La fermentation se déroule entièrement dans le hyaloplasme : sans dioxygène, les mitochondries ne servent pas à produire l'ATP et sont peu développées.`,
      },
      {
        title: "Mitochondries isolées et consommation de dioxygène",
        statement: String.raw`On place une suspension de mitochondries isolées dans une enceinte fermée et on mesure la concentration en dioxygène du milieu. On ajoute successivement différentes substances.

| Temps (min) | Événement | Concentration en dioxygène (unités arbitraires) |
| --- | --- | --- |
| 0 | début de la mesure | 100 |
| 2 | ajout de glucose | 100 |
| 4 | (aucun ajout) | 100 |
| 5 | ajout de pyruvate | 100 |
| 7 | (aucun ajout) | 72 |
| 9 | (aucun ajout) | 45 |
| 10 | ajout de cyanure, poison qui bloque la chaîne respiratoire | 32 |
| 12 | (aucun ajout) | 32 |

1. Les mitochondries utilisent-elles le glucose ? Le pyruvate ? Justifie.
2. Explique ces résultats à l'aide de tes connaissances sur les étapes de la respiration.
3. Explique l'effet du cyanure.`,
        solution: String.raw`**1.** Après l'ajout de glucose (de 2 à 5 min), la concentration en dioxygène reste à 100 : les mitochondries isolées **n'utilisent pas le glucose**. Après l'ajout de pyruvate, elle diminue régulièrement (100, puis 72, puis 45, puis 32 à 10 min) : les mitochondries consomment du dioxygène, donc elles **utilisent le pyruvate**.

**2.** La première étape de la respiration, la glycolyse, transforme le glucose en pyruvate. Elle a lieu dans le **hyaloplasme**, grâce à des enzymes qui s'y trouvent. Les mitochondries isolées ne possèdent pas ces enzymes : elles ne peuvent pas dégrader le glucose.

Le pyruvate, en revanche, est le substrat de la mitochondrie. Il entre dans la matrice, où il est dégradé par le cycle de Krebs avec libération de $CO_2$ et production de composés réduits. Ces composés réduits sont réoxydés par la chaîne respiratoire de la membrane interne, dont l'accepteur final d'électrons est le dioxygène : c'est pourquoi le dioxygène est consommé. Cette étape permet la production de la plus grande partie de l'ATP.

**3.** Après l'ajout de cyanure, la concentration en dioxygène ne diminue plus (elle reste à 32). Le cyanure bloque la chaîne respiratoire : les électrons ne sont plus transférés au dioxygène, qui n'est plus consommé. La production d'ATP par la mitochondrie s'arrête, ce qui explique que le cyanure soit un poison mortel pour les cellules.`,
      },
    ],
  },
  // ───────────────────────────── 8 ─────────────────────────────
  {
    id: "communication-nerveuse",
    part: P2,
    title: "La communication nerveuse",
    summary: "Décrire le neurone, la nature et le codage du message nerveux, la transmission au niveau de la synapse et le circuit d'un réflexe.",
    minutes: 40,
    objectives: [
      "Décrire un neurone et le sens de circulation du message",
      "Caractériser le potentiel de repos et le potentiel d'action",
      "Expliquer le codage du message nerveux dans une fibre et dans une synapse",
      "Décrire le fonctionnement d'une synapse chimique",
      "Reconstituer le trajet du message dans un arc réflexe",
    ],
    lesson: String.raw`## 1. Le neurone, cellule spécialisée

Le système nerveux est formé de cellules spécialisées dans la communication : les **neurones**. Un neurone comprend :

- un **corps cellulaire**, qui contient le noyau ;
- des **dendrites**, prolongements courts et ramifiés qui **reçoivent** les messages ;
- un **axone**, prolongement unique, parfois très long (plus d'un mètre), qui **conduit** le message jusqu'à sa terminaison ;
- des **terminaisons synaptiques**, au bout de l'axone, qui **transmettent** le message à une autre cellule.

Le message circule toujours dans le même sens : dendrites, corps cellulaire, axone, terminaisons.

Beaucoup d'axones sont entourés d'une gaine isolante, la **myéline**, interrompue à intervalles réguliers par les **nœuds de Ranvier**. Un **nerf** est un ensemble de nombreuses fibres nerveuses (axones) regroupées en faisceaux.

## 2. Le potentiel de repos

On place une microélectrode à l'intérieur d'un axone et une autre à l'extérieur. On mesure une différence de potentiel électrique d'environ **-70 mV** : l'intérieur de la cellule est **négatif** par rapport à l'extérieur. C'est le **potentiel de repos**. On dit que la membrane est **polarisée**.

Cette tension est due à une répartition inégale des ions de part et d'autre de la membrane (davantage de $Na^+$ à l'extérieur, davantage de $K^+$ à l'intérieur), entretenue en permanence par la cellule avec une dépense d'ATP.

## 3. Le potentiel d'action

Quand on stimule suffisamment un neurone, le potentiel de sa membrane change brutalement à l'endroit stimulé : c'est un **potentiel d'action** (PA). Il comprend trois temps :

1. **Dépolarisation** : le potentiel passe de -70 mV à environ +30 mV. L'intérieur devient positif (entrée d'ions $Na^+$).
2. **Repolarisation** : le potentiel revient vers -70 mV (sortie d'ions $K^+$).
3. **Hyperpolarisation** légère et brève, puis retour au potentiel de repos.

L'ensemble dure **1 à 2 millisecondes** et son amplitude est d'environ **100 mV**.

### La loi du tout ou rien

- Si la stimulation est inférieure à une valeur **seuil**, il ne se passe rien.
- Si le seuil est atteint ou dépassé, un potentiel d'action apparaît, toujours avec la **même amplitude** et la **même durée**, quelle que soit l'intensité de la stimulation.

Le potentiel d'action est donc un signal « tout ou rien », comme un interrupteur.

> Schéma à savoir refaire : un graphique du potentiel de membrane (en mV) en fonction du temps (en ms). Ligne horizontale à -70 mV, montée brutale jusqu'à +30 mV, descente aussi rapide, petit creux sous -70 mV, retour à -70 mV.

## 4. Propagation et codage du message

### La propagation

Le potentiel d'action se **propage** le long de l'axone **sans s'affaiblir** : il est régénéré de proche en proche. Dans les fibres à myéline, il « saute » d'un nœud de Ranvier au suivant (conduction saltatoire), ce qui est beaucoup plus rapide : jusqu'à 100 m/s, contre environ 1 m/s dans une fibre fine sans myéline.

Calcul de vitesse : avec deux électrodes d'enregistrement distantes de d, si le potentiel d'action arrive à la seconde avec un retard t, alors $v = d / t$. Pense à convertir les centimètres en mètres et les millisecondes en secondes.

### Le codage en fréquence

Puisque tous les potentiels d'action sont identiques, comment le neurone indique-t-il qu'une stimulation est forte ? Par le **nombre de potentiels d'action par seconde**. Le message nerveux est une suite (un « train ») de potentiels d'action, **codé en fréquence** : plus la stimulation est intense, plus la fréquence est élevée.

Attention à ne pas confondre avec le **nerf** : quand on stimule un nerf entier de plus en plus fort, la réponse globale enregistrée augmente en amplitude, parce que de plus en plus de fibres sont recrutées. Chaque fibre, elle, obéit au tout ou rien.

## 5. La synapse et les neurotransmetteurs

Une **synapse** est la zone de contact entre un neurone et une autre cellule (neurone, cellule musculaire). Les deux cellules ne se touchent pas : elles sont séparées par un espace très étroit, la **fente synaptique**. Le potentiel d'action ne peut pas la franchir. Le message devient **chimique**.

Fonctionnement, étape par étape :

1. Un train de potentiels d'action arrive à la terminaison du neurone **présynaptique**.
2. Des **vésicules** contenant un **neurotransmetteur** fusionnent avec la membrane et libèrent leur contenu dans la fente (exocytose).
3. Le neurotransmetteur se fixe sur des **récepteurs spécifiques** de la membrane de la cellule **postsynaptique**.
4. Cette fixation modifie le potentiel de la cellule postsynaptique. Si l'effet est suffisant, de nouveaux potentiels d'action naissent (neurone) ou la cellule se contracte (muscle).
5. Le neurotransmetteur est rapidement **dégradé** par une enzyme ou **recapté** par le neurone présynaptique : le message s'arrête.

Dans la synapse, le message est **codé en concentration de neurotransmetteur** : plus la fréquence des potentiels d'action présynaptiques est élevée, plus la quantité libérée est grande.

La transmission est **à sens unique** : les vésicules ne sont que du côté présynaptique, les récepteurs que du côté postsynaptique.

Exemple : à la **synapse neuromusculaire**, le neurotransmetteur est l'**acétylcholine**. Le **curare** se fixe sur les récepteurs de l'acétylcholine sans les activer : le muscle ne reçoit plus l'ordre de se contracter, il est paralysé. De nombreux médicaments et drogues agissent ainsi au niveau des synapses, en imitant un neurotransmetteur ou en bloquant son action.

## 6. L'arc réflexe

Un **réflexe** est une réponse rapide, involontaire et toujours identique à une stimulation. Exemple : le **réflexe myotatique** (réflexe achilléen ou rotulien). Un coup sur le tendon étire le muscle, qui se contracte aussitôt. Ce réflexe sert en permanence au maintien de la posture.

Le trajet du message, appelé **arc réflexe**, comprend cinq éléments :

| Élément | Dans le réflexe myotatique |
| --- | --- |
| 1. Récepteur sensoriel | le **fuseau neuromusculaire**, dans le muscle, sensible à l'étirement |
| 2. Voie sensitive | le **neurone sensitif** ; son corps cellulaire est dans le ganglion rachidien, sa fibre entre dans la moelle par la **racine dorsale** |
| 3. Centre nerveux | la **moelle épinière** : dans la substance grise, le neurone sensitif fait synapse avec le neurone moteur |
| 4. Voie motrice | le **motoneurone**, dont l'axone sort par la **racine ventrale** |
| 5. Effecteur | le **muscle** étiré lui-même, qui se contracte |

Ce circuit ne comporte qu'**une seule synapse** dans la moelle épinière : il est dit monosynaptique, ce qui explique sa rapidité (environ 30 ms). Le cerveau n'intervient pas dans le déclenchement, mais il est informé et peut moduler la réponse.

En même temps, le muscle opposé (antagoniste) se relâche, grâce à un neurone intermédiaire inhibiteur dans la moelle.`,
    keyPoints: [
      "Le potentiel de repos vaut environ -70 mV ; le potentiel d'action est une inversion brève (1 à 2 ms) de la polarisation, d'amplitude constante.",
      "Le potentiel d'action obéit à la loi du tout ou rien et se propage sans s'affaiblir.",
      "Dans une fibre, le message est codé en fréquence de potentiels d'action.",
      "Dans la synapse, le message est chimique, codé en concentration de neurotransmetteur, et à sens unique.",
      "Arc réflexe : récepteur, neurone sensitif (racine dorsale), moelle épinière, motoneurone (racine ventrale), muscle.",
    ],
    pitfalls: [
      "Dire que l'amplitude du potentiel d'action augmente avec l'intensité de la stimulation : c'est la fréquence qui augmente.",
      "Confondre la réponse d'une fibre (tout ou rien) et celle d'un nerf (amplitude croissante par recrutement de fibres).",
      "Écrire que le potentiel d'action traverse la synapse : c'est un neurotransmetteur qui franchit la fente.",
      "Oublier les conversions d'unités dans un calcul de vitesse (cm en m, ms en s).",
    ],
    sources: [S.nerveux, S.animPA, S.animReflexe, S.pvNerveux],
    quiz: [
      { q: "Quelle est la valeur approximative du potentiel de repos d'un neurone ?", choices: ["+30 mV", "0 mV", "-70 mV", "-700 mV"], answer: 2, explain: "Au repos, l'intérieur du neurone est négatif par rapport à l'extérieur : environ -70 mV." },
      { q: "On stimule une fibre nerveuse avec une intensité deux fois supérieure au seuil. Comment est le potentiel d'action obtenu ?", choices: ["Identique à celui obtenu au seuil", "Deux fois plus ample", "Deux fois plus long", "Absent"], answer: 0, explain: "Loi du tout ou rien : dès que le seuil est atteint, le potentiel d'action a toujours la même amplitude et la même durée." },
      { q: "Comment l'intensité d'une stimulation est-elle codée dans une fibre nerveuse ?", choices: ["Par l'amplitude des potentiels d'action", "Par la fréquence des potentiels d'action", "Par la durée de chaque potentiel d'action", "Par la vitesse de propagation"], answer: 1, explain: "Tous les potentiels d'action étant identiques, l'information est portée par leur nombre par unité de temps." },
      { q: "Comment le message est-il codé au niveau d'une synapse ?", choices: ["En amplitude de potentiels d'action", "En nombre de récepteurs", "En largeur de la fente synaptique", "En concentration de neurotransmetteur"], answer: 3, explain: "Plus la fréquence des potentiels d'action présynaptiques est élevée, plus la quantité de neurotransmetteur libérée dans la fente est grande." },
      { q: "Pourquoi le message ne franchit-il une synapse que dans un seul sens ?", choices: ["Parce que la myéline bloque le retour", "Parce que le neurotransmetteur est détruit avant d'arriver", "Parce que les vésicules sont uniquement présynaptiques et les récepteurs uniquement postsynaptiques", "Parce que le potentiel d'action est trop faible"], answer: 2, explain: "L'organisation de la synapse est asymétrique : seule la terminaison présynaptique peut libérer le neurotransmetteur, seule la membrane postsynaptique porte ses récepteurs." },
      { type: "input", q: "Deux électrodes d'enregistrement sont placées sur une fibre nerveuse, à 6 cm l'une de l'autre. Le potentiel d'action atteint la seconde 1 ms après la première. Quelle est la vitesse de propagation en m/s ?", answer: 60, tolerance: 0.1, unit: "m/s", explain: "v = d / t = 0,06 m / 0,001 s = 60 m/s." },
      { q: "Quel est le centre nerveux du réflexe myotatique ?", choices: ["Le cerveau", "Le muscle", "Le ganglion rachidien", "La moelle épinière"], answer: 3, explain: "La synapse entre le neurone sensitif et le motoneurone se trouve dans la substance grise de la moelle épinière. Le ganglion rachidien contient seulement le corps cellulaire du neurone sensitif." },
      { q: "Le curare provoque une paralysie des muscles. Comment agit-il ?", choices: ["Il occupe les récepteurs de l'acétylcholine sans les activer", "Il empêche la propagation des potentiels d'action dans l'axone", "Il détruit la myéline", "Il augmente la libération d'acétylcholine"], answer: 0, explain: "Le curare se fixe sur les récepteurs postsynaptiques de la synapse neuromusculaire : l'acétylcholine ne peut plus s'y fixer et le muscle ne se contracte pas." },
    ],
    flashcards: [
      { q: "Potentiel de repos", a: "Différence de potentiel d'environ -70 mV entre l'intérieur (négatif) et l'extérieur de la membrane d'un neurone non stimulé." },
      { q: "Potentiel d'action", a: "Inversion brève (1 à 2 ms) et locale de la polarisation de la membrane (de -70 à +30 mV), d'amplitude constante, qui se propage le long de l'axone." },
      { q: "Loi du tout ou rien", a: "Sous le seuil de stimulation : aucune réponse. Au seuil ou au-delà : un potentiel d'action d'amplitude toujours identique." },
      { q: "Synapse", a: "Zone de jonction entre un neurone et une autre cellule. Le message y est transmis par un neurotransmetteur libéré dans la fente synaptique et fixé sur des récepteurs postsynaptiques." },
      { q: "Codage du message nerveux", a: "Dans la fibre : fréquence des potentiels d'action. Dans la synapse : concentration de neurotransmetteur." },
      { q: "Les cinq éléments d'un arc réflexe", a: "Récepteur sensoriel, neurone sensitif, centre nerveux (moelle épinière), neurone moteur, effecteur (muscle)." },
    ],
    exercises: [
      {
        title: "Fibre isolée et nerf entier",
        statement: String.raw`On applique des stimulations électriques d'intensité croissante, d'abord sur une fibre nerveuse isolée, puis sur un nerf entier. On enregistre la réponse à quelques centimètres du point de stimulation.

**Document 1 : stimulations brèves.**

| Intensité de la stimulation (unités arbitraires) | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Amplitude de la réponse de la fibre isolée (mV) | 0 | 0 | 100 | 100 | 100 | 100 |
| Amplitude de la réponse du nerf (mV) | 0 | 0 | 2 | 5 | 8 | 8 |

**Document 2 : stimulations prolongées de la fibre isolée (durée 1 s).**

| Intensité de la stimulation | 3 | 4 | 5 |
| --- | --- | --- | --- |
| Nombre de potentiels d'action enregistrés en 1 s | 12 | 30 | 55 |
| Amplitude de chaque potentiel d'action (mV) | 100 | 100 | 100 |

1. Décris et explique la réponse de la fibre isolée (document 1).
2. Explique pourquoi la réponse du nerf est différente, et pourquoi elle plafonne à partir de l'intensité 5.
3. À l'aide du document 2, explique comment la fibre code l'intensité de la stimulation.`,
        solution: String.raw`**1. Fibre isolée.** Pour les intensités 1 et 2, la fibre ne répond pas. À partir de l'intensité 3, elle répond par un potentiel d'action de 100 mV, et cette amplitude ne change pas quand l'intensité augmente encore. Il existe donc un **seuil** de stimulation (entre 2 et 3). En dessous, aucune réponse. Au seuil et au-delà, un potentiel d'action d'amplitude constante. La fibre obéit à la **loi du tout ou rien**.

**2. Nerf entier.** Le nerf ne répond pas non plus en dessous de l'intensité 3, mais l'amplitude de sa réponse augmente ensuite avec l'intensité (2, puis 5, puis 8 mV), avant de plafonner.

Un nerf contient de très nombreuses fibres, qui n'ont pas toutes le même seuil. Une stimulation faible n'excite que les fibres les plus sensibles. Quand l'intensité augmente, de plus en plus de fibres atteignent leur seuil et émettent un potentiel d'action : c'est le **recrutement**. La réponse enregistrée est la somme des réponses de toutes les fibres actives : elle augmente donc. À partir de l'intensité 5, toutes les fibres du nerf sont recrutées : la réponse est maximale et ne peut plus augmenter.

Il n'y a donc pas de contradiction : chaque fibre obéit au tout ou rien, mais le nerf, lui, a une réponse graduée.

**3. Codage.** Pendant une stimulation prolongée, la fibre émet une série de potentiels d'action. Leur amplitude reste de 100 mV quelle que soit l'intensité, mais leur nombre par seconde augmente : 12, puis 30, puis 55. L'intensité de la stimulation est donc codée par la **fréquence des potentiels d'action** : plus la stimulation est forte, plus la fréquence est élevée. Le message nerveux est codé en fréquence, pas en amplitude.`,
      },
      {
        title: "Le circuit du réflexe myotatique",
        statement: String.raw`Chez un animal anesthésié, on étudie le réflexe de contraction d'un muscle de la patte en réponse à son propre étirement. On réalise des sections et des stimulations sur les racines du nerf rachidien relié à ce muscle.

| Expérience | Résultat |
| --- | --- |
| 1. Étirement du muscle, sans section | contraction du muscle |
| 2. Section de la racine dorsale, puis étirement du muscle | pas de contraction |
| 3. Après section de la racine dorsale, stimulation du bout de la racine relié à la moelle épinière | contraction du muscle |
| 4. Après section de la racine dorsale, stimulation du bout relié au muscle | pas de contraction |
| 5. Section de la racine ventrale, puis étirement du muscle | pas de contraction |
| 6. Après section de la racine ventrale, stimulation du bout relié au muscle | contraction du muscle |
| 7. Destruction de la moelle épinière, puis étirement du muscle | pas de contraction |

1. Déduis de ces expériences le sens de circulation du message dans la racine dorsale et dans la racine ventrale.
2. Quel est le rôle de la moelle épinière ?
3. Rédige le trajet complet du message nerveux lors de ce réflexe.`,
        solution: String.raw`**1. Sens de circulation.**

- Racine dorsale : sa section supprime le réflexe (expérience 2), elle est donc indispensable. Quand on stimule le bout relié à la moelle, le muscle se contracte (expérience 3) : le message va **vers la moelle épinière**. Quand on stimule le bout relié au muscle, rien ne se passe (expérience 4) : le message ne va pas de la racine dorsale vers le muscle. La racine dorsale conduit donc un message **sensitif**, du muscle vers la moelle.
- Racine ventrale : sa section supprime aussi le réflexe (expérience 5). La stimulation du bout relié au muscle provoque la contraction (expérience 6) : le message va **de la moelle vers le muscle**. La racine ventrale conduit un message **moteur**.

**2.** Sans moelle épinière, il n'y a plus de réflexe (expérience 7), alors que les nerfs sont intacts. La moelle épinière est le **centre nerveux** du réflexe : elle reçoit le message sensitif et élabore le message moteur. C'est dans sa substance grise que le neurone sensitif fait synapse avec le motoneurone.

**3. Trajet du message.**

1. L'étirement du muscle stimule des récepteurs sensoriels situés dans le muscle, les fuseaux neuromusculaires.
2. Un message nerveux sensitif, codé en fréquence de potentiels d'action, naît et se propage le long du neurone sensitif, dont la fibre passe par le nerf rachidien puis par la racine dorsale.
3. Dans la moelle épinière, le message est transmis par une synapse au motoneurone, grâce à un neurotransmetteur.
4. Le message moteur se propage le long de l'axone du motoneurone, qui sort par la racine ventrale et rejoint le muscle par le nerf rachidien.
5. À la synapse neuromusculaire, l'acétylcholine libérée déclenche la contraction du muscle qui avait été étiré.

Le muscle est donc à la fois le lieu du récepteur et l'effecteur. Le circuit ne comporte qu'une synapse dans le centre nerveux, d'où la rapidité de la réponse.`,
      },
    ],
  },
  // ───────────────────────────── 9 ─────────────────────────────
  {
    id: "communication-hormonale",
    part: P2,
    title: "La communication hormonale : l'exemple de la glycémie",
    summary: "Définir une hormone et expliquer, avec l'insuline et le glucagon, comment l'organisme maintient sa glycémie et ce qui se dérègle dans les diabètes.",
    minutes: 40,
    objectives: [
      "Définir hormone, glande endocrine, cellule cible et récepteur",
      "Expliquer le rôle du foie, des muscles et du tissu adipeux dans le stockage du glucose",
      "Décrire l'action de l'insuline et du glucagon et la boucle de régulation de la glycémie",
      "Distinguer le diabète de type 1 et le diabète de type 2",
      "Comparer communication hormonale et communication nerveuse",
    ],
    lesson: String.raw`## 1. Qu'est-ce qu'une hormone ?

Une **hormone** est une molécule :

1. **produite** par des cellules spécialisées, regroupées dans une **glande endocrine** ;
2. **libérée dans le sang**, qui la transporte dans tout l'organisme ;
3. qui agit, à très faible concentration, sur des **cellules cibles** dont elle **modifie le fonctionnement**.

Une **cellule cible** est une cellule qui possède des **récepteurs** spécifiques de l'hormone : des protéines sur lesquelles l'hormone se fixe, comme une clé dans une serrure. Une cellule sans récepteur ne « voit » pas l'hormone, même si elle baigne dedans.

Le message hormonal est **codé en concentration** : plus la concentration de l'hormone dans le sang est élevée, plus la réponse des cellules cibles est forte.

Exemples d'hormones : l'insuline et le glucagon (pancréas), la testostérone (testicules), les œstrogènes et la progestérone (ovaires), la LH et la FSH (hypophyse).

## 2. La glycémie, une valeur régulée

La **glycémie** est la concentration de glucose dans le sang. Chez une personne en bonne santé, elle reste proche de **1 g/L** (entre 0,7 et 1,1 g/L à jeun), alors que les apports sont discontinus (repas) et les dépenses variables (effort, jeûne nocturne).

Cette stabilité est vitale : le glucose est le carburant principal des cellules, en particulier des neurones.

- **Hypoglycémie** (glycémie trop basse) : malaise, tremblements, perte de connaissance.
- **Hyperglycémie** chronique (glycémie trop haute) : elle abîme à long terme les vaisseaux sanguins, les reins, la rétine et les nerfs.

## 3. Les organes qui stockent et libèrent le glucose

| Organe | Forme de stockage | Peut-il libérer du glucose dans le sang ? |
| --- | --- | --- |
| **Foie** | glycogène (environ 100 g) | **oui**, c'est le seul |
| **Muscles** | glycogène (réserve la plus abondante) | non : le glycogène musculaire est utilisé sur place |
| **Tissu adipeux** | triglycérides (graisses) | non |

Le **glycogène** est une grosse molécule formée de nombreux glucoses enchaînés. Deux réactions à connaître :

- **glycogénogenèse** : glucose → glycogène (stockage) ;
- **glycogénolyse** : glycogène → glucose (déstockage).

Après un repas, le foie retient une grande partie du glucose arrivant de l'intestin et le stocke. Entre les repas, il libère du glucose dans le sang. Le foie est donc l'organe central de la régulation.

## 4. Le pancréas, glande qui détecte et qui commande

Le pancréas est une glande **mixte** :

- la plus grande partie produit le suc pancréatique (enzymes digestives), déversé dans l'intestin : fonction digestive, sans rapport avec la glycémie ;
- de petits amas de cellules, les **îlots de Langerhans**, sécrètent des hormones dans le sang : c'est la fonction **endocrine**.

Les îlots contiennent deux types de cellules, qui sont à la fois des **capteurs** de la glycémie et des **cellules sécrétrices** :

| | Cellules **bêta** (au centre) | Cellules **alpha** (en périphérie) |
| --- | --- | --- |
| Hormone sécrétée | **insuline** | **glucagon** |
| Sécrétion stimulée par | une hausse de la glycémie | une baisse de la glycémie |
| Effet sur la glycémie | **hypoglycémiant** (la fait baisser) | **hyperglycémiant** (la fait monter) |
| Cellules cibles | foie, muscles, tissu adipeux | foie uniquement |

### L'insuline

Elle est sécrétée quand la glycémie dépasse la valeur normale (après un repas). Ses effets :

- elle augmente l'**entrée du glucose** dans les cellules musculaires et adipeuses ;
- elle stimule la **glycogénogenèse** dans le foie et les muscles ;
- elle stimule la mise en réserve sous forme de graisses dans le tissu adipeux ;
- elle freine la libération de glucose par le foie.

Résultat : le glucose quitte le sang, la glycémie redescend. L'insuline est la **seule hormone hypoglycémiante** de l'organisme.

### Le glucagon

Il est sécrété quand la glycémie passe sous la valeur normale (jeûne, effort prolongé). Il agit sur les cellules du foie : il stimule la **glycogénolyse** et la libération de glucose dans le sang. La glycémie remonte.

## 5. Une boucle de régulation

On peut résumer le système ainsi :

1. **Variation** : la glycémie s'écarte de 1 g/L.
2. **Détection** : les cellules alpha et bêta des îlots mesurent cet écart.
3. **Message** : elles modifient leur sécrétion d'insuline et de glucagon (message hormonal transporté par le sang).
4. **Réponse des effecteurs** : foie, muscles et tissu adipeux stockent ou libèrent du glucose.
5. **Correction** : la glycémie revient vers 1 g/L, ce qui réduit la sécrétion de l'hormone. C'est une régulation par **rétroaction négative** : le résultat de l'action freine sa propre cause.

Les deux hormones ont des effets opposés : on dit qu'elles sont **antagonistes**.

> Schéma à savoir refaire : au centre, une case « glycémie = 1 g/L ». À gauche, la branche « hausse » : cellules bêta, insuline, flèches vers foie, muscles et tissu adipeux (stockage), retour à la normale. À droite, la branche « baisse » : cellules alpha, glucagon, flèche vers le foie (libération de glucose), retour à la normale.

## 6. Les diabètes

Le **diabète** est une hyperglycémie chronique. Il est diagnostiqué quand la glycémie à jeun est supérieure ou égale à **1,26 g/L** lors de deux mesures.

| | Diabète de type 1 | Diabète de type 2 |
| --- | --- | --- |
| Part des cas | environ 10 % | environ 90 % |
| Âge d'apparition | enfant, adolescent, jeune adulte | le plus souvent après 40 ans |
| Cause | **destruction des cellules bêta** par le système immunitaire (maladie auto-immune) | les cellules cibles répondent mal à l'insuline : **insulinorésistance**. Puis le pancréas s'épuise. |
| Insuline dans le sang | absente ou très faible | normale ou élevée au début, puis insuffisante |
| Facteurs | prédisposition génétique, facteurs d'environnement mal connus | prédisposition génétique, surpoids, alimentation trop riche, sédentarité |
| Traitement | **injections d'insuline** à vie | alimentation équilibrée, activité physique, médicaments, parfois insuline |

Dans les deux cas, le glucose n'entre plus assez dans les cellules et s'accumule dans le sang. Quand la glycémie dépasse environ 1,8 g/L, du glucose passe dans les urines.

## 7. Communication hormonale et communication nerveuse

| | Communication nerveuse | Communication hormonale |
| --- | --- | --- |
| Nature du message | potentiels d'action, puis neurotransmetteur à la synapse | hormone |
| Voie de transport | fibres nerveuses | sang |
| Codage | fréquence des potentiels d'action | concentration de l'hormone dans le sang |
| Destinataire | la cellule en contact par une synapse | toutes les cellules possédant le récepteur |
| Vitesse | très rapide (millisecondes) | plus lente (minutes, heures) |
| Durée de l'effet | brève | prolongée |

Point commun : dans les deux cas, une molécule (neurotransmetteur ou hormone) se fixe sur un **récepteur spécifique** de la cellule qui reçoit le message.`,
    keyPoints: [
      "Une hormone est sécrétée par une glande endocrine, transportée par le sang, et agit sur les cellules cibles qui possèdent son récepteur.",
      "La glycémie est maintenue autour de 1 g/L ; le foie est le seul organe capable de libérer du glucose dans le sang.",
      "Insuline (cellules bêta) : hypoglycémiante, favorise l'entrée et le stockage du glucose dans le foie, les muscles et le tissu adipeux.",
      "Glucagon (cellules alpha) : hyperglycémiant, stimule la glycogénolyse dans le foie.",
      "Diabète de type 1 : destruction auto-immune des cellules bêta. Diabète de type 2 : insulinorésistance.",
      "Le message hormonal est codé en concentration ; il est plus lent et plus durable que le message nerveux.",
    ],
    pitfalls: [
      "Confondre glycogène (réserve de glucose), glucagon (hormone) et glucose (sucre).",
      "Dire que le muscle libère du glucose dans le sang : seul le foie le peut.",
      "Écrire que l'insuline « détruit » le glucose : elle le fait entrer dans les cellules et favorise son stockage.",
      "Croire que le diabète de type 2 est toujours dû à un manque d'insuline : au début, l'insuline est présente mais les cellules y répondent mal.",
    ],
    sources: [S.glycemie, S.animGlycemie, S.pvNerveux],
    quiz: [
      { q: "Qu'est-ce qu'une hormone ?", choices: ["Une molécule libérée dans une synapse par un neurone", "Une enzyme digestive déversée dans l'intestin", "Une molécule sécrétée dans le sang qui modifie le fonctionnement de cellules cibles", "Une réserve de glucose dans le foie"], answer: 2, explain: "Une hormone est produite par une glande endocrine, transportée par le sang et agit sur les cellules qui possèdent son récepteur." },
      { q: "Quelle est la valeur normale de la glycémie à jeun ?", choices: ["Environ 0,1 g/L", "Environ 1 g/L", "Environ 5 g/L", "Environ 10 g/L"], answer: 1, explain: "La glycémie est régulée autour de 1 g/L (entre 0,7 et 1,1 g/L à jeun)." },
      { q: "Quelles cellules sécrètent l'insuline ?", choices: ["Les cellules bêta des îlots de Langerhans", "Les cellules alpha des îlots de Langerhans", "Les cellules du foie", "Les cellules musculaires"], answer: 0, explain: "Les cellules bêta, au centre des îlots du pancréas, sécrètent l'insuline. Les cellules alpha sécrètent le glucagon." },
      { q: "Sur quel organe le glucagon agit-il ?", choices: ["Les muscles", "Le tissu adipeux", "Le cerveau", "Le foie"], answer: 3, explain: "Seules les cellules du foie possèdent des récepteurs au glucagon et peuvent libérer du glucose dans le sang à partir du glycogène." },
      { q: "Que se passe-t-il dans le sang dans l'heure qui suit un repas riche en glucides ?", choices: ["L'insuline et le glucagon augmentent", "L'insuline diminue et le glucagon augmente", "L'insuline augmente et le glucagon diminue", "L'insuline et le glucagon diminuent"], answer: 2, explain: "La hausse de la glycémie stimule les cellules bêta (insuline) et freine les cellules alpha (glucagon), ce qui favorise le stockage du glucose." },
      { q: "Quelle est la cause du diabète de type 1 ?", choices: ["Une alimentation trop sucrée", "La destruction des cellules bêta par le système immunitaire", "Un excès de glucagon", "L'absence de récepteurs à l'insuline sur les cellules cibles"], answer: 1, explain: "Le diabète de type 1 est une maladie auto-immune : les cellules bêta sont détruites, l'insuline n'est plus produite." },
      { q: "Pourquoi le glycogène musculaire ne peut-il pas servir à remonter la glycémie ?", choices: ["Parce que le muscle n'a pas de récepteurs à l'insuline", "Parce que le muscle ne contient pas de glycogène", "Parce que le glycogène musculaire est une graisse", "Parce que la cellule musculaire ne peut pas libérer de glucose dans le sang"], answer: 3, explain: "Le muscle utilise son glycogène pour ses propres besoins. Seul le foie possède l'enzyme permettant de libérer du glucose dans le sang." },
      { q: "Un patient de 55 ans, en surpoids, a une glycémie à jeun de 1,5 g/L et une concentration d'insuline dans le sang supérieure à la normale. Quelle est l'explication la plus probable ?", choices: ["Ses cellules cibles répondent mal à l'insuline (diabète de type 2)", "Ses cellules bêta sont détruites (diabète de type 1)", "Il ne produit pas de glucagon", "Son foie ne contient plus de glycogène"], answer: 0, explain: "L'insuline est présente, même en excès, mais la glycémie reste élevée : les cellules cibles sont insulinorésistantes. C'est le tableau du diabète de type 2." },
    ],
    flashcards: [
      { q: "Hormone", a: "Molécule sécrétée par une glande endocrine, transportée par le sang, qui modifie le fonctionnement des cellules cibles possédant son récepteur. Message codé en concentration." },
      { q: "Glycémie", a: "Concentration de glucose dans le sang, régulée autour de 1 g/L." },
      { q: "Insuline", a: "Hormone hypoglycémiante sécrétée par les cellules bêta des îlots de Langerhans. Elle favorise l'entrée du glucose dans les cellules et son stockage (glycogène, graisses)." },
      { q: "Glucagon", a: "Hormone hyperglycémiante sécrétée par les cellules alpha des îlots de Langerhans. Elle stimule la glycogénolyse dans le foie et la libération de glucose." },
      { q: "Glycogénogenèse / glycogénolyse", a: "Glycogénogenèse : synthèse de glycogène à partir du glucose (stockage). Glycogénolyse : dégradation du glycogène en glucose (déstockage)." },
      { q: "Diabète de type 1 / de type 2", a: "Type 1 : destruction auto-immune des cellules bêta, pas d'insuline, traitement par injections d'insuline. Type 2 : insulinorésistance des cellules cibles, favorisée par le surpoids et la sédentarité." },
    ],
    exercises: [
      {
        title: "Glycémie et hormones pancréatiques après un repas",
        statement: String.raw`Une personne en bonne santé, à jeun depuis 12 heures, prend un repas riche en glucides au temps 0. On mesure la glycémie et les concentrations sanguines de deux hormones.

| Temps (min) | -30 | 0 | 30 | 60 | 120 | 180 | 240 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Glycémie (g/L) | 0,9 | 0,9 | 1,4 | 1,3 | 1,05 | 0,9 | 0,85 |
| Insuline (unités arbitraires) | 10 | 10 | 70 | 60 | 30 | 12 | 10 |
| Glucagon (unités arbitraires) | 100 | 100 | 60 | 65 | 80 | 100 | 105 |

1. Décris l'évolution des trois paramètres.
2. Explique le retour de la glycémie à sa valeur de départ en précisant les organes concernés.
3. Que se passerait-il entre 240 et 600 min si la personne ne mangeait pas ? Quelle hormone interviendrait ?`,
        solution: String.raw`**1. Description.**

- La glycémie est stable à 0,9 g/L avant le repas. Elle augmente jusqu'à 1,4 g/L à 30 min, puis diminue progressivement et retrouve sa valeur initiale vers 180 min.
- L'insuline évolue dans le même sens que la glycémie : elle est multipliée par 7 en 30 min (de 10 à 70), puis diminue et revient à sa valeur de base vers 180 à 240 min.
- Le glucagon évolue en sens inverse : il diminue de 100 à 60 à 30 min, puis remonte et retrouve sa valeur de départ vers 180 min.

**2. Explication.** Le glucose issu de la digestion passe dans le sang : la glycémie augmente. Cette hausse est détectée par les cellules des îlots de Langerhans du pancréas : les cellules bêta sécrètent davantage d'insuline, les cellules alpha moins de glucagon.

L'insuline, hormone hypoglycémiante, se fixe sur les récepteurs de ses cellules cibles :

- dans le **foie**, elle stimule la mise en réserve du glucose sous forme de glycogène (glycogénogenèse) et freine la libération de glucose ;
- dans les **muscles**, elle augmente l'entrée du glucose et son stockage en glycogène ;
- dans le **tissu adipeux**, elle augmente l'entrée du glucose et sa conversion en graisses.

La baisse du glucagon va dans le même sens : le foie cesse de libérer du glucose. Le glucose quitte le sang et la glycémie redescend. À mesure qu'elle se rapproche de 0,9 g/L, la sécrétion d'insuline diminue : c'est une rétroaction négative.

**3.** Sans nouveau repas, les cellules continuent à consommer du glucose et la glycémie tend à baisser. Cette baisse stimule les cellules alpha : la sécrétion de **glucagon** augmente (on le voit déjà à 240 min : 105), celle d'insuline reste basse. Le glucagon agit sur le foie, où il stimule la dégradation du glycogène en glucose (glycogénolyse) et sa libération dans le sang. La glycémie se maintient ainsi vers 0,8 à 0,9 g/L pendant le jeûne.`,
      },
      {
        title: "Deux patients diabétiques",
        statement: String.raw`On dispose des résultats d'examens de deux patients et d'une personne témoin.

| | Témoin | Patient A | Patient B |
| --- | --- | --- | --- |
| Âge | 30 ans | 14 ans | 58 ans |
| Indice de masse corporelle (normal : 18,5 à 25) | 22 | 19 | 33 |
| Glycémie à jeun (g/L) | 0,9 | 2,4 | 1,6 |
| Insuline à jeun (unités arbitraires) | 10 | 1 | 22 |
| Anticorps dirigés contre les cellules bêta | absents | présents | absents |
| Glucose dans les urines | absent | présent | absent |

1. Montre que les deux patients sont diabétiques.
2. Identifie le type de diabète de chaque patient en justifiant avec les données.
3. Propose un traitement adapté à chacun et explique pourquoi le traitement du patient A ne peut pas être pris par la bouche.`,
        solution: String.raw`**1.** Le diabète est défini par une glycémie à jeun supérieure ou égale à 1,26 g/L (confirmée par une seconde mesure). Le patient A (2,4 g/L) et le patient B (1,6 g/L) dépassent ce seuil, contrairement au témoin (0,9 g/L) : ils sont tous deux en hyperglycémie chronique, donc diabétiques.

**2.**

- **Patient A : diabète de type 1.** Il est jeune (14 ans) et de corpulence normale. Son insuline est presque nulle (1 contre 10 chez le témoin) et il possède des anticorps dirigés contre ses propres cellules bêta. Son système immunitaire détruit les cellules qui sécrètent l'insuline : c'est une maladie auto-immune. Sans insuline, le glucose n'entre plus dans les cellules musculaires et adipeuses et n'est plus stocké par le foie. La glycémie est très élevée, au point que du glucose passe dans les urines.
- **Patient B : diabète de type 2.** Il a 58 ans et est obèse (indice de 33). Son insuline est supérieure à la normale (22 contre 10) et il n'a pas d'anticorps contre les cellules bêta : ses cellules bêta fonctionnent. Pourtant sa glycémie reste élevée : ses cellules cibles répondent mal à l'insuline. C'est l'insulinorésistance, favorisée par le surpoids.

**3.**

- Patient A : il faut apporter l'hormone manquante par des **injections d'insuline** (ou une pompe), à vie, en adaptant les doses aux repas et à l'activité. L'insuline est une protéine : avalée, elle serait digérée par les enzymes du tube digestif comme n'importe quelle protéine alimentaire et n'arriverait pas intacte dans le sang.
- Patient B : la priorité est de réduire l'insulinorésistance par une **alimentation équilibrée**, une **perte de poids** et une **activité physique régulière**. Des médicaments peuvent être ajoutés, et de l'insuline si le pancréas finit par s'épuiser.`,
      },
    ],
  },
  // ───────────────────────────── 10 ─────────────────────────────
  {
    id: "procreation",
    part: P2,
    title: "Procréation : du sexe génétique à la maîtrise de la reproduction",
    summary: "Expliquer la mise en place du sexe, la régulation hormonale de la fonction reproductrice chez l'homme et chez la femme, et le mode d'action des méthodes de maîtrise de la procréation.",
    minutes: 45,
    objectives: [
      "Expliquer le passage du sexe génétique au sexe phénotypique (gène SRY, hormones)",
      "Décrire la régulation de la sécrétion de testostérone chez l'homme",
      "Décrire les cycles ovarien et utérin et les hormones qui les contrôlent",
      "Distinguer rétrocontrôle négatif et rétrocontrôle positif",
      "Expliquer le mode d'action de la contraception, de la contragestion et de l'aide médicale à la procréation",
    ],
    lesson: String.raw`## 1. Du sexe génétique au sexe phénotypique

### Étape 1 : le sexe génétique

Il est fixé dès la fécondation par les chromosomes sexuels : **XX** pour une fille, **XY** pour un garçon.

### Étape 2 : le stade indifférencié

Pendant les premières semaines, l'embryon a le même aspect quel que soit son sexe génétique. Il possède deux **gonades indifférenciées** et deux paires de canaux : les **canaux de Wolff** et les **canaux de Müller**.

### Étape 3 : la différenciation des gonades (vers la 7e semaine)

Le chromosome Y porte le gène **SRY**. Ce gène s'exprime dans les gonades de l'embryon XY et commande la production d'une protéine qui déclenche leur transformation en **testicules**. En l'absence de chromosome Y, donc de gène SRY, les gonades deviennent des **ovaires**.

### Étape 4 : la différenciation des voies génitales

Elle dépend des **hormones** sécrétées par les testicules du fœtus.

| | Fœtus XY (testicules) | Fœtus XX (pas de testicule) |
| --- | --- | --- |
| Testostérone | présente : les canaux de Wolff se maintiennent et donnent les voies génitales masculines (épididymes, canaux déférents, vésicules séminales) | absente : les canaux de Wolff régressent |
| Hormone anti-müllérienne (AMH) | présente : les canaux de Müller régressent | absente : les canaux de Müller persistent et donnent les trompes, l'utérus et une partie du vagin |

Le sexe féminin se met donc en place en l'absence d'hormones testiculaires.

### Étape 5 : la puberté

À la puberté, la forte hausse des hormones sexuelles (testostérone, œstrogènes) rend les organes génitaux **fonctionnels** (production de gamètes) et fait apparaître les **caractères sexuels secondaires** : pilosité, mue de la voix, développement des seins, modification de la silhouette.

## 2. La régulation chez l'homme

Les testicules ont deux fonctions, continues de la puberté à la fin de la vie :

- produire les **spermatozoïdes** dans les tubes séminifères, avec l'aide des cellules de Sertoli ;
- sécréter la **testostérone**, par les **cellules de Leydig** situées entre les tubes. Cette hormone est indispensable à la production des spermatozoïdes et au maintien des caractères sexuels.

La concentration de testostérone est à peu près **constante**. Elle est contrôlée par le **complexe hypothalamo-hypophysaire**, à la base du cerveau :

1. des neurones de l'**hypothalamus** sécrètent une hormone, la **GnRH**, par brèves décharges (pulses) ;
2. la GnRH stimule l'**hypophyse**, qui sécrète deux hormones dans le sang : la **LH** et la **FSH** ;
3. la **LH** stimule les cellules de Leydig : sécrétion de testostérone. La **FSH** stimule les cellules de Sertoli : production de spermatozoïdes ;
4. la testostérone freine en retour l'hypothalamus et l'hypophyse : c'est un **rétrocontrôle négatif**.

Si la testostérone augmente, la sécrétion de GnRH et de LH diminue, donc le testicule est moins stimulé et la testostérone baisse. Et inversement. Le système se stabilise tout seul.

## 3. La régulation chez la femme

Le fonctionnement est **cyclique**, de la puberté à la ménopause. Un cycle dure en moyenne **28 jours** et commence par convention le premier jour des règles.

### Le cycle ovarien

| Phase | Jours | Dans l'ovaire | Hormones ovariennes |
| --- | --- | --- | --- |
| **Phase folliculaire** | 1 à 14 | un follicule grossit ; il contient l'ovocyte | **œstrogènes** (œstradiol) en quantité croissante, avec un pic vers le jour 12 ou 13 |
| **Ovulation** | 14 | le follicule mûr se rompt et libère l'ovocyte dans la trompe | |
| **Phase lutéale** | 14 à 28 | le follicule rompu devient le **corps jaune** | **progestérone** et œstrogènes ; chute en fin de cycle si le corps jaune régresse |

### Le cycle utérin

Les hormones ovariennes agissent sur l'utérus, leur organe cible.

- Jours 1 à 5 : la chute des hormones à la fin du cycle précédent provoque la destruction de la couche superficielle de la muqueuse utérine (endomètre). Ce sont les **règles**.
- Phase folliculaire : les œstrogènes font **épaissir** l'endomètre. Vers l'ovulation, ils rendent la glaire du col de l'utérus fluide et perméable aux spermatozoïdes.
- Phase lutéale : la progestérone **développe** l'endomètre (aspect de dentelle, nombreux vaisseaux), le rendant apte à accueillir un embryon. Elle empêche les contractions de l'utérus et rend la glaire épaisse.

### La commande par l'hypophyse et les rétrocontrôles

Comme chez l'homme, l'hypothalamus (GnRH) stimule l'hypophyse, qui sécrète **FSH** (elle stimule la croissance des follicules) et **LH**. Mais ici les rétrocontrôles changent au cours du cycle :

| Moment | Hormones ovariennes | Effet sur l'hypothalamus et l'hypophyse |
| --- | --- | --- |
| Début et milieu de phase folliculaire | œstrogènes en faible concentration | **rétrocontrôle négatif** : LH et FSH restent basses |
| Fin de phase folliculaire | œstrogènes en forte concentration pendant environ 2 jours | **rétrocontrôle positif** : sécrétion massive de LH, le **pic de LH** (et de FSH), qui **déclenche l'ovulation** environ 36 heures plus tard |
| Phase lutéale | progestérone et œstrogènes | **rétrocontrôle négatif** : LH et FSH basses, pas de nouvelle ovulation |

Sans fécondation, le corps jaune régresse : les hormones chutent, les règles surviennent, le frein sur l'hypophyse est levé, la FSH remonte et un nouveau cycle démarre. S'il y a fécondation, l'embryon sécrète une hormone (HCG) qui maintient le corps jaune : la progestérone reste élevée et il n'y a pas de règles.

## 4. La maîtrise de la procréation

### La contraception

Elle empêche la fécondation de façon réversible.

- **Pilule combinée** (œstrogène et progestatif de synthèse) : prise chaque jour, elle maintient un **rétrocontrôle négatif** permanent sur l'hypophyse. LH et FSH restent basses : pas de croissance folliculaire, **pas de pic de LH, donc pas d'ovulation**. De plus, la glaire reste épaisse et l'endomètre peu développé.
- **Pilule progestative, implant, stérilet hormonal** : action surtout sur la glaire et l'endomètre.
- **Stérilet au cuivre** : toxique pour les spermatozoïdes, empêche la nidation.
- **Préservatif** : barrière mécanique. C'est le seul moyen qui protège aussi des **infections sexuellement transmissibles**.
- **Contraception d'urgence** (« pilule du lendemain ») : à prendre le plus tôt possible après un rapport non protégé, dans un délai de 3 à 5 jours selon la molécule. Elle retarde ou bloque l'ovulation.

### La contragestion

Elle empêche la poursuite d'une grossesse débutante. Le **RU 486** (mifépristone) se fixe sur les **récepteurs de la progestérone** sans les activer. La progestérone ne peut plus agir : l'endomètre se détache et l'embryon est expulsé. C'est la base de l'interruption volontaire de grossesse médicamenteuse.

### L'aide médicale à la procréation (AMP)

Elle répond à l'infertilité d'un couple.

- **Insémination artificielle** : les spermatozoïdes sont déposés dans l'utérus au moment de l'ovulation.
- **Fécondation in vitro et transfert d'embryon (FIVETE)** : stimulation hormonale des ovaires, prélèvement de plusieurs ovocytes, fécondation en laboratoire, puis transfert d'un ou deux embryons dans l'utérus.
- **ICSI** : variante dans laquelle un spermatozoïde est injecté directement dans l'ovocyte.`,
    keyPoints: [
      "Le gène SRY du chromosome Y déclenche la formation des testicules ; la testostérone et l'AMH masculinisent ensuite les voies génitales.",
      "Chez l'homme : GnRH (hypothalamus), LH et FSH (hypophyse), testostérone (cellules de Leydig), avec rétrocontrôle négatif.",
      "Cycle ovarien : phase folliculaire (œstrogènes), ovulation au jour 14, phase lutéale (progestérone et œstrogènes du corps jaune).",
      "Les œstrogènes exercent un rétrocontrôle négatif à faible dose, positif à forte dose : le pic de LH déclenche l'ovulation.",
      "Les règles sont dues à la chute des hormones ovariennes en fin de cycle.",
      "Pilule combinée : rétrocontrôle négatif permanent, pas d'ovulation. RU 486 : blocage des récepteurs de la progestérone.",
    ],
    pitfalls: [
      "Confondre les hormones de l'hypophyse (LH, FSH) et celles des gonades (testostérone, œstrogènes, progestérone).",
      "Dire que le pic de LH est provoqué par la progestérone : il est provoqué par le pic d'œstrogènes de la fin de phase folliculaire.",
      "Confondre contraception (empêche la fécondation ou la nidation) et contragestion (interrompt une grossesse débutante).",
      "Croire que la pilule protège des infections sexuellement transmissibles : seul le préservatif le fait.",
    ],
    sources: [S.puberte, S.procreation, S.pvNerveux, S.annales],
    quiz: [
      { q: "Quel élément déclenche la transformation des gonades indifférenciées en testicules ?", choices: ["La testostérone maternelle", "Le gène SRY porté par le chromosome Y", "La présence de deux chromosomes X", "L'hormone anti-müllérienne"], answer: 1, explain: "Le gène SRY, sur le chromosome Y, commande la production d'une protéine qui oriente la gonade vers le testicule. L'AMH n'intervient qu'ensuite, sur les voies génitales." },
      { q: "Chez le fœtus masculin, quel est le rôle de l'hormone anti-müllérienne (AMH) ?", choices: ["Maintenir les canaux de Wolff", "Transformer la gonade en testicule", "Déclencher la puberté", "Faire régresser les canaux de Müller"], answer: 3, explain: "L'AMH, sécrétée par les testicules fœtaux, fait disparaître les canaux de Müller, qui auraient donné les trompes et l'utérus. C'est la testostérone qui maintient les canaux de Wolff." },
      { q: "Chez l'homme, quel est l'effet de la LH ?", choices: ["Elle stimule la sécrétion de testostérone par les cellules de Leydig", "Elle freine l'hypothalamus", "Elle déclenche l'ovulation", "Elle stimule la sécrétion de GnRH"], answer: 0, explain: "La LH, hormone de l'hypophyse, a pour cellules cibles les cellules de Leydig, qui sécrètent la testostérone." },
      { q: "Chez un animal mâle adulte, on retire les testicules. Comment évolue la concentration de LH dans le sang ?", choices: ["Elle devient nulle", "Elle ne change pas", "Elle augmente fortement", "Elle diminue de moitié"], answer: 2, explain: "Sans testostérone, le rétrocontrôle négatif sur l'hypothalamus et l'hypophyse disparaît : la sécrétion de LH (et de FSH) augmente." },
      { q: "Quel événement hormonal déclenche l'ovulation ?", choices: ["La chute de la progestérone", "Le pic de LH", "Le début des règles", "La sécrétion de HCG"], answer: 1, explain: "Le pic de LH, provoqué par le rétrocontrôle positif des œstrogènes à forte concentration, déclenche la rupture du follicule environ 36 heures plus tard." },
      { q: "Quelle structure sécrète la progestérone pendant la seconde moitié du cycle ?", choices: ["L'hypophyse", "Le follicule en croissance", "L'endomètre", "Le corps jaune"], answer: 3, explain: "Après l'ovulation, le follicule rompu se transforme en corps jaune, qui sécrète la progestérone et des œstrogènes." },
      { q: "Qu'est-ce qui provoque les règles ?", choices: ["Le pic de LH", "L'augmentation des œstrogènes", "La chute des concentrations d'œstrogènes et de progestérone", "L'ovulation"], answer: 2, explain: "En l'absence de fécondation, le corps jaune régresse. L'endomètre n'est plus soutenu par les hormones ovariennes et sa couche superficielle est éliminée." },
      { q: "Comment la pilule combinée empêche-t-elle l'ovulation ?", choices: ["Ses hormones de synthèse exercent un rétrocontrôle négatif qui supprime le pic de LH", "Elle détruit les follicules de l'ovaire", "Elle bloque les récepteurs de la progestérone", "Elle provoque un pic de LH permanent"], answer: 0, explain: "Les hormones de la pilule maintiennent LH et FSH à un niveau bas : pas de croissance folliculaire ni de pic de LH, donc pas d'ovulation. Bloquer les récepteurs de la progestérone est le mode d'action du RU 486." },
    ],
    flashcards: [
      { q: "Gène SRY", a: "Gène du chromosome Y qui déclenche la différenciation des gonades indifférenciées en testicules, vers la 7e semaine." },
      { q: "LH et FSH", a: "Hormones sécrétées par l'hypophyse sous l'effet de la GnRH. Elles stimulent les gonades : testicules (testostérone, spermatozoïdes) ou ovaires (follicules, ovulation)." },
      { q: "Rétrocontrôle négatif / positif", a: "Négatif : l'hormone de la gonade freine l'hypothalamus et l'hypophyse. Positif : elle les stimule (œstrogènes à forte dose en fin de phase folliculaire, d'où le pic de LH)." },
      { q: "Corps jaune", a: "Structure issue du follicule après l'ovulation. Il sécrète progestérone et œstrogènes en phase lutéale et régresse en l'absence de fécondation." },
      { q: "Contraception / contragestion", a: "Contraception : empêche la fécondation ou la nidation (pilule, préservatif, stérilet). Contragestion : interrompt une grossesse débutante (RU 486, anti-progestérone)." },
      { q: "FIVETE", a: "Fécondation in vitro et transfert d'embryon : stimulation ovarienne, recueil d'ovocytes, fécondation au laboratoire, transfert de l'embryon dans l'utérus." },
    ],
    exercises: [
      {
        title: "Le contrôle de la sécrétion de testostérone",
        statement: String.raw`On réalise une série d'expériences sur des rats mâles adultes et on mesure les concentrations sanguines de LH et de testostérone (unités arbitraires).

| Expérience | LH | Testostérone |
| --- | --- | --- |
| 1. Rat témoin | 10 | 10 |
| 2. Ablation de l'hypophyse | 0 | 1 |
| 3. Ablation de l'hypophyse, puis injections de LH | (injectée) | 9 |
| 4. Castration (ablation des testicules) | 45 | 0 |
| 5. Castration, puis injections de testostérone | 11 | (injectée) |

Chez le rat de l'expérience 2, on observe en outre une atrophie des testicules et un arrêt de la production de spermatozoïdes.

1. Que montrent les expériences 2 et 3 ?
2. Que montrent les expériences 4 et 5 ?
3. Construis, sous forme de texte ou de schéma décrit, la boucle de régulation de la testostérone.`,
        solution: String.raw`**1. Expériences 2 et 3.** Sans hypophyse, la LH disparaît et la testostérone s'effondre (1 contre 10) ; les testicules s'atrophient. L'hypophyse est donc **nécessaire** au fonctionnement des testicules. Comme elle est située loin des testicules, elle agit à distance, par voie sanguine. L'expérience 3 le confirme : des injections de LH rétablissent presque la testostérone (9). **La LH, hormone de l'hypophyse, stimule la sécrétion de testostérone** par les testicules (cellules de Leydig).

**2. Expériences 4 et 5.** Après castration, il n'y a plus de testostérone et la LH est multipliée par 4,5 (45 contre 10). Les testicules exerçaient donc un **frein** sur la sécrétion de LH. L'expérience 5 montre que ce frein est dû à la testostérone : son injection ramène la LH à une valeur normale (11). **La testostérone exerce un rétrocontrôle négatif** sur la sécrétion de LH (au niveau de l'hypophyse et de l'hypothalamus).

**3. Boucle de régulation.**

- L'hypothalamus sécrète la GnRH, qui stimule l'hypophyse.
- L'hypophyse sécrète la LH (et la FSH), transportée par le sang.
- La LH stimule les cellules de Leydig du testicule, qui sécrètent la testostérone. La FSH, avec la testostérone, permet la production des spermatozoïdes.
- La testostérone freine en retour l'hypothalamus et l'hypophyse (flèche de retour marquée d'un signe « moins »).

Conséquence : si la testostérone augmente, la LH diminue, le testicule est moins stimulé et la testostérone redescend ; si elle diminue, le frein se relâche, la LH augmente et la testostérone remonte. La concentration de testostérone est ainsi maintenue à peu près constante.`,
      },
      {
        title: "Question de synthèse : pilule contraceptive et RU 486",
        statement: String.raw`Une femme prend une pilule contraceptive combinée. Des dosages réalisés pendant un mois montrent que ses concentrations de LH et de FSH restent basses et constantes, sans aucun pic.

1. Explique, à partir de tes connaissances sur le cycle, comment cette pilule empêche une grossesse.
2. Le RU 486 est une molécule dont la forme ressemble à celle de la progestérone. Explique son mode d'action et dis pourquoi ce n'est pas un contraceptif.`,
        solution: String.raw`**1. La pilule combinée.**

Dans un cycle naturel, la FSH fait grossir un follicule, qui sécrète de plus en plus d'œstrogènes. En fin de phase folliculaire, la forte concentration d'œstrogènes exerce un rétrocontrôle positif sur le complexe hypothalamo-hypophysaire : il se produit un pic de LH, qui déclenche l'ovulation.

La pilule combinée contient un œstrogène et un progestatif de synthèse, pris chaque jour à dose constante. Ces hormones exercent en permanence un **rétrocontrôle négatif** sur l'hypothalamus et l'hypophyse, comme pendant la phase lutéale. Conséquences, visibles sur les dosages :

- la FSH reste basse : aucun follicule n'arrive à maturité, il n'y a pas de pic d'œstrogènes naturels ;
- la LH reste basse, sans pic : **il n'y a pas d'ovulation**. Sans ovocyte, pas de fécondation possible.

Deux effets complémentaires renforcent l'efficacité : le progestatif rend la glaire du col de l'utérus épaisse, imperméable aux spermatozoïdes, et l'endomètre reste peu développé, donc peu favorable à une nidation.

**2. Le RU 486.**

La progestérone agit sur les cellules de l'endomètre en se fixant sur des récepteurs spécifiques. Elle maintient la muqueuse utérine pendant la phase lutéale et pendant la grossesse.

Le RU 486 a une forme voisine de celle de la progestérone : il se fixe sur les **mêmes récepteurs**, mais sans déclencher la réponse de la cellule. Il occupe la place de la progestérone, qui ne peut plus agir. L'endomètre se comporte alors comme si la progestérone avait chuté : il se détache, comme lors des règles, et l'embryon implanté est expulsé (on y associe un médicament qui provoque des contractions de l'utérus).

Le RU 486 n'empêche ni l'ovulation ni la fécondation : il agit **après** la nidation, en interrompant une grossesse débutante. C'est donc un **contragestif**, utilisé pour l'interruption volontaire de grossesse médicamenteuse, et non un contraceptif.`,
      },
    ],
  },
  // ───────────────────────────── 11 ─────────────────────────────
  {
    id: "immunite-innee",
    part: P2,
    title: "L'immunité innée et la réaction inflammatoire",
    summary: "Décrire la première ligne de défense de l'organisme : barrières naturelles, réaction inflammatoire, phagocytose et lien avec l'immunité adaptative.",
    minutes: 35,
    objectives: [
      "Distinguer le soi et le non-soi et citer les barrières naturelles",
      "Énoncer les caractéristiques de l'immunité innée",
      "Décrire les étapes de la réaction inflammatoire, ses cellules et ses médiateurs",
      "Décrire la phagocytose et le rôle des cellules présentatrices d'antigène",
      "Expliquer le mode d'action des anti-inflammatoires",
    ],
    lesson: String.raw`## 1. Le soi et le non-soi

Le système immunitaire protège l'**intégrité** de l'organisme. Pour cela, il distingue :

- le **soi** : l'ensemble des molécules propres à l'organisme. Chaque cellule porte à sa surface des protéines marqueurs de son identité, les molécules du **CMH** (complexe majeur d'histocompatibilité), différentes d'un individu à l'autre ;
- le **non-soi** : tout ce qui est étranger (bactéries, virus, champignons, parasites, cellules greffées) ou le **soi modifié** (cellule infectée par un virus, cellule cancéreuse).

Un **antigène** est une molécule reconnue comme étrangère par le système immunitaire et capable de déclencher une réponse.

## 2. Les barrières naturelles

Avant toute réaction immunitaire, l'organisme empêche l'entrée des microbes :

- barrière **mécanique** : la peau, les muqueuses, le mucus et les cils des voies respiratoires ;
- barrière **chimique** : acidité de l'estomac et de la peau, enzyme antibactérienne (lysozyme) des larmes et de la salive ;
- barrière **biologique** : les bactéries du microbiote (peau, intestin) occupent le terrain.

Quand un microbe franchit ces barrières (plaie, piqûre), c'est la **contamination**. S'il se multiplie, c'est l'**infection**. L'immunité innée intervient alors.

## 3. Les caractéristiques de l'immunité innée

| Caractéristique | Immunité innée |
| --- | --- |
| Mise en place | présente dès la naissance, sans apprentissage |
| Délai d'action | **immédiat** (quelques minutes à quelques heures) |
| Spécificité | **non spécifique** : même réaction quel que soit le microbe |
| Mémoire | **aucune** : même réponse à chaque rencontre |
| Répartition | chez **tous les animaux** ; mécanismes très conservés au cours de l'évolution |

Elle repose sur des cellules dites **sentinelles**, présentes en permanence dans les tissus : les **mastocytes**, les **macrophages** et les **cellules dendritiques**. Ces cellules portent des **récepteurs** capables de reconnaître des motifs moléculaires **communs à de nombreux micro-organismes** (par exemple des constituants de la paroi des bactéries) et absents de nos cellules. Un petit nombre de récepteurs suffit donc à détecter un très grand nombre de microbes différents.

## 4. La réaction inflammatoire aiguë

C'est la réponse type de l'immunité innée. Elle est la même quelle que soit l'agression : infection, coupure, brûlure.

### Les quatre symptômes

**Rougeur, chaleur, gonflement (œdème), douleur.**

### Les étapes

1. **Détection.** Les cellules sentinelles reconnaissent le microbe (ou les signaux émis par les cellules abîmées) grâce à leurs récepteurs.
2. **Libération de médiateurs chimiques de l'inflammation.** Les mastocytes libèrent de l'**histamine**. Les macrophages et les cellules dendritiques sécrètent des **cytokines** (comme le TNF) et des **prostaglandines**.
3. **Réaction des vaisseaux sanguins.** Sous l'effet de ces médiateurs :
   - les vaisseaux se dilatent (**vasodilatation**) : le sang afflue, d'où la **rougeur** et la **chaleur** ;
   - leur paroi devient plus perméable : du plasma sort vers le tissu, d'où le **gonflement** ;
   - les prostaglandines stimulent les récepteurs de la douleur, d'où la **douleur**.
4. **Recrutement de cellules.** Attirés par les médiateurs, des globules blancs quittent le sang en se glissant entre les cellules de la paroi des capillaires : c'est la **diapédèse**. Arrivent d'abord les **granulocytes** (polynucléaires), puis les **monocytes**, qui se transforment en macrophages dans le tissu.
5. **Phagocytose** des microbes et des débris par les granulocytes et les macrophages.
6. **Réparation** du tissu.

Les symptômes désagréables de l'inflammation sont donc les signes visibles d'une défense efficace. Le pus qui se forme parfois est un mélange de phagocytes morts, de microbes et de débris.

## 5. La phagocytose

La **phagocytose** est l'ingestion et la destruction d'un élément étranger par une cellule, le **phagocyte**. Elle se déroule en quatre étapes :

1. **Adhésion** : le microbe se fixe sur les récepteurs de la membrane du phagocyte.
2. **Ingestion** : la membrane se déforme, entoure le microbe et l'enferme dans une vésicule.
3. **Digestion** : des vésicules remplies d'enzymes (les lysosomes) fusionnent avec cette vésicule. Les enzymes détruisent le microbe.
4. **Rejet** des débris à l'extérieur de la cellule.

> Schéma à savoir refaire : quatre dessins d'une même cellule. Une bactérie collée à la membrane ; la membrane qui l'entoure ; la bactérie dans une vésicule rejointe par de petites vésicules d'enzymes ; les débris expulsés.

Dans la majorité des cas, la réaction inflammatoire suffit à éliminer l'infection en quelques jours.

## 6. Le lien avec l'immunité adaptative : la présentation de l'antigène

Si l'infection persiste, l'immunité innée **prépare** la réponse adaptative. Les **cellules dendritiques** (et les macrophages) ne détruisent pas totalement le microbe phagocyté : elles en conservent de petits fragments, des **peptides antigéniques**, qu'elles exposent à leur surface, associés à leurs molécules du CMH. Elles deviennent des **cellules présentatrices d'antigène** (CPA).

Les cellules dendritiques quittent alors le tissu infecté, gagnent par la lymphe le **ganglion lymphatique** le plus proche et y **présentent l'antigène aux lymphocytes T**. C'est le point de départ de l'immunité adaptative (chapitre suivant). Le gonflement des ganglions lors d'une infection en est le signe.

## 7. Aider l'organisme : les anti-inflammatoires

Quand l'inflammation est trop forte ou trop douloureuse, ou quand elle devient chronique et abîme les tissus, on peut la limiter par des médicaments.

| Famille | Exemples | Mode d'action |
| --- | --- | --- |
| Anti-inflammatoires non stéroïdiens (AINS) | aspirine, ibuprofène | ils bloquent l'enzyme (la cyclo-oxygénase) qui fabrique les **prostaglandines** : moins de douleur, de fièvre et de gonflement |
| Anti-inflammatoires stéroïdiens | corticoïdes (dérivés de la cortisone) | ils freinent la production de nombreux médiateurs de l'inflammation ; action plus puissante |

Ces médicaments traitent les **symptômes**, pas la cause : ils ne tuent pas les microbes. Comme ils freinent une réaction de défense, ils peuvent masquer ou aggraver une infection. Le paracétamol, lui, calme la douleur et la fièvre mais n'est pas un anti-inflammatoire.

## 8. Immunité innée et immunité adaptative

| | Innée | Adaptative |
| --- | --- | --- |
| Délai | immédiat | plusieurs jours lors du premier contact |
| Spécificité | large | très étroite (un antigène précis) |
| Mémoire | non | oui |
| Cellules | mastocytes, granulocytes, macrophages, cellules dendritiques | lymphocytes B et T |
| Présente chez | tous les animaux | les vertébrés seulement |

Les deux immunités coopèrent : l'innée contient l'infection et déclenche l'adaptative ; en retour, les anticorps produits par l'adaptative facilitent la phagocytose.`,
    keyPoints: [
      "L'immunité innée est immédiate, non spécifique, sans mémoire et présente chez tous les animaux.",
      "Les cellules sentinelles (mastocytes, macrophages, cellules dendritiques) détectent les microbes grâce à des récepteurs reconnaissant des motifs communs.",
      "Réaction inflammatoire : médiateurs chimiques, vasodilatation, sortie de plasma, diapédèse, phagocytose ; symptômes : rougeur, chaleur, gonflement, douleur.",
      "Phagocytose en quatre étapes : adhésion, ingestion, digestion, rejet des débris.",
      "Les cellules dendritiques présentent des peptides antigéniques sur leur CMH aux lymphocytes T dans les ganglions : elles déclenchent l'immunité adaptative.",
      "Les anti-inflammatoires (aspirine, ibuprofène) bloquent la synthèse des prostaglandines.",
    ],
    pitfalls: [
      "Dire que l'immunité innée est spécifique d'un microbe : elle reconnaît des motifs communs à de nombreux microbes.",
      "Considérer l'inflammation comme une maladie : c'est une réaction de défense normale.",
      "Confondre anti-inflammatoire et antibiotique : l'anti-inflammatoire ne détruit pas les microbes.",
      "Oublier que la phagocytose sert aussi à préparer la présentation de l'antigène.",
    ],
    sources: [S.immunite, S.pathogenes, S.pvImmunite],
    quiz: [
      { q: "Laquelle de ces propositions caractérise l'immunité innée ?", choices: ["Elle met plusieurs jours à se mettre en place", "Elle garde la mémoire des microbes rencontrés", "Elle est rapide et non spécifique", "Elle n'existe que chez les vertébrés"], answer: 2, explain: "L'immunité innée agit immédiatement, de la même façon quel que soit le microbe, et sans mémoire. Elle existe chez tous les animaux." },
      { q: "Quels sont les quatre symptômes de la réaction inflammatoire ?", choices: ["Rougeur, chaleur, gonflement, douleur", "Fièvre, toux, fatigue, pâleur", "Rougeur, démangeaison, fièvre, anémie", "Chaleur, sueur, pâleur, douleur"], answer: 0, explain: "La vasodilatation explique rougeur et chaleur, la sortie de plasma le gonflement, les prostaglandines la douleur." },
      { q: "Quelle cellule libère l'histamine au début de la réaction inflammatoire ?", choices: ["Le lymphocyte B", "Le mastocyte", "Le globule rouge", "Le plasmocyte"], answer: 1, explain: "Les mastocytes, cellules sentinelles des tissus, libèrent de l'histamine, qui provoque la dilatation des vaisseaux et augmente leur perméabilité." },
      { q: "Qu'appelle-t-on la diapédèse ?", choices: ["La destruction d'une bactérie par des enzymes", "La dilatation des vaisseaux sanguins", "La multiplication des globules blancs", "La sortie des globules blancs du sang à travers la paroi des capillaires"], answer: 3, explain: "Attirés par les médiateurs chimiques, les granulocytes et les monocytes traversent la paroi des capillaires pour rejoindre le tissu infecté." },
      { q: "Dans quel ordre se déroulent les étapes de la phagocytose ?", choices: ["Ingestion, adhésion, rejet, digestion", "Adhésion, digestion, ingestion, rejet", "Adhésion, ingestion, digestion, rejet", "Digestion, adhésion, ingestion, rejet"], answer: 2, explain: "Le microbe se fixe au phagocyte, est englobé dans une vésicule, digéré par des enzymes, puis les débris sont rejetés." },
      { q: "Comment les cellules de l'immunité innée reconnaissent-elles un très grand nombre de microbes différents ?", choices: ["Elles possèdent un récepteur différent pour chaque microbe existant", "Elles produisent des anticorps", "Elles gardent en mémoire les infections passées", "Leurs récepteurs reconnaissent des motifs moléculaires communs à de nombreux microbes"], answer: 3, explain: "Un nombre limité de récepteurs suffit, car chacun reconnaît une structure partagée par de nombreux micro-organismes et absente de nos cellules." },
      { q: "Quel est le rôle d'une cellule dendritique après avoir phagocyté une bactérie ?", choices: ["Elle migre vers un ganglion et présente des peptides antigéniques aux lymphocytes T", "Elle sécrète des anticorps", "Elle se transforme en lymphocyte", "Elle libère de l'histamine dans le sang"], answer: 0, explain: "La cellule dendritique est une cellule présentatrice d'antigène : elle expose des fragments du microbe sur son CMH et déclenche ainsi la réponse adaptative." },
      { q: "Pourquoi l'ibuprofène diminue-t-il la douleur et le gonflement lors d'une inflammation ?", choices: ["Il tue les bactéries responsables", "Il bloque la synthèse des prostaglandines", "Il stimule la phagocytose", "Il empêche la multiplication des virus"], answer: 1, explain: "L'ibuprofène inhibe l'enzyme qui fabrique les prostaglandines, médiateurs de la douleur et de l'inflammation. Il n'agit pas sur les microbes." },
    ],
    flashcards: [
      { q: "Immunité innée", a: "Première ligne de défense : immédiate, non spécifique, sans mémoire, présente dès la naissance et chez tous les animaux." },
      { q: "Médiateurs chimiques de l'inflammation", a: "Molécules libérées par les cellules sentinelles (histamine, cytokines, prostaglandines) qui provoquent la vasodilatation, la sortie de plasma, la douleur et l'attraction des phagocytes." },
      { q: "Diapédèse", a: "Passage des globules blancs du sang vers le tissu infecté, à travers la paroi des capillaires." },
      { q: "Phagocytose", a: "Ingestion et digestion d'un élément étranger par un phagocyte (granulocyte, macrophage, cellule dendritique) : adhésion, ingestion, digestion, rejet." },
      { q: "Cellule présentatrice d'antigène (CPA)", a: "Cellule (surtout dendritique) qui expose à sa surface des peptides antigéniques associés à son CMH et les présente aux lymphocytes T dans les ganglions." },
      { q: "Mode d'action des anti-inflammatoires non stéroïdiens", a: "Ils bloquent l'enzyme qui synthétise les prostaglandines : la douleur, la fièvre et le gonflement diminuent." },
    ],
    exercises: [
      {
        title: "Suivi d'une réaction inflammatoire",
        statement: String.raw`On injecte des bactéries sous la peau de souris, puis on prélève le tissu à différents moments pour y compter les cellules et les bactéries (pour un même volume de tissu).

**Document 1.**

| Temps après l'injection (h) | 0 | 2 | 6 | 12 | 24 | 48 |
| --- | --- | --- | --- | --- | --- | --- |
| Bactéries (milliers) | 1000 | 1500 | 1200 | 400 | 50 | 0 |
| Granulocytes | 5 | 40 | 300 | 500 | 200 | 30 |
| Macrophages | 20 | 25 | 60 | 150 | 300 | 250 |

**Document 2.** Chez un second lot de souris, on administre de l'ibuprofène juste avant l'injection. Mesures à 6 h :

| | Sans ibuprofène | Avec ibuprofène |
| --- | --- | --- |
| Prostaglandines dans le tissu (unités arbitraires) | 100 | 15 |
| Gonflement de la zone (augmentation du volume en %) | 60 | 20 |

1. Décris l'évolution du nombre de bactéries et des deux types de cellules (document 1).
2. Explique l'arrivée des granulocytes et des macrophages dans le tissu et leur rôle.
3. À partir du document 2, explique l'action de l'ibuprofène.`,
        solution: String.raw`**1. Description.**

- Les bactéries se multiplient d'abord (de 1000 à 1500 milliers en 2 h), puis leur nombre diminue de plus en plus vite et elles ont disparu à 48 h.
- Les granulocytes, presque absents au départ (5), augmentent très vite : ils sont multipliés par 100 en 12 h (500), puis diminuent.
- Les macrophages, peu nombreux au départ (20), augmentent plus tardivement : leur maximum (300) est atteint à 24 h, et ils restent nombreux à 48 h.

La diminution des bactéries commence quand les phagocytes deviennent nombreux dans le tissu.

**2. Explication.** Les cellules sentinelles du tissu (mastocytes, macrophages résidents, cellules dendritiques) reconnaissent les bactéries grâce à leurs récepteurs et libèrent des médiateurs chimiques de l'inflammation (histamine, cytokines, prostaglandines). Ces médiateurs provoquent la dilatation des capillaires, augmentent leur perméabilité et attirent les globules blancs du sang. Les granulocytes traversent les premiers la paroi des capillaires (diapédèse), ce qui explique leur augmentation rapide. Les monocytes du sang les suivent et se transforment en macrophages dans le tissu, d'où l'augmentation plus tardive des macrophages.

Granulocytes et macrophages sont des phagocytes : ils fixent les bactéries, les ingèrent dans une vésicule et les digèrent grâce à des enzymes. C'est ce qui explique la disparition des bactéries en 48 h. Les macrophages éliminent aussi les débris et les granulocytes morts, ce qui explique qu'ils restent nombreux en fin de réaction.

**3. Ibuprofène.** Avec l'ibuprofène, la quantité de prostaglandines est divisée par près de 7 (15 contre 100) et le gonflement est trois fois plus faible (20 % contre 60 %). L'ibuprofène **bloque la synthèse des prostaglandines** (il inhibe l'enzyme qui les fabrique). Or les prostaglandines sont des médiateurs de l'inflammation qui participent à la vasodilatation, à la sortie de plasma et à la douleur. En réduisant leur production, l'ibuprofène diminue les symptômes de l'inflammation. Il n'agit pas sur les bactéries elles-mêmes.`,
      },
      {
        title: "Question de synthèse : de l'écharde au ganglion",
        statement: String.raw`Une personne se plante une écharde dans le doigt. Quelques heures plus tard, la zone est rouge, chaude, gonflée et douloureuse. Deux jours après, un ganglion de l'aisselle est légèrement gonflé.

En une quinzaine de lignes, explique l'origine de ces symptômes et la succession des événements depuis l'entrée des bactéries jusqu'au gonflement du ganglion.`,
        solution: String.raw`**L'entrée des microbes.** L'écharde a traversé la peau, qui constitue normalement une barrière. Des bactéries pénètrent dans le tissu et commencent à s'y multiplier : c'est une infection.

**La détection et les médiateurs.** Des cellules sentinelles présentes dans le tissu (mastocytes, macrophages, cellules dendritiques) reconnaissent les bactéries grâce à des récepteurs qui détectent des motifs communs à de nombreux microbes. Elles libèrent aussitôt des médiateurs chimiques : histamine, cytokines, prostaglandines.

**L'origine des symptômes.** Ces médiateurs agissent sur les vaisseaux sanguins voisins. Leur dilatation augmente le débit de sang : la zone devient rouge et chaude. L'augmentation de la perméabilité des capillaires laisse sortir du plasma : le doigt gonfle. Les prostaglandines stimulent les récepteurs de la douleur.

**L'élimination des bactéries.** Les médiateurs attirent des globules blancs, qui sortent des capillaires par diapédèse : d'abord des granulocytes, puis des monocytes qui deviennent des macrophages. Ces cellules phagocytent les bactéries : adhésion, ingestion dans une vésicule, digestion par des enzymes, rejet des débris.

**Le ganglion.** Des cellules dendritiques qui ont phagocyté des bactéries exposent à leur surface des peptides antigéniques associés à leurs molécules du CMH. Elles migrent par la lymphe jusqu'au ganglion lymphatique le plus proche, ici celui de l'aisselle. Elles y présentent l'antigène aux lymphocytes T, ce qui déclenche la multiplication des lymphocytes spécifiques : le ganglion gonfle. C'est le début de la réponse immunitaire adaptative, qui prendra le relais si l'immunité innée ne suffit pas.

**Conclusion.** La réaction inflammatoire est une réponse innée, rapide et non spécifique. Ses symptômes sont le signe d'une défense en cours.`,
      },
    ],
  },
  // ───────────────────────────── 12 ─────────────────────────────
  {
    id: "immunite-adaptative",
    part: P2,
    title: "L'immunité adaptative, la mémoire et la vaccination",
    summary: "Expliquer comment les lymphocytes B et T éliminent spécifiquement un antigène, comment se construit la mémoire immunitaire et pourquoi le VIH effondre les défenses.",
    minutes: 45,
    objectives: [
      "Décrire la structure et le rôle des anticorps",
      "Expliquer les étapes de sélection, d'amplification et de différenciation clonales",
      "Distinguer les rôles des lymphocytes B, T CD4 et T CD8",
      "Expliquer la mémoire immunitaire et le principe de la vaccination",
      "Expliquer les conséquences de l'infection par le VIH",
    ],
    lesson: String.raw`## 1. Une immunité spécifique, propre aux vertébrés

L'immunité **adaptative** complète l'immunité innée. Elle est **spécifique** (dirigée contre un antigène précis), **plus lente** à se mettre en place lors du premier contact (plusieurs jours) et dotée d'une **mémoire**. Ses cellules sont les **lymphocytes**, fabriqués dans la moelle osseuse.

| | Lymphocytes B (LB) | Lymphocytes T (LT) |
| --- | --- | --- |
| Lieu de maturation | moelle osseuse | thymus |
| Récepteur | **anticorps membranaire** | **récepteur T** |
| Ce qu'ils reconnaissent | l'antigène libre, directement | un **peptide antigénique présenté** par une molécule du CMH à la surface d'une cellule |
| Deux catégories | | LT **CD4** et LT **CD8** |

Chaque lymphocyte porte des milliers de récepteurs **tous identiques**, spécifiques d'un seul antigène. Mais il existe des millions de lymphocytes différents : l'ensemble forme le **répertoire immunitaire**. Ces récepteurs sont fabriqués au hasard, **avant tout contact** avec les antigènes. Les lymphocytes qui reconnaîtraient les molécules du soi sont éliminés pendant leur maturation.

## 2. Les anticorps

Un **anticorps** (ou immunoglobuline) est une protéine en forme de Y, formée de **quatre chaînes** : deux chaînes lourdes identiques et deux chaînes légères identiques.

- La **partie constante** (le pied du Y) est la même pour tous les anticorps d'une même classe. Elle peut être reconnue par des récepteurs des phagocytes.
- La **partie variable** (l'extrémité des deux bras) diffère d'un anticorps à l'autre. Elle forme **deux sites de fixation** identiques, de forme complémentaire d'un antigène précis.

> Schéma à savoir refaire : un Y. Chaque bras est doublé à l'extérieur par un trait plus court (chaîne légère). Tu colories les deux extrémités des bras (parties variables, sites de fixation de l'antigène) et tu légendes le pied (partie constante).

Les anticorps ne détruisent pas eux-mêmes l'antigène. En se fixant sur lui, ils forment un **complexe immun** :

- ils **neutralisent** l'antigène (un virus recouvert d'anticorps ne peut plus entrer dans une cellule) ;
- ils **facilitent la phagocytose** : les phagocytes fixent la partie constante des anticorps et ingèrent le complexe.

Une personne **séropositive** pour un microbe possède dans son sang des anticorps dirigés contre lui.

## 3. Les trois étapes de la réponse adaptative

### Étape 1 : la sélection clonale

Dans les ganglions lymphatiques, l'antigène rencontre les lymphocytes. Seuls les quelques lymphocytes dont le récepteur est **complémentaire** de l'antigène le reconnaissent et sont activés. C'est l'antigène qui **sélectionne** les clones capables de le reconnaître.

- Les LB reconnaissent directement l'antigène.
- Les LT CD4 et CD8 reconnaissent le peptide antigénique présenté par les cellules présentatrices d'antigène (cellules dendritiques).

### Étape 2 : l'amplification clonale

Les lymphocytes sélectionnés se **multiplient** par mitoses successives. Chacun donne un **clone** de milliers de cellules identiques, de même spécificité.

### Étape 3 : la différenciation

| Lymphocyte sélectionné | Cellules effectrices obtenues | Action |
| --- | --- | --- |
| LB | **plasmocytes** | sécrètent en grande quantité des **anticorps** solubles, de même spécificité que l'anticorps membranaire du LB d'origine |
| LT CD8 | **LT cytotoxiques** | détruisent les **cellules infectées** par un virus (ou cancéreuses) |
| LT CD4 | **LT auxiliaires** | sécrètent des messagers chimiques, les **interleukines** |

Dans chaque cas, une partie des cellules devient des **cellules mémoire**.

### Le rôle central des LT CD4

Les LT auxiliaires sécrètent en particulier l'**interleukine 2**. Cette molécule est indispensable : elle stimule la multiplication et la différenciation des LB et des LT CD8 sélectionnés. Sans LT CD4, il n'y a ni production efficace d'anticorps, ni LT cytotoxiques. Les LT CD4 sont les **chefs d'orchestre** de la réponse adaptative.

### L'action des LT cytotoxiques

Une cellule infectée par un virus expose à sa surface, sur ses molécules du CMH, des peptides du virus. Le LT cytotoxique spécifique s'y fixe par son récepteur T, puis libère des molécules (perforine et enzymes) qui provoquent la **mort de la cellule infectée**. Le virus ne peut plus s'y multiplier. Les débris sont éliminés par phagocytose.

Les anticorps agissent donc sur les antigènes **libres** dans les liquides de l'organisme, les LT cytotoxiques sur les **cellules infectées**.

## 4. La mémoire immunitaire

Après l'élimination de l'antigène, les cellules effectrices meurent, mais les **cellules mémoire** (LB mémoire, LT mémoire) persistent pendant des années. Elles sont plus nombreuses que les lymphocytes de départ et réagissent plus vite.

| | Réponse primaire (premier contact) | Réponse secondaire (contact suivant) |
| --- | --- | --- |
| Délai | long (une à deux semaines) | court (quelques jours) |
| Quantité d'anticorps | faible | beaucoup plus élevée |
| Durée | brève | prolongée |

Lors d'un second contact, le microbe est souvent éliminé avant l'apparition de la maladie. Cette protection est **spécifique** : la mémoire contre un antigène ne protège pas contre un autre.

## 5. La vaccination

La **vaccination** consiste à introduire dans l'organisme un antigène **rendu inoffensif** : microbe tué ou atténué, fragment de microbe, toxine inactivée, ou ARN messager faisant produire l'antigène par nos cellules. L'organisme déclenche une réponse primaire sans subir la maladie et fabrique des **cellules mémoire**. Si le vrai microbe se présente ensuite, la réponse est de type secondaire : rapide et intense.

- Les **adjuvants** ajoutés à certains vaccins déclenchent la réaction inflammatoire innée, indispensable au démarrage de la réponse adaptative.
- Les **rappels** entretiennent et augmentent le stock de cellules mémoire.
- La vaccination est **préventive** et protège aussi la collectivité : quand la plupart des personnes sont vaccinées, le microbe circule mal.

## 6. Le phénotype immunitaire évolue au cours de la vie

Le **phénotype immunitaire** est l'ensemble des spécificités des lymphocytes et des anticorps présents chez un individu à un moment donné. Il change en permanence : de nouveaux lymphocytes sont produits, et chaque infection ou vaccination ajoute de nouvelles cellules mémoire. Deux personnes, même de vrais jumeaux, n'ont donc pas le même phénotype immunitaire : il dépend du génotype **et** de l'histoire de chacun.

## 7. Un exemple d'immunodéficience : le VIH

Le **VIH** (virus de l'immunodéficience humaine) est un virus à ARN. Il se transmet par voie sexuelle, par le sang et de la mère à l'enfant. Il infecte les cellules qui portent la protéine CD4, surtout les **LT CD4**. Son ARN y est copié en ADN par une enzyme virale (la transcriptase inverse), et cet ADN s'intègre à celui de la cellule, qui se met à fabriquer de nouveaux virus.

| Phase | Durée | Ce qui se passe |
| --- | --- | --- |
| **Primo-infection** | quelques semaines | le virus se multiplie fortement ; symptômes proches d'une grippe ; des anticorps anti-VIH apparaissent : la personne devient **séropositive** |
| **Phase asymptomatique** | plusieurs années sans traitement | anticorps et LT cytotoxiques contiennent le virus sans l'éliminer ; le nombre de LT CD4 diminue lentement |
| **SIDA** (syndrome d'immunodéficience acquise) | | les LT CD4 passent sous 200 par microlitre de sang ; sans eux, les réponses adaptatives s'effondrent et des **maladies opportunistes** se développent |

Les trithérapies bloquent la multiplication du virus : elles ne l'éliminent pas, mais empêchent l'évolution vers le SIDA et la transmission. Cet exemple confirme le rôle central des LT CD4.`,
    keyPoints: [
      "Chaque lymphocyte porte un seul type de récepteur, spécifique d'un antigène ; le répertoire est constitué avant tout contact.",
      "Un anticorps est une protéine en Y (2 chaînes lourdes, 2 légères) avec deux sites de fixation identiques ; il neutralise l'antigène et facilite la phagocytose.",
      "Réponse adaptative : sélection clonale, amplification clonale, différenciation (plasmocytes, LT cytotoxiques, LT auxiliaires, cellules mémoire).",
      "Les LT CD4 auxiliaires sécrètent l'interleukine 2, indispensable aux LB et aux LT CD8.",
      "La réponse secondaire est plus rapide, plus forte et plus durable grâce aux cellules mémoire ; la vaccination exploite cette mémoire.",
      "Le VIH détruit les LT CD4 : les réponses adaptatives s'effondrent (SIDA).",
    ],
    pitfalls: [
      "Dire que l'antigène « fabrique » ou « façonne » le lymphocyte : il sélectionne un lymphocyte qui existait déjà.",
      "Écrire que les anticorps détruisent les microbes : ils les neutralisent, la destruction est assurée par les phagocytes.",
      "Confondre LB (reconnaissance de l'antigène libre) et LT (reconnaissance d'un peptide présenté par le CMH).",
      "Confondre séropositivité (présence d'anticorps anti-VIH) et SIDA (stade d'immunodéficience).",
    ],
    sources: [S.immunite, S.animMemoire, S.pvImmunite, S.progT],
    quiz: [
      { q: "Quelles cellules sécrètent les anticorps circulants ?", choices: ["Les LT cytotoxiques", "Les macrophages", "Les LT CD4", "Les plasmocytes"], answer: 3, explain: "Les plasmocytes sont issus de la différenciation des lymphocytes B sélectionnés. Ce sont de véritables usines à anticorps." },
      { type: "input", q: "Combien de sites de fixation de l'antigène une molécule d'anticorps en forme de Y possède-t-elle ?", answer: 2, tolerance: 0, explain: "Chaque bras du Y se termine par une partie variable formant un site de fixation : il y en a deux, identiques." },
      { q: "Qu'appelle-t-on la sélection clonale ?", choices: ["La destruction des lymphocytes inutiles par l'antigène", "L'activation des seuls lymphocytes dont le récepteur est complémentaire de l'antigène", "La fabrication par l'antigène d'un récepteur adapté", "La multiplication de tous les lymphocytes de l'organisme"], answer: 1, explain: "Parmi des millions de lymphocytes préexistants, l'antigène n'active que ceux qui le reconnaissent spécifiquement." },
      { q: "Que deviennent les LT CD8 sélectionnés et activés ?", choices: ["Des LT cytotoxiques qui détruisent les cellules infectées", "Des plasmocytes", "Des LT auxiliaires sécréteurs d'interleukine 2", "Des macrophages"], answer: 0, explain: "Les LT CD8 se différencient en LT cytotoxiques, qui reconnaissent les cellules infectées et provoquent leur mort." },
      { q: "Quel est le rôle des LT CD4 auxiliaires ?", choices: ["Phagocyter les complexes immuns", "Sécréter des anticorps", "Stimuler, par l'interleukine 2, la multiplication et la différenciation des LB et des LT CD8", "Tuer directement les cellules infectées"], answer: 2, explain: "Les LT auxiliaires sécrètent des interleukines indispensables à l'amplification et à la différenciation des autres lymphocytes sélectionnés." },
      { q: "Par rapport à la réponse primaire, la réponse secondaire contre le même antigène est :", choices: ["plus lente mais plus forte", "identique", "plus rapide mais plus faible", "plus rapide et plus forte"], answer: 3, explain: "Les cellules mémoire, nombreuses et rapidement activées, permettent une production d'anticorps plus précoce, plus abondante et plus durable." },
      { q: "Sur quel principe repose la vaccination ?", choices: ["L'injection d'anticorps qui protègent immédiatement et définitivement", "La mise en mémoire d'un antigène inoffensif pour obtenir une réponse rapide lors d'un contact ultérieur", "La destruction des microbes par le vaccin", "Le renforcement de la barrière de la peau"], answer: 1, explain: "Le vaccin provoque une réponse primaire sans maladie et la formation de cellules mémoire spécifiques. L'injection d'anticorps est une sérothérapie, à effet immédiat mais temporaire." },
      { q: "Pourquoi une personne au stade SIDA développe-t-elle des maladies opportunistes ?", choices: ["Parce que le VIH détruit les globules rouges", "Parce qu'elle ne possède plus aucun anticorps anti-VIH", "Parce que la chute des LT CD4 empêche l'activation des LB et des LT CD8", "Parce que le VIH bloque la phagocytose"], answer: 2, explain: "Le VIH infecte et détruit les LT CD4. Sans leurs interleukines, les réponses par anticorps et par LT cytotoxiques ne se mettent plus en place correctement." },
    ],
    flashcards: [
      { q: "Anticorps", a: "Protéine en Y (immunoglobuline) : 2 chaînes lourdes et 2 chaînes légères, une partie constante et deux sites variables de fixation spécifiques d'un antigène." },
      { q: "Sélection clonale", a: "Activation, par l'antigène, des seuls lymphocytes préexistants dont le récepteur lui est complémentaire." },
      { q: "Plasmocyte", a: "Cellule issue de la différenciation d'un lymphocyte B, qui sécrète de grandes quantités d'anticorps solubles." },
      { q: "LT cytotoxique", a: "Cellule effectrice issue d'un LT CD8 : elle reconnaît les cellules infectées (peptide viral présenté par le CMH) et provoque leur mort." },
      { q: "LT auxiliaire", a: "Cellule issue d'un LT CD4 : elle sécrète l'interleukine 2, qui stimule la multiplication et la différenciation des LB et des LT CD8." },
      { q: "Mémoire immunitaire", a: "Persistance de lymphocytes mémoire après un premier contact avec un antigène. Elle permet une réponse secondaire plus rapide, plus forte et plus durable. La vaccination l'exploite." },
    ],
    exercises: [
      {
        title: "Réponse primaire et réponse secondaire",
        statement: String.raw`On injecte à une souris un antigène A au jour 0. Au jour 42, on lui injecte en même temps l'antigène A et un antigène B qu'elle n'a jamais rencontré. On dose dans son sang les anticorps anti-A et anti-B (unités arbitraires).

| Jour | 0 | 7 | 14 | 21 | 28 | 42 | 45 | 49 | 56 | 63 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Anticorps anti-A | 0 | 2 | 10 | 6 | 3 | 1 | 100 | 800 | 1000 | 900 |
| Anticorps anti-B | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 10 | 6 |

1. Compare la production d'anticorps anti-A après la première et après la seconde injection.
2. Explique cette différence.
3. Que montre la production d'anticorps anti-B ? Quelle propriété de la mémoire immunitaire est mise en évidence ?
4. Quelle application médicale repose sur ce phénomène ?`,
        solution: String.raw`**1. Comparaison.**

| | Après la 1re injection de A | Après la 2e injection de A |
| --- | --- | --- |
| Délai d'apparition | les anticorps sont à peine détectables au bout de 7 jours (2) | forte production dès 3 jours (100 au jour 45) |
| Maximum | 10, atteint au bout de 14 jours | 1000, atteint au bout de 14 jours (jour 56) : 100 fois plus |
| Durée | retour à 1 en six semaines | encore 900 trois semaines après |

La réponse secondaire est **plus rapide, beaucoup plus forte et plus durable** que la réponse primaire.

**2. Explication.** Lors du premier contact, les rares lymphocytes B spécifiques de l'antigène A sont sélectionnés. Ils se multiplient (amplification clonale), puis se différencient en plasmocytes sécréteurs d'anticorps anti-A : ces étapes demandent du temps, d'où le délai et la faible production. Une partie des cellules du clone devient des **lymphocytes B mémoire** (il se forme aussi des LT CD4 mémoire), qui persistent après la disparition des plasmocytes.

Lors du second contact, ces cellules mémoire, beaucoup plus nombreuses que les lymphocytes de départ et plus rapidement activées, se multiplient et se différencient très vite en un grand nombre de plasmocytes. La production d'anticorps est donc immédiate et massive.

**3.** Les anticorps anti-B n'apparaissent qu'au jour 49, soit 7 jours après l'injection de B, avec un maximum faible (10) : c'est une réponse **primaire**, identique à celle obtenue lors du premier contact avec A. Pourtant, la souris produit au même moment une réponse secondaire contre A. La mémoire acquise contre A n'a donc aucun effet sur la réponse contre B : **la mémoire immunitaire est spécifique** de l'antigène rencontré.

**4.** C'est le principe de la **vaccination** : on injecte un antigène rendu inoffensif pour provoquer une réponse primaire et la formation de cellules mémoire. Lors d'une rencontre ultérieure avec le microbe, la réponse secondaire l'élimine avant qu'il ne provoque la maladie. Les rappels jouent le rôle de la seconde injection : ils augmentent le nombre de cellules mémoire.`,
      },
      {
        title: "L'évolution d'une infection par le VIH",
        statement: String.raw`Le tableau présente l'évolution de trois paramètres sanguins chez une personne infectée par le VIH et non traitée.

| Temps après la contamination | 0 | 6 semaines | 6 mois | 3 ans | 6 ans | 9 ans | 10 ans |
| --- | --- | --- | --- | --- | --- | --- | --- |
| LT CD4 (par microlitre de sang) | 1000 | 500 | 700 | 550 | 400 | 180 | 50 |
| Charge virale (unités arbitraires) | 0 | 1000 | 20 | 30 | 80 | 500 | 1500 |
| Anticorps anti-VIH (unités arbitraires) | 0 | 20 | 100 | 100 | 100 | 60 | 30 |

À partir de la 9e année, la personne souffre d'infections répétées dues à des microbes habituellement peu dangereux.

1. Délimite les trois phases de l'infection et caractérise chacune.
2. À partir de quand la personne est-elle séropositive ? Est-elle alors malade ?
3. Explique l'apparition des infections à partir de la 9e année.`,
        solution: String.raw`**1. Les trois phases.**

- **Primo-infection** (premières semaines) : la charge virale augmente très fortement (1000 à 6 semaines), le virus se multiplie dans les LT CD4, dont le nombre chute de moitié (de 1000 à 500). Les anticorps anti-VIH commencent à apparaître.
- **Phase asymptomatique** (de 6 mois à environ 8 ans) : la charge virale est retombée à un niveau bas (20 à 80) et les anticorps sont à leur maximum (100). La réponse adaptative (anticorps et LT cytotoxiques) contient le virus. Les LT CD4 remontent d'abord (700), puis diminuent lentement (550, puis 400) : le virus n'est pas éliminé et continue de détruire des LT CD4.
- **Phase SIDA** (à partir de 9 ans) : les LT CD4 passent sous 200 par microlitre (180, puis 50). La charge virale remonte fortement (500, puis 1500) et les anticorps diminuent : le système immunitaire ne contrôle plus le virus.

**2.** La personne est **séropositive** dès que des anticorps anti-VIH sont détectables dans son sang, soit quelques semaines après la contamination (20 à 6 semaines). Elle n'est pas pour autant au stade SIDA : pendant des années, elle ne présente pas de symptômes, mais elle porte le virus et peut le transmettre.

**3.** Les LT CD4, après sélection et multiplication, se différencient en LT auxiliaires qui sécrètent l'interleukine 2. Cette molécule est indispensable à la multiplication et à la différenciation des lymphocytes B en plasmocytes et des LT CD8 en LT cytotoxiques. Quand le nombre de LT CD4 devient très faible, ces deux réponses ne peuvent plus se mettre en place efficacement, ni contre le VIH (d'où la remontée de la charge virale et la baisse des anticorps), ni contre les autres microbes. Des micro-organismes habituellement contrôlés sans difficulté provoquent alors des **maladies opportunistes** : c'est le syndrome d'immunodéficience acquise. Cet exemple montre le rôle central des LT CD4 dans l'immunité adaptative.`,
      },
    ],
  },
];
