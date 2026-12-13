// Biologie (DAEU B, Université d'Artois) : examens blancs.
const INTRO =
  "Durée : 2 heures. Aucun document personnel n'est autorisé. Les trois exercices sont indépendants et peuvent être traités dans l'ordre de ton choix. Rédige des phrases complètes, avec un vocabulaire scientifique précis. Dans les exercices sur documents, appuie-toi sur les données : cite des valeurs chiffrées avant d'interpréter, puis relie-les à tes connaissances. La clarté de la rédaction et le soin entrent dans l'appréciation de la copie.";

const BASED_ON =
  "Sujet d'entraînement original, bâti sur le programme de biologie du livret Programme du DAEU de l'Université d'Artois. Il reprend le format habituel des épreuves de biologie de DAEU B : question de synthèse et exercices s'appuyant sur des tableaux, des résultats d'expériences et des documents, sans document personnel autorisé. À l'Artois, la biologie est évaluée en contrôle continu en présentiel et par un contrôle terminal à distance, et l'université ne publie pas d'annales : ce sujet n'est donc pas la copie d'une épreuve réelle.";

export default [
  // ───────────────────────────── Sujet 1 ─────────────────────────────
  {
    id: "biologie-blanc-1",
    subject: "biologie",
    title: "Biologie · sujet blanc n° 1",
    subtitle: "Partie 1 : méiose et fécondation, expression génétique, enzymes",
    duration: 120,
    calculator: "Non nécessaire",
    intro: INTRO,
    basedOn: BASED_ON,
    sections: [
      {
        title: "Exercice 1 · Restitution organisée de connaissances : méiose et fécondation",
        points: 6,
        rows: 30,
        statement: String.raw`Au cours des générations, le nombre de chromosomes d'une espèce reste constant, et pourtant chaque individu issu de la reproduction sexuée est génétiquement unique.

**Montre comment la méiose et la fécondation assurent à la fois la stabilité du caryotype et la diversité génétique des individus.**

Ta réponse comportera une introduction, un développement structuré et une conclusion. Tu décriras les schémas que tu aurais réalisés, en te limitant à une cellule à 2n = 4 chromosomes et à deux gènes, chacun représenté par deux allèles (A et a ; B et b).

Tu ne traiteras pas les anomalies de la méiose.`,
        solution: String.raw`### Barème indicatif (6 points)

| Élément attendu | Points |
| --- | --- |
| Introduction : définitions (diploïde, haploïde, caryotype), problème posé, annonce du plan | 0,5 |
| Méiose : une réplication, deux divisions, passage de 2n à n ; séparation des homologues puis des chromatides | 1,5 |
| Fécondation : retour à 2n, stabilité du caryotype | 0,5 |
| Brassage interchromosomique (anaphase 1), exemple avec les allèles, 4 types de gamètes équiprobables | 1 |
| Brassage intrachromosomique (crossing-over en prophase 1), chromatides recombinées | 1 |
| Fécondation : rencontre au hasard, amplification de la diversité, ordre de grandeur | 0,5 |
| Schémas décrits, exacts et légendés | 0,5 |
| Conclusion et qualité de la rédaction | 0,5 |

### Corrigé rédigé

**Introduction.** Le caryotype est l'ensemble des chromosomes d'une cellule. Les cellules du corps d'un organisme comme l'être humain sont diploïdes (2n) : leurs chromosomes vont par paires d'homologues, qui portent les mêmes gènes mais pas forcément les mêmes allèles. La reproduction sexuée fait intervenir des gamètes haploïdes (n). Comment le nombre de chromosomes reste-t-il constant d'une génération à l'autre, alors que les individus sont tous différents ? Nous verrons d'abord comment méiose et fécondation maintiennent le caryotype, puis comment elles créent de la diversité.

**1. Méiose et fécondation maintiennent le caryotype.**

*La méiose réduit de moitié le nombre de chromosomes.* Elle est précédée d'une réplication de l'ADN : chaque chromosome possède deux chromatides identiques. Elle comprend ensuite deux divisions successives, sans réplication entre les deux.

- Première division : en prophase 1, les chromosomes homologues s'apparient. En métaphase 1, les paires se placent de part et d'autre du plan équatorial. En anaphase 1, les deux homologues de chaque paire se séparent. On obtient deux cellules à n chromosomes à deux chromatides. C'est la division réductionnelle.
- Seconde division : en anaphase 2, les deux chromatides de chaque chromosome se séparent. On obtient quatre cellules à n chromosomes à une chromatide : les futurs gamètes.

*Schéma décrit :* une cellule à 2n = 4, avec une grande paire et une petite paire de chromosomes à deux chromatides, une couleur par origine parentale. Après la première division : deux cellules contenant chacune un grand et un petit chromosome à deux chromatides. Après la seconde : quatre cellules contenant chacune un grand et un petit chromosome à une chromatide (n = 2).

*La fécondation rétablit la diploïdie.* L'union d'un gamète mâle (n) et d'un gamète femelle (n) donne une cellule-œuf à 2n chromosomes, où chaque paire est reconstituée avec un chromosome paternel et un chromosome maternel. Les mitoses qui suivent conservent ce caryotype. L'alternance de la méiose (2n vers n) et de la fécondation (n vers 2n) assure donc la stabilité du nombre de chromosomes de l'espèce.

**2. Méiose et fécondation créent de la diversité.**

*Le brassage interchromosomique.* En métaphase 1, la disposition de chaque paire d'homologues est aléatoire et indépendante de celle des autres paires. Prenons un individu de génotype (A//a ; B//b), les deux gènes étant portés par deux paires différentes. Deux dispositions sont également probables : le chromosome portant A peut migrer avec celui portant B, ou avec celui portant b. L'individu produit quatre types de gamètes en proportions égales : (A ; B), (a ; b), (A ; b) et (a ; B), soit 25 % chacun. Avec n paires, il existe $2^n$ combinaisons : plus de 8 millions chez l'être humain ($2^{23}$).

*Le brassage intrachromosomique.* En prophase 1, les chromatides des chromosomes homologues appariés s'entrecroisent et peuvent échanger des portions : c'est le crossing-over. Pour deux gènes portés par le même chromosome, chez un individu (A B // a b), un échange entre les deux gènes produit des chromatides recombinées (A b) et (a B), à côté des chromatides parentales (A B) et (a b). De nouvelles associations d'allèles apparaissent. Ce brassage s'ajoute au précédent.

*Schéma décrit :* une paire d'homologues appariés, l'un portant A et B sur ses deux chromatides, l'autre a et b. Deux chromatides, une de chaque chromosome, se croisent entre les deux gènes. Après échange, les quatre chromatides portent AB, Ab, aB et ab.

*La fécondation amplifie le brassage.* Les gamètes se rencontrent au hasard. Chaque parent pouvant produire un nombre immense de gamètes différents, le nombre de cellules-œufs possibles est le produit des deux : plus de 70 000 milliards pour un couple humain, sans compter les crossing-over. Chaque cellule-œuf reçoit donc une combinaison d'allèles originale.

**Conclusion.** La méiose divise par deux le nombre de chromosomes et la fécondation le rétablit : le caryotype est stable. Dans le même temps, les brassages interchromosomique et intrachromosomique de la méiose, puis la rencontre aléatoire des gamètes, réassocient les allèles de façon unique à chaque génération. La reproduction sexuée produit ainsi des individus tous différents à partir d'un caryotype constant. Elle ne crée cependant pas de nouveaux allèles : ce sont les mutations qui en sont à l'origine.`,
      },
      {
        title: "Exercice 2 · Exploitation de documents : gène de la tyrosinase et albinisme",
        points: 8,
        rows: 35,
        statement: String.raw`L'albinisme se caractérise par une absence de mélanine, le pigment qui colore la peau, les cheveux et les yeux. On cherche à comprendre l'origine de ce phénotype dans une famille.

**Document 1 : la synthèse de la mélanine.**

La mélanine est fabriquée dans des cellules de la peau, les mélanocytes, à partir d'un acide aminé, la tyrosine. La première étape de cette transformation est catalysée par une enzyme, la **tyrosinase**. Sans cette première étape, la mélanine n'est pas produite.

**Document 2 : séquences partielles de quatre allèles du gène de la tyrosinase.**

On donne, pour une même portion du gène (séquences simplifiées), le **brin non transcrit** de l'ADN. Les triplets sont numérotés de 1 à 6.

| Allèle | Triplet 1 | Triplet 2 | Triplet 3 | Triplet 4 | Triplet 5 | Triplet 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Tyr1 (référence) | CCT | GAA | TGG | AGA | GAC | ATT |
| Tyr2 | CCT | GAG | TGG | AGA | GAC | ATT |
| Tyr3 | CCT | GAA | TGA | AGA | GAC | ATT |
| Tyr4 | CCT | GAA | TGG | AGA | GGC | ATT |

Extrait du code génétique :

| Codon | CCU | GAA | GAG | UGG | UGA | AGA | GAC | GGC | AUU |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Signification | Pro | Glu | Glu | Trp | stop | Arg | Asp | Gly | Ile |

**Document 3 : étude d'une famille.**

On mesure l'activité de la tyrosinase dans des cellules de peau (en pourcentage de l'activité mesurée chez un individu de référence possédant deux allèles Tyr1).

| Individu | Phénotype | Allèles possédés | Activité de la tyrosinase (%) |
| --- | --- | --- | --- |
| Référence | pigmenté | Tyr1 et Tyr1 | 100 |
| Père | pigmenté | Tyr1 et Tyr3 | 52 |
| Mère | pigmentée | Tyr2 et Tyr3 | 49 |
| Enfant | albinos | Tyr3 et Tyr3 | 0 |

Des mesures faites sur la protéine isolée montrent par ailleurs que la tyrosinase produite à partir de l'allèle Tyr4 est entière mais inactive.

**Questions**

1. Écris l'ARN messager correspondant à l'allèle Tyr1, puis la séquence d'acides aminés. Explique ta démarche. (2 points)
2. Compare les allèles Tyr2, Tyr3 et Tyr4 à l'allèle Tyr1. Pour chacun, nomme le type de mutation et indique sa conséquence sur la protéine. (3 points)
3. Explique le phénotype de l'enfant albinos, de l'échelle moléculaire à l'échelle de l'organisme. Propose une explication à l'inactivité de la protéine issue de Tyr4. (1,5 point)
4. L'allèle Tyr3 est-il dominant ou récessif par rapport à Tyr1 et Tyr2 ? Justifie avec le document 3, puis calcule la probabilité que le prochain enfant du couple soit albinos. (1,5 point)`,
        solution: String.raw`### Question 1 (2 points)

*Attendu : démarche expliquée (0,5), ARNm exact (0,75), séquence d'acides aminés exacte (0,75).*

L'ARN messager est synthétisé par complémentarité avec le brin transcrit de l'ADN. Il a donc la même séquence que le brin non transcrit, en remplaçant la thymine (T) par l'uracile (U).

- Brin non transcrit de Tyr1 : CCT GAA TGG AGA GAC ATT
- ARN messager : **CCU GAA UGG AGA GAC AUU**

On lit ensuite l'ARNm codon par codon avec le code génétique :

**Pro - Glu - Trp - Arg - Asp - Ile**

### Question 2 (3 points)

*Attendu : 1 point par allèle (localisation de la différence, type de mutation, conséquence sur la protéine).*

| Allèle | Différence avec Tyr1 | Codon de l'ARNm | Conséquence |
| --- | --- | --- | --- |
| Tyr2 | triplet 2 : GAA devient GAG (A remplacé par G) | GAG au lieu de GAA | GAG désigne aussi Glu : séquence d'acides aminés inchangée |
| Tyr3 | triplet 3 : TGG devient TGA (G remplacé par A) | UGA au lieu de UGG | UGA est un codon stop : la traduction s'arrête après le 2e acide aminé de la portion étudiée |
| Tyr4 | triplet 5 : GAC devient GGC (A remplacé par G) | GGC au lieu de GAC | Asp est remplacé par Gly |

- **Tyr2** : substitution **silencieuse**. Grâce à la redondance du code génétique, la protéine est identique à celle de Tyr1 : Pro - Glu - Trp - Arg - Asp - Ile. La tyrosinase est fonctionnelle.
- **Tyr3** : substitution **non-sens**. La protéine devient Pro - Glu puis s'arrête. La tyrosinase est tronquée : il lui manque toute la suite de la chaîne.
- **Tyr4** : substitution **faux-sens**. La protéine devient Pro - Glu - Trp - Arg - **Gly** - Ile. Elle a la même longueur mais un acide aminé est modifié.

Dans les trois cas, il s'agit de mutations ponctuelles par substitution d'un seul nucléotide, mais leurs conséquences sont très différentes.

### Question 3 (1,5 point)

*Attendu : enchaînement des échelles pour l'enfant (1), hypothèse sur Tyr4 liée à la forme de l'enzyme (0,5).*

L'enfant possède deux allèles Tyr3 (génotype).

- **Échelle moléculaire** : ses cellules ne produisent qu'une tyrosinase tronquée, non fonctionnelle. Le document 3 le confirme : l'activité de l'enzyme est nulle (0 %).
- **Échelle cellulaire** : d'après le document 1, la tyrosinase catalyse la première étape de la transformation de la tyrosine en mélanine. Sans enzyme active, les mélanocytes ne fabriquent pas de mélanine.
- **Échelle de l'organisme** : la peau, les cheveux et les yeux ne sont pas pigmentés. L'enfant est albinos.

Pour Tyr4 : la protéine est entière mais un acide aminé est remplacé (Asp par Gly). L'activité d'une enzyme dépend de sa forme dans l'espace, en particulier de celle de son site actif, elle-même déterminée par la séquence d'acides aminés. On peut supposer que cet acide aminé appartient au site actif ou est nécessaire au repliement correct de l'enzyme : la tyrosine ne peut plus s'y fixer ou y être transformée.

### Question 4 (1,5 point)

*Attendu : récessivité justifiée par les données (0,75), échiquier et probabilité (0,75).*

Le père (Tyr1 et Tyr3) et la mère (Tyr2 et Tyr3) possèdent chacun un allèle Tyr3 et sont pourtant pigmentés. L'allèle Tyr3 ne s'exprime donc pas dans leur phénotype : il est **récessif** par rapport à Tyr1 et à Tyr2. Les mesures l'expliquent : avec un seul allèle fonctionnel, les parents ont une activité de la tyrosinase d'environ 50 % (52 % et 49 %), ce qui suffit pour produire de la mélanine. Seul l'enfant, homozygote pour Tyr3, a une activité nulle et est albinos.

Chaque parent produit deux types de gamètes en proportions égales.

| | Gamète du père : Tyr1 (1/2) | Gamète du père : Tyr3 (1/2) |
| --- | --- | --- |
| **Gamète de la mère : Tyr2 (1/2)** | Tyr1 et Tyr2 : pigmenté | Tyr2 et Tyr3 : pigmenté |
| **Gamète de la mère : Tyr3 (1/2)** | Tyr1 et Tyr3 : pigmenté | Tyr3 et Tyr3 : **albinos** |

La probabilité que le prochain enfant soit albinos est de $\frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$, soit 25 %. Elle est la même à chaque naissance.`,
      },
      {
        title: "Exercice 3 · Étude expérimentale d'une enzyme : la lactase",
        points: 6,
        rows: 30,
        statement: String.raw`La lactase est une enzyme de l'intestin grêle. Elle catalyse l'hydrolyse du lactose, le sucre du lait, selon la réaction : lactose + eau → glucose + galactose. Une molécule de lactose donne une molécule de glucose.

**Document 1 : cinétique de la réaction.**

Dans un tube à 37 °C et à pH 6,5, on mélange 26 µmol de lactose et une quantité donnée de lactase (tube A). On dose le glucose formé au cours du temps. On recommence avec une quantité double de lactase (tube B). Un tube témoin contient le lactose sans enzyme.

| Temps (min) | 0 | 2 | 4 | 6 | 8 | 10 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Glucose formé, tube A (µmol) | 0 | 8 | 16 | 22 | 25 | 26 | 26 |
| Glucose formé, tube B (µmol) | 0 | 16 | 25 | 26 | 26 | 26 | 26 |
| Glucose formé, tube témoin (µmol) | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

**Document 2 : influence de la température.**

On mesure la vitesse initiale de la réaction dans les conditions du tube A, à différentes températures.

| Condition | Vitesse initiale (µmol de glucose par minute) |
| --- | --- |
| 5 °C | 0,4 |
| 20 °C | 2 |
| 37 °C | 4 |
| 70 °C | 0 |
| Enzyme maintenue 10 min à 5 °C, puis mesure à 37 °C | 4 |
| Enzyme maintenue 10 min à 70 °C, puis mesure à 37 °C | 0 |

**Document 3 : essais avec d'autres sucres.**

Dans les conditions du tube A, à 37 °C, on remplace le lactose par un autre sucre de taille voisine.

| Sucre présent dans le tube | Lactose | Saccharose | Maltose |
| --- | --- | --- | --- |
| Vitesse initiale d'apparition de glucose (µmol/min) | 4 | 0 | 0 |

**Questions**

1. À l'aide du document 1, montre que la lactase est un catalyseur. Calcule la vitesse initiale de la réaction dans le tube A (entre 0 et 4 min) et explique pourquoi la quantité de glucose n'augmente plus après 10 min. (2 points)
2. Compare les tubes A et B. Que peut-on en conclure ? (1 point)
3. Analyse le document 2 et explique les effets de la température sur la lactase. (2 points)
4. Quelle propriété de l'enzyme le document 3 met-il en évidence ? Explique-la à l'échelle moléculaire. (1 point)`,
        solution: String.raw`### Question 1 (2 points)

*Attendu : comparaison au témoin et rôle de catalyseur (0,5), calcul de la vitesse initiale avec unité (0,75), explication du plateau par l'épuisement du substrat, chiffres à l'appui (0,75).*

**La lactase est un catalyseur.** Dans le tube témoin, sans enzyme, il ne se forme aucun glucose en 15 minutes : le lactose ne s'hydrolyse pas spontanément à une vitesse mesurable. Dans le tube A, en présence de lactase, 26 µmol de glucose sont formées en 10 minutes. La lactase accélère donc fortement la réaction : c'est un catalyseur biologique.

**Vitesse initiale.** Entre 0 et 4 min, la quantité de glucose augmente régulièrement (8 µmol toutes les 2 minutes) :

$$v = \frac{16 - 0}{4 - 0} = 4 \text{ µmol de glucose par minute}$$

**Arrêt de la réaction.** Après 4 min, la réaction ralentit (6 µmol entre 4 et 6 min, 3 entre 6 et 8, 1 entre 8 et 10), puis la quantité de glucose se stabilise à 26 µmol. Or le tube contenait 26 µmol de lactose, et chaque molécule de lactose donne une molécule de glucose. À 10 minutes, **tout le substrat a été transformé** : la réaction s'arrête faute de lactose. Le ralentissement qui précède s'explique par la raréfaction du substrat : les rencontres entre l'enzyme et le lactose deviennent moins fréquentes. L'enzyme, elle, est intacte : elle n'est pas consommée par la réaction.

### Question 2 (1 point)

*Attendu : vitesse initiale doublée (0,5), même quantité finale et conclusion (0,5).*

Dans le tube B, 16 µmol de glucose sont formées en 2 minutes : la vitesse initiale est de 8 µmol par minute, soit **le double** de celle du tube A. La vitesse de la réaction est donc proportionnelle à la quantité d'enzyme : deux fois plus de molécules de lactase, c'est deux fois plus de sites actifs disponibles pour transformer le lactose au même moment.

En revanche, la quantité finale de glucose est la même (26 µmol), atteinte simplement plus tôt (6 min au lieu de 10 min). La quantité de produit formée dépend de la quantité de **substrat**, pas de la quantité d'enzyme.

### Question 3 (2 points)

*Attendu : description chiffrée et optimum (0,5), effet du froid réversible avec explication (0,75), effet de la chaleur irréversible avec dénaturation (0,75).*

La vitesse initiale augmente avec la température entre 5 °C (0,4 µmol/min) et 37 °C (4 µmol/min, soit dix fois plus), puis elle est nulle à 70 °C. Parmi les températures testées, l'activité est maximale à 37 °C, température du corps humain.

**Effet du froid.** À 5 °C, l'activité est très faible. Mais une enzyme maintenue à 5 °C puis replacée à 37 °C retrouve toute son activité (4 µmol/min). Le froid ne détruit donc pas l'enzyme : il l'**inactive de façon réversible**. À basse température, l'agitation des molécules est réduite, les rencontres entre l'enzyme et son substrat sont rares et les complexes enzyme-substrat se forment peu.

**Effet de la chaleur.** À 70 °C, l'activité est nulle, et elle reste nulle quand l'enzyme chauffée est replacée à 37 °C. La perte d'activité est **irréversible**. La lactase est une protéine : la chaleur rompt les liaisons qui maintiennent son repliement dans l'espace. L'enzyme est **dénaturée**, son site actif est déformé et ne peut plus fixer le lactose.

### Question 4 (1 point)

*Attendu : spécificité de substrat nommée (0,5), explication par la complémentarité de forme entre site actif et substrat (0,5).*

La lactase hydrolyse le lactose (4 µmol/min) mais n'a aucune action sur le saccharose ni sur le maltose, qui sont pourtant des sucres de taille voisine. L'enzyme n'agit que sur un substrat précis : c'est la **spécificité de substrat**.

Explication : pour être transformé, le substrat doit se fixer dans le **site actif** de l'enzyme et former un complexe enzyme-substrat. Le site actif de la lactase a une forme complémentaire de celle du lactose. Le saccharose et le maltose, de forme différente, ne peuvent pas s'y fixer correctement : ils ne sont pas transformés.`,
      },
    ],
  },
  // ───────────────────────────── Sujet 2 ─────────────────────────────
  {
    id: "biologie-blanc-2",
    subject: "biologie",
    title: "Biologie · sujet blanc n° 2",
    subtitle: "Partie 2 : immunité, régulation du cycle féminin, message nerveux",
    duration: 120,
    calculator: "Non nécessaire",
    intro: INTRO,
    basedOn: BASED_ON,
    sections: [
      {
        title: "Exercice 1 · Question de synthèse : la réponse immunitaire contre un virus",
        points: 7,
        rows: 35,
        statement: String.raw`Le virus de la rougeole pénètre par les voies respiratoires et se multiplie à l'intérieur des cellules qu'il infecte. Une personne qui a eu la rougeole, ou qui a été vaccinée, est protégée durablement contre cette maladie.

**Explique comment l'organisme élimine un virus lors d'une première infection, puis comment la vaccination permet d'éviter la maladie.**

Ta réponse comportera une introduction, un développement structuré et une conclusion. Tu présenteras la réaction innée, puis la réponse adaptative (rôle des différents lymphocytes), puis la mémoire immunitaire et la vaccination.`,
        solution: String.raw`### Barème indicatif (7 points)

| Élément attendu | Points |
| --- | --- |
| Introduction : virus, antigène, problème posé, annonce du plan | 0,5 |
| Immunité innée : cellules sentinelles, médiateurs, réaction inflammatoire, phagocytose | 1 |
| Cellules dendritiques : présentation de l'antigène aux lymphocytes T dans les ganglions | 0,5 |
| Sélection clonale, amplification clonale, différenciation | 1 |
| LB, plasmocytes, anticorps : structure, neutralisation, phagocytose facilitée | 1 |
| LT CD8, LT cytotoxiques : destruction des cellules infectées | 0,75 |
| LT CD4, LT auxiliaires, interleukine 2 : coopération | 0,75 |
| Mémoire : cellules mémoire, réponse secondaire | 0,5 |
| Vaccination : principe, antigène inoffensif, rappels | 0,5 |
| Conclusion et qualité de la rédaction | 0,5 |

### Corrigé rédigé

**Introduction.** Un virus est un agent infectieux qui ne peut se multiplier qu'à l'intérieur d'une cellule. Il porte des molécules étrangères à l'organisme, les antigènes, que le système immunitaire reconnaît comme du non-soi. Comment l'organisme élimine-t-il un virus qu'il rencontre pour la première fois, et comment la vaccination le protège-t-elle ensuite ? Nous verrons la réaction innée, puis la réponse adaptative, enfin la mémoire immunitaire et son utilisation par la vaccination.

**1. La première ligne de défense : l'immunité innée.**

Dès l'entrée du virus dans les tissus, des cellules sentinelles (macrophages, cellules dendritiques, mastocytes) le détectent grâce à des récepteurs qui reconnaissent des motifs communs à de nombreux microbes. Elles libèrent des médiateurs chimiques (histamine, cytokines, prostaglandines) qui déclenchent une réaction inflammatoire : dilatation des vaisseaux, sortie de plasma, afflux de phagocytes par diapédèse. Les phagocytes ingèrent et digèrent des particules virales et des débris de cellules infectées. Cette réponse est immédiate, non spécifique et sans mémoire. Elle limite l'infection mais ne suffit souvent pas à l'arrêter.

Elle prépare aussi la suite : des cellules dendritiques ayant capté le virus exposent à leur surface des peptides antigéniques associés à leurs molécules du CMH. Devenues cellules présentatrices d'antigène, elles migrent vers les ganglions lymphatiques.

**2. La réponse adaptative : spécifique du virus.**

*Sélection clonale.* L'organisme possède des millions de clones de lymphocytes, chacun portant un récepteur différent, fabriqué avant tout contact avec l'antigène. Dans les ganglions, seuls les lymphocytes dont le récepteur est complémentaire des antigènes du virus sont activés : les lymphocytes B (LB) reconnaissent directement l'antigène par leurs anticorps membranaires ; les lymphocytes T CD4 et CD8 reconnaissent, par leur récepteur T, le peptide viral présenté par les cellules dendritiques.

*Amplification et différenciation clonales.* Les lymphocytes sélectionnés se multiplient par mitoses, puis se différencient.

- Les LT CD4 deviennent des **LT auxiliaires**, qui sécrètent l'interleukine 2. Cette molécule stimule la multiplication et la différenciation des LB et des LT CD8 sélectionnés. Les LT CD4 sont donc indispensables aux deux autres réponses.
- Les LB deviennent des **plasmocytes**, qui sécrètent de grandes quantités d'**anticorps**. Un anticorps est une protéine en Y formée de deux chaînes lourdes et de deux chaînes légères. Ses deux sites de fixation, situés dans la partie variable, sont spécifiques de l'antigène viral. Les anticorps se fixent sur les virus libres dans le sang et la lymphe et forment des complexes immuns : les virus sont neutralisés, ils ne peuvent plus entrer dans les cellules. Les phagocytes, qui reconnaissent la partie constante des anticorps, éliminent ensuite ces complexes.
- Les LT CD8 deviennent des **LT cytotoxiques**. Les cellules infectées exposent sur leurs molécules du CMH des peptides du virus. Les LT cytotoxiques spécifiques s'y fixent et libèrent des molécules qui provoquent la mort de la cellule infectée : le virus ne peut plus s'y multiplier.

Les anticorps agissent donc sur les virus libres, les LT cytotoxiques sur les cellules infectées. Cette réponse demande plus d'une semaine lors du premier contact, ce qui laisse à la maladie le temps de se déclarer.

**3. La mémoire immunitaire et la vaccination.**

Une partie des lymphocytes B et T issus de l'amplification clonale se différencie en **cellules mémoire**, à longue durée de vie. Elles sont plus nombreuses que les lymphocytes de départ et plus rapidement activées. Lors d'un nouveau contact avec le même virus, la réponse secondaire est plus rapide, plus intense et plus durable : le virus est éliminé avant l'apparition des symptômes. La personne est immunisée, et cette protection est spécifique du virus rencontré.

La **vaccination** reproduit ce premier contact sans la maladie. On injecte un antigène rendu inoffensif (pour la rougeole, un virus vivant atténué). L'organisme réalise une réponse primaire et fabrique des cellules mémoire spécifiques. Les rappels augmentent leur nombre. Si la personne vaccinée rencontre ensuite le virus, elle développe d'emblée une réponse de type secondaire.

**Conclusion.** L'élimination d'un virus repose sur la coopération de l'immunité innée, rapide et non spécifique, et de l'immunité adaptative, plus lente mais spécifique, qui associe anticorps, LT cytotoxiques et LT auxiliaires. La mémoire immunitaire modifie durablement le phénotype immunitaire de l'individu. La vaccination l'exploite de façon préventive et, lorsqu'elle est largement pratiquée, protège aussi la population en limitant la circulation du virus.`,
      },
      {
        title: "Exercice 2 · Analyse de documents : le déclenchement de l'ovulation",
        points: 7,
        rows: 35,
        statement: String.raw`On cherche à comprendre comment l'ovulation est déclenchée et comment une pilule contraceptive l'empêche.

**Document 1 : dosages hormonaux chez une femme au cours d'un cycle de 28 jours.**

| Jour du cycle | 1 | 5 | 9 | 12 | 13 | 14 | 16 | 21 | 25 | 28 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Œstradiol (pg/mL) | 40 | 50 | 120 | 350 | 300 | 100 | 120 | 200 | 120 | 40 |
| LH (UI/L) | 5 | 5 | 6 | 10 | 60 | 25 | 6 | 4 | 4 | 5 |
| Progestérone (ng/mL) | 0,5 | 0,5 | 0,5 | 0,8 | 1 | 2 | 6 | 14 | 8 | 1 |

L'œstradiol est le principal œstrogène. Une échographie montre que l'ovulation a eu lieu au jour 14.

**Document 2 : expériences chez la guenon.**

La guenon a un cycle très proche de celui de la femme. On dose la LH dans le sang (en ng/mL).

| Expérience | Concentration d'œstradiol dans le sang | LH |
| --- | --- | --- |
| a. Guenon témoin, en début de phase folliculaire | faible (environ 60 pg/mL) | 3 |
| b. Guenon dont on a retiré les ovaires | nulle | 25 |
| c. Guenon sans ovaires, recevant une perfusion continue d'œstradiol à faible dose | maintenue à 60 pg/mL | 4 |
| d. Même guenon qu'en c, à qui l'on injecte en plus une forte dose d'œstradiol | portée à 400 pg/mL pendant 2 jours | 2 pendant les premières heures, puis pic à 45 environ 2 jours plus tard |

**Document 3 : dosages chez une femme prenant une pilule combinée.**

La pilule contient un œstrogène et un progestatif de synthèse, pris chaque jour pendant 21 jours.

| Jour de la plaquette | 1 | 5 | 9 | 13 | 17 | 21 |
| --- | --- | --- | --- | --- | --- | --- |
| LH (UI/L) | 4 | 3 | 3 | 3 | 3 | 3 |
| Œstradiol naturel (pg/mL) | 30 | 25 | 25 | 30 | 25 | 25 |
| Progestérone naturelle (ng/mL) | 0,5 | 0,5 | 0,5 | 0,5 | 0,5 | 0,5 |

**Questions**

1. À partir du document 1, décris l'évolution des trois hormones et délimite les phases du cycle. Précise quelles structures de l'ovaire sécrètent l'œstradiol et la progestérone. (2 points)
2. Exploite les expériences du document 2 pour montrer que l'œstradiol exerce deux effets différents sur la sécrétion de LH. (2,5 points)
3. En reliant les documents 1 et 2, explique le déclenchement de l'ovulation chez la femme. (1 point)
4. À l'aide du document 3 et de tes réponses précédentes, explique l'effet contraceptif de la pilule combinée. (1,5 point)`,
        solution: String.raw`### Question 1 (2 points)

*Attendu : description chiffrée des trois hormones (1), phases délimitées (0,5), origine des hormones : follicule et corps jaune (0,5).*

- **Œstradiol** : faible en début de cycle (40 à 50 pg/mL), il augmente fortement à partir du jour 9 et atteint un pic au jour 12 (350 pg/mL). Il chute au moment de l'ovulation (100 au jour 14), présente un second maximum plus modeste au jour 21 (200), puis redescend à 40 en fin de cycle.
- **LH** : elle reste basse (5 à 6 UI/L) pendant presque tout le cycle, sauf un pic bref et très marqué au jour 13 (60 UI/L, soit douze fois la valeur de base), juste après le pic d'œstradiol et la veille de l'ovulation.
- **Progestérone** : presque nulle (0,5 ng/mL) jusqu'au jour 12, elle augmente après l'ovulation, atteint un maximum au jour 21 (14 ng/mL), puis chute en fin de cycle (1 au jour 28).

On distingue donc :

- la **phase folliculaire**, du jour 1 au jour 14 : un follicule se développe dans l'ovaire et ses cellules sécrètent des quantités croissantes d'**œstradiol** ;
- l'**ovulation**, au jour 14 ;
- la **phase lutéale**, du jour 14 au jour 28 : le follicule rompu se transforme en **corps jaune**, qui sécrète la **progestérone** et de l'œstradiol. En fin de cycle, le corps jaune régresse et les deux hormones chutent, ce qui déclenchera les règles.

### Question 2 (2,5 points)

*Attendu : expérience b, les ovaires freinent la LH (0,5) ; expérience c, rétrocontrôle négatif de l'œstradiol à faible dose (0,75) ; expérience d, rétrocontrôle positif à forte dose et pic de LH (0,75) ; conclusion nommant les deux rétrocontrôles et le complexe hypothalamo-hypophysaire (0,5).*

- **Comparaison de a et b.** Sans ovaires, la concentration de LH est multipliée par plus de 8 (25 contre 3 ng/mL). Les ovaires exercent donc, chez l'animal témoin, un **frein** sur la sécrétion de LH par l'hypophyse.
- **Comparaison de b et c.** Chez la guenon sans ovaires, une perfusion d'œstradiol à faible dose (60 pg/mL, valeur du début de phase folliculaire) ramène la LH à une valeur proche de celle du témoin (4 contre 25). Le frein est donc dû à l'œstradiol : **à faible concentration, l'œstradiol inhibe la sécrétion de LH**. C'est un **rétrocontrôle négatif**.
- **Comparaison de c et d.** Quand on porte l'œstradiol à une forte concentration (400 pg/mL) pendant 2 jours, la LH baisse d'abord légèrement (2), puis on observe une libération massive : un pic à 45 ng/mL, soit plus de dix fois la valeur de base. **À forte concentration et de façon prolongée, l'œstradiol stimule la sécrétion de LH**. C'est un **rétrocontrôle positif**.

**Conclusion.** L'œstradiol, hormone ovarienne, agit en retour sur le complexe hypothalamo-hypophysaire, et son effet dépend de sa concentration : rétrocontrôle négatif à faible dose, rétrocontrôle positif au-delà d'un seuil maintenu assez longtemps.

### Question 3 (1 point)

*Attendu : correspondance entre le pic d'œstradiol du document 1 et la forte dose de l'expérience d (0,5), pic de LH déclenchant l'ovulation (0,5).*

Chez la femme, du jour 1 au jour 9, l'œstradiol est à faible concentration (40 à 120 pg/mL) : il exerce un rétrocontrôle négatif, comme dans l'expérience c, et la LH reste basse (5 à 6 UI/L). En fin de phase folliculaire, le follicule mûr sécrète beaucoup d'œstradiol : la concentration atteint 350 pg/mL au jour 12 et reste élevée au jour 13, des valeurs comparables à celles de l'expérience d. Le rétrocontrôle devient **positif** : l'hypophyse libère massivement de la LH (pic à 60 UI/L au jour 13). Ce **pic de LH déclenche l'ovulation**, c'est-à-dire la rupture du follicule mûr et la libération de l'ovocyte, observée le lendemain (jour 14).

### Question 4 (1,5 point)

*Attendu : lecture du document 3, absence de pic de LH et d'hormones naturelles (0,5) ; explication par le rétrocontrôle négatif permanent, pas de croissance folliculaire ni d'ovulation (0,75) ; effets complémentaires sur la glaire ou l'endomètre (0,25).*

Chez la femme sous pilule, la LH reste basse et constante (3 à 4 UI/L) : **il n'y a pas de pic de LH**. L'œstradiol naturel reste faible (25 à 30 pg/mL), sans pic, et la progestérone naturelle reste à 0,5 ng/mL : il n'y a ni follicule mûr, ni corps jaune.

Explication : les hormones de synthèse de la pilule, apportées chaque jour à dose constante, exercent en permanence un **rétrocontrôle négatif** sur le complexe hypothalamo-hypophysaire, comme l'œstradiol à faible dose de l'expérience c ou comme les hormones de la phase lutéale. Les sécrétions de FSH et de LH sont freinées. Aucun follicule n'arrive à maturité, donc il n'y a pas de pic d'œstradiol, pas de rétrocontrôle positif et pas de pic de LH. **L'ovulation n'a pas lieu** : sans ovocyte, la fécondation est impossible.

L'efficacité est renforcée par deux autres effets du progestatif : la glaire du col de l'utérus reste épaisse et s'oppose au passage des spermatozoïdes, et l'endomètre, peu développé, est peu favorable à une nidation.`,
      },
      {
        title: "Exercice 3 · Le message nerveux et sa transmission au muscle",
        points: 6,
        rows: 30,
        statement: String.raw`On étudie la commande d'un muscle par son nerf moteur.

**Document 1 : enregistrement sur une fibre nerveuse isolée.**

On stimule une fibre nerveuse en un point S et on enregistre le potentiel de membrane en deux points : R1, situé à 2 cm de S, et R2, situé à 8 cm de S.

| | En R1 | En R2 |
| --- | --- | --- |
| Potentiel de membrane avant la stimulation | -70 mV | -70 mV |
| Délai entre la stimulation et le début de la réponse | 0,4 ms | 1,6 ms |
| Valeur maximale atteinte par le potentiel | +30 mV | +30 mV |
| Durée de la réponse | 1,5 ms | 1,5 ms |

Si l'on double l'intensité de la stimulation, les valeurs du tableau ne changent pas.

**Document 2 : stimulations répétées du motoneurone.**

On stimule un motoneurone de façon à obtenir différentes fréquences de potentiels d'action dans son axone. On mesure la quantité d'acétylcholine libérée dans la fente synaptique et la force de contraction de la fibre musculaire.

| Fréquence des potentiels d'action dans l'axone (par seconde) | 0 | 10 | 25 | 50 |
| --- | --- | --- | --- | --- |
| Amplitude de chaque potentiel d'action (mV) | | 100 | 100 | 100 |
| Acétylcholine libérée (unités arbitraires) | 0 | 20 | 50 | 100 |
| Force de contraction (% du maximum) | 0 | 15 | 45 | 90 |

**Document 3 : effet du curare.**

Le curare est un poison utilisé par certains peuples d'Amazonie pour la chasse. On applique du curare sur une préparation nerf et muscle.

| Expérience, en présence de curare | Résultat |
| --- | --- |
| Stimulation du nerf : enregistrement sur l'axone | potentiels d'action normaux |
| Stimulation du nerf : dosage de l'acétylcholine dans la fente synaptique | libération normale |
| Stimulation du nerf : observation du muscle | aucune contraction |
| Stimulation électrique directe du muscle | contraction |
| Curare rendu radioactif : localisation de la radioactivité | sur la membrane de la fibre musculaire, au niveau de la synapse |

La molécule de curare a une forme voisine de celle de l'acétylcholine.

**Questions**

1. À partir du document 1, donne les caractéristiques du potentiel d'action et calcule sa vitesse de propagation en mètres par seconde. (2 points)
2. À l'aide du document 2, explique comment le message est codé dans l'axone, puis au niveau de la synapse. (1,5 point)
3. Exploite le document 3 pour expliquer, étape par étape, comment le curare paralyse le muscle. (2,5 points)`,
        solution: String.raw`### Question 1 (2 points)

*Attendu : potentiel de repos et amplitude (0,5), durée, propagation sans atténuation et loi du tout ou rien (0,75), calcul de la vitesse avec conversions (0,75).*

**Caractéristiques.**

- Avant la stimulation, le potentiel de membrane est de -70 mV : c'est le **potentiel de repos**, l'intérieur de la fibre étant négatif par rapport à l'extérieur.
- La réponse est une inversion brève de ce potentiel, qui passe de -70 à +30 mV : c'est un **potentiel d'action**, d'une amplitude de 100 mV et d'une durée de 1,5 ms.
- Il a les mêmes caractéristiques en R1 et en R2 : il **se propage sans s'atténuer** le long de la fibre.
- Il ne change pas quand on double l'intensité de la stimulation : il obéit à la **loi du tout ou rien**. Une fois le seuil atteint, son amplitude est constante.

**Vitesse de propagation.** Entre R1 et R2, le potentiel d'action parcourt une distance :

$$d = 8 - 2 = 6 \text{ cm} = 0{,}06 \text{ m}$$

Il met pour cela :

$$t = 1{,}6 - 0{,}4 = 1{,}2 \text{ ms} = 0{,}0012 \text{ s}$$

$$v = \frac{d}{t} = \frac{0{,}06}{0{,}0012} = 50 \text{ m/s}$$

La vitesse de propagation est de **50 m/s**. Une vitesse aussi élevée indique une fibre entourée de myéline. On utilise la différence entre les deux points d'enregistrement pour ne pas tenir compte du temps nécessaire à la naissance du potentiel d'action au point S.

### Question 2 (1,5 point)

*Attendu : codage en fréquence dans l'axone, amplitude constante (0,5) ; codage en concentration de neurotransmetteur à la synapse, valeurs à l'appui (0,5) ; lien avec la force de contraction (0,5).*

**Dans l'axone.** Quelle que soit la fréquence, chaque potentiel d'action a la même amplitude (100 mV). Ce qui varie, c'est leur nombre par seconde : 10, 25 ou 50. Le message nerveux est **codé en fréquence de potentiels d'action**.

**Au niveau de la synapse.** La quantité d'acétylcholine libérée augmente avec la fréquence des potentiels d'action : 20, puis 50, puis 100 unités, soit une quantité proportionnelle à la fréquence. Le message électrique est converti en message chimique, **codé en concentration de neurotransmetteur** dans la fente synaptique.

**Réponse du muscle.** La force de contraction augmente avec la quantité d'acétylcholine (15 %, puis 45 %, puis 90 % du maximum) : plus il y a de neurotransmetteur fixé sur les récepteurs de la fibre musculaire, plus la réponse est forte. Sans potentiel d'action, il n'y a ni libération d'acétylcholine ni contraction. Le changement de codage permet donc de transmettre fidèlement l'intensité du message du neurone au muscle.

### Question 3 (2,5 points)

*Attendu : le curare n'agit ni sur la propagation ni sur la libération (0,75) ; le muscle reste capable de se contracter (0,5) ; site d'action postsynaptique d'après la radioactivité (0,5) ; mécanisme, fixation sur les récepteurs sans les activer grâce à la ressemblance de forme (0,75).*

On raisonne en éliminant successivement les étapes de la transmission.

- **La propagation du message dans le nerf n'est pas touchée** : en présence de curare, les potentiels d'action de l'axone sont normaux.
- **La libération du neurotransmetteur n'est pas touchée** : la quantité d'acétylcholine libérée dans la fente synaptique est normale. L'élément présynaptique fonctionne.
- **Le muscle n'est pas abîmé** : stimulé directement, il se contracte. Il reste capable de répondre.
- Pourtant, la stimulation du nerf ne provoque plus de contraction. Le curare bloque donc une étape située **entre** la libération de l'acétylcholine et la réponse du muscle.
- Le curare radioactif se retrouve sur la **membrane de la fibre musculaire au niveau de la synapse**, c'est-à-dire sur la membrane postsynaptique, là où se trouvent les récepteurs de l'acétylcholine.

**Mécanisme.** Normalement, l'acétylcholine libérée se fixe sur des récepteurs spécifiques de la membrane postsynaptique, ce qui déclenche la contraction. Le curare a une forme voisine de celle de l'acétylcholine : il se fixe sur ces mêmes **récepteurs**, mais **sans les activer**. Les récepteurs étant occupés, l'acétylcholine ne peut plus s'y fixer. Le message chimique n'est plus reçu par la fibre musculaire : le muscle ne se contracte pas, il est **paralysé**.

L'animal touché par une flèche enduite de curare ne peut plus bouger et meurt par arrêt des muscles respiratoires. Cette propriété est utilisée en médecine, avec des molécules dérivées, pour obtenir un relâchement musculaire pendant les opérations chirurgicales, sous respiration artificielle.`,
      },
    ],
  },
];
