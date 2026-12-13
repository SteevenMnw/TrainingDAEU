// Chimie DAEU B : 12 chapitres suivant les modules Chimie niveau 1 et niveau 2 du livret Programme de l'Artois.
const CP = "https://coursphychi.github.io";
const PJ = "https://profjahier.github.io/docs/";
const LL = "https://www.labolycee.org/cours/";

export default [
  // ───────────────────────────── NIVEAU 1 ─────────────────────────────
  {
    id: "atome-element-ion",
    part: "Niveau 1",
    title: "Atome, élément chimique, ion",
    summary: "Décrire la composition d'un atome, écrire sa structure électronique et prévoir l'ion qu'il forme.",
    minutes: 30,
    objectives: [
      "Donner la composition d'un atome ou d'un ion à partir de son symbole",
      "Écrire la structure électronique en couches K, L, M d'un atome (Z de 1 à 18)",
      "Prévoir la charge d'un ion monoatomique avec les règles du duet et de l'octet",
      "Distinguer atome, élément, isotope, ion et molécule",
    ],
    lesson: String.raw`## 1. De quoi est fait un atome ?

Toute la matière est faite d'**atomes**. Un atome comporte deux parties :

- un **noyau**, au centre, formé de **protons** (charge positive) et de **neutrons** (charge nulle). Protons et neutrons s'appellent les **nucléons** ;
- des **électrons** (charge négative) qui se déplacent autour du noyau.

Le proton porte la charge élémentaire $e = 1{,}6 \times 10^{-19}\ \mathrm{C}$ et l'électron la charge opposée $-e$.

### La notation symbolique

On représente un noyau (ou un atome) par l'écriture $^{A}_{Z}\mathrm{X}$ :

- $\mathrm{X}$ est le symbole de l'élément ;
- $Z$ est le **numéro atomique** : c'est le nombre de protons ;
- $A$ est le **nombre de masse** : c'est le nombre de nucléons (protons + neutrons).

Le nombre de neutrons vaut donc $N = A - Z$.

Un atome est **électriquement neutre** : il contient autant d'électrons que de protons, soit $Z$ électrons.

### Ordres de grandeur

Un atome mesure environ $10^{-10}\ \mathrm{m}$ et son noyau environ $10^{-15}\ \mathrm{m}$ : le noyau est 100 000 fois plus petit que l'atome. L'atome est donc surtout fait de vide, on dit que sa structure est **lacunaire**.

Un nucléon a une masse $m_n \approx 1{,}67 \times 10^{-27}\ \mathrm{kg}$. L'électron est environ 2000 fois plus léger : on néglige sa masse. La masse d'un atome est donc pratiquement celle de son noyau :

$$m_{\text{atome}} \approx A \times m_n$$

### Exemple 1 : l'atome d'aluminium

On donne $^{27}_{13}\mathrm{Al}$. Donne sa composition et calcule sa masse.

- $Z = 13$ : le noyau contient 13 protons.
- $A = 27$ : il y a 27 nucléons, donc $N = 27 - 13 = 14$ neutrons.
- L'atome est neutre : il possède 13 électrons.
- Masse : $m \approx 27 \times 1{,}67 \times 10^{-27} = 4{,}51 \times 10^{-26}\ \mathrm{kg}$.

## 2. Élément chimique et isotopes

Un **élément chimique** est caractérisé par son numéro atomique $Z$. Tous les atomes et tous les ions qui ont le même nombre de protons appartiennent au même élément et portent le même symbole. Par exemple, tout ce qui possède 6 protons est du carbone, de symbole C.

Deux **isotopes** sont deux atomes du même élément (même $Z$) qui n'ont pas le même nombre de neutrons (donc pas le même $A$). Exemple : $^{12}_{6}\mathrm{C}$ (6 neutrons) et $^{14}_{6}\mathrm{C}$ (8 neutrons).

## 3. La structure électronique

Les électrons se répartissent en **couches**, notées K, L, M en partant du noyau. Pour les atomes étudiés ici ($Z \leq 18$), on retient :

| Couche | K | L | M |
|---|---|---|---|
| Nombre maximal d'électrons | 2 | 8 | 8 |

**Méthode.** On remplit d'abord la couche K, puis la couche L quand K est pleine, puis la couche M quand L est pleine.

La dernière couche occupée est la **couche externe**. Ses électrons sont les **électrons de valence** : ce sont eux qui interviennent dans les réactions chimiques.

Exemples :

- carbone ($Z = 6$) : $(K)^2(L)^4$, soit 4 électrons de valence ;
- sodium ($Z = 11$) : $(K)^2(L)^8(M)^1$, soit 1 électron de valence ;
- chlore ($Z = 17$) : $(K)^2(L)^8(M)^7$, soit 7 électrons de valence.

## 4. Les ions et les règles de stabilité

Les gaz nobles (hélium, néon, argon) sont très stables : ils ne réagissent presque pas. Leur couche externe est **saturée** : 2 électrons pour l'hélium $(K)^2$, 8 électrons pour le néon $(K)^2(L)^8$ et l'argon $(K)^2(L)^8(M)^8$.

Les autres atomes évoluent pour obtenir la même structure électronique que le gaz noble le plus proche :

- **règle du duet** : les atomes proches de l'hélium ($Z \leq 4$) tendent à avoir 2 électrons sur leur couche externe K ;
- **règle de l'octet** : les autres atomes tendent à avoir 8 électrons sur leur couche externe.

Pour y parvenir, un atome peut gagner ou perdre des électrons : il devient un **ion monoatomique**. Le noyau, lui, ne change pas.

- Un atome qui **perd** des électrons devient un ion positif, appelé **cation**.
- Un atome qui **gagne** des électrons devient un ion négatif, appelé **anion**.

| Atome | Structure | Évolution | Ion formé |
|---|---|---|---|
| Sodium ($Z = 11$) | $(K)^2(L)^8(M)^1$ | perd 1 électron | $\mathrm{Na^+}$ |
| Magnésium ($Z = 12$) | $(K)^2(L)^8(M)^2$ | perd 2 électrons | $\mathrm{Mg^{2+}}$ |
| Oxygène ($Z = 8$) | $(K)^2(L)^6$ | gagne 2 électrons | $\mathrm{O^{2-}}$ |
| Chlore ($Z = 17$) | $(K)^2(L)^8(M)^7$ | gagne 1 électron | $\mathrm{Cl^-}$ |

Repère pratique : avec 1, 2 ou 3 électrons de valence, l'atome les perd. Avec 5, 6 ou 7 électrons de valence, il en gagne pour arriver à 8.

### Exemple 2 : l'ion formé par le soufre

Le soufre a pour numéro atomique $Z = 16$. Quel ion forme-t-il ? Donne sa composition.

- Structure de l'atome : 16 électrons, donc $(K)^2(L)^8(M)^6$.
- La couche externe M porte 6 électrons. Il en manque 2 pour respecter la règle de l'octet.
- L'atome gagne 2 électrons : il devient l'ion sulfure $\mathrm{S^{2-}}$, de structure $(K)^2(L)^8(M)^8$ (celle de l'argon).
- Composition de l'ion : 16 protons (le noyau n'a pas changé) et $16 + 2 = 18$ électrons.

Vérification de la charge : $16 \times (+e) + 18 \times (-e) = -2e$. C'est bien un ion portant deux charges négatives.

## 5. Les molécules

Un atome peut aussi respecter le duet ou l'octet en **partageant** des électrons avec d'autres atomes. Chaque paire d'électrons mise en commun forme une **liaison covalente**. Une **molécule** est un assemblage d'atomes liés par des liaisons covalentes. Elle est électriquement neutre.

La **formule brute** indique la nature et le nombre des atomes : la molécule d'eau $\mathrm{H_2O}$ contient 2 atomes d'hydrogène et 1 atome d'oxygène.

Un atome forme autant de liaisons qu'il lui manque d'électrons pour être stable : 1 pour l'hydrogène, 4 pour le carbone, 3 pour l'azote, 2 pour l'oxygène.

## À retenir pour t'y retrouver

| Entité | Définition | Exemple |
|---|---|---|
| Atome | noyau + électrons, neutre | $\mathrm{Na}$ |
| Ion monoatomique | atome qui a gagné ou perdu des électrons | $\mathrm{Na^+}$, $\mathrm{Cl^-}$ |
| Molécule | atomes liés par liaisons covalentes, neutre | $\mathrm{H_2O}$, $\mathrm{CO_2}$ |
| Élément | ensemble des entités de même $Z$ | le sodium |
`,
    keyPoints: [
      String.raw`Dans $^{A}_{Z}\mathrm{X}$ : $Z$ protons, $A - Z$ neutrons, et $Z$ électrons si l'atome est neutre.`,
      "La masse de l'atome est concentrée dans le noyau : m ≈ A × masse d'un nucléon.",
      "Un élément chimique est défini par son nombre de protons Z ; des isotopes diffèrent par leur nombre de neutrons.",
      "Remplissage des couches : K (2 électrons), puis L (8), puis M (8).",
      "Un atome gagne ou perd des électrons pour avoir 2 (duet) ou 8 (octet) électrons sur sa couche externe.",
      "Un cation est positif (électrons perdus), un anion est négatif (électrons gagnés) ; le noyau ne change jamais.",
    ],
    pitfalls: [
      "Confondre A et Z : A compte tous les nucléons, pas seulement les neutrons. Le nombre de neutrons est A − Z.",
      "Croire qu'un ion positif a gagné des protons : il a perdu des électrons, le nombre de protons reste le même.",
      "Commencer à remplir la couche L alors que la couche K n'est pas pleine.",
      "Se tromper de signe : gagner des électrons (négatifs) donne un ion négatif.",
    ],
    sources: [
      { label: "L'atome (cours de Seconde)", site: "coursphychi.github.io", url: `${CP}/2nde/atome/` },
      { label: "Stabilité des entités, ions et molécules (Seconde)", site: "coursphychi.github.io", url: `${CP}/2nde/lewis/` },
      { label: "Structure des entités (cours de Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-2A-structure_polarite.pdf` },
      { label: "Structure de la matière (pour aller plus loin)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/chimie/strucmic/strucmic/index.html" },
    ],
    quiz: [
      {
        q: "Le noyau d'un atome contient :",
        choices: ["des protons et des électrons", "des protons et des neutrons", "des neutrons et des électrons", "uniquement des protons"],
        answer: 1,
        explain: "Le noyau est formé de nucléons : protons et neutrons. Les électrons sont autour du noyau.",
      },
      {
        q: String.raw`Combien d'électrons possède l'atome de sodium $^{23}_{11}\mathrm{Na}$ ?`,
        choices: ["23", "12", "11", "34"],
        answer: 2,
        explain: "Un atome est neutre : il a autant d'électrons que de protons, soit Z = 11. Le nombre 12 est celui des neutrons, 23 celui des nucléons.",
      },
      {
        type: "input",
        q: String.raw`Combien de neutrons contient le noyau de chlore $^{37}_{17}\mathrm{Cl}$ ?`,
        answer: 20,
        tolerance: 0,
        unit: "neutrons",
        explain: "N = A − Z = 37 − 17 = 20 neutrons.",
      },
      {
        q: "Quelle est la structure électronique de l'atome de silicium (Z = 14) ?",
        choices: [
          String.raw`$(K)^2(L)^8(M)^4$`,
          String.raw`$(K)^2(L)^4(M)^8$`,
          String.raw`$(K)^8(L)^6$`,
          String.raw`$(K)^2(L)^{12}$`,
        ],
        answer: 0,
        explain: "On remplit K avec 2 électrons, puis L avec 8, et il reste 14 − 10 = 4 électrons pour la couche M.",
      },
      {
        q: "Deux isotopes d'un même élément diffèrent par :",
        choices: ["leur nombre de protons", "leur nombre d'électrons", "leur symbole chimique", "leur nombre de neutrons"],
        answer: 3,
        explain: "Des isotopes ont le même Z (même élément, même symbole) mais un nombre de neutrons différent, donc un A différent.",
      },
      {
        q: String.raw`L'atome de magnésium (Z = 12) a pour structure $(K)^2(L)^8(M)^2$. Quel ion forme-t-il ?`,
        choices: [String.raw`$\mathrm{Mg^{2-}}$`, String.raw`$\mathrm{Mg^{2+}}$`, String.raw`$\mathrm{Mg^{+}}$`, String.raw`$\mathrm{Mg^{6-}}$`],
        answer: 1,
        explain: "Il perd ses 2 électrons de valence pour avoir 8 électrons sur la couche L (octet). Perdre 2 électrons donne 2 charges positives.",
      },
      {
        q: String.raw`L'ion oxyde $\mathrm{O^{2-}}$ (Z = 8) contient :`,
        choices: ["8 protons et 6 électrons", "10 protons et 8 électrons", "8 protons et 10 électrons", "6 protons et 8 électrons"],
        answer: 2,
        explain: "Le noyau garde ses 8 protons. La charge 2− signifie 2 électrons de plus que l'atome neutre : 8 + 2 = 10 électrons.",
      },
      {
        q: String.raw`Un ion possède 13 protons et la structure électronique $(K)^2(L)^8$. Quelle est sa formule ?`,
        choices: [String.raw`$\mathrm{Al^{3+}}$`, String.raw`$\mathrm{Al^{3-}}$`, String.raw`$\mathrm{Ne}$`, String.raw`$\mathrm{Na^{+}}$`],
        answer: 0,
        explain: "13 protons : c'est l'élément aluminium. Il porte 10 électrons, soit 3 de moins que de protons : la charge est 3+.",
      },
    ],
    flashcards: [
      { q: String.raw`Que représentent $A$ et $Z$ dans $^{A}_{Z}\mathrm{X}$ ?`, a: "Z : numéro atomique, nombre de protons. A : nombre de masse, nombre de nucléons (protons + neutrons). Neutrons : A − Z." },
      { q: "Combien d'électrons au maximum sur les couches K, L, M (pour Z ≤ 18) ?", a: "K : 2 ; L : 8 ; M : 8." },
      { q: "Énonce la règle de l'octet.", a: "Un atome tend à obtenir 8 électrons sur sa couche externe, comme le gaz noble le plus proche, en gagnant, perdant ou partageant des électrons." },
      { q: "Qu'est-ce qu'un cation ? Un anion ?", a: "Cation : ion positif, l'atome a perdu des électrons. Anion : ion négatif, l'atome a gagné des électrons." },
      { q: "Que sont deux isotopes ?", a: "Deux atomes du même élément (même Z) avec des nombres de neutrons différents (A différents)." },
      { q: "Quels ions forment Na, Mg, Al, O, Cl ?", a: String.raw`$\mathrm{Na^+}$, $\mathrm{Mg^{2+}}$, $\mathrm{Al^{3+}}$, $\mathrm{O^{2-}}$, $\mathrm{Cl^-}$.` },
    ],
    exercises: [
      {
        title: "L'atome de phosphore",
        statement: String.raw`Le phosphore a pour symbole $^{31}_{15}\mathrm{P}$.

Donnée : masse d'un nucléon $m_n = 1{,}67 \times 10^{-27}\ \mathrm{kg}$.

1. Donne la composition de cet atome.
2. Calcule la masse approchée de l'atome. Pourquoi peut-on négliger les électrons ?
3. Écris sa structure électronique. Combien a-t-il d'électrons de valence ?
4. Quel ion monoatomique le phosphore forme-t-il ? Justifie et donne la composition de cet ion.`,
        solution: String.raw`**1.** $Z = 15$ : le noyau contient 15 protons. $A = 31$ : il contient 31 nucléons, donc $31 - 15 = 16$ neutrons. L'atome est neutre : il possède 15 électrons.

**2.** $m \approx A \times m_n = 31 \times 1{,}67 \times 10^{-27} = 5{,}18 \times 10^{-26}\ \mathrm{kg}$.

On néglige les électrons car un électron est environ 2000 fois plus léger qu'un nucléon : la masse de l'atome est concentrée dans le noyau.

**3.** 15 électrons à répartir : $(K)^2(L)^8(M)^5$. La couche externe est la couche M : l'atome a 5 électrons de valence.

**4.** Il manque 3 électrons sur la couche M pour atteindre 8 électrons (règle de l'octet). L'atome gagne donc 3 électrons et devient l'ion phosphure $\mathrm{P^{3-}}$, de structure $(K)^2(L)^8(M)^8$.

Composition de l'ion : 15 protons, 16 neutrons (noyau inchangé) et $15 + 3 = 18$ électrons.`,
      },
      {
        title: "Identifier des ions et former un solide",
        statement: String.raw`1. Une entité possède 16 protons et 18 électrons. Est-ce un atome ou un ion ? Donne sa charge, puis sa formule sachant que l'élément de numéro atomique 16 est le soufre S.
2. L'atome de sodium a pour numéro atomique $Z = 11$. Écris sa structure électronique et la formule de l'ion qu'il forme.
3. Les deux ions précédents ont-ils la même structure électronique ? À quel gaz noble chacun ressemble-t-il (néon $Z = 10$, argon $Z = 18$) ?
4. Un solide est toujours électriquement neutre. Combien d'ions sodium faut-il associer à un ion sulfure pour respecter cette neutralité ?`,
        solution: String.raw`**1.** Le nombre d'électrons est différent du nombre de protons : c'est un ion. Il y a 2 électrons de plus que de protons, donc la charge est $-2e$. C'est l'ion sulfure $\mathrm{S^{2-}}$.

**2.** Sodium : 11 électrons, structure $(K)^2(L)^8(M)^1$. Pour respecter la règle de l'octet, il perd son unique électron de valence et devient l'ion sodium $\mathrm{Na^+}$, de structure $(K)^2(L)^8$.

**3.** Non. L'ion $\mathrm{Na^+}$ a 10 électrons : $(K)^2(L)^8$, comme le néon. L'ion $\mathrm{S^{2-}}$ a 18 électrons : $(K)^2(L)^8(M)^8$, comme l'argon. Dans les deux cas la couche externe porte 8 électrons.

**4.** Un ion sulfure porte 2 charges négatives et un ion sodium 1 charge positive. Il faut donc **2 ions** $\mathrm{Na^+}$ pour 1 ion $\mathrm{S^{2-}}$ : $2 \times (+1) + (-2) = 0$. Le solide a pour formule $\mathrm{Na_2S}$.`,
      },
    ],
  },

  {
    id: "quantite-de-matiere",
    part: "Niveau 1",
    title: "Équations chimiques et quantité de matière",
    summary: "Ajuster une équation de réaction et calculer une quantité de matière à partir d'une masse ou d'un volume.",
    minutes: 40,
    objectives: [
      "Ajuster une équation chimique en respectant la conservation des éléments et des charges",
      "Utiliser la mole et la constante d'Avogadro",
      "Calculer une masse molaire moléculaire",
      "Calculer une quantité de matière pour un solide, un liquide ou un gaz",
    ],
    lesson: String.raw`## 1. L'équation chimique

Une **transformation chimique** fait disparaître des espèces, les **réactifs**, et en fait apparaître de nouvelles, les **produits**. On la modélise par une **équation de réaction** :

$$\text{réactifs} \rightarrow \text{produits}$$

Au cours d'une transformation chimique, les atomes ne sont ni créés ni détruits : ils se réarrangent. L'équation doit donc respecter deux règles :

- **conservation des éléments** : on trouve autant d'atomes de chaque élément à gauche et à droite ;
- **conservation de la charge électrique** : la charge totale est la même des deux côtés.

Pour cela, on place devant les formules des **nombres stœchiométriques**. On ne modifie jamais les indices des formules.

### Méthode pour ajuster

1. Écris les formules des réactifs et des produits.
2. Ajuste d'abord les éléments qui n'apparaissent que dans une espèce de chaque côté (souvent C, puis H).
3. Termine par l'élément présent dans plusieurs espèces (souvent O).
4. Vérifie en recomptant chaque élément, puis les charges.

### Exemple 1 : combustion du propane

Le propane $\mathrm{C_3H_8}$ brûle dans le dioxygène et donne du dioxyde de carbone et de l'eau.

- Carbone : 3 C à gauche, donc $3\ \mathrm{CO_2}$ à droite.
- Hydrogène : 8 H à gauche, donc $4\ \mathrm{H_2O}$ à droite.
- Oxygène : à droite $3 \times 2 + 4 \times 1 = 10$ atomes O, donc $5\ \mathrm{O_2}$ à gauche.

$$\mathrm{C_3H_8 + 5\,O_2 \rightarrow 3\,CO_2 + 4\,H_2O}$$

## 2. La mole

Les atomes et les molécules sont beaucoup trop petits et trop nombreux pour être comptés un par un. On les compte par paquets : les **moles**.

Une mole contient $6{,}02 \times 10^{23}$ entités. Ce nombre est la **constante d'Avogadro** : $N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$.

La **quantité de matière** $n$ est le nombre de moles. Elle s'exprime en mol. Si un échantillon contient $N$ entités :

$$n = \frac{N}{N_A}$$

## 3. La masse molaire

La **masse molaire** $M$ est la masse d'une mole d'entités. Elle s'exprime en g/mol.

- Les masses molaires atomiques se lisent dans le tableau périodique : $M(\mathrm{H}) = 1{,}0$ ; $M(\mathrm{C}) = 12{,}0$ ; $M(\mathrm{O}) = 16{,}0$ g/mol.
- La masse molaire d'une molécule est la somme des masses molaires de ses atomes.

Exemple : $M(\mathrm{H_2O}) = 2 \times 1{,}0 + 16{,}0 = 18{,}0$ g/mol.

## 4. Calculer une quantité de matière

### À partir d'une masse (solide, liquide ou gaz)

$$n = \frac{m}{M}$$

avec $n$ en mol, $m$ en g et $M$ en g/mol.

### À partir du volume d'un liquide

On passe par la masse grâce à la **masse volumique** $\rho$ du liquide :

$$m = \rho \times V \quad \text{puis} \quad n = \frac{\rho \times V}{M}$$

Attention aux unités : si $\rho$ est en g/mL, le volume doit être en mL.

### À partir du volume d'un gaz

À température et pression données, une mole de gaz occupe toujours le même volume, quel que soit le gaz. C'est le **volume molaire** $V_m$ (environ 24,0 L/mol à 20 °C sous la pression atmosphérique).

$$n = \frac{V}{V_m}$$

avec $V$ en L et $V_m$ en L/mol.

| Situation | Donnée | Relation |
|---|---|---|
| Solide (ou toute espèce pesée) | masse $m$ | $n = m / M$ |
| Liquide pur | volume $V$ et $\rho$ | $n = \rho V / M$ |
| Gaz | volume $V$ et $V_m$ | $n = V / V_m$ |
| Nombre d'entités | $N$ | $n = N / N_A$ |

### Exemple 2 : un morceau de sucre

Un morceau de sucre contient 6,0 g de saccharose $\mathrm{C_{12}H_{22}O_{11}}$. Quelle quantité de matière cela représente-t-il ? Combien de molécules ?

- Masse molaire : $M = 12 \times 12{,}0 + 22 \times 1{,}0 + 11 \times 16{,}0 = 144 + 22 + 176 = 342$ g/mol.
- Quantité de matière : $n = \dfrac{m}{M} = \dfrac{6{,}0}{342} = 1{,}8 \times 10^{-2}$ mol.
- Nombre de molécules : $N = n \times N_A = 1{,}8 \times 10^{-2} \times 6{,}02 \times 10^{23} = 1{,}1 \times 10^{22}$ molécules.

### Exemple 3 : un liquide et un gaz

**a.** On prélève $V = 10{,}0$ mL d'éthanol $\mathrm{C_2H_6O}$, de masse volumique $\rho = 0{,}789$ g/mL.

- $M = 2 \times 12{,}0 + 6 \times 1{,}0 + 16{,}0 = 46{,}0$ g/mol.
- $m = \rho \times V = 0{,}789 \times 10{,}0 = 7{,}89$ g.
- $n = \dfrac{7{,}89}{46{,}0} = 0{,}172$ mol.

**b.** Un ballon contient $V = 1{,}2$ L de dioxygène gazeux, avec $V_m = 24{,}0$ L/mol.

- $n = \dfrac{V}{V_m} = \dfrac{1{,}2}{24{,}0} = 0{,}050$ mol.

## 5. Lire une équation en moles

Les nombres stœchiométriques donnent les proportions en moles. L'équation de combustion du propane se lit : 1 mol de propane réagit avec 5 mol de dioxygène pour former 3 mol de dioxyde de carbone et 4 mol d'eau. Ce sont ces proportions que tu utiliseras dans les tableaux d'avancement.

Attention : ce qui se conserve, ce sont les atomes et les charges, pas le nombre de moles. Ici, 6 mol de réactifs donnent 7 mol de produits. La masse totale, elle, se conserve toujours.

## Conseils de rédaction

- Écris toujours la formule littérale avant de remplacer par les valeurs.
- Convertis avant de calculer : mg en g, mL en L si nécessaire.
- Donne le résultat avec une unité et un nombre raisonnable de chiffres (en général autant que la donnée la moins précise).
`,
    keyPoints: [
      "Une équation ajustée conserve les éléments et la charge ; on ne touche jamais aux indices des formules.",
      String.raw`Une mole contient $N_A = 6{,}02 \times 10^{23}$ entités : $n = N / N_A$.`,
      "La masse molaire moléculaire est la somme des masses molaires atomiques, en g/mol.",
      String.raw`À partir d'une masse : $n = m / M$ ; pour un liquide, $m = \rho \times V$.`,
      String.raw`Pour un gaz : $n = V / V_m$, le volume molaire étant le même pour tous les gaz dans les mêmes conditions.`,
    ],
    pitfalls: [
      "Oublier de convertir les mg en g ou les mL en L avant d'appliquer une formule.",
      "Diviser dans le mauvais sens : n = m / M, et non M / m.",
      "Utiliser le volume molaire pour un liquide ou un solide : il ne concerne que les gaz.",
      "Changer un indice (écrire H2O2 au lieu de 2 H2O) pour ajuster une équation.",
    ],
    sources: [
      { label: "La mole (cours de Seconde)", site: "coursphychi.github.io", url: `${CP}/2nde/mole/` },
      { label: "Modélisation d'une transformation par une réaction (Seconde)", site: "coursphychi.github.io", url: `${CP}/2nde/reaction/` },
      { label: "Quantités de matière (cours de Première)", site: "coursphychi.github.io", url: `${CP}/1spe/moles/` },
      { label: "Composition initiale d'un système (Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-1A-composition_initiale.pdf` },
    ],
    quiz: [
      {
        q: "Une mole d'atomes de fer contient :",
        choices: [
          String.raw`$6{,}02 \times 10^{23}$ atomes`,
          String.raw`$6{,}02 \times 10^{-23}$ atome`,
          "55,8 atomes",
          String.raw`$1{,}67 \times 10^{27}$ atomes`,
        ],
        answer: 0,
        explain: "Par définition, une mole contient un nombre d'entités égal à la constante d'Avogadro, quel que soit l'élément.",
      },
      {
        q: String.raw`Quelle est la masse molaire du dioxyde de carbone $\mathrm{CO_2}$ ? Données : $M(\mathrm{C}) = 12{,}0$ et $M(\mathrm{O}) = 16{,}0$ g/mol.`,
        choices: ["28,0 g/mol", "40,0 g/mol", "88,0 g/mol", "44,0 g/mol"],
        answer: 3,
        explain: "M = 12,0 + 2 × 16,0 = 44,0 g/mol. Répondre 28,0 revient à oublier l'indice 2 de l'oxygène.",
      },
      {
        q: String.raw`On ajuste l'équation $\mathrm{C_2H_6O + \dots\,O_2 \rightarrow \dots\,CO_2 + \dots\,H_2O}$. Les nombres stœchiométriques de $\mathrm{O_2}$, $\mathrm{CO_2}$ et $\mathrm{H_2O}$ sont dans l'ordre :`,
        choices: ["3 ; 2 ; 3", "7 ; 2 ; 3", "2 ; 2 ; 3", "3 ; 2 ; 6"],
        answer: 0,
        explain: "2 C donnent 2 CO2, 6 H donnent 3 H2O. À droite il y a 4 + 3 = 7 atomes O ; l'éthanol en apporte 1, il en faut donc 6 venant de 3 O2.",
      },
      {
        type: "input",
        q: "Quelle quantité de matière d'eau (M = 18,0 g/mol) y a-t-il dans 36,0 g d'eau ?",
        answer: 2,
        tolerance: 0.01,
        unit: "mol",
        explain: "n = m / M = 36,0 / 18,0 = 2,00 mol.",
      },
      {
        q: "Un flacon contient 6,0 L de gaz. Le volume molaire vaut 24,0 L/mol. La quantité de matière de gaz est :",
        choices: ["144 mol", "0,25 mol", "4,0 mol", "0,50 mol"],
        answer: 1,
        explain: "n = V / Vm = 6,0 / 24,0 = 0,25 mol. Multiplier (144) ou diviser à l'envers (4,0) sont les erreurs classiques.",
      },
      {
        q: "Quelle est la masse de 0,20 mol de chlorure de sodium NaCl (M = 58,5 g/mol) ?",
        choices: ["292,5 g", "0,0034 g", "11,7 g", "58,7 g"],
        answer: 2,
        explain: "m = n × M = 0,20 × 58,5 = 11,7 g.",
      },
      {
        type: "input",
        q: "On prélève 23,0 mL d'éthanol liquide (ρ = 0,80 g/mL, M = 46,0 g/mol). Quelle quantité de matière d'éthanol a-t-on prélevée ?",
        answer: 0.4,
        tolerance: 0.01,
        unit: "mol",
        explain: "m = ρ × V = 0,80 × 23,0 = 18,4 g, puis n = m / M = 18,4 / 46,0 = 0,40 mol.",
      },
      {
        q: "Combien de molécules y a-t-il dans 9,0 g d'eau (M = 18,0 g/mol) ?",
        choices: [
          String.raw`$6{,}0 \times 10^{23}$`,
          String.raw`$1{,}2 \times 10^{24}$`,
          String.raw`$5{,}4 \times 10^{24}$`,
          String.raw`$3{,}0 \times 10^{23}$`,
        ],
        answer: 3,
        explain: String.raw`n = 9,0 / 18,0 = 0,50 mol, puis $N = n \times N_A = 0{,}50 \times 6{,}02 \times 10^{23} = 3{,}0 \times 10^{23}$ molécules.`,
      },
    ],
    flashcards: [
      { q: "Que vaut la constante d'Avogadro et que représente-t-elle ?", a: String.raw`$N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$ : le nombre d'entités dans une mole.` },
      { q: "Relation entre quantité de matière, masse et masse molaire ?", a: String.raw`$n = \dfrac{m}{M}$ avec $n$ en mol, $m$ en g, $M$ en g/mol.` },
      { q: "Comment calculer la quantité de matière d'un gaz ?", a: String.raw`$n = \dfrac{V}{V_m}$ avec $V$ en L et $V_m$ le volume molaire en L/mol (environ 24 L/mol à 20 °C).` },
      { q: "Comment trouver la quantité de matière d'un liquide pur dont on connaît le volume ?", a: String.raw`On calcule sa masse $m = \rho \times V$, puis $n = m / M$.` },
      { q: "Quelles sont les deux conservations à respecter dans une équation chimique ?", a: "La conservation des éléments (même nombre d'atomes de chaque sorte) et la conservation de la charge électrique." },
      { q: "Comment calcule-t-on une masse molaire moléculaire ?", a: "On additionne les masses molaires atomiques de tous les atomes de la formule, en tenant compte des indices." },
    ],
    exercises: [
      {
        title: "Un comprimé de vitamine C",
        statement: String.raw`Un comprimé contient 500 mg de vitamine C (acide ascorbique), de formule $\mathrm{C_6H_8O_6}$.

Données : $M(\mathrm{H}) = 1{,}0$ ; $M(\mathrm{C}) = 12{,}0$ ; $M(\mathrm{O}) = 16{,}0$ g/mol ; $N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$.

1. Calcule la masse molaire de la vitamine C.
2. Calcule la quantité de matière de vitamine C dans un comprimé.
3. Déduis-en le nombre de molécules de vitamine C dans un comprimé.`,
        solution: String.raw`**1.** $M = 6 \times 12{,}0 + 8 \times 1{,}0 + 6 \times 16{,}0 = 72{,}0 + 8{,}0 + 96{,}0 = 176{,}0$ g/mol.

**2.** On convertit la masse : $m = 500\ \mathrm{mg} = 0{,}500\ \mathrm{g}$.

$$n = \frac{m}{M} = \frac{0{,}500}{176{,}0} = 2{,}84 \times 10^{-3}\ \mathrm{mol}$$

**3.** $N = n \times N_A = 2{,}84 \times 10^{-3} \times 6{,}02 \times 10^{23} = 1{,}71 \times 10^{21}$ molécules.

Un comprimé contient environ $1{,}7 \times 10^{21}$ molécules de vitamine C.`,
      },
      {
        title: "Une bouteille de butane",
        statement: String.raw`Une bouteille de gaz contient 13,0 kg de butane $\mathrm{C_4H_{10}}$. La combustion complète du butane dans le dioxygène produit du dioxyde de carbone et de l'eau.

Données : $M(\mathrm{H}) = 1{,}0$ ; $M(\mathrm{C}) = 12{,}0$ g/mol ; volume molaire des gaz $V_m = 24{,}0$ L/mol.

1. Écris et ajuste l'équation de la combustion complète du butane.
2. Calcule la masse molaire du butane, puis la quantité de matière de butane dans la bouteille.
3. Quel volume occuperait ce butane à l'état gazeux, à 20 °C sous la pression atmosphérique ?`,
        solution: String.raw`**1.** On ajuste d'abord C (4 C donnent $4\ \mathrm{CO_2}$), puis H (10 H donnent $5\ \mathrm{H_2O}$). À droite : $4 \times 2 + 5 = 13$ atomes O, soit $\dfrac{13}{2}\ \mathrm{O_2}$. On multiplie tout par 2 pour avoir des nombres entiers :

$$\mathrm{2\,C_4H_{10} + 13\,O_2 \rightarrow 8\,CO_2 + 10\,H_2O}$$

Vérification : C : 8 et 8 ; H : 20 et 20 ; O : 26 et $16 + 10 = 26$.

**2.** $M = 4 \times 12{,}0 + 10 \times 1{,}0 = 58{,}0$ g/mol.

$m = 13{,}0\ \mathrm{kg} = 1{,}30 \times 10^{4}\ \mathrm{g}$, donc

$$n = \frac{m}{M} = \frac{1{,}30 \times 10^{4}}{58{,}0} = 224\ \mathrm{mol}$$

**3.** $V = n \times V_m = 224 \times 24{,}0 = 5{,}38 \times 10^{3}\ \mathrm{L}$, soit environ $5{,}4\ \mathrm{m^3}$.`,
      },
    ],
  },

  {
    id: "solutions-aqueuses",
    part: "Niveau 1",
    title: "Solutions aqueuses et concentrations",
    summary: "Calculer une concentration, préparer une solution par dissolution ou par dilution, et trouver les concentrations des ions.",
    minutes: 40,
    objectives: [
      "Calculer une concentration en masse et une concentration en quantité de matière",
      "Déterminer le volume à prélever et le facteur de dilution lors d'une dilution",
      "Écrire la formule statistique d'un solide ionique et son équation de dissolution",
      "Calculer les concentrations des ions en solution",
    ],
    lesson: String.raw`## 1. Vocabulaire

Une **solution** est un mélange homogène obtenu en dissolvant une espèce, le **soluté**, dans un liquide présent en grande quantité, le **solvant**. Quand le solvant est l'eau, on parle de **solution aqueuse**.

Le soluté peut être moléculaire (sucre, éthanol) ou ionique (sel). Quand on ne peut plus dissoudre de soluté, la solution est **saturée**.

## 2. Les deux concentrations

Pour un volume $V$ de solution contenant une masse $m$ de soluté, soit une quantité de matière $n$ :

| Grandeur | Formule | Unité |
|---|---|---|
| Concentration en masse $c_m$ | $c_m = \dfrac{m}{V}$ | g/L |
| Concentration en quantité de matière $c$ | $c = \dfrac{n}{V}$ | mol/L |

Comme $m = n \times M$, les deux concentrations sont liées :

$$c_m = c \times M$$

Dans ces formules, $V$ est le volume **de la solution**, en litres.

Ne confonds pas la concentration en masse avec la masse volumique. Les deux peuvent s'exprimer en g/L (la masse volumique se donne aussi en g/mL ou en kg/m³), mais la concentration en masse divise la masse **du soluté** par le volume de solution, alors que la masse volumique divise la masse **de toute la solution** par son volume.

### Exemple 1 : une solution de chlorure de sodium

On dissout 5,85 g de chlorure de sodium $\mathrm{NaCl}$ ($M = 58{,}5$ g/mol) dans de l'eau pour obtenir 250,0 mL de solution.

- $V = 250{,}0\ \mathrm{mL} = 0{,}2500\ \mathrm{L}$.
- Concentration en masse : $c_m = \dfrac{5{,}85}{0{,}2500} = 23{,}4$ g/L.
- Quantité de matière : $n = \dfrac{5{,}85}{58{,}5} = 0{,}100$ mol.
- Concentration : $c = \dfrac{0{,}100}{0{,}2500} = 0{,}400$ mol/L.

Vérification : $c \times M = 0{,}400 \times 58{,}5 = 23{,}4$ g/L.

### Préparer une solution par dissolution

1. Calcule la masse à peser : $m = c \times V \times M$.
2. Pèse le solide dans une coupelle avec une balance.
3. Verse-le dans une **fiole jaugée** du volume voulu, rince la coupelle à l'eau distillée.
4. Ajoute de l'eau aux trois quarts, bouche, agite jusqu'à dissolution complète.
5. Complète jusqu'au **trait de jauge**, bouche et homogénéise.

## 3. La dilution

Diluer, c'est ajouter du solvant à une solution pour diminuer sa concentration. La solution de départ est la **solution mère**, la solution obtenue est la **solution fille**.

Lors d'une dilution, on ajoute seulement de l'eau : la quantité de soluté prélevée se retrouve entièrement dans la solution fille.

$$c_{\text{mère}} \times V_{\text{mère}} = c_{\text{fille}} \times V_{\text{fille}}$$

Le **facteur de dilution** $F$ indique combien de fois on a dilué :

$$F = \frac{c_{\text{mère}}}{c_{\text{fille}}} = \frac{V_{\text{fille}}}{V_{\text{mère}}}$$

$F$ est toujours supérieur à 1 et n'a pas d'unité.

### Exemple 2 : diluer dix fois

À partir de la solution précédente ($c_{\text{mère}} = 0{,}400$ mol/L), on veut préparer 100,0 mL de solution à $c_{\text{fille}} = 0{,}0400$ mol/L.

- Facteur de dilution : $F = \dfrac{0{,}400}{0{,}0400} = 10$.
- Volume à prélever : $V_{\text{mère}} = \dfrac{V_{\text{fille}}}{F} = \dfrac{100{,}0}{10} = 10{,}0$ mL.

**Protocole.** On prélève 10,0 mL de solution mère avec une **pipette jaugée** de 10,0 mL. On les verse dans une **fiole jaugée** de 100,0 mL. On complète avec de l'eau distillée jusqu'au trait de jauge, on bouche et on agite.

La pipette jaugée et la fiole jaugée sont précises. Le bécher et l'éprouvette graduée ne le sont pas assez pour ces opérations.

## 4. Les solides ioniques

Un **solide ionique** est un empilement régulier de cations et d'anions. Il est électriquement neutre : les charges positives compensent exactement les charges négatives.

Sa **formule statistique** indique la proportion des ions, sans écrire les charges, le cation en premier.

| Ions | Neutralité | Formule statistique |
|---|---|---|
| $\mathrm{Na^+}$ et $\mathrm{Cl^-}$ | 1 cation pour 1 anion | $\mathrm{NaCl}$ |
| $\mathrm{Ca^{2+}}$ et $\mathrm{Cl^-}$ | 1 cation pour 2 anions | $\mathrm{CaCl_2}$ |
| $\mathrm{Al^{3+}}$ et $\mathrm{SO_4^{2-}}$ | 2 cations pour 3 anions | $\mathrm{Al_2(SO_4)_3}$ |

### Dissolution

Dans l'eau, les ions du solide se séparent et se dispersent. On écrit une **équation de dissolution** :

$$\mathrm{CaCl_2(s) \rightarrow Ca^{2+}(aq) + 2\,Cl^-(aq)}$$

La mention (s) signifie solide, (aq) signifie en solution aqueuse. L'eau n'apparaît pas dans l'équation.

### Concentrations des ions

On note $[\mathrm{X}]$ la concentration réelle de l'ion X dans la solution. Les nombres stœchiométriques de l'équation de dissolution donnent les concentrations des ions à partir de la concentration $c$ en soluté apporté.

Pour le chlorure de calcium : 1 mol de $\mathrm{CaCl_2}$ libère 1 mol de $\mathrm{Ca^{2+}}$ et 2 mol de $\mathrm{Cl^-}$, donc

$$[\mathrm{Ca^{2+}}] = c \qquad [\mathrm{Cl^-}] = 2c$$

### Exemple 3 : sulfate de sodium

Une solution de sulfate de sodium a pour concentration en soluté apporté $c = 0{,}10$ mol/L.

- Équation : $\mathrm{Na_2SO_4(s) \rightarrow 2\,Na^+(aq) + SO_4^{2-}(aq)}$.
- $[\mathrm{Na^+}] = 2c = 0{,}20$ mol/L et $[\mathrm{SO_4^{2-}}] = c = 0{,}10$ mol/L.
- Vérification de la neutralité : $0{,}20 \times 1 = 0{,}10 \times 2$ charges par litre.

### Précipitation

C'est l'inverse de la dissolution : des ions en solution s'assemblent pour former un solide, le **précipité**. Par exemple, quand on mélange une solution contenant des ions argent et une solution contenant des ions chlorure, un solide blanc apparaît :

$$\mathrm{Ag^+(aq) + Cl^-(aq) \rightarrow AgCl(s)}$$

Les ions qui ne participent pas (ions spectateurs) ne s'écrivent pas dans l'équation.
`,
    keyPoints: [
      String.raw`$c_m = m / V$ (g/L) et $c = n / V$ (mol/L), avec $V$ le volume de solution en litres ; $c_m = c \times M$.`,
      String.raw`Dilution : la quantité de soluté se conserve, $c_{\text{mère}} V_{\text{mère}} = c_{\text{fille}} V_{\text{fille}}$.`,
      String.raw`Facteur de dilution : $F = c_{\text{mère}} / c_{\text{fille}} = V_{\text{fille}} / V_{\text{mère}}$, toujours supérieur à 1.`,
      "Verrerie de précision : pipette jaugée pour prélever, fiole jaugée pour préparer.",
      "Un solide ionique est neutre ; sa formule statistique donne la proportion des ions.",
      "Les concentrations des ions se déduisent des nombres stœchiométriques de l'équation de dissolution.",
    ],
    pitfalls: [
      "Laisser le volume en mL dans c = n / V : il faut des litres pour obtenir des mol/L.",
      "Confondre le volume d'eau ajouté et le volume final de la solution fille.",
      String.raw`Écrire $[\mathrm{Cl^-}] = c$ pour $\mathrm{CaCl_2}$ : chaque unité de solide libère 2 ions chlorure, donc $[\mathrm{Cl^-}] = 2c$.`,
      "Écrire les charges dans la formule statistique d'un solide ionique.",
    ],
    sources: [
      { label: "Solutions aqueuses (cours de Seconde)", site: "coursphychi.github.io", url: `${CP}/2nde/solutions/` },
      { label: "Quantités de matière et concentrations (Première)", site: "coursphychi.github.io", url: `${CP}/1spe/moles/` },
      { label: "Composition initiale d'un système (Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-1A-composition_initiale.pdf` },
      { label: "Test de positionnement de chimie DAEU", site: "cned.fr", url: "https://www.cned.fr/sites/cned.fr/files/2022-08/test-daeu-chimie_0.pdf" },
    ],
    quiz: [
      {
        q: "Dans une solution aqueuse de sucre, le solvant est :",
        choices: ["le sucre", "le mélange eau et sucre", "l'eau", "le récipient"],
        answer: 2,
        explain: "Le solvant est le liquide majoritaire qui dissout le soluté. Dans une solution aqueuse, c'est l'eau.",
      },
      {
        q: "On dissout 5,0 g de glucose pour obtenir 250 mL de solution. La concentration en masse vaut :",
        choices: ["20 g/L", "0,020 g/L", "1,25 g/L", "50 g/L"],
        answer: 0,
        explain: "V = 0,250 L, donc cm = 5,0 / 0,250 = 20 g/L. Le résultat 0,020 vient d'un volume laissé en mL.",
      },
      {
        type: "input",
        q: "On dilue une solution mère à 0,50 mol/L pour obtenir une solution fille à 0,025 mol/L. Quel est le facteur de dilution ?",
        answer: 20,
        tolerance: 0.1,
        unit: "(sans unité)",
        explain: "F = c(mère) / c(fille) = 0,50 / 0,025 = 20.",
      },
      {
        q: "Pour prélever précisément 10,0 mL de solution mère, on utilise :",
        choices: ["un bécher de 50 mL", "une éprouvette graduée de 100 mL", "une fiole jaugée de 100 mL", "une pipette jaugée de 10,0 mL"],
        answer: 3,
        explain: "La pipette jaugée délivre un volume précis. La fiole jaugée sert à préparer la solution fille, pas à prélever.",
      },
      {
        q: "On veut préparer 200,0 mL de solution fille en diluant 5 fois une solution mère. Quel volume de solution mère faut-il prélever ?",
        choices: ["1000 mL", "40,0 mL", "195 mL", "5,0 mL"],
        answer: 1,
        explain: "V(mère) = V(fille) / F = 200,0 / 5 = 40,0 mL.",
      },
      {
        q: String.raw`Quelle est la formule statistique du solide formé par les ions $\mathrm{Al^{3+}}$ et $\mathrm{SO_4^{2-}}$ ?`,
        choices: [
          String.raw`$\mathrm{AlSO_4}$`,
          String.raw`$\mathrm{Al_3(SO_4)_2}$`,
          String.raw`$\mathrm{Al_2(SO_4)_3}$`,
          String.raw`$\mathrm{Al_2SO_4}$`,
        ],
        answer: 2,
        explain: "Il faut autant de charges + que de charges − : 2 × (3+) = 6+ et 3 × (2−) = 6−. Donc 2 ions aluminium pour 3 ions sulfate.",
      },
      {
        q: String.raw`Une solution de chlorure de fer(III) $\mathrm{FeCl_3}$ a une concentration en soluté apporté $c = 0{,}10$ mol/L. Que vaut $[\mathrm{Cl^-}]$ ?`,
        choices: ["0,10 mol/L", "0,033 mol/L", "0,40 mol/L", "0,30 mol/L"],
        answer: 3,
        explain: String.raw`$\mathrm{FeCl_3(s) \rightarrow Fe^{3+}(aq) + 3\,Cl^-(aq)}$ : chaque mole de solide libère 3 moles d'ions chlorure, donc $[\mathrm{Cl^-}] = 3c = 0{,}30$ mol/L.`,
      },
      {
        type: "input",
        q: "Quelle masse de chlorure de sodium (M = 58,5 g/mol) faut-il peser pour préparer 500,0 mL de solution à 0,200 mol/L ?",
        answer: 5.85,
        tolerance: 0.05,
        unit: "g",
        explain: "n = c × V = 0,200 × 0,5000 = 0,100 mol, puis m = n × M = 0,100 × 58,5 = 5,85 g.",
      },
    ],
    flashcards: [
      { q: "Formules des concentrations en masse et en quantité de matière ?", a: String.raw`$c_m = \dfrac{m}{V}$ en g/L et $c = \dfrac{n}{V}$ en mol/L. Lien : $c_m = c \times M$.` },
      { q: "Quelle grandeur se conserve lors d'une dilution ? Quelle relation en découle ?", a: String.raw`La quantité de matière de soluté : $c_{\text{mère}} V_{\text{mère}} = c_{\text{fille}} V_{\text{fille}}$.` },
      { q: "Définition du facteur de dilution ?", a: String.raw`$F = \dfrac{c_{\text{mère}}}{c_{\text{fille}}} = \dfrac{V_{\text{fille}}}{V_{\text{mère}}}$, nombre sans unité supérieur à 1.` },
      { q: "Quelle verrerie pour réaliser une dilution précise ?", a: "Une pipette jaugée (avec propipette) pour prélever la solution mère et une fiole jaugée pour la solution fille." },
      { q: "Équation de dissolution du chlorure de calcium ?", a: String.raw`$\mathrm{CaCl_2(s) \rightarrow Ca^{2+}(aq) + 2\,Cl^-(aq)}$, donc $[\mathrm{Cl^-}] = 2c$.` },
      { q: "Qu'est-ce qu'une précipitation ?", a: String.raw`La formation d'un solide à partir d'ions en solution, par exemple $\mathrm{Ag^+(aq) + Cl^-(aq) \rightarrow AgCl(s)}$.` },
    ],
    exercises: [
      {
        title: "Préparer puis diluer une solution de sulfate de cuivre",
        statement: String.raw`On veut préparer $V = 100{,}0$ mL d'une solution $S_0$ de sulfate de cuivre $\mathrm{CuSO_4}$ de concentration $c_0 = 0{,}200$ mol/L, à partir du solide anhydre.

Donnée : $M(\mathrm{CuSO_4}) = 159{,}6$ g/mol.

1. Quelle masse de solide faut-il peser ?
2. Décris le protocole de préparation en nommant la verrerie.
3. Calcule la concentration en masse de $S_0$.
4. On veut ensuite préparer 50,0 mL d'une solution $S_1$ de concentration $c_1 = 0{,}0200$ mol/L à partir de $S_0$. Calcule le facteur de dilution et le volume de $S_0$ à prélever. Quelle verrerie choisis-tu ?`,
        solution: String.raw`**1.** $n = c_0 \times V = 0{,}200 \times 0{,}1000 = 2{,}00 \times 10^{-2}$ mol.

$m = n \times M = 2{,}00 \times 10^{-2} \times 159{,}6 = 3{,}19$ g.

**2.** On pèse 3,19 g de sulfate de cuivre dans une coupelle, à la balance. On verse le solide dans une fiole jaugée de 100,0 mL à l'aide d'un entonnoir, en rinçant la coupelle et l'entonnoir à l'eau distillée. On remplit aux trois quarts, on bouche et on agite jusqu'à dissolution complète. On complète à l'eau distillée jusqu'au trait de jauge, on bouche et on homogénéise.

**3.** $c_m = c_0 \times M = 0{,}200 \times 159{,}6 = 31{,}9$ g/L.

**4.** $F = \dfrac{c_0}{c_1} = \dfrac{0{,}200}{0{,}0200} = 10$.

$V_0 = \dfrac{V_1}{F} = \dfrac{50{,}0}{10} = 5{,}00$ mL.

On prélève 5,00 mL de $S_0$ avec une pipette jaugée de 5,0 mL, on les verse dans une fiole jaugée de 50,0 mL et on complète à l'eau distillée jusqu'au trait de jauge.`,
      },
      {
        title: "Ions en solution et précipité",
        statement: String.raw`On dissout $m = 2{,}22$ g de chlorure de calcium $\mathrm{CaCl_2}$ dans de l'eau pour obtenir $V = 200{,}0$ mL de solution.

Données : $M(\mathrm{CaCl_2}) = 111{,}1$ g/mol ; $M(\mathrm{AgCl}) = 143{,}4$ g/mol.

1. Écris l'équation de dissolution du chlorure de calcium.
2. Calcule la concentration $c$ en soluté apporté.
3. Déduis-en les concentrations des ions $\mathrm{Ca^{2+}}$ et $\mathrm{Cl^-}$.
4. On ajoute à toute la solution un excès d'ions argent $\mathrm{Ag^+}$. Un précipité blanc de chlorure d'argent se forme. Écris l'équation de précipitation, puis calcule la masse maximale de précipité obtenue.`,
        solution: String.raw`**1.** $\mathrm{CaCl_2(s) \rightarrow Ca^{2+}(aq) + 2\,Cl^-(aq)}$

**2.** $n = \dfrac{m}{M} = \dfrac{2{,}22}{111{,}1} = 2{,}00 \times 10^{-2}$ mol.

$c = \dfrac{n}{V} = \dfrac{2{,}00 \times 10^{-2}}{0{,}2000} = 0{,}100$ mol/L.

**3.** D'après l'équation, 1 mol de solide libère 1 mol d'ions calcium et 2 mol d'ions chlorure :

$[\mathrm{Ca^{2+}}] = c = 0{,}100$ mol/L et $[\mathrm{Cl^-}] = 2c = 0{,}200$ mol/L.

**4.** $\mathrm{Ag^+(aq) + Cl^-(aq) \rightarrow AgCl(s)}$

Quantité d'ions chlorure dans la solution : $n(\mathrm{Cl^-}) = [\mathrm{Cl^-}] \times V = 0{,}200 \times 0{,}2000 = 4{,}00 \times 10^{-2}$ mol.

Les ions argent sont en excès : tous les ions chlorure réagissent. Une mole d'ions chlorure donne une mole de précipité, donc $n(\mathrm{AgCl}) = 4{,}00 \times 10^{-2}$ mol.

$m(\mathrm{AgCl}) = 4{,}00 \times 10^{-2} \times 143{,}4 = 5{,}74$ g.`,
      },
    ],
  },

  {
    id: "avancement-reactif-limitant",
    part: "Niveau 1",
    title: "Avancement et réactif limitant",
    summary: "Construire un tableau d'avancement pour une réaction totale, trouver le réactif limitant et faire le bilan de matière.",
    minutes: 40,
    objectives: [
      "Décrire l'état initial et l'état final d'un système chimique",
      "Construire le tableau d'avancement d'une réaction totale",
      "Déterminer l'avancement maximal et le réactif limitant",
      "Calculer les quantités, masses ou volumes à l'état final",
    ],
    lesson: String.raw`## 1. Transformation chimique et système

Un **système chimique** est l'ensemble des espèces présentes dans le récipient. Lors d'une **transformation chimique**, il passe d'un **état initial** (avant réaction) à un **état final** (quand plus rien n'évolue).

Les quantités de réactifs diminuent, celles des produits augmentent. Dans ce chapitre, la transformation est **totale** : elle s'arrête quand l'un des réactifs a entièrement disparu. Ce réactif est le **réactif limitant**. Les autres réactifs sont dits **en excès**.

## 2. L'avancement

L'**avancement** $x$ est une quantité, en mol, qui mesure où en est la réaction. Il vaut 0 à l'état initial et augmente jusqu'à sa valeur maximale $x_{max}$.

Pour une équation $a\,\mathrm{A} + b\,\mathrm{B} \rightarrow c\,\mathrm{C} + d\,\mathrm{D}$, quand l'avancement vaut $x$ :

- il a disparu $a \times x$ mol de A et $b \times x$ mol de B ;
- il s'est formé $c \times x$ mol de C et $d \times x$ mol de D.

Les nombres stœchiométriques servent donc de coefficients devant $x$.

## 3. Le tableau d'avancement

**Méthode pas à pas**

1. Écris l'équation ajustée.
2. Calcule les quantités de matière initiales des réactifs (avec $n = m/M$, $n = c \times V$ ou $n = V/V_m$).
3. Remplis le tableau : état initial, état en cours ($x$), état final ($x_{max}$).
4. Pour chaque réactif, cherche la valeur de $x$ qui annule sa quantité. La **plus petite** valeur est $x_{max}$ ; le réactif correspondant est le réactif limitant.
5. Remplace $x_{max}$ par sa valeur dans la dernière ligne : c'est le **bilan de matière**.

### Exemple 1 : combustion du méthane

On fait réagir 2,0 mol de méthane avec 3,0 mol de dioxygène.

| État | Avancement | $\mathrm{CH_4}$ | $+\ 2\,\mathrm{O_2}$ | $\rightarrow\ \mathrm{CO_2}$ | $+\ 2\,\mathrm{H_2O}$ |
|---|---|---|---|---|---|
| Initial | $0$ | $2{,}0$ | $3{,}0$ | $0$ | $0$ |
| En cours | $x$ | $2{,}0 - x$ | $3{,}0 - 2x$ | $x$ | $2x$ |
| Final | $x_{max}$ | $2{,}0 - x_{max}$ | $3{,}0 - 2x_{max}$ | $x_{max}$ | $2x_{max}$ |

Recherche de $x_{max}$ :

- si le méthane est limitant : $2{,}0 - x_{max} = 0$, soit $x_{max} = 2{,}0$ mol ;
- si le dioxygène est limitant : $3{,}0 - 2x_{max} = 0$, soit $x_{max} = 1{,}5$ mol.

On garde la plus petite valeur : $x_{max} = 1{,}5$ mol. Le réactif limitant est le **dioxygène**, bien qu'il soit présent en plus grande quantité que le méthane.

Bilan de matière à l'état final :

- $n(\mathrm{CH_4}) = 2{,}0 - 1{,}5 = 0{,}5$ mol (réactif en excès) ;
- $n(\mathrm{O_2}) = 0$ mol ;
- $n(\mathrm{CO_2}) = 1{,}5$ mol ;
- $n(\mathrm{H_2O}) = 2 \times 1{,}5 = 3{,}0$ mol.

### Exemple 2 : à partir d'une masse

On fait brûler 5,4 g d'aluminium en poudre dans 0,30 mol de dioxygène. Il se forme de l'alumine $\mathrm{Al_2O_3}$. Quelle masse d'alumine obtient-on ?

Données : $M(\mathrm{Al}) = 27{,}0$ g/mol ; $M(\mathrm{O}) = 16{,}0$ g/mol.

**Équation :** $\mathrm{4\,Al + 3\,O_2 \rightarrow 2\,Al_2O_3}$

**Quantités initiales :** $n(\mathrm{Al}) = \dfrac{5{,}4}{27{,}0} = 0{,}20$ mol et $n(\mathrm{O_2}) = 0{,}30$ mol.

| État | Avancement | $4\,\mathrm{Al}$ | $+\ 3\,\mathrm{O_2}$ | $\rightarrow\ 2\,\mathrm{Al_2O_3}$ |
|---|---|---|---|---|
| Initial | $0$ | $0{,}20$ | $0{,}30$ | $0$ |
| En cours | $x$ | $0{,}20 - 4x$ | $0{,}30 - 3x$ | $2x$ |
| Final | $x_{max}$ | $0{,}20 - 4x_{max}$ | $0{,}30 - 3x_{max}$ | $2x_{max}$ |

**Avancement maximal :**

- aluminium : $0{,}20 - 4x_{max} = 0$ donne $x_{max} = 0{,}050$ mol ;
- dioxygène : $0{,}30 - 3x_{max} = 0$ donne $x_{max} = 0{,}10$ mol.

Donc $x_{max} = 0{,}050$ mol et l'aluminium est le réactif limitant.

**Bilan :**

- $n(\mathrm{Al}) = 0$ ;
- $n(\mathrm{O_2}) = 0{,}30 - 3 \times 0{,}050 = 0{,}15$ mol ;
- $n(\mathrm{Al_2O_3}) = 2 \times 0{,}050 = 0{,}10$ mol.

**Masse d'alumine :** $M(\mathrm{Al_2O_3}) = 2 \times 27{,}0 + 3 \times 16{,}0 = 102{,}0$ g/mol, donc $m = 0{,}10 \times 102{,}0 = 10{,}2$ g, soit environ 10 g.

## 4. Le mélange stœchiométrique

Quand tous les réactifs sont entièrement consommés à l'état final, on dit que le mélange initial est **stœchiométrique** : les réactifs ont été introduits dans les proportions de l'équation. Pour $a\,\mathrm{A} + b\,\mathrm{B} \rightarrow \dots$ cela s'écrit :

$$\frac{n_0(\mathrm{A})}{a} = \frac{n_0(\mathrm{B})}{b}$$

Astuce : pour trouver rapidement le réactif limitant, compare les rapports $\dfrac{n_0}{\text{nombre stœchiométrique}}$. Le plus petit rapport désigne le réactif limitant et vaut $x_{max}$.

Dans l'exemple 1 : $\dfrac{2{,}0}{1} = 2{,}0$ pour le méthane et $\dfrac{3{,}0}{2} = 1{,}5$ pour le dioxygène. On retrouve $x_{max} = 1{,}5$ mol.

## 5. Du bilan en moles aux grandeurs mesurées

Le tableau donne des quantités de matière. L'énoncé demande souvent autre chose : il reste une conversion à faire à la fin.

| On te demande | Relation à utiliser |
|---|---|
| la masse d'un solide ou d'un liquide | $m = n \times M$ |
| le volume d'un gaz | $V = n \times V_m$ |
| la concentration d'une espèce en solution | $[\mathrm{X}] = \dfrac{n}{V_{\text{total}}}$ |

Pour une concentration finale, pense à prendre le **volume total** du mélange, c'est-à-dire la somme des volumes des solutions versées. Dans l'exemple 1, si l'on voulait le volume de dioxyde de carbone formé avec $V_m = 24{,}0$ L/mol, on écrirait $V = 1{,}5 \times 24{,}0 = 36$ L.

## 6. Bien rédiger

- L'avancement $x$ est le même pour toutes les espèces, seuls les coefficients changent.
- Le tableau se remplit en **moles**, jamais en grammes ni en litres.
- Les espèces qui ne réagissent pas (ions spectateurs, solvant) ne figurent pas dans le tableau ; pour le solvant on écrit simplement « excès ».
- Une quantité finale ne peut jamais être négative : si tu en trouves une, tu as choisi la mauvaise valeur de $x_{max}$.
`,
    keyPoints: [
      "L'avancement x (en mol) vaut 0 à l'état initial et x_max à l'état final d'une réaction totale.",
      String.raw`Pour un réactif de nombre stœchiométrique $a$ : $n = n_0 - a\,x$ ; pour un produit de nombre $c$ : $n = c\,x$.`,
      "Le réactif limitant est celui qui donne la plus petite valeur de x_max ; il est entièrement consommé.",
      "Le tableau d'avancement se remplit uniquement avec des quantités de matière en mol.",
      String.raw`Mélange stœchiométrique : $n_0(\mathrm{A})/a = n_0(\mathrm{B})/b$, tous les réactifs disparaissent.`,
    ],
    pitfalls: [
      "Croire que le réactif limitant est celui qui a la plus petite quantité initiale : il faut tenir compte des nombres stœchiométriques.",
      "Oublier le coefficient devant x (écrire n0 − x au lieu de n0 − 2x).",
      "Garder la plus grande valeur de x_max : une quantité finale deviendrait négative.",
      "Mettre des masses dans le tableau d'avancement.",
    ],
    sources: [
      { label: "Avancement d'une réaction (cours de Première)", site: "coursphychi.github.io", url: `${CP}/1spe/avancement/` },
      { label: "Évolution d'un système chimique (Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-1B-evolution_systeme.pdf` },
      { label: "Transformation et réaction chimique (Seconde)", site: "coursphychi.github.io", url: `${CP}/2nde/reaction/` },
    ],
    quiz: [
      {
        q: "Dans une transformation totale, le réactif limitant est celui qui :",
        choices: [
          "a la plus petite masse molaire",
          "est introduit en plus petite quantité",
          "est entièrement consommé à l'état final",
          "se forme en dernier",
        ],
        answer: 2,
        explain: "Le réactif limitant disparaît complètement et arrête la réaction. Ce n'est pas forcément celui dont la quantité initiale est la plus faible.",
      },
      {
        q: String.raw`Pour la réaction $\mathrm{A + 2\,B \rightarrow C}$, la quantité de B quand l'avancement vaut $x$ s'écrit :`,
        choices: [String.raw`$n_0(\mathrm{B}) - x$`, String.raw`$n_0(\mathrm{B}) - 2x$`, String.raw`$n_0(\mathrm{B}) + 2x$`, String.raw`$2\,n_0(\mathrm{B}) - x$`],
        answer: 1,
        explain: "B est un réactif de nombre stœchiométrique 2 : il en disparaît 2x mol quand l'avancement vaut x.",
      },
      {
        q: String.raw`On mélange 4 mol de $\mathrm{H_2}$ et 3 mol de $\mathrm{O_2}$. Réaction : $\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}$. L'avancement maximal vaut :`,
        choices: ["2 mol", "3 mol", "4 mol", "1,5 mol"],
        answer: 0,
        explain: String.raw`$4 - 2x_{max} = 0$ donne 2 mol ; $3 - x_{max} = 0$ donne 3 mol. On garde la plus petite valeur : 2 mol, le dihydrogène est limitant.`,
      },
      {
        q: "Dans la situation précédente (4 mol de dihydrogène, 3 mol de dioxygène), quelle quantité d'eau obtient-on ?",
        choices: ["2 mol", "6 mol", "3 mol", "4 mol"],
        answer: 3,
        explain: String.raw`$n(\mathrm{H_2O}) = 2x_{max} = 2 \times 2 = 4$ mol. Il reste 1 mol de dioxygène en excès.`,
      },
      {
        type: "input",
        q: String.raw`Réaction $\mathrm{N_2 + 3\,H_2 \rightarrow 2\,NH_3}$. On introduit 1,0 mol de diazote et 1,5 mol de dihydrogène. Que vaut l'avancement maximal ?`,
        answer: 0.5,
        tolerance: 0.01,
        unit: "mol",
        explain: String.raw`Diazote : $x_{max} = 1{,}0$ mol. Dihydrogène : $1{,}5 - 3x_{max} = 0$ donne $x_{max} = 0{,}50$ mol. La plus petite valeur est 0,50 mol.`,
      },
      {
        q: String.raw`On fait réagir 1,0 mol de $\mathrm{CH_4}$ avec 1,5 mol de $\mathrm{O_2}$ selon $\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}$. Quel est le réactif limitant ?`,
        choices: [
          "Le méthane, car sa quantité initiale est la plus petite",
          "Le dioxygène, car 1,5 / 2 est inférieur à 1,0 / 1",
          "Aucun, le mélange est stœchiométrique",
          "Le dioxyde de carbone",
        ],
        answer: 1,
        explain: "On compare n0 divisé par le nombre stœchiométrique : 0,75 mol pour le dioxygène contre 1,0 mol pour le méthane. Le dioxygène est limitant.",
      },
      {
        q: String.raw`Pour la réaction $\mathrm{2\,Al + 3\,Cl_2 \rightarrow 2\,AlCl_3}$, le mélange initial est stœchiométrique si :`,
        choices: [
          String.raw`$n_0(\mathrm{Al}) = n_0(\mathrm{Cl_2})$`,
          String.raw`$2\,n_0(\mathrm{Al}) = 3\,n_0(\mathrm{Cl_2})$`,
          String.raw`$m_0(\mathrm{Al}) = m_0(\mathrm{Cl_2})$`,
          String.raw`$\dfrac{n_0(\mathrm{Al})}{2} = \dfrac{n_0(\mathrm{Cl_2})}{3}$`,
        ],
        answer: 3,
        explain: "Les deux réactifs s'annulent pour la même valeur de x_max : n0(Al) − 2x = 0 et n0(Cl2) − 3x = 0, d'où l'égalité des rapports.",
      },
      {
        type: "input",
        q: String.raw`On brûle 2,43 g de magnésium (M = 24,3 g/mol) dans un excès de dioxygène : $\mathrm{2\,Mg + O_2 \rightarrow 2\,MgO}$. Quelle masse d'oxyde de magnésium (M = 40,3 g/mol) obtient-on ?`,
        answer: 4.03,
        tolerance: 0.05,
        unit: "g",
        explain: String.raw`$n(\mathrm{Mg}) = 2{,}43 / 24{,}3 = 0{,}100$ mol, donc $x_{max} = 0{,}0500$ mol et $n(\mathrm{MgO}) = 2x_{max} = 0{,}100$ mol, soit $0{,}100 \times 40{,}3 = 4{,}03$ g.`,
      },
    ],
    flashcards: [
      { q: "Qu'est-ce que l'avancement x d'une réaction ?", a: "Une grandeur en mol qui décrit l'évolution du système : elle vaut 0 à l'état initial et x_max à l'état final d'une réaction totale." },
      { q: "Comment trouve-t-on x_max et le réactif limitant ?", a: "On annule la quantité finale de chaque réactif ; la plus petite valeur de x obtenue est x_max et désigne le réactif limitant." },
      { q: String.raw`Pour $a\,\mathrm{A} + b\,\mathrm{B} \rightarrow c\,\mathrm{C}$, expressions des quantités en cours de réaction ?`, a: String.raw`$n(\mathrm{A}) = n_0(\mathrm{A}) - a\,x$ ; $n(\mathrm{B}) = n_0(\mathrm{B}) - b\,x$ ; $n(\mathrm{C}) = c\,x$.` },
      { q: "Qu'est-ce qu'un mélange stœchiométrique ?", a: String.raw`Un mélange où les réactifs sont dans les proportions de l'équation : $n_0(\mathrm{A})/a = n_0(\mathrm{B})/b$. Tous sont consommés à l'état final.` },
      { q: "Quelles sont les trois lignes d'un tableau d'avancement ?", a: "État initial (x = 0), état en cours de transformation (x), état final (x_max). Toutes les cases sont en mol." },
    ],
    exercises: [
      {
        title: "Combustion du fer dans le dioxygène",
        statement: String.raw`On enflamme 8,37 g de paille de fer dans un flacon contenant 0,120 mol de dioxygène. Il se forme de l'oxyde de fer $\mathrm{Fe_3O_4}$ solide. La transformation est totale.

Données : $M(\mathrm{Fe}) = 55{,}8$ g/mol ; $M(\mathrm{O}) = 16{,}0$ g/mol.

1. Écris et ajuste l'équation de la réaction.
2. Calcule la quantité de matière initiale de fer.
3. Dresse le tableau d'avancement. Détermine l'avancement maximal et le réactif limitant.
4. Fais le bilan de matière à l'état final, puis calcule la masse d'oxyde de fer formée.`,
        solution: String.raw`**1.** $\mathrm{3\,Fe + 2\,O_2 \rightarrow Fe_3O_4}$ (3 Fe et 4 O de chaque côté).

**2.** $n_0(\mathrm{Fe}) = \dfrac{m}{M} = \dfrac{8{,}37}{55{,}8} = 0{,}150$ mol.

**3.**

| État | Avancement | $3\,\mathrm{Fe}$ | $+\ 2\,\mathrm{O_2}$ | $\rightarrow\ \mathrm{Fe_3O_4}$ |
|---|---|---|---|---|
| Initial | $0$ | $0{,}150$ | $0{,}120$ | $0$ |
| En cours | $x$ | $0{,}150 - 3x$ | $0{,}120 - 2x$ | $x$ |
| Final | $x_{max}$ | $0{,}150 - 3x_{max}$ | $0{,}120 - 2x_{max}$ | $x_{max}$ |

Si le fer est limitant : $0{,}150 - 3x_{max} = 0$, soit $x_{max} = 0{,}0500$ mol.

Si le dioxygène est limitant : $0{,}120 - 2x_{max} = 0$, soit $x_{max} = 0{,}0600$ mol.

La plus petite valeur est $x_{max} = 0{,}0500$ mol : **le fer est le réactif limitant**.

**4.** État final :

- $n(\mathrm{Fe}) = 0$ mol ;
- $n(\mathrm{O_2}) = 0{,}120 - 2 \times 0{,}0500 = 0{,}020$ mol ;
- $n(\mathrm{Fe_3O_4}) = 0{,}0500$ mol.

$M(\mathrm{Fe_3O_4}) = 3 \times 55{,}8 + 4 \times 16{,}0 = 231{,}4$ g/mol.

$m(\mathrm{Fe_3O_4}) = 0{,}0500 \times 231{,}4 = 11{,}6$ g.`,
      },
      {
        title: "Précipitation de l'hydroxyde de cuivre",
        statement: String.raw`On mélange $V_1 = 50{,}0$ mL d'une solution de sulfate de cuivre contenant des ions $\mathrm{Cu^{2+}}$ à la concentration $c_1 = 0{,}100$ mol/L et $V_2 = 20{,}0$ mL d'une solution de soude contenant des ions $\mathrm{HO^-}$ à la concentration $c_2 = 0{,}400$ mol/L. Un précipité bleu d'hydroxyde de cuivre $\mathrm{Cu(OH)_2}$ se forme. La transformation est totale.

Données : $M(\mathrm{Cu}) = 63{,}5$ ; $M(\mathrm{O}) = 16{,}0$ ; $M(\mathrm{H}) = 1{,}0$ g/mol.

1. Écris l'équation de la réaction de précipitation.
2. Calcule les quantités de matière initiales des deux réactifs.
3. À l'aide d'un tableau d'avancement, détermine le réactif limitant.
4. Calcule la masse de précipité obtenue.
5. Calcule la concentration finale des ions $\mathrm{Cu^{2+}}$ dans le mélange.`,
        solution: String.raw`**1.** $\mathrm{Cu^{2+}(aq) + 2\,HO^-(aq) \rightarrow Cu(OH)_2(s)}$

**2.** $n_0(\mathrm{Cu^{2+}}) = c_1 V_1 = 0{,}100 \times 50{,}0 \times 10^{-3} = 5{,}00 \times 10^{-3}$ mol.

$n_0(\mathrm{HO^-}) = c_2 V_2 = 0{,}400 \times 20{,}0 \times 10^{-3} = 8{,}00 \times 10^{-3}$ mol.

**3.**

| État | Avancement | $\mathrm{Cu^{2+}}$ | $+\ 2\,\mathrm{HO^-}$ | $\rightarrow\ \mathrm{Cu(OH)_2}$ |
|---|---|---|---|---|
| Initial | $0$ | $5{,}00 \times 10^{-3}$ | $8{,}00 \times 10^{-3}$ | $0$ |
| Final | $x_{max}$ | $5{,}00 \times 10^{-3} - x_{max}$ | $8{,}00 \times 10^{-3} - 2x_{max}$ | $x_{max}$ |

Si $\mathrm{Cu^{2+}}$ est limitant : $x_{max} = 5{,}00 \times 10^{-3}$ mol.

Si $\mathrm{HO^-}$ est limitant : $x_{max} = \dfrac{8{,}00 \times 10^{-3}}{2} = 4{,}00 \times 10^{-3}$ mol.

Donc $x_{max} = 4{,}00 \times 10^{-3}$ mol : **l'ion hydroxyde est le réactif limitant**.

**4.** $n(\mathrm{Cu(OH)_2}) = x_{max} = 4{,}00 \times 10^{-3}$ mol.

$M(\mathrm{Cu(OH)_2}) = 63{,}5 + 2 \times (16{,}0 + 1{,}0) = 97{,}5$ g/mol.

$m = 4{,}00 \times 10^{-3} \times 97{,}5 = 0{,}390$ g.

**5.** Il reste $n(\mathrm{Cu^{2+}}) = 5{,}00 \times 10^{-3} - 4{,}00 \times 10^{-3} = 1{,}00 \times 10^{-3}$ mol dans un volume total $V_1 + V_2 = 70{,}0$ mL.

$[\mathrm{Cu^{2+}}] = \dfrac{1{,}00 \times 10^{-3}}{70{,}0 \times 10^{-3}} = 1{,}43 \times 10^{-2}$ mol/L.`,
      },
    ],
  },

  {
    id: "couples-acide-base-oxydoreduction",
    part: "Niveau 1",
    title: "Couples acide-base et couples oxydant-réducteur",
    summary: "Reconnaître un acide, une base, un oxydant, un réducteur, écrire les demi-équations et l'équation d'une réaction.",
    minutes: 45,
    objectives: [
      "Définir un acide et une base selon Brönsted et identifier un couple acide-base",
      "Écrire l'équation d'une réaction acide-base à partir de deux couples",
      "Définir un oxydant et un réducteur et écrire une demi-équation électronique",
      "Écrire l'équation d'une réaction d'oxydoréduction en équilibrant les électrons échangés",
    ],
    lesson: String.raw`Deux grandes familles de réactions reposent sur un **transfert de particule** entre deux espèces : un ion hydrogène $\mathrm{H^+}$ pour les réactions acide-base, des électrons pour les réactions d'oxydoréduction. La méthode est la même dans les deux cas.

## 1. Acides et bases selon Brönsted

- Un **acide** est une espèce capable de **céder** un ion hydrogène $\mathrm{H^+}$.
- Une **base** est une espèce capable de **capter** un ion hydrogène $\mathrm{H^+}$.

Quand un acide AH cède un $\mathrm{H^+}$, il devient sa **base conjuguée** $\mathrm{A^-}$. Les deux forment un **couple acide-base**, noté acide/base : $\mathrm{AH/A^-}$.

La **demi-équation** du couple s'écrit avec un signe égal :

$$\mathrm{AH = A^- + H^+}$$

| Couple acide/base | Demi-équation |
|---|---|
| $\mathrm{CH_3COOH/CH_3COO^-}$ (acide éthanoïque / ion éthanoate) | $\mathrm{CH_3COOH = CH_3COO^- + H^+}$ |
| $\mathrm{NH_4^+/NH_3}$ (ion ammonium / ammoniac) | $\mathrm{NH_4^+ = NH_3 + H^+}$ |
| $\mathrm{H_3O^+/H_2O}$ (ion oxonium / eau) | $\mathrm{H_3O^+ = H_2O + H^+}$ |
| $\mathrm{H_2O/HO^-}$ (eau / ion hydroxyde) | $\mathrm{H_2O = HO^- + H^+}$ |

L'acide et sa base conjuguée ne diffèrent que d'un $\mathrm{H^+}$ : l'acide a un H de plus et une charge positive de plus.

### Ampholyte

L'eau est la base du couple $\mathrm{H_3O^+/H_2O}$ et l'acide du couple $\mathrm{H_2O/HO^-}$. Une espèce qui peut se comporter comme un acide ou comme une base est un **ampholyte** (on dit aussi espèce amphotère). Autre exemple : l'ion hydrogénocarbonate $\mathrm{HCO_3^-}$.

### Réaction acide-base

Une réaction acide-base est un transfert d'un $\mathrm{H^+}$ de l'**acide d'un couple** vers la **base d'un autre couple**.

**Méthode**

1. Repère l'acide qui réagit et la base qui réagit ; écris les deux couples.
2. Écris la demi-équation de chaque couple dans le sens où elle se produit.
3. Additionne : les $\mathrm{H^+}$ disparaissent.

### Exemple 1 : acide éthanoïque et ammoniac

- L'acide $\mathrm{CH_3COOH}$ cède un $\mathrm{H^+}$ : $\mathrm{CH_3COOH = CH_3COO^- + H^+}$
- La base $\mathrm{NH_3}$ le capte : $\mathrm{NH_3 + H^+ = NH_4^+}$

$$\mathrm{CH_3COOH + NH_3 \rightarrow CH_3COO^- + NH_4^+}$$

Vérification : éléments conservés, charge nulle à gauche et $(-1) + (+1) = 0$ à droite.

## 2. Oxydants et réducteurs

- Un **oxydant** est une espèce capable de **capter** un ou plusieurs électrons.
- Un **réducteur** est une espèce capable de **céder** un ou plusieurs électrons.

Un **couple oxydant-réducteur** se note Ox/Red, avec la demi-équation électronique :

$$\mathrm{Ox} + n\,\mathrm{e^-} = \mathrm{Red}$$

Exemples simples : $\mathrm{Cu^{2+} + 2\,e^- = Cu}$ ; $\mathrm{Fe^{3+} + e^- = Fe^{2+}}$ ; $\mathrm{Zn^{2+} + 2\,e^- = Zn}$.

Une **oxydation** est une perte d'électrons (le réducteur est oxydé). Une **réduction** est un gain d'électrons (l'oxydant est réduit).

### Écrire une demi-équation plus compliquée

En solution aqueuse acide, suis toujours le même ordre :

1. écris l'oxydant d'un côté, le réducteur de l'autre, et ajuste l'élément principal ;
2. ajuste l'oxygène avec des molécules $\mathrm{H_2O}$ ;
3. ajuste l'hydrogène avec des ions $\mathrm{H^+}$ ;
4. ajuste la charge avec des électrons, du côté de l'oxydant.

**Application au couple** $\mathrm{MnO_4^-/Mn^{2+}}$ (ion permanganate / ion manganèse) :

- Mn est déjà ajusté : $\mathrm{MnO_4^- = Mn^{2+}}$
- 4 O à gauche, donc 4 $\mathrm{H_2O}$ à droite : $\mathrm{MnO_4^- = Mn^{2+} + 4\,H_2O}$
- 8 H à droite, donc 8 $\mathrm{H^+}$ à gauche : $\mathrm{MnO_4^- + 8\,H^+ = Mn^{2+} + 4\,H_2O}$
- charges : à gauche $-1 + 8 = +7$, à droite $+2$. On ajoute 5 électrons à gauche :

$$\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- = Mn^{2+} + 4\,H_2O}$$

## 3. La réaction d'oxydoréduction

C'est un transfert d'électrons du **réducteur d'un couple** vers l'**oxydant d'un autre couple**. Les électrons n'existent pas libres dans l'eau : il doit y en avoir **autant de cédés que de captés**.

**Méthode**

1. Écris la demi-équation de chaque couple, dans le sens où elle a lieu.
2. Multiplie les demi-équations pour avoir le même nombre d'électrons.
3. Additionne et simplifie : les électrons n'apparaissent plus.
4. Vérifie les éléments et les charges.

### Exemple 2 : ions cuivre et zinc métallique

Une lame de zinc plongée dans une solution d'ions $\mathrm{Cu^{2+}}$ se recouvre de cuivre.

- Réduction : $\mathrm{Cu^{2+} + 2\,e^- = Cu}$
- Oxydation : $\mathrm{Zn = Zn^{2+} + 2\,e^-}$

Deux électrons dans chaque demi-équation : on additionne directement.

$$\mathrm{Cu^{2+} + Zn \rightarrow Cu + Zn^{2+}}$$

### Exemple 3 : ions permanganate et ions fer(II)

- Réduction : $\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- = Mn^{2+} + 4\,H_2O}$ (5 électrons)
- Oxydation : $\mathrm{Fe^{2+} = Fe^{3+} + e^-}$ (1 électron), à multiplier par 5.

$$\mathrm{MnO_4^- + 8\,H^+ + 5\,Fe^{2+} \rightarrow Mn^{2+} + 4\,H_2O + 5\,Fe^{3+}}$$

Vérification des charges : à gauche $-1 + 8 + 10 = +17$ ; à droite $+2 + 15 = +17$.

## 4. Le parallèle à retenir

| | Acide-base | Oxydoréduction |
|---|---|---|
| Particule échangée | ion $\mathrm{H^+}$ | électron $\mathrm{e^-}$ |
| Celui qui cède | acide | réducteur |
| Celui qui capte | base | oxydant |
| Notation du couple | acide/base | oxydant/réducteur |

## 5. Reconnaître le type de réaction

Devant une équation inconnue, pose-toi deux questions.

- Une espèce a-t-elle perdu un $\mathrm{H^+}$ qu'une autre a gagné, sans autre changement ? C'est une réaction **acide-base**. Exemple : $\mathrm{NH_3}$ devient $\mathrm{NH_4^+}$.
- La charge d'un élément a-t-elle changé (un métal devient un ion, un ion change de charge) ? Des électrons ont été échangés : c'est une **oxydoréduction**. Exemple : $\mathrm{Zn}$ devient $\mathrm{Zn^{2+}}$.

Deux remarques pour finir. Dans l'eau, l'ion $\mathrm{H^+}$ n'existe pas seul : il est porté par une molécule d'eau sous la forme $\mathrm{H_3O^+}$. Écrire $\mathrm{H^+}$ dans une demi-équation est une simplification admise. Enfin, une demi-équation décrit un seul couple et s'écrit avec un signe égal ; l'équation de la réaction, elle, s'écrit avec une flèche et ne contient jamais d'électron.
`,
    keyPoints: [
      String.raw`Un acide cède un ion $\mathrm{H^+}$, une base en capte un ; demi-équation : $\mathrm{AH = A^- + H^+}$.`,
      "Un ampholyte (comme l'eau) est l'acide d'un couple et la base d'un autre.",
      "Un oxydant capte des électrons, un réducteur en cède ; demi-équation : Ox + n e⁻ = Red.",
      String.raw`Ordre pour une demi-équation redox en milieu acide : élément principal, O avec $\mathrm{H_2O}$, H avec $\mathrm{H^+}$, charges avec $\mathrm{e^-}$.`,
      "L'équation d'une réaction d'oxydoréduction ne contient jamais d'électrons : on égalise d'abord les électrons cédés et captés.",
      "On vérifie toujours la conservation des éléments et celle des charges.",
    ],
    pitfalls: [
      "Inverser les rôles : l'oxydant capte les électrons (il est réduit), le réducteur les cède (il est oxydé).",
      "Additionner deux demi-équations redox sans égaliser le nombre d'électrons échangés.",
      "Écrire un couple à l'envers : on note toujours acide/base et oxydant/réducteur.",
      "Oublier de vérifier les charges, surtout avec des ions comme le permanganate.",
    ],
    sources: [
      { label: "Oxydoréduction (cours de Première)", site: "coursphychi.github.io", url: `${CP}/1spe/oxydo/` },
      { label: "Évolution d'un système, oxydoréduction (Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-1B-evolution_systeme.pdf` },
      { label: "Transformations acide-base (cours de Terminale)", site: "labolycee.org", url: `${LL}transformations-acide-base` },
      { label: "Acides et bases (cours de Terminale)", site: "coursphychi.github.io", url: `${CP}/tspe/acide/` },
    ],
    quiz: [
      {
        q: "Selon Brönsted, un acide est une espèce capable de :",
        choices: [
          String.raw`capter un ion $\mathrm{H^+}$`,
          "céder un électron",
          String.raw`céder un ion $\mathrm{H^+}$`,
          String.raw`céder un ion $\mathrm{HO^-}$`,
        ],
        answer: 2,
        explain: "Un acide cède un ion hydrogène ; c'est la base qui le capte. Céder un électron définit un réducteur.",
      },
      {
        q: String.raw`Quelle est la base conjuguée de l'ion ammonium $\mathrm{NH_4^+}$ ?`,
        choices: [String.raw`$\mathrm{NH_3}$`, String.raw`$\mathrm{NH_5^{2+}}$`, String.raw`$\mathrm{NH_2^-}$`, String.raw`$\mathrm{HO^-}$`],
        answer: 0,
        explain: String.raw`On retire un $\mathrm{H^+}$ à l'acide : $\mathrm{NH_4^+ = NH_3 + H^+}$.`,
      },
      {
        q: "Laquelle de ces paires forme un couple acide/base ?",
        choices: [
          String.raw`$\mathrm{H_3O^+/HO^-}$`,
          String.raw`$\mathrm{CH_3COOH/CH_3COO^-}$`,
          String.raw`$\mathrm{Cu^{2+}/Cu}$`,
          String.raw`$\mathrm{NH_4^+/NH_2^-}$`,
        ],
        answer: 1,
        explain: String.raw`Les deux espèces d'un couple acide/base diffèrent d'un seul $\mathrm{H^+}$. $\mathrm{H_3O^+}$ et $\mathrm{HO^-}$ diffèrent de deux $\mathrm{H^+}$ ; $\mathrm{Cu^{2+}/Cu}$ est un couple oxydant/réducteur.`,
      },
      {
        q: "Laquelle de ces espèces est un ampholyte ?",
        choices: [String.raw`$\mathrm{H_3O^+}$`, String.raw`$\mathrm{CO_3^{2-}}$`, String.raw`$\mathrm{NH_4^+}$`, String.raw`$\mathrm{HCO_3^-}$`],
        answer: 3,
        explain: String.raw`$\mathrm{HCO_3^-}$ peut céder un $\mathrm{H^+}$ (il devient $\mathrm{CO_3^{2-}}$) ou en capter un (il donne $\mathrm{CO_2}$ et $\mathrm{H_2O}$) : c'est un acide et une base.`,
      },
      {
        q: "Un oxydant est une espèce qui :",
        choices: ["cède des électrons", "capte des électrons", String.raw`capte un ion $\mathrm{H^+}$`, "contient forcément de l'oxygène"],
        answer: 1,
        explain: "L'oxydant capte des électrons et se transforme en son réducteur conjugué. Il ne contient pas forcément d'oxygène (exemple : l'ion cuivre).",
      },
      {
        q: String.raw`Quelle est la demi-équation correcte du couple $\mathrm{Fe^{3+}/Fe^{2+}}$ ?`,
        choices: [
          String.raw`$\mathrm{Fe^{3+} = Fe^{2+} + e^-}$`,
          String.raw`$\mathrm{Fe^{3+} + 3\,e^- = Fe^{2+}}$`,
          String.raw`$\mathrm{Fe^{3+} + e^- = Fe^{2+}}$`,
          String.raw`$\mathrm{Fe^{3+} + H^+ = Fe^{2+}}$`,
        ],
        answer: 2,
        explain: "Il faut un électron du côté de l'oxydant pour équilibrer les charges : 3 − 1 = 2.",
      },
      {
        q: String.raw`Les ions argent réagissent avec le cuivre métallique (couples $\mathrm{Ag^+/Ag}$ et $\mathrm{Cu^{2+}/Cu}$). L'équation correcte est :`,
        choices: [
          String.raw`$\mathrm{2\,Ag^+ + Cu \rightarrow 2\,Ag + Cu^{2+}}$`,
          String.raw`$\mathrm{Ag^+ + Cu \rightarrow Ag + Cu^{2+}}$`,
          String.raw`$\mathrm{Ag^+ + 2\,Cu \rightarrow Ag + 2\,Cu^{2+}}$`,
          String.raw`$\mathrm{2\,Ag^+ + Cu^{2+} \rightarrow 2\,Ag + Cu}$`,
        ],
        answer: 0,
        explain: "Le cuivre cède 2 électrons, chaque ion argent n'en capte qu'un : il faut 2 ions argent. Les charges sont alors équilibrées (2+ de chaque côté).",
      },
      {
        type: "input",
        q: String.raw`Combien d'électrons apparaissent dans la demi-équation du couple $\mathrm{MnO_4^-/Mn^{2+}}$ en milieu acide ?`,
        answer: 5,
        tolerance: 0,
        unit: "électrons",
        explain: String.raw`$\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- = Mn^{2+} + 4\,H_2O}$ : charge +7 à gauche avant les électrons, +2 à droite, donc 5 électrons.`,
      },
    ],
    flashcards: [
      { q: "Définition d'un acide et d'une base selon Brönsted ?", a: String.raw`Acide : espèce capable de céder un ion $\mathrm{H^+}$. Base : espèce capable de capter un ion $\mathrm{H^+}$.` },
      { q: "Quels sont les deux couples acide/base de l'eau ?", a: String.raw`$\mathrm{H_3O^+/H_2O}$ et $\mathrm{H_2O/HO^-}$ : l'eau est un ampholyte.` },
      { q: "Définition d'un oxydant et d'un réducteur ?", a: "Oxydant : espèce capable de capter des électrons. Réducteur : espèce capable de céder des électrons." },
      { q: "Dans quel ordre ajuste-t-on une demi-équation redox en milieu acide ?", a: String.raw`Élément principal, puis O avec $\mathrm{H_2O}$, puis H avec $\mathrm{H^+}$, puis les charges avec des électrons.` },
      { q: String.raw`Demi-équation du couple $\mathrm{MnO_4^-/Mn^{2+}}$ ?`, a: String.raw`$\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- = Mn^{2+} + 4\,H_2O}$` },
      { q: "Que faut-il faire avant d'additionner deux demi-équations redox ?", a: "Les multiplier pour que le nombre d'électrons cédés soit égal au nombre d'électrons captés." },
    ],
    exercises: [
      {
        title: "L'ion hydrogénocarbonate, un ampholyte",
        statement: String.raw`L'ion hydrogénocarbonate $\mathrm{HCO_3^-}$ appartient aux couples acide/base $\mathrm{(CO_2, H_2O)/HCO_3^-}$ et $\mathrm{HCO_3^-/CO_3^{2-}}$.

1. Écris la demi-équation de chacun de ces deux couples.
2. Pourquoi dit-on que l'ion hydrogénocarbonate est un ampholyte ?
3. On ajoute de l'acide chlorhydrique, qui contient des ions oxonium $\mathrm{H_3O^+}$ (couple $\mathrm{H_3O^+/H_2O}$), à une solution d'hydrogénocarbonate de sodium. Écris l'équation de la réaction. Quelle observation peut-on faire ?
4. On ajoute cette fois de la soude, qui contient des ions hydroxyde $\mathrm{HO^-}$ (couple $\mathrm{H_2O/HO^-}$). Écris l'équation de la réaction.`,
        solution: String.raw`**1.** Couple $\mathrm{(CO_2, H_2O)/HCO_3^-}$ : $\mathrm{CO_2 + H_2O = HCO_3^- + H^+}$

Couple $\mathrm{HCO_3^-/CO_3^{2-}}$ : $\mathrm{HCO_3^- = CO_3^{2-} + H^+}$

**2.** Dans le premier couple, $\mathrm{HCO_3^-}$ est la base (il peut capter un $\mathrm{H^+}$). Dans le second, il est l'acide (il peut céder un $\mathrm{H^+}$). Une espèce qui est à la fois un acide et une base est un ampholyte.

**3.** L'ion oxonium est un acide : $\mathrm{HCO_3^-}$ joue le rôle de base.

$\mathrm{H_3O^+ = H_2O + H^+}$ et $\mathrm{HCO_3^- + H^+ = CO_2 + H_2O}$

$$\mathrm{HCO_3^- + H_3O^+ \rightarrow CO_2 + 2\,H_2O}$$

Charges : $-1 + 1 = 0$ des deux côtés. On observe un dégagement gazeux de dioxyde de carbone (effervescence).

**4.** L'ion hydroxyde est une base : $\mathrm{HCO_3^-}$ joue le rôle d'acide.

$\mathrm{HCO_3^- = CO_3^{2-} + H^+}$ et $\mathrm{HO^- + H^+ = H_2O}$

$$\mathrm{HCO_3^- + HO^- \rightarrow CO_3^{2-} + H_2O}$$

Charges : $-2$ des deux côtés.`,
      },
      {
        title: "Ions dichromate et ions fer(II)",
        statement: String.raw`En milieu acide, les ions dichromate $\mathrm{Cr_2O_7^{2-}}$ (orange) réagissent avec les ions fer(II) $\mathrm{Fe^{2+}}$. Les couples mis en jeu sont $\mathrm{Cr_2O_7^{2-}/Cr^{3+}}$ et $\mathrm{Fe^{3+}/Fe^{2+}}$.

1. Écris la demi-équation du couple $\mathrm{Fe^{3+}/Fe^{2+}}$.
2. Écris, en détaillant les étapes, la demi-équation du couple $\mathrm{Cr_2O_7^{2-}/Cr^{3+}}$.
3. Quel est l'oxydant et quel est le réducteur dans cette réaction ?
4. Écris l'équation de la réaction et vérifie la conservation des charges.`,
        solution: String.raw`**1.** $\mathrm{Fe^{3+} + e^- = Fe^{2+}}$

**2.** Étapes :

- chrome : 2 Cr à gauche, donc $\mathrm{Cr_2O_7^{2-} = 2\,Cr^{3+}}$ ;
- oxygène : 7 O à gauche, donc 7 $\mathrm{H_2O}$ à droite ;
- hydrogène : 14 H à droite, donc 14 $\mathrm{H^+}$ à gauche ;
- charges : à gauche $-2 + 14 = +12$, à droite $2 \times 3 = +6$. On ajoute 6 électrons à gauche.

$$\mathrm{Cr_2O_7^{2-} + 14\,H^+ + 6\,e^- = 2\,Cr^{3+} + 7\,H_2O}$$

**3.** L'ion dichromate capte des électrons : c'est l'**oxydant**. L'ion fer(II) cède un électron : c'est le **réducteur**.

**4.** L'oxydation $\mathrm{Fe^{2+} = Fe^{3+} + e^-}$ doit être multipliée par 6 pour échanger 6 électrons :

$$\mathrm{Cr_2O_7^{2-} + 14\,H^+ + 6\,Fe^{2+} \rightarrow 2\,Cr^{3+} + 7\,H_2O + 6\,Fe^{3+}}$$

Charges à gauche : $-2 + 14 + 6 \times 2 = +24$. Charges à droite : $2 \times 3 + 6 \times 3 = +24$. La charge est conservée.`,
      },
    ],
  },

  {
    id: "chimie-organique-chaines",
    part: "Niveau 1",
    title: "Chimie organique : chaînes carbonées, alcanes et alcènes",
    summary: "Représenter une molécule organique, reconnaître des isomères, nommer un alcane ou un alcène et repérer une stéréoisomérie Z/E.",
    minutes: 40,
    objectives: [
      "Passer d'une formule brute à une formule développée, semi-développée ou topologique",
      "Reconnaître des isomères de chaîne et de position",
      "Nommer un alcane ou un alcène simple",
      "Dire si un alcène présente une stéréoisomérie Z/E et distinguer les deux formes",
    ],
    lesson: String.raw`## 1. Le squelette carboné

Les molécules **organiques** sont construites autour d'un enchaînement d'atomes de carbone, la **chaîne carbonée**, sur lequel se fixent surtout des atomes d'hydrogène.

### La valence

La **valence** d'un atome est le nombre de liaisons covalentes qu'il forme :

| Atome | H | C | N | O |
|---|---|---|---|---|
| Valence | 1 | 4 | 3 | 2 |

Le carbone forme toujours **4 liaisons** : quatre simples, ou une double et deux simples, etc. Cette règle sert à vérifier toutes tes formules.

Une chaîne peut être **linéaire** (les carbones se suivent), **ramifiée** (un carbone est lié à au moins trois autres carbones) ou **cyclique** (elle se referme). Elle est **saturée** si elle ne contient que des liaisons simples entre carbones, **insaturée** si elle contient au moins une liaison double.

## 2. Quatre façons d'écrire une molécule

Prenons le butane.

| Formule | Ce qu'elle montre | Butane |
|---|---|---|
| Brute | nature et nombre des atomes | $\mathrm{C_4H_{10}}$ |
| Développée | toutes les liaisons | tous les traits C-C et C-H dessinés |
| Semi-développée | les liaisons entre carbones, sans les liaisons C-H | $\mathrm{CH_3{-}CH_2{-}CH_2{-}CH_3}$ |
| Topologique | la chaîne en ligne brisée | une ligne en zigzag de 3 segments |

Dans une **formule topologique** : chaque extrémité et chaque sommet de la ligne brisée représente un atome de carbone ; les atomes d'hydrogène portés par les carbones ne sont pas écrits (on les retrouve grâce à la valence 4) ; les autres atomes (O, N...) sont écrits avec les H qu'ils portent ; une double liaison se dessine par un double trait.

## 3. L'isomérie de constitution

Des **isomères** sont des molécules qui ont la **même formule brute** mais des enchaînements d'atomes différents. Ce sont des espèces différentes, avec des propriétés différentes.

- **Isomères de chaîne** : le squelette carboné est différent. Exemple pour $\mathrm{C_4H_{10}}$ : le butane $\mathrm{CH_3{-}CH_2{-}CH_2{-}CH_3}$ (linéaire) et le 2-méthylpropane $\mathrm{CH_3{-}CH(CH_3){-}CH_3}$ (ramifié).
- **Isomères de position** : même squelette, mais une double liaison (ou un groupe) n'est pas à la même place. Exemple pour $\mathrm{C_4H_8}$ : le but-1-ène $\mathrm{CH_2{=}CH{-}CH_2{-}CH_3}$ et le but-2-ène $\mathrm{CH_3{-}CH{=}CH{-}CH_3}$.

## 4. Les alcanes

Les **alcanes** sont des hydrocarbures (C et H seulement) saturés. Les alcanes non cycliques ont pour formule brute $\mathrm{C_{\mathit{n}}H_{2\mathit{n}+2}}$.

### Nomenclature

| Nombre de C | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Alcane | méthane | éthane | propane | butane | pentane | hexane |
| Groupe alkyle | méthyle | éthyle | propyle | butyle | | |

**Méthode pour nommer un alcane ramifié**

1. Cherche la **chaîne carbonée la plus longue** : elle donne le nom de base.
2. Repère les ramifications (groupes alkyles).
3. Numérote la chaîne principale dans le sens qui donne **le plus petit numéro** au carbone qui porte la ramification.
4. Écris : numéro, tiret, nom du groupe sans le « e » final, nom de l'alcane. S'il y a deux groupes identiques, utilise le préfixe « di ».

### Exemple 1 : nommer un alcane

Nomme $\mathrm{CH_3{-}CH(CH_3){-}CH_2{-}CH_3}$.

- La plus longue chaîne compte 4 carbones : c'est un **butane**.
- Un groupe méthyle $\mathrm{CH_3}$ est fixé dessus.
- Numérotation depuis la gauche : le méthyle est sur le carbone 2. Depuis la droite : carbone 3. On garde 2.
- Nom : **2-méthylbutane**.

Sa formule brute est $\mathrm{C_5H_{12}}$ : c'est un isomère de chaîne du pentane.

## 5. Les alcènes

Les **alcènes** sont des hydrocarbures qui possèdent une double liaison $\mathrm{C{=}C}$. Les alcènes non cycliques ont pour formule brute $\mathrm{C_{\mathit{n}}H_{2\mathit{n}}}$.

Pour les nommer : la chaîne principale est la plus longue chaîne **contenant la double liaison** ; on la numérote pour donner le plus petit numéro au premier carbone de la double liaison ; la terminaison « ane » devient « ène », précédée de ce numéro.

Exemples : éthène $\mathrm{CH_2{=}CH_2}$ ; propène $\mathrm{CH_2{=}CH{-}CH_3}$ ; but-1-ène ; but-2-ène ; 2-méthylpropène $\mathrm{CH_2{=}C(CH_3){-}CH_3}$.

## 6. La stéréoisomérie Z/E

Autour d'une double liaison, la rotation est impossible. Deux molécules de même formule semi-développée peuvent alors différer par la disposition des groupes dans l'espace : ce sont des **stéréoisomères**.

**Condition.** Il y a stéréoisomérie Z/E si **chacun** des deux carbones de la double liaison porte **deux groupes différents**.

Pour une molécule du type $\mathrm{R{-}CH{=}CH{-}R'}$ :

- isomère **Z** (de l'allemand *zusammen*, ensemble) : les deux atomes d'hydrogène sont du **même côté** de la double liaison ;
- isomère **E** (*entgegen*, opposé) : ils sont **de part et d'autre**.

### Exemple 2 : étudier un alcène

On considère $\mathrm{CH_3{-}CH{=}CH{-}CH_2{-}CH_3}$.

- **Nom.** Chaîne de 5 carbones avec une double liaison : pentène. En numérotant depuis la gauche, la double liaison commence au carbone 2 (depuis la droite, au carbone 3). C'est le **pent-2-ène**, de formule brute $\mathrm{C_5H_{10}}$.
- **Isomérie Z/E.** Le carbone 2 porte H et $\mathrm{CH_3}$ : deux groupes différents. Le carbone 3 porte H et $\mathrm{CH_2{-}CH_3}$ : deux groupes différents. La condition est remplie : il existe le (Z)-pent-2-ène et le (E)-pent-2-ène.
- **Isomère de position.** Le pent-1-ène $\mathrm{CH_2{=}CH{-}CH_2{-}CH_2{-}CH_3}$. Lui ne présente pas d'isomérie Z/E, car son carbone 1 porte deux atomes d'hydrogène identiques.
`,
    keyPoints: [
      "Valences : H 1, C 4, N 3, O 2. Chaque carbone d'une formule doit avoir exactement 4 liaisons.",
      "Formule topologique : chaque sommet ou extrémité est un carbone, les H liés aux carbones ne sont pas dessinés.",
      "Des isomères ont la même formule brute : de chaîne si le squelette change, de position si une double liaison ou un groupe change de place.",
      String.raw`Alcanes non cycliques : $\mathrm{C_{\mathit{n}}H_{2\mathit{n}+2}}$, terminaison « ane » ; alcènes : $\mathrm{C_{\mathit{n}}H_{2\mathit{n}}}$, terminaison « ène ».`,
      "On nomme à partir de la chaîne la plus longue, numérotée pour donner les plus petits indices.",
      "Isomérie Z/E si chaque carbone de la double liaison porte deux groupes différents : Z même côté, E côtés opposés.",
    ],
    pitfalls: [
      "Ne pas choisir la chaîne la plus longue : elle n'est pas toujours écrite en ligne droite.",
      "Numéroter dans le mauvais sens (écrire but-3-ène au lieu de but-1-ène).",
      "Annoncer une isomérie Z/E alors qu'un carbone de la double liaison porte deux groupes identiques.",
      "Compter deux fois la même molécule écrite dans l'autre sens comme deux isomères.",
    ],
    sources: [
      { label: "Molécules organiques (cours de Première)", site: "coursphychi.github.io", url: `${CP}/1spe/orga/` },
      { label: "Structure des molécules organiques (Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-3A-structure_orga.pdf` },
      { label: "Structure et propriétés des molécules (Terminale)", site: "coursphychi.github.io", url: `${CP}/tspe/molecules/` },
      { label: "Nomenclature en chimie organique (pour aller plus loin)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/chimie/nomen/nomen/index.html" },
    ],
    quiz: [
      {
        q: "Combien de liaisons covalentes un atome de carbone forme-t-il dans une molécule organique ?",
        choices: ["2", "3", "4", "6"],
        answer: 2,
        explain: "La valence du carbone est 4 : il lui manque 4 électrons pour respecter la règle de l'octet.",
      },
      {
        q: "Quelle est la formule brute générale d'un alcane non cyclique ?",
        choices: [
          String.raw`$\mathrm{C_{\mathit{n}}H_{2\mathit{n}+2}}$`,
          String.raw`$\mathrm{C_{\mathit{n}}H_{2\mathit{n}}}$`,
          String.raw`$\mathrm{C_{\mathit{n}}H_{\mathit{n}+2}}$`,
          String.raw`$\mathrm{C_{\mathit{n}}H_{4\mathit{n}}}$`,
        ],
        answer: 0,
        explain: "Chaque carbone porte 2 H, plus 1 H à chaque extrémité de la chaîne : 2n + 2. La formule avec 2n est celle des alcènes.",
      },
      {
        q: "Dans une formule topologique, un sommet de la ligne brisée représente :",
        choices: [
          "un atome d'hydrogène",
          "une liaison double",
          "un groupe caractéristique",
          "un atome de carbone avec les hydrogènes qu'il porte",
        ],
        answer: 3,
        explain: "Chaque sommet et chaque extrémité est un carbone ; ses hydrogènes ne sont pas dessinés mais se déduisent de la valence 4.",
      },
      {
        q: String.raw`Quel est le nom de $\mathrm{CH_3{-}CH(CH_3){-}CH_2{-}CH_2{-}CH_3}$ ?`,
        choices: ["4-méthylpentane", "2-méthylpentane", "2-méthylbutane", "hexane"],
        answer: 1,
        explain: "La chaîne la plus longue a 5 carbones (pentane) et le méthyle est sur le carbone 2 en numérotant du côté le plus proche. Ce n'est pas l'hexane, qui est linéaire.",
      },
      {
        q: "Le butane et le 2-méthylpropane sont :",
        choices: [
          "des isomères de position",
          "la même molécule",
          "des isomères de chaîne",
          "des stéréoisomères Z/E",
        ],
        answer: 2,
        explain: String.raw`Ils ont la même formule brute $\mathrm{C_4H_{10}}$ mais un squelette carboné différent (linéaire ou ramifié).`,
      },
      {
        q: String.raw`Quel est le nom de $\mathrm{CH_3{-}CH_2{-}CH{=}CH_2}$ ?`,
        choices: ["but-3-ène", "but-2-ène", "butane", "but-1-ène"],
        answer: 3,
        explain: "On numérote pour donner le plus petit numéro à la double liaison : elle part du carbone 1 en comptant depuis la droite.",
      },
      {
        q: "Lequel de ces alcènes présente une stéréoisomérie Z/E ?",
        choices: ["le but-2-ène", "le but-1-ène", "le propène", "le 2-méthylpropène"],
        answer: 0,
        explain: String.raw`Dans le but-2-ène, chaque carbone de la double liaison porte un H et un $\mathrm{CH_3}$. Dans les trois autres, un carbone de la double liaison porte deux groupes identiques.`,
      },
      {
        type: "input",
        q: "Combien d'atomes d'hydrogène contient une molécule d'hexane (alcane non cyclique à 6 carbones) ?",
        answer: 14,
        tolerance: 0,
        unit: "atomes H",
        explain: "Formule générale avec n = 6 : 2 × 6 + 2 = 14 atomes d'hydrogène.",
      },
    ],
    flashcards: [
      { q: "Valences de H, C, N et O ?", a: "H : 1 liaison ; C : 4 ; N : 3 ; O : 2." },
      { q: "Que sont des isomères ?", a: "Des molécules de même formule brute mais dont les atomes sont enchaînés différemment (ou disposés différemment dans l'espace)." },
      { q: "Préfixes de nomenclature de 1 à 6 carbones ?", a: "méth (1), éth (2), prop (3), but (4), pent (5), hex (6)." },
      { q: "Formules générales des alcanes et des alcènes non cycliques ?", a: String.raw`Alcanes : $\mathrm{C_{\mathit{n}}H_{2\mathit{n}+2}}$. Alcènes : $\mathrm{C_{\mathit{n}}H_{2\mathit{n}}}$.` },
      { q: "À quelle condition un alcène présente-t-il une isomérie Z/E ?", a: "Chacun des deux carbones de la double liaison doit porter deux groupes différents." },
      { q: "Différence entre l'isomère Z et l'isomère E ?", a: "Z : les deux H (ou les deux groupes principaux) sont du même côté de la double liaison. E : ils sont de part et d'autre." },
    ],
    exercises: [
      {
        title: String.raw`Les isomères de formule C5H12`,
        statement: String.raw`On s'intéresse aux alcanes de formule brute $\mathrm{C_5H_{12}}$.

1. Vérifie que cette formule est bien celle d'un alcane non cyclique.
2. Écris les formules semi-développées de tous les isomères de formule $\mathrm{C_5H_{12}}$ et nomme-les.
3. De quel type d'isomérie s'agit-il ?
4. Décris la formule topologique de l'isomère linéaire.`,
        solution: String.raw`**1.** Pour un alcane non cyclique, la formule est $\mathrm{C_{\mathit{n}}H_{2\mathit{n}+2}}$. Avec $n = 5$ : $2 \times 5 + 2 = 12$ atomes d'hydrogène. La formule $\mathrm{C_5H_{12}}$ convient.

**2.** Il existe trois isomères.

- Chaîne de 5 carbones : $\mathrm{CH_3{-}CH_2{-}CH_2{-}CH_2{-}CH_3}$, le **pentane**.
- Chaîne de 4 carbones avec un méthyle : $\mathrm{CH_3{-}CH(CH_3){-}CH_2{-}CH_3}$, le **2-méthylbutane**. (Placer le méthyle sur le carbone 3 redonne la même molécule, lue dans l'autre sens.)
- Chaîne de 3 carbones avec deux méthyles sur le carbone central : $\mathrm{CH_3{-}C(CH_3)_2{-}CH_3}$, le **2,2-diméthylpropane**.

On vérifie pour chacun : 5 C, 12 H, et chaque carbone forme bien 4 liaisons.

**3.** Ces molécules ont la même formule brute et des squelettes carbonés différents : ce sont des **isomères de chaîne**.

**4.** La formule topologique du pentane est une ligne brisée en zigzag formée de 4 segments : les 2 extrémités et les 3 sommets représentent les 5 atomes de carbone. Aucun atome d'hydrogène n'est dessiné.`,
      },
      {
        title: String.raw`Les alcènes de formule C4H8`,
        statement: String.raw`On considère les trois alcènes suivants, de formule brute $\mathrm{C_4H_8}$ :

- A : $\mathrm{CH_2{=}CH{-}CH_2{-}CH_3}$
- B : $\mathrm{CH_3{-}CH{=}CH{-}CH_3}$
- C : $\mathrm{CH_2{=}C(CH_3){-}CH_3}$

1. Nomme ces trois molécules.
2. Quelle relation d'isomérie y a-t-il entre A et B ? Entre A et C ?
3. Lesquelles de ces molécules présentent une stéréoisomérie Z/E ? Justifie pour chacune.
4. Décris la différence entre les deux stéréoisomères quand ils existent.`,
        solution: String.raw`**1.** A : chaîne de 4 carbones, double liaison à partir du carbone 1 : **but-1-ène**.

B : chaîne de 4 carbones, double liaison à partir du carbone 2 : **but-2-ène**.

C : chaîne principale de 3 carbones contenant la double liaison, un méthyle sur le carbone 2 : **2-méthylpropène**.

**2.** A et B ont le même squelette linéaire de 4 carbones, mais la double liaison n'est pas à la même place : ce sont des **isomères de position**.

A et C n'ont pas le même squelette carboné (linéaire pour A, ramifié pour C) : ce sont des **isomères de chaîne**.

**3.**

- A : le carbone 1 porte deux atomes H identiques. Pas d'isomérie Z/E.
- B : chaque carbone de la double liaison porte un H et un groupe $\mathrm{CH_3}$, deux groupes différents. **Il y a isomérie Z/E.**
- C : le carbone 1 porte deux H identiques (et le carbone 2 porte deux groupes méthyle identiques). Pas d'isomérie Z/E.

**4.** Dans le **(Z)-but-2-ène**, les deux atomes d'hydrogène (et donc les deux groupes méthyle) sont du même côté de la double liaison. Dans le **(E)-but-2-ène**, ils sont de part et d'autre. On ne passe pas de l'un à l'autre par rotation, car la double liaison bloque la rotation.`,
      },
    ],
  },

  {
    id: "chimie-organique-fonctions",
    part: "Niveau 1",
    title: "Chimie organique : fonctions et réactions",
    summary: "Reconnaître et nommer alcools, aldéhydes, cétones et acides carboxyliques, et prévoir les produits de quelques réactions.",
    minutes: 45,
    objectives: [
      "Identifier le groupe caractéristique et la famille d'une molécule organique oxygénée",
      "Nommer un alcool, un aldéhyde, une cétone ou un acide carboxylique simple",
      "Prévoir le produit de l'oxydation ménagée d'un alcool selon sa classe",
      "Écrire l'équation d'une estérification, d'une déshydratation et d'une polymérisation simples",
    ],
    lesson: String.raw`## 1. Groupes caractéristiques et familles

Un **groupe caractéristique** est un petit groupe d'atomes qui donne à la molécule ses propriétés chimiques. Les molécules qui portent le même groupe forment une **famille**.

| Famille | Groupe caractéristique | Écriture | Terminaison | Exemple |
|---|---|---|---|---|
| Alcool | hydroxyle | $\mathrm{{-}OH}$ sur un carbone lié seulement à des C ou des H | ol | éthanol $\mathrm{CH_3{-}CH_2{-}OH}$ |
| Aldéhyde | carbonyle en bout de chaîne | $\mathrm{{-}CHO}$ | al | éthanal $\mathrm{CH_3{-}CHO}$ |
| Cétone | carbonyle dans la chaîne | $\mathrm{{-}CO{-}}$ | one | propanone $\mathrm{CH_3{-}CO{-}CH_3}$ |
| Acide carboxylique | carboxyle | $\mathrm{{-}COOH}$ | acide ...oïque | acide éthanoïque $\mathrm{CH_3{-}COOH}$ |

Le groupe **carbonyle** est une double liaison $\mathrm{C{=}O}$. Dans un aldéhyde, le carbone du carbonyle porte un atome H. Dans une cétone, il est lié à deux carbones.

## 2. Nommer

1. Cherche la chaîne carbonée la plus longue **contenant le carbone du groupe caractéristique**.
2. Numérote-la pour donner le plus petit numéro à ce carbone.
3. Remplace le « e » final de l'alcane par la terminaison de la famille, précédée du numéro si nécessaire.

- $\mathrm{CH_3{-}CH_2{-}CH_2{-}OH}$ : propan-1-ol ; $\mathrm{CH_3{-}CH(OH){-}CH_3}$ : propan-2-ol.
- $\mathrm{CH_3{-}CH_2{-}CHO}$ : propanal (le groupe est forcément en position 1, on n'écrit pas le numéro).
- $\mathrm{CH_3{-}CO{-}CH_2{-}CH_3}$ : butan-2-one (ou butanone).
- $\mathrm{CH_3{-}CH_2{-}COOH}$ : acide propanoïque.

Attention : le carbone du groupe $\mathrm{{-}CHO}$ ou $\mathrm{{-}COOH}$ compte dans la chaîne.

### Les trois classes d'alcools

La classe dépend du nombre d'atomes de carbone liés au **carbone qui porte le groupe hydroxyle** :

| Classe | Carbone porteur lié à | Exemple |
|---|---|---|
| Primaire | 1 carbone (ou aucun) | propan-1-ol |
| Secondaire | 2 carbones | propan-2-ol |
| Tertiaire | 3 carbones | 2-méthylpropan-2-ol $\mathrm{(CH_3)_3C{-}OH}$ |

### Exemple 1 : identifier et nommer une molécule

On donne $\mathrm{CH_3{-}CH(CH_3){-}CH_2{-}OH}$.

- **Famille.** Le groupe $\mathrm{{-}OH}$ est porté par un carbone qui n'a que des liaisons simples : c'est un alcool.
- **Chaîne principale.** La plus longue chaîne contenant le carbone porteur du groupe compte 3 carbones : propane. On numérote à partir du carbone qui porte $\mathrm{{-}OH}$ : c'est le carbone 1, et le groupe méthyle est sur le carbone 2.
- **Nom.** 2-méthylpropan-1-ol.
- **Classe.** Le carbone 1 n'est lié qu'à un seul autre carbone : alcool primaire.

Sa formule brute est $\mathrm{C_4H_{10}O}$ : c'est un isomère du butan-1-ol.

## 3. L'oxydation ménagée des alcools

Une oxydation **ménagée** modifie le groupe caractéristique **sans casser la chaîne carbonée** (au contraire d'une combustion). On utilise un oxydant en solution, souvent l'ion permanganate $\mathrm{MnO_4^-}$ en milieu acide.

| Alcool | Produit |
|---|---|
| Primaire | aldéhyde, puis acide carboxylique si l'oxydant est en excès |
| Secondaire | cétone |
| Tertiaire | pas d'oxydation ménagée |

La chaîne carbonée est conservée : le produit a le même nombre de carbones que l'alcool.

### Exemple 2 : oxydation de l'éthanol en éthanal

Couples : $\mathrm{CH_3CHO/CH_3CH_2OH}$ et $\mathrm{MnO_4^-/Mn^{2+}}$, l'oxydant étant en défaut.

- Oxydation de l'alcool : $\mathrm{CH_3CH_2OH = CH_3CHO + 2\,H^+ + 2\,e^-}$
- Réduction : $\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- = Mn^{2+} + 4\,H_2O}$

On multiplie la première par 5 et la seconde par 2 pour échanger 10 électrons, puis on simplifie les $\mathrm{H^+}$ ($16 - 10 = 6$) :

$$\mathrm{5\,CH_3CH_2OH + 2\,MnO_4^- + 6\,H^+ \rightarrow 5\,CH_3CHO + 2\,Mn^{2+} + 8\,H_2O}$$

Vérification des charges : $-2 + 6 = +4$ à gauche et $2 \times 2 = +4$ à droite.

Avec un excès d'oxydant, l'éthanal est à son tour oxydé en acide éthanoïque $\mathrm{CH_3COOH}$.

## 4. L'estérification (présentation)

Un acide carboxylique réagit avec un alcool pour donner un **ester** et de l'eau :

$$\text{acide carboxylique} + \text{alcool} \rightleftharpoons \text{ester} + \text{eau}$$

Exemple :

$$\mathrm{CH_3{-}COOH + CH_3{-}CH_2{-}OH \rightleftharpoons CH_3{-}COO{-}CH_2{-}CH_3 + H_2O}$$

L'ester obtenu, l'éthanoate d'éthyle, contient le groupe $\mathrm{{-}COO{-}}$. La double flèche indique que la réaction n'est pas totale. Elle est étudiée en détail au niveau 2. Beaucoup d'esters ont une odeur fruitée.

## 5. La déshydratation d'un alcool

Chauffé en présence d'un acide, un alcool perd une molécule d'eau : le groupe $\mathrm{{-}OH}$ et un H du carbone voisin s'en vont, une double liaison se forme. On obtient un **alcène**.

$$\mathrm{CH_3{-}CH_2{-}OH \rightarrow CH_2{=}CH_2 + H_2O}$$

L'éthanol donne l'éthène. De même, le propan-2-ol donne le propène $\mathrm{CH_2{=}CH{-}CH_3}$.

## 6. La polymérisation

Un **polymère** est une très longue molécule (macromolécule) formée par la répétition d'un même **motif**. Lors d'une polymérisation par addition, un grand nombre $n$ de petites molécules à double liaison, les **monomères**, s'accrochent les unes aux autres : chaque double liaison s'ouvre.

$$n\ \mathrm{CH_2{=}CH_2} \rightarrow \mathrm{{-}(CH_2{-}CH_2)_{\mathit{n}}{-}}$$

L'éthène donne le polyéthylène (sacs, flacons). Le chloroéthène $\mathrm{CH_2{=}CHCl}$ donne le polychlorure de vinyle (PVC), de motif $\mathrm{{-}CH_2{-}CHCl{-}}$.

Le nombre $n$ de motifs est le **degré de polymérisation** :

$$n = \frac{M_{\text{polymère}}}{M_{\text{motif}}}$$

### Exemple 3 : degré de polymérisation

Un polyéthylène a une masse molaire moyenne de 56 000 g/mol. Combien de motifs contient une macromolécule ?

- Motif $\mathrm{{-}CH_2{-}CH_2{-}}$ : $M_{\text{motif}} = 2 \times 12{,}0 + 4 \times 1{,}0 = 28{,}0$ g/mol.
- $n = \dfrac{56\,000}{28{,}0} = 2000$ motifs.

## Bilan : qui donne quoi ?

| Réaction | Réactif(s) | Produit(s) |
|---|---|---|
| Oxydation ménagée | alcool primaire | aldéhyde puis acide carboxylique |
| Oxydation ménagée | alcool secondaire | cétone |
| Estérification | acide carboxylique + alcool | ester + eau |
| Déshydratation | alcool | alcène + eau |
| Polymérisation | alcène (monomère) | polymère |
`,
    keyPoints: [
      "Alcool : groupe hydroxyle −OH ; aldéhyde : −CHO ; cétone : −CO− ; acide carboxylique : −COOH.",
      "Terminaisons : ol, al, one, acide ...oïque ; la chaîne principale contient le carbone du groupe caractéristique.",
      "Oxydation ménagée : alcool primaire → aldéhyde → acide carboxylique ; secondaire → cétone ; tertiaire : rien.",
      "L'oxydation ménagée conserve la chaîne carbonée.",
      "Acide carboxylique + alcool ⇌ ester + eau ; alcool → alcène + eau (déshydratation).",
      "Polymérisation : n monomères à double liaison donnent une macromolécule de n motifs.",
    ],
    pitfalls: [
      "Confondre aldéhyde (carbonyle en bout de chaîne) et cétone (carbonyle à l'intérieur de la chaîne).",
      "Oublier de compter le carbone du groupe −CHO ou −COOH dans la chaîne principale.",
      "Déterminer la classe d'un alcool en comptant les carbones de toute la molécule au lieu de ceux liés au carbone porteur du −OH.",
      "Garder la double liaison dans le motif d'un polymère : elle s'ouvre lors de la polymérisation.",
    ],
    sources: [
      { label: "Molécules organiques et groupes caractéristiques (Première)", site: "coursphychi.github.io", url: `${CP}/1spe/orga/` },
      { label: "Structure des molécules organiques (Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-3A-structure_orga.pdf` },
      { label: "Synthèses organiques (Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-3B-synthese_orga.pdf` },
      { label: "Nomenclature en chimie organique (pour aller plus loin)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/chimie/nomen/nomen/index.html" },
    ],
    quiz: [
      {
        q: "Quel groupe caractéristique trouve-t-on dans tous les alcools ?",
        choices: ["le groupe carboxyle −COOH", "le groupe hydroxyle −OH", "le groupe carbonyle C=O", "une double liaison C=C"],
        answer: 1,
        explain: "Un alcool porte un groupe hydroxyle −OH sur un carbone qui n'a que des liaisons simples avec des C ou des H.",
      },
      {
        q: String.raw`Quel est le nom de $\mathrm{CH_3{-}CO{-}CH_3}$ ?`,
        choices: ["propanal", "propan-2-ol", "acide propanoïque", "propanone"],
        answer: 3,
        explain: "Le groupe carbonyle est au milieu d'une chaîne de 3 carbones : c'est une cétone, terminaison « one ».",
      },
      {
        q: String.raw`Quel est le nom de $\mathrm{CH_3{-}CH(OH){-}CH_3}$ ?`,
        choices: ["propan-2-ol", "propan-1-ol", "propanone", "éthanol"],
        answer: 0,
        explain: "Chaîne de 3 carbones, groupe hydroxyle sur le carbone 2 : propan-2-ol. C'est un alcool secondaire.",
      },
      {
        q: "L'oxydation ménagée d'un alcool secondaire donne :",
        choices: ["un aldéhyde", "un acide carboxylique", "une cétone", "un alcène"],
        answer: 2,
        explain: "Le carbone porteur du −OH est lié à deux carbones : le carbonyle formé se trouve à l'intérieur de la chaîne, c'est une cétone.",
      },
      {
        q: "On oxyde du butan-1-ol avec un excès d'ions permanganate en milieu acide. Le produit final est :",
        choices: ["la butanone", "l'acide butanoïque", "le butanal uniquement", "l'acide propanoïque"],
        answer: 1,
        explain: "Un alcool primaire donne un aldéhyde (butanal), oxydé à son tour en acide carboxylique si l'oxydant est en excès. La chaîne de 4 carbones est conservée.",
      },
      {
        q: "La réaction entre un acide carboxylique et un alcool produit :",
        choices: ["une cétone et de l'eau", "un aldéhyde et du dihydrogène", "un alcène et de l'eau", "un ester et de l'eau"],
        answer: 3,
        explain: "C'est l'estérification : acide carboxylique + alcool ⇌ ester + eau.",
      },
      {
        q: "La déshydratation de l'éthanol produit de l'eau et :",
        choices: ["de l'éthène", "de l'éthanal", "de l'éthane", "de l'acide éthanoïque"],
        answer: 0,
        explain: String.raw`L'alcool perd une molécule d'eau et une double liaison se forme : $\mathrm{CH_3{-}CH_2{-}OH \rightarrow CH_2{=}CH_2 + H_2O}$.`,
      },
      {
        type: "input",
        q: "Un polyéthylène a une masse molaire de 84 000 g/mol. La masse molaire du motif est 28,0 g/mol. Quel est son degré de polymérisation ?",
        answer: 3000,
        tolerance: 10,
        unit: "motifs",
        explain: "n = M(polymère) / M(motif) = 84 000 / 28,0 = 3000.",
      },
    ],
    flashcards: [
      { q: "Groupes caractéristiques : alcool, aldéhyde, cétone, acide carboxylique ?", a: String.raw`Alcool : $\mathrm{{-}OH}$ (hydroxyle). Aldéhyde : $\mathrm{{-}CHO}$. Cétone : $\mathrm{{-}CO{-}}$. Acide carboxylique : $\mathrm{{-}COOH}$ (carboxyle).` },
      { q: "Comment reconnaît-on la classe d'un alcool ?", a: "On compte les carbones liés au carbone qui porte le −OH : 1 (ou 0) primaire, 2 secondaire, 3 tertiaire." },
      { q: "Produits de l'oxydation ménagée des alcools ?", a: "Primaire : aldéhyde, puis acide carboxylique avec un excès d'oxydant. Secondaire : cétone. Tertiaire : pas de réaction." },
      { q: "Équation générale de l'estérification ?", a: "Acide carboxylique + alcool ⇌ ester + eau (réaction non totale)." },
      { q: "Que donne la déshydratation d'un alcool ?", a: "Un alcène et de l'eau (chauffage en milieu acide)." },
      { q: "Qu'est-ce que le degré de polymérisation ?", a: String.raw`Le nombre $n$ de motifs dans la macromolécule : $n = M_{\text{polymère}} / M_{\text{motif}}$.` },
    ],
    exercises: [
      {
        title: String.raw`Trois alcools de formule C4H10O`,
        statement: String.raw`On dispose de trois alcools isomères de formule brute $\mathrm{C_4H_{10}O}$ :

- A : $\mathrm{CH_3{-}CH_2{-}CH_2{-}CH_2{-}OH}$
- B : $\mathrm{CH_3{-}CH(OH){-}CH_2{-}CH_3}$
- C : $\mathrm{(CH_3)_3C{-}OH}$

1. Nomme chaque alcool et donne sa classe.
2. Quelle relation d'isomérie existe entre A et B ? Entre A et C ?
3. On réalise l'oxydation ménagée de chacun d'eux, l'oxydant étant en défaut. Donne, quand il existe, la formule semi-développée, le nom et la famille du produit obtenu.
4. Que devient le produit issu de A si l'oxydant est en excès ?`,
        solution: String.raw`**1.**

- A : **butan-1-ol**. Le carbone qui porte $\mathrm{{-}OH}$ est lié à un seul carbone : alcool **primaire**.
- B : **butan-2-ol**. Le carbone porteur est lié à deux carbones : alcool **secondaire**.
- C : **2-méthylpropan-2-ol**. Le carbone porteur est lié à trois carbones : alcool **tertiaire**.

**2.** A et B ont la même chaîne linéaire, mais le groupe hydroxyle n'est pas à la même place : isomères de **position**. A et C n'ont pas le même squelette carboné : isomères de **chaîne**.

**3.**

- A (primaire) donne un aldéhyde : $\mathrm{CH_3{-}CH_2{-}CH_2{-}CHO}$, le **butanal**.
- B (secondaire) donne une cétone : $\mathrm{CH_3{-}CO{-}CH_2{-}CH_3}$, la **butan-2-one** (butanone).
- C (tertiaire) ne subit pas d'oxydation ménagée.

Dans chaque cas, la chaîne de 4 carbones est conservée.

**4.** Avec un excès d'oxydant, le butanal est oxydé en acide carboxylique : $\mathrm{CH_3{-}CH_2{-}CH_2{-}COOH}$, l'**acide butanoïque**.`,
      },
      {
        title: "Oxydation du propan-2-ol par le permanganate",
        statement: String.raw`On oxyde $m = 6{,}0$ g de propan-2-ol $\mathrm{C_3H_8O}$ par une solution acidifiée de permanganate de potassium. Le produit organique formé a pour formule brute $\mathrm{C_3H_6O}$. La transformation est totale.

Données : couples $\mathrm{C_3H_6O/C_3H_8O}$ et $\mathrm{MnO_4^-/Mn^{2+}}$ ; $M(\mathrm{C_3H_8O}) = 60{,}0$ g/mol ; $M(\mathrm{C_3H_6O}) = 58{,}0$ g/mol.

1. Donne la formule semi-développée, le nom et la famille du produit organique.
2. Écris les deux demi-équations, puis l'équation de la réaction.
3. Calcule la quantité de matière de propan-2-ol.
4. Quelle quantité minimale d'ions permanganate faut-il pour oxyder tout l'alcool ?
5. Quelle masse maximale de produit organique peut-on obtenir ?`,
        solution: String.raw`**1.** Le propan-2-ol $\mathrm{CH_3{-}CH(OH){-}CH_3}$ est un alcool secondaire : son oxydation ménagée donne une cétone, la **propanone** $\mathrm{CH_3{-}CO{-}CH_3}$.

**2.** Oxydation : $\mathrm{C_3H_8O = C_3H_6O + 2\,H^+ + 2\,e^-}$

Réduction : $\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- = Mn^{2+} + 4\,H_2O}$

On multiplie la première par 5 et la seconde par 2 (10 électrons échangés) :

$$\mathrm{5\,C_3H_8O + 2\,MnO_4^- + 6\,H^+ \rightarrow 5\,C_3H_6O + 2\,Mn^{2+} + 8\,H_2O}$$

Charges : $-2 + 6 = +4$ à gauche, $+4$ à droite.

**3.** $n(\text{alcool}) = \dfrac{m}{M} = \dfrac{6{,}0}{60{,}0} = 0{,}10$ mol.

**4.** D'après l'équation, 5 mol d'alcool réagissent avec 2 mol d'ions permanganate :

$$\frac{n(\mathrm{MnO_4^-})}{2} = \frac{n(\text{alcool})}{5} \quad \text{donc} \quad n(\mathrm{MnO_4^-}) = \frac{2}{5} \times 0{,}10 = 0{,}040\ \mathrm{mol}$$

**5.** 5 mol d'alcool donnent 5 mol de propanone : $n(\text{propanone}) = 0{,}10$ mol.

$m = n \times M = 0{,}10 \times 58{,}0 = 5{,}8$ g.`,
      },
    ],
  },

  // ───────────────────────────── NIVEAU 2 ─────────────────────────────
  {
    id: "dosages",
    part: "Niveau 2",
    title: "Dosages par titrage direct",
    summary: "Exploiter un titrage acide-base ou d'oxydoréduction : repérer l'équivalence et en déduire une concentration.",
    minutes: 40,
    objectives: [
      "Décrire le montage d'un titrage et le rôle de chaque solution",
      "Définir l'équivalence et écrire la relation entre les quantités de matière à l'équivalence",
      "Repérer l'équivalence par un changement de couleur ou sur une courbe de pH",
      "Calculer la concentration de la solution titrée",
    ],
    lesson: String.raw`## 1. Le principe

**Doser** une espèce, c'est déterminer sa quantité de matière ou sa concentration dans une solution. Lors d'un **titrage direct**, on fait réagir l'espèce à doser, le **réactif titré**, avec une espèce de concentration connue, le **réactif titrant**.

La réaction utilisée, appelée **réaction support du titrage**, doit être :

- **totale** (le réactif limitant disparaît entièrement) ;
- **rapide** ;
- **unique** (le réactif titrant ne réagit qu'avec l'espèce à doser).

### Le montage

- Dans la **burette graduée** : la solution titrante, de concentration connue.
- Dans le **bécher** (ou l'erlenmeyer) : un volume précis de solution titrée, prélevé à la **pipette jaugée**.
- Un agitateur magnétique homogénéise le mélange.

On verse peu à peu la solution titrante et on relève le volume versé.

## 2. L'équivalence

Au début, le réactif titrant versé est entièrement consommé : c'est lui le réactif limitant. Après un certain volume versé, c'est le réactif titré qui a disparu.

L'**équivalence** est l'instant où les deux réactifs ont été introduits dans les **proportions stœchiométriques** de la réaction support. À l'équivalence, les deux réactifs sont entièrement consommés. Le volume de solution titrante versé à ce moment est le **volume équivalent** $V_E$.

Pour une réaction support $a\,\mathrm{A} + b\,\mathrm{B} \rightarrow \dots$ où A est le réactif titré et B le réactif titrant :

$$\frac{n(\mathrm{A})_{\text{initial}}}{a} = \frac{n(\mathrm{B})_{\text{versé à l'équivalence}}}{b}$$

soit, avec les concentrations :

$$\frac{c_A \times V_A}{a} = \frac{c_B \times V_E}{b}$$

## 3. Repérer l'équivalence

### Par un changement de couleur

- **Un réactif est coloré.** Exemple : l'ion permanganate $\mathrm{MnO_4^-}$ est violet, les autres espèces sont presque incolores. Avant l'équivalence, chaque goutte versée se décolore. À l'équivalence, la première goutte en excès n'est plus consommée : une teinte rose violacé **persiste**.
- **On ajoute un indicateur coloré.** Lors d'un titrage acide-base, quelques gouttes d'un indicateur (comme le bleu de bromothymol) changent de couleur au moment de l'équivalence.

### Par pH-métrie

Pour un titrage acide-base, on mesure le pH après chaque ajout et on trace la courbe $\mathrm{pH} = f(V)$. La courbe présente un **saut de pH** brutal : l'équivalence se situe au milieu de ce saut. Pour lire $V_E$ :

- **méthode des tangentes** : on trace deux tangentes parallèles de part et d'autre du saut, puis la droite parallèle située à égale distance des deux. Elle coupe la courbe au point d'équivalence ;
- **méthode de la dérivée** : la courbe $\dfrac{d\mathrm{pH}}{dV}$ passe par un maximum (un pic) pour $V = V_E$.

## 4. Méthode pour exploiter un titrage

1. Écris l'équation de la réaction support.
2. Écris la relation à l'équivalence avec les nombres stœchiométriques.
3. Isole la grandeur cherchée.
4. Calcule (les volumes peuvent rester en mL s'ils apparaissent en rapport) et donne l'unité.
5. Si la solution a été diluée avant le titrage, multiplie par le facteur de dilution.

### Exemple 1 : titrage acide-base d'un vinaigre dilué

On titre $V_A = 10{,}0$ mL d'une solution d'acide éthanoïque par une solution d'hydroxyde de sodium (soude) de concentration $c_B = 0{,}100$ mol/L. Le saut de pH donne $V_E = 13{,}2$ mL.

- Réaction support : $\mathrm{CH_3COOH + HO^- \rightarrow CH_3COO^- + H_2O}$
- Les nombres stœchiométriques valent 1 : $n(\mathrm{CH_3COOH}) = n(\mathrm{HO^-})_E$, soit $c_A V_A = c_B V_E$.
- $c_A = \dfrac{c_B \times V_E}{V_A} = \dfrac{0{,}100 \times 13{,}2}{10{,}0} = 0{,}132$ mol/L.

### Exemple 2 : titrage d'oxydoréduction des ions fer(II)

On titre $V_1 = 20{,}0$ mL d'une solution d'ions $\mathrm{Fe^{2+}}$, acidifiée, par une solution de permanganate de potassium de concentration $c_2 = 2{,}00 \times 10^{-2}$ mol/L. La teinte rose persiste pour $V_E = 12{,}5$ mL.

- Réaction support :

$$\mathrm{MnO_4^- + 5\,Fe^{2+} + 8\,H^+ \rightarrow Mn^{2+} + 5\,Fe^{3+} + 4\,H_2O}$$

- Relation à l'équivalence : $\dfrac{n(\mathrm{Fe^{2+}})}{5} = \dfrac{n(\mathrm{MnO_4^-})_E}{1}$, donc $c_1 V_1 = 5\,c_2 V_E$.
- Quantité de permanganate versée : $n(\mathrm{MnO_4^-})_E = 2{,}00 \times 10^{-2} \times 12{,}5 \times 10^{-3} = 2{,}50 \times 10^{-4}$ mol.
- Quantité d'ions fer(II) : $n(\mathrm{Fe^{2+}}) = 5 \times 2{,}50 \times 10^{-4} = 1{,}25 \times 10^{-3}$ mol.
- Concentration : $c_1 = \dfrac{1{,}25 \times 10^{-3}}{20{,}0 \times 10^{-3}} = 6{,}25 \times 10^{-2}$ mol/L.

## 5. Avant, à et après l'équivalence

| Moment | Réactif limitant | Dans le bécher |
|---|---|---|
| $V < V_E$ | le réactif titrant | il reste du réactif titré |
| $V = V_E$ | les deux (proportions stœchiométriques) | ni titrant ni titré |
| $V > V_E$ | le réactif titré (épuisé) | le réactif titrant s'accumule |

Ce tableau explique le changement de couleur : après l'équivalence, le réactif titrant coloré n'est plus consommé.

## 6. Conseils pratiques

- **Diluer avant de titrer.** Une solution commerciale trop concentrée demanderait un volume équivalent énorme. On la dilue d'abord (10 ou 100 fois), on titre la solution diluée, puis on remonte à la solution commerciale : $c_0 = F \times c_{\text{diluée}}$.
- **Deux titrages.** Un premier titrage rapide, en versant millilitre par millilitre, donne un encadrement de $V_E$. Un second, goutte à goutte près de l'équivalence, donne une valeur précise.
- **Ajouter de l'eau dans le bécher** pour immerger la sonde ne change pas $V_E$ : la quantité de matière de réactif titré reste la même.
- **Contrôle du résultat.** Un volume équivalent se lit au dixième de millilitre : garde trois chiffres significatifs au plus dans la concentration calculée.
`,
    keyPoints: [
      "La solution titrante (concentration connue) est dans la burette ; la solution titrée est prélevée à la pipette jaugée.",
      "La réaction support d'un titrage est totale, rapide et unique.",
      "À l'équivalence, les réactifs ont été introduits dans les proportions stœchiométriques.",
      String.raw`Pour $a\,\mathrm{A} + b\,\mathrm{B}$ : $\dfrac{c_A V_A}{a} = \dfrac{c_B V_E}{b}$.`,
      "Repérage : persistance ou changement de couleur, ou saut de pH (tangentes, pic de la dérivée).",
      "Si la solution a été diluée, on multiplie la concentration trouvée par le facteur de dilution.",
    ],
    pitfalls: [
      String.raw`Écrire $c_A V_A = c_B V_E$ sans regarder les nombres stœchiométriques de la réaction support.`,
      "Placer le coefficient du mauvais côté : avec 5 Fe²⁺ pour 1 MnO₄⁻, on a n(Fe²⁺) = 5 n(MnO₄⁻), pas l'inverse.",
      "Dire qu'à l'équivalence les quantités sont égales : elles sont en proportions stœchiométriques.",
      "Oublier le facteur de dilution pour revenir à la solution commerciale.",
    ],
    sources: [
      { label: "Titrages colorimétriques (cours de Première)", site: "coursphychi.github.io", url: `${CP}/1spe/titrage/` },
      { label: "Titrage (cours de Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-1C-titrage.pdf` },
      { label: "Analyse chimique : titrages (cours de Terminale)", site: "labolycee.org", url: `${LL}analyse-chimique-titrages` },
      { label: "Titrages (cours de Terminale)", site: "coursphychi.github.io", url: `${CP}/tspe/titrages/` },
    ],
    quiz: [
      {
        q: "Lors d'un titrage, la solution titrante se trouve :",
        choices: ["dans le bécher", "dans la pipette jaugée", "dans la burette graduée", "dans la fiole jaugée"],
        answer: 2,
        explain: "La solution titrante, de concentration connue, est versée progressivement avec la burette graduée.",
      },
      {
        q: "La réaction support d'un titrage doit être :",
        choices: ["lente et limitée", "totale, rapide et unique", "totale mais lente", "réversible"],
        answer: 1,
        explain: "Elle doit consommer entièrement le réactif limitant, rapidement, et le réactif titrant ne doit réagir qu'avec l'espèce dosée.",
      },
      {
        q: "À l'équivalence d'un titrage :",
        choices: [
          "les réactifs ont été introduits dans les proportions stœchiométriques",
          "le pH vaut toujours 7",
          "les volumes de solution titrante et titrée sont égaux",
          "la solution titrante est épuisée dans la burette",
        ],
        answer: 0,
        explain: "C'est la définition de l'équivalence. Les volumes ou les quantités ne sont pas forcément égaux, et le pH à l'équivalence dépend des espèces.",
      },
      {
        q: String.raw`On titre 20,0 mL d'acide chlorhydrique par de la soude à 0,10 mol/L ($\mathrm{H_3O^+ + HO^- \rightarrow 2\,H_2O}$). On trouve $V_E = 15{,}0$ mL. La concentration de l'acide est :`,
        choices: ["0,133 mol/L", "0,15 mol/L", "0,0375 mol/L", "0,075 mol/L"],
        answer: 3,
        explain: String.raw`$c_A = c_B V_E / V_A = 0{,}10 \times 15{,}0 / 20{,}0 = 0{,}075$ mol/L. Le résultat 0,133 correspond au rapport des volumes inversé.`,
      },
      {
        q: "On titre une solution incolore par une solution violette de permanganate de potassium. L'équivalence est repérée par :",
        choices: [
          "la disparition définitive de la couleur violette dans la burette",
          "la persistance d'une teinte rose dans le bécher",
          "l'apparition d'un précipité",
          "un dégagement gazeux",
        ],
        answer: 1,
        explain: "Avant l'équivalence, le permanganate versé est consommé et se décolore. À la première goutte en excès, sa couleur persiste dans le bécher.",
      },
      {
        q: String.raw`Pour la réaction $\mathrm{MnO_4^- + 5\,Fe^{2+} + 8\,H^+ \rightarrow Mn^{2+} + 5\,Fe^{3+} + 4\,H_2O}$, la relation à l'équivalence est :`,
        choices: [
          String.raw`$n(\mathrm{Fe^{2+}}) = n(\mathrm{MnO_4^-})_E$`,
          String.raw`$5\,n(\mathrm{Fe^{2+}}) = n(\mathrm{MnO_4^-})_E$`,
          String.raw`$n(\mathrm{Fe^{2+}}) = 5\,n(\mathrm{MnO_4^-})_E$`,
          String.raw`$n(\mathrm{Fe^{2+}}) = 8\,n(\mathrm{MnO_4^-})_E$`,
        ],
        answer: 2,
        explain: "Un ion permanganate réagit avec 5 ions fer(II) : il faut 5 fois plus d'ions fer(II) que d'ions permanganate.",
      },
      {
        q: "Sur une courbe de titrage pH-métrique, le volume équivalent se repère :",
        choices: [
          "au milieu du saut de pH, par la méthode des tangentes",
          "là où le pH vaut exactement 7",
          "au début de la courbe",
          "là où la courbe devient horizontale à la fin",
        ],
        answer: 0,
        explain: "L'équivalence correspond au saut de pH ; on la localise avec les tangentes parallèles ou avec le maximum de la dérivée.",
      },
      {
        type: "input",
        q: String.raw`On titre 10,0 mL d'une solution de diiode par une solution de thiosulfate à $1{,}00 \times 10^{-2}$ mol/L selon $\mathrm{I_2 + 2\,S_2O_3^{2-} \rightarrow 2\,I^- + S_4O_6^{2-}}$. On trouve $V_E = 16{,}0$ mL. Quelle est la concentration du diiode, en mmol/L ?`,
        answer: 8,
        tolerance: 0.1,
        unit: "mmol/L",
        explain: String.raw`$n(\mathrm{S_2O_3^{2-}}) = 1{,}00 \times 10^{-2} \times 16{,}0 \times 10^{-3} = 1{,}60 \times 10^{-4}$ mol ; $n(\mathrm{I_2})$ en vaut la moitié, $8{,}0 \times 10^{-5}$ mol, dans 10,0 mL : $8{,}0 \times 10^{-3}$ mol/L, soit 8,0 mmol/L.`,
      },
    ],
    flashcards: [
      { q: "Définition de l'équivalence d'un titrage ?", a: "État du système où le réactif titrant et le réactif titré ont été introduits dans les proportions stœchiométriques de la réaction support ; ils sont tous deux entièrement consommés." },
      { q: String.raw`Relation à l'équivalence pour $a\,\mathrm{A} + b\,\mathrm{B} \rightarrow \dots$ ?`, a: String.raw`$\dfrac{n(\mathrm{A})}{a} = \dfrac{n(\mathrm{B})_E}{b}$, soit $\dfrac{c_A V_A}{a} = \dfrac{c_B V_E}{b}$.` },
      { q: "Quelles sont les trois qualités d'une réaction support de titrage ?", a: "Totale, rapide, unique." },
      { q: "Comment repère-t-on l'équivalence lors d'un titrage par le permanganate ?", a: "Par la persistance de la teinte rose violacé de l'ion permanganate dans le bécher." },
      { q: "Comment lit-on le volume équivalent sur une courbe pH = f(V) ?", a: "Par la méthode des tangentes parallèles au niveau du saut de pH, ou à l'abscisse du maximum de la dérivée dpH/dV." },
    ],
    exercises: [
      {
        title: "Titrage d'un déboucheur à base de soude",
        statement: String.raw`Un déboucheur liquide contient de l'hydroxyde de sodium (soude). On dilue 100 fois la solution commerciale. On prélève $V_B = 10{,}0$ mL de la solution diluée et on la titre par de l'acide chlorhydrique de concentration $c_A = 0{,}100$ mol/L, en suivant le pH. La courbe présente un saut de pH pour $V_E = 6{,}1$ mL.

Donnée : $M(\mathrm{NaOH}) = 40{,}0$ g/mol.

1. Fais la liste de la verrerie nécessaire pour le prélèvement et le titrage. Où place-t-on chaque solution ?
2. Écris l'équation de la réaction support du titrage.
3. Comment détermine-t-on $V_E$ sur la courbe ?
4. Calcule la concentration $c_B$ en ions hydroxyde de la solution diluée.
5. Déduis-en la concentration $c_0$ de la solution commerciale, puis sa concentration en masse en hydroxyde de sodium.`,
        solution: String.raw`**1.** On prélève 10,0 mL de solution diluée avec une pipette jaugée de 10,0 mL et on les place dans un bécher, avec un barreau aimanté, sur un agitateur magnétique. L'acide chlorhydrique (solution titrante) est dans la burette graduée. La sonde du pH-mètre plonge dans le bécher.

**2.** $\mathrm{H_3O^+ + HO^- \rightarrow 2\,H_2O}$

**3.** On trace deux tangentes parallèles à la courbe de part et d'autre du saut de pH, puis la parallèle équidistante des deux : elle coupe la courbe au point d'équivalence, dont l'abscisse est $V_E$. On peut aussi utiliser le maximum de la courbe dérivée.

**4.** À l'équivalence, les réactifs sont en proportions stœchiométriques (1 pour 1) :

$$n(\mathrm{HO^-}) = n(\mathrm{H_3O^+})_E \quad \text{soit} \quad c_B V_B = c_A V_E$$

$$c_B = \frac{c_A V_E}{V_B} = \frac{0{,}100 \times 6{,}1}{10{,}0} = 6{,}1 \times 10^{-2}\ \mathrm{mol/L}$$

**5.** La solution commerciale est 100 fois plus concentrée :

$c_0 = 100 \times c_B = 6{,}1$ mol/L.

Concentration en masse : $c_m = c_0 \times M = 6{,}1 \times 40{,}0 = 244$ g/L, soit environ $2{,}4 \times 10^{2}$ g/L.`,
      },
      {
        title: "Titrage du diiode d'un antiseptique",
        statement: String.raw`Un antiseptique contient du diiode $\mathrm{I_2}$, qui colore la solution en brun. On dilue 10 fois la solution commerciale. On titre $V_1 = 10{,}0$ mL de la solution diluée par une solution de thiosulfate de sodium contenant les ions $\mathrm{S_2O_3^{2-}}$ à la concentration $c_2 = 5{,}00 \times 10^{-3}$ mol/L. L'équivalence est obtenue pour $V_E = 15{,}2$ mL.

Couples : $\mathrm{I_2/I^-}$ et $\mathrm{S_4O_6^{2-}/S_2O_3^{2-}}$. Seul le diiode est coloré.

1. Écris les deux demi-équations, puis l'équation de la réaction support.
2. Comment repère-t-on l'équivalence ?
3. Écris la relation à l'équivalence.
4. Calcule la concentration $c_1$ du diiode dans la solution diluée, puis $c_0$ dans la solution commerciale.`,
        solution: String.raw`**1.** $\mathrm{I_2 + 2\,e^- = 2\,I^-}$

$\mathrm{2\,S_2O_3^{2-} = S_4O_6^{2-} + 2\,e^-}$

Les deux demi-équations échangent 2 électrons :

$$\mathrm{I_2 + 2\,S_2O_3^{2-} \rightarrow 2\,I^- + S_4O_6^{2-}}$$

Charges : $-4$ à gauche, $-2 - 2 = -4$ à droite.

**2.** Le diiode est la seule espèce colorée et il se trouve dans le bécher. Tant qu'il en reste, la solution est colorée (brun puis jaune pâle). À l'équivalence, tout le diiode a disparu : la solution devient **incolore**.

**3.** $\dfrac{n(\mathrm{I_2})}{1} = \dfrac{n(\mathrm{S_2O_3^{2-}})_E}{2}$, soit $c_1 V_1 = \dfrac{c_2 V_E}{2}$.

**4.** $n(\mathrm{S_2O_3^{2-}})_E = c_2 V_E = 5{,}00 \times 10^{-3} \times 15{,}2 \times 10^{-3} = 7{,}60 \times 10^{-5}$ mol.

$n(\mathrm{I_2}) = \dfrac{7{,}60 \times 10^{-5}}{2} = 3{,}80 \times 10^{-5}$ mol.

$c_1 = \dfrac{3{,}80 \times 10^{-5}}{10{,}0 \times 10^{-3}} = 3{,}80 \times 10^{-3}$ mol/L.

La solution commerciale est 10 fois plus concentrée : $c_0 = 10 \times c_1 = 3{,}80 \times 10^{-2}$ mol/L.`,
      },
    ],
  },

  {
    id: "equilibre-chimique",
    part: "Niveau 2",
    title: "Équilibre chimique",
    summary: "Relier pH et concentration en ions oxonium, calculer un taux d'avancement et prévoir le sens d'évolution avec le quotient de réaction.",
    minutes: 45,
    objectives: [
      "Passer du pH à la concentration en ions oxonium et inversement",
      "Calculer l'avancement final et le taux d'avancement d'une transformation",
      "Écrire un quotient de réaction et le comparer à la constante d'équilibre",
      "Prévoir le sens d'évolution spontanée et l'effet d'une perturbation",
    ],
    lesson: String.raw`## 1. Le pH et les ions oxonium

L'acidité d'une solution aqueuse est due aux ions **oxonium** $\mathrm{H_3O^+}$. Le **pH** mesure leur concentration :

$$\mathrm{pH} = -\log\left(\frac{[\mathrm{H_3O^+}]}{c^\circ}\right) \qquad \text{et} \qquad [\mathrm{H_3O^+}] = c^\circ \times 10^{-\mathrm{pH}}$$

avec $c^\circ = 1$ mol/L (concentration standard, qui sert seulement à supprimer l'unité). En pratique : $\mathrm{pH} = -\log[\mathrm{H_3O^+}]$ avec la concentration exprimée en mol/L.

- Plus la solution est acide, plus $[\mathrm{H_3O^+}]$ est grande et plus le pH est **petit**.
- Quand le pH augmente de 1, $[\mathrm{H_3O^+}]$ est divisée par 10.

Exemples : $[\mathrm{H_3O^+}] = 1{,}0 \times 10^{-3}$ mol/L donne $\mathrm{pH} = 3{,}0$ ; un pH de 2,5 donne $[\mathrm{H_3O^+}] = 10^{-2{,}5} = 3{,}2 \times 10^{-3}$ mol/L.

## 2. Des transformations non totales

Jusqu'ici, la réaction s'arrêtait quand le réactif limitant avait disparu : $x_{final} = x_{max}$. Ce n'est pas toujours le cas. Beaucoup de transformations s'arrêtent alors qu'il reste **tous les réactifs** : elles sont **limitées**.

L'explication : la réaction se fait dans les deux sens. Les produits réagissent entre eux pour redonner les réactifs. À l'état final, les deux réactions inverses se compensent exactement : les quantités ne changent plus. C'est un **état d'équilibre chimique** (équilibre dynamique). On écrit l'équation avec une double flèche $\rightleftharpoons$.

### Le taux d'avancement final

$$\tau = \frac{x_f}{x_{max}}$$

- $x_f$ : avancement final réellement atteint (mesuré) ;
- $x_{max}$ : avancement si la transformation était totale (calculé avec le réactif limitant).

$\tau$ est compris entre 0 et 1 (ou 0 % et 100 %). Si $\tau = 1$, la transformation est totale. Si $\tau < 1$, elle est limitée.

### Exemple 1 : l'acide éthanoïque dans l'eau

Une solution d'acide éthanoïque de concentration apportée $c = 1{,}0 \times 10^{-2}$ mol/L a un pH de 3,4. La transformation est-elle totale ?

Équation : $\mathrm{CH_3COOH + H_2O \rightleftharpoons CH_3COO^- + H_3O^+}$

On raisonne sur un volume $V$ de solution.

| État | Avancement | $\mathrm{CH_3COOH}$ | $+\ \mathrm{H_2O}$ | $\rightleftharpoons\ \mathrm{CH_3COO^-}$ | $+\ \mathrm{H_3O^+}$ |
|---|---|---|---|---|---|
| Initial | $0$ | $cV$ | excès | $0$ | $0$ |
| Final | $x_f$ | $cV - x_f$ | excès | $x_f$ | $x_f$ |

- Avancement maximal : $cV - x_{max} = 0$, donc $x_{max} = cV$.
- Avancement final : $n(\mathrm{H_3O^+})_f = x_f$, donc $x_f = [\mathrm{H_3O^+}]_f \times V$.
- Taux : $\tau = \dfrac{[\mathrm{H_3O^+}]_f \times V}{c \times V} = \dfrac{[\mathrm{H_3O^+}]_f}{c}$.

Calcul : $[\mathrm{H_3O^+}]_f = 10^{-3{,}4} = 4{,}0 \times 10^{-4}$ mol/L, donc

$$\tau = \frac{4{,}0 \times 10^{-4}}{1{,}0 \times 10^{-2}} = 0{,}040 = 4{,}0\ \%$$

La transformation est très limitée : seulement 4 % des molécules d'acide ont réagi.

## 3. Le quotient de réaction

Pour une réaction en solution aqueuse $a\,\mathrm{A} + b\,\mathrm{B} \rightleftharpoons c\,\mathrm{C} + d\,\mathrm{D}$, le **quotient de réaction** est :

$$Q_r = \frac{[\mathrm{C}]^c \times [\mathrm{D}]^d}{[\mathrm{A}]^a \times [\mathrm{B}]^b}$$

Règles d'écriture :

- les produits au numérateur, les réactifs au dénominateur ;
- chaque concentration (en mol/L) est élevée à la puissance de son nombre stœchiométrique ;
- le **solvant** (l'eau) et les **solides** n'apparaissent pas ;
- $Q_r$ n'a pas d'unité.

$Q_r$ se calcule dans n'importe quel état du système et change au cours de la transformation.

## 4. La constante d'équilibre

À l'équilibre, le quotient de réaction prend une valeur particulière, la **constante d'équilibre** $K$ :

$$Q_{r,\text{éq}} = K$$

$K$ est associée à l'équation de la réaction. Elle **ne dépend que de la température** : elle ne dépend pas des quantités introduites au départ.

## 5. Le critère d'évolution spontanée

On calcule $Q_{r,i}$ à l'état initial et on le compare à $K$. Le système évolue pour que $Q_r$ rejoigne $K$.

| Comparaison | Évolution |
|---|---|
| $Q_{r,i} < K$ | sens **direct** (formation des produits), $Q_r$ augmente |
| $Q_{r,i} > K$ | sens **inverse** (formation des réactifs), $Q_r$ diminue |
| $Q_{r,i} = K$ | le système est déjà à l'équilibre, pas d'évolution |

### Exemple 2 : prévoir un sens d'évolution

On considère la réaction $\mathrm{CH_3COOH + HCOO^- \rightleftharpoons CH_3COO^- + HCOOH}$, de constante $K = 0{,}10$ à 25 °C. On prépare un mélange où les quatre espèces sont toutes à la concentration 0,10 mol/L.

$$Q_{r,i} = \frac{[\mathrm{CH_3COO^-}]_i \times [\mathrm{HCOOH}]_i}{[\mathrm{CH_3COOH}]_i \times [\mathrm{HCOO^-}]_i} = \frac{0{,}10 \times 0{,}10}{0{,}10 \times 0{,}10} = 1{,}0$$

$Q_{r,i} = 1{,}0 > K = 0{,}10$ : le système évolue dans le **sens inverse**. Il se forme de l'acide éthanoïque et des ions méthanoate jusqu'à ce que $Q_r$ soit descendu à 0,10.

## 6. Déplacer un équilibre

Un système est à l'équilibre : $Q_r = K$. Si on le perturbe sans changer la température, $K$ ne change pas mais $Q_r$ est modifié. Le système évolue alors de nouveau.

- **Ajouter un réactif** : le dénominateur augmente, $Q_r$ devient inférieur à $K$. Évolution dans le sens direct : on forme davantage de produits.
- **Retirer un produit** au fur et à mesure : le numérateur diminue, $Q_r < K$. Évolution dans le sens direct.
- **Ajouter un produit** : $Q_r > K$, évolution dans le sens inverse.

Idée à retenir : le système réagit dans le sens qui consomme ce qu'on a ajouté ou qui reforme ce qu'on a retiré. C'est ainsi qu'on améliore le rendement d'une synthèse limitée.
`,
    keyPoints: [
      String.raw`$\mathrm{pH} = -\log[\mathrm{H_3O^+}]$ et $[\mathrm{H_3O^+}] = 10^{-\mathrm{pH}}$ mol/L.`,
      String.raw`Taux d'avancement final : $\tau = x_f / x_{max}$ ; $\tau = 1$ transformation totale, $\tau < 1$ transformation limitée.`,
      "Un équilibre chimique est dynamique : les deux réactions inverses se compensent, réactifs et produits coexistent.",
      String.raw`$Q_r$ : produits sur réactifs, concentrations à la puissance des nombres stœchiométriques, sans le solvant ni les solides.`,
      String.raw`$K = Q_{r,\text{éq}}$ ne dépend que de la température.`,
      String.raw`$Q_r < K$ : sens direct ; $Q_r > K$ : sens inverse ; $Q_r = K$ : équilibre.`,
    ],
    pitfalls: [
      "Croire qu'un pH plus grand signifie une solution plus acide : c'est l'inverse.",
      "Faire figurer l'eau solvant ou un solide dans le quotient de réaction.",
      "Confondre x_f (mesuré, état réel) et x_max (calculé, si la réaction était totale).",
      "Penser que K change quand on ajoute un réactif : seul Q_r est modifié.",
    ],
    sources: [
      { label: "Transformations acide-base et pH (cours de Terminale)", site: "labolycee.org", url: `${LL}transformations-acide-base` },
      { label: "Acides, bases et pH (cours de Terminale)", site: "coursphychi.github.io", url: `${CP}/tspe/acide/` },
      { label: "Constante d'équilibre et constante d'acidité (Terminale)", site: "coursphychi.github.io", url: `${CP}/tspe/ka/` },
      { label: "Solutions aqueuses (pour aller plus loin)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/chimie/solutaque/solutaque/index.html" },
    ],
    quiz: [
      {
        q: "Quelle relation définit le pH d'une solution aqueuse (concentration en mol/L) ?",
        choices: [
          String.raw`$\mathrm{pH} = \log[\mathrm{H_3O^+}]$`,
          String.raw`$\mathrm{pH} = -\log[\mathrm{H_3O^+}]$`,
          String.raw`$\mathrm{pH} = 10^{-[\mathrm{H_3O^+}]}$`,
          String.raw`$\mathrm{pH} = -\log[\mathrm{HO^-}]$`,
        ],
        answer: 1,
        explain: "Le pH est l'opposé du logarithme décimal de la concentration en ions oxonium exprimée en mol/L.",
      },
      {
        type: "input",
        q: "Une solution a un pH de 2,0. Quelle est sa concentration en ions oxonium, en mol/L ?",
        answer: 0.01,
        tolerance: 0.0005,
        unit: "mol/L",
        explain: String.raw`$[\mathrm{H_3O^+}] = 10^{-\mathrm{pH}} = 10^{-2{,}0} = 1{,}0 \times 10^{-2}$ mol/L.`,
      },
      {
        q: "Le pH d'une solution passe de 3 à 5. Sa concentration en ions oxonium a été :",
        choices: ["multipliée par 2", "divisée par 2", "multipliée par 100", "divisée par 100"],
        answer: 3,
        explain: String.raw`Chaque unité de pH en plus divise $[\mathrm{H_3O^+}]$ par 10 : de $10^{-3}$ à $10^{-5}$ mol/L, c'est une division par 100.`,
      },
      {
        q: "Une transformation a un taux d'avancement final égal à 1. Cela signifie que :",
        choices: [
          "la transformation est totale",
          "la transformation n'a pas eu lieu",
          "la transformation est limitée",
          "le système contient 1 mol de produit",
        ],
        answer: 0,
        explain: String.raw`$\tau = x_f / x_{max} = 1$ signifie $x_f = x_{max}$ : le réactif limitant a entièrement disparu.`,
      },
      {
        q: String.raw`Quel est le quotient de réaction de $\mathrm{CH_3COOH + H_2O \rightleftharpoons CH_3COO^- + H_3O^+}$ ?`,
        choices: [
          String.raw`$\dfrac{[\mathrm{CH_3COO^-}]\,[\mathrm{H_3O^+}]}{[\mathrm{CH_3COOH}]\,[\mathrm{H_2O}]}$`,
          String.raw`$\dfrac{[\mathrm{CH_3COOH}]}{[\mathrm{CH_3COO^-}]\,[\mathrm{H_3O^+}]}$`,
          String.raw`$\dfrac{[\mathrm{CH_3COO^-}]\,[\mathrm{H_3O^+}]}{[\mathrm{CH_3COOH}]}$`,
          String.raw`$\dfrac{[\mathrm{CH_3COO^-}] + [\mathrm{H_3O^+}]}{[\mathrm{CH_3COOH}]}$`,
        ],
        answer: 2,
        explain: "Produits au numérateur, réactifs au dénominateur, et l'eau solvant ne figure pas dans le quotient.",
      },
      {
        q: "La constante d'équilibre K d'une réaction dépend :",
        choices: [
          "des concentrations initiales",
          "uniquement de la température",
          "du volume de la solution",
          "de la présence d'un catalyseur",
        ],
        answer: 1,
        explain: "K est une caractéristique de la réaction à une température donnée ; elle ne dépend pas de la composition initiale.",
      },
      {
        q: String.raw`Pour un système, on calcule $Q_{r,i} = 2{,}0 \times 10^{-3}$ alors que $K = 5{,}0 \times 10^{-2}$. Le système :`,
        choices: [
          "évolue dans le sens inverse",
          "est à l'équilibre",
          "n'évolue pas car le quotient est trop petit",
          "évolue dans le sens direct",
        ],
        answer: 3,
        explain: String.raw`$Q_{r,i} < K$ : le quotient doit augmenter, donc des produits se forment. Le système évolue dans le sens direct.`,
      },
      {
        type: "input",
        q: String.raw`Une solution d'acide de concentration apportée $5{,}0 \times 10^{-2}$ mol/L contient à l'état final $[\mathrm{H_3O^+}] = 1{,}0 \times 10^{-3}$ mol/L. Quel est le taux d'avancement final, en pourcentage ?`,
        answer: 2,
        tolerance: 0.05,
        unit: "%",
        explain: String.raw`$\tau = [\mathrm{H_3O^+}]_f / c = 1{,}0 \times 10^{-3} / 5{,}0 \times 10^{-2} = 0{,}020$, soit 2,0 %.`,
      },
    ],
    flashcards: [
      { q: "Relations entre pH et concentration en ions oxonium ?", a: String.raw`$\mathrm{pH} = -\log[\mathrm{H_3O^+}]$ et $[\mathrm{H_3O^+}] = 10^{-\mathrm{pH}}$ (en mol/L).` },
      { q: "Définition du taux d'avancement final ?", a: String.raw`$\tau = \dfrac{x_f}{x_{max}}$, entre 0 et 1. Totale si $\tau = 1$, limitée si $\tau < 1$.` },
      { q: String.raw`Quotient de réaction de $a\,\mathrm{A} + b\,\mathrm{B} \rightleftharpoons c\,\mathrm{C} + d\,\mathrm{D}$ en solution ?`, a: String.raw`$Q_r = \dfrac{[\mathrm{C}]^c [\mathrm{D}]^d}{[\mathrm{A}]^a [\mathrm{B}]^b}$, sans le solvant ni les solides.` },
      { q: "Qu'est-ce que la constante d'équilibre K ?", a: "La valeur du quotient de réaction à l'équilibre. Elle ne dépend que de la température." },
      { q: "Énonce le critère d'évolution spontanée.", a: String.raw`Si $Q_r < K$ : sens direct. Si $Q_r > K$ : sens inverse. Si $Q_r = K$ : équilibre.` },
      { q: "Comment déplacer un équilibre dans le sens direct ?", a: "En ajoutant un réactif (excès) ou en retirant un produit au fur et à mesure : Q_r devient inférieur à K." },
    ],
    exercises: [
      {
        title: "L'acide benzoïque dans l'eau",
        statement: String.raw`L'acide benzoïque $\mathrm{C_6H_5COOH}$ est un conservateur alimentaire. Une solution aqueuse d'acide benzoïque de concentration apportée $c = 5{,}0 \times 10^{-3}$ mol/L a un pH égal à 3,3 à 25 °C.

1. Écris l'équation de la réaction de l'acide benzoïque avec l'eau.
2. Calcule la concentration en ions oxonium à l'état final.
3. À l'aide d'un tableau d'avancement pour un volume $V$ de solution, exprime le taux d'avancement final $\tau$ en fonction de $[\mathrm{H_3O^+}]_f$ et de $c$, puis calcule-le. Conclus.
4. Donne les concentrations finales des trois espèces $\mathrm{C_6H_5COO^-}$, $\mathrm{H_3O^+}$ et $\mathrm{C_6H_5COOH}$.
5. Écris l'expression du quotient de réaction et calcule la constante d'équilibre $K$ de cette réaction.`,
        solution: String.raw`**1.** $\mathrm{C_6H_5COOH + H_2O \rightleftharpoons C_6H_5COO^- + H_3O^+}$

**2.** $[\mathrm{H_3O^+}]_f = 10^{-\mathrm{pH}} = 10^{-3{,}3} = 5{,}0 \times 10^{-4}$ mol/L.

**3.**

| État | Avancement | $\mathrm{C_6H_5COOH}$ | $+\ \mathrm{H_2O}$ | $\rightleftharpoons\ \mathrm{C_6H_5COO^-}$ | $+\ \mathrm{H_3O^+}$ |
|---|---|---|---|---|---|
| Initial | $0$ | $cV$ | excès | $0$ | $0$ |
| Final | $x_f$ | $cV - x_f$ | excès | $x_f$ | $x_f$ |

$x_{max} = cV$ (si tout l'acide réagissait) et $x_f = [\mathrm{H_3O^+}]_f \times V$.

$$\tau = \frac{x_f}{x_{max}} = \frac{[\mathrm{H_3O^+}]_f}{c} = \frac{5{,}0 \times 10^{-4}}{5{,}0 \times 10^{-3}} = 0{,}10$$

$\tau = 10\ \%$, inférieur à 1 : la transformation est limitée. Elle conduit à un état d'équilibre.

**4.** D'après le tableau :

- $[\mathrm{C_6H_5COO^-}]_f = [\mathrm{H_3O^+}]_f = 5{,}0 \times 10^{-4}$ mol/L ;
- $[\mathrm{C_6H_5COOH}]_f = c - [\mathrm{H_3O^+}]_f = 5{,}0 \times 10^{-3} - 5{,}0 \times 10^{-4} = 4{,}5 \times 10^{-3}$ mol/L.

**5.** L'eau est le solvant, elle ne figure pas dans le quotient :

$$Q_r = \frac{[\mathrm{C_6H_5COO^-}] \times [\mathrm{H_3O^+}]}{[\mathrm{C_6H_5COOH}]}$$

À l'équilibre :

$$K = \frac{(5{,}0 \times 10^{-4})^2}{4{,}5 \times 10^{-3}} = 5{,}6 \times 10^{-5}$$`,
      },
      {
        title: "Sens d'évolution d'un système argent / fer",
        statement: String.raw`On étudie la réaction d'équation

$$\mathrm{Ag^+(aq) + Fe^{2+}(aq) \rightleftharpoons Ag(s) + Fe^{3+}(aq)}$$

dont la constante d'équilibre vaut $K = 3{,}2$ à 25 °C.

1. Écris l'expression du quotient de réaction $Q_r$.
2. **Mélange 1.** On prépare une solution où $[\mathrm{Ag^+}]_i = 0{,}10$ mol/L, $[\mathrm{Fe^{2+}}]_i = 0{,}10$ mol/L et $[\mathrm{Fe^{3+}}]_i = 0{,}010$ mol/L, en présence d'argent solide. Calcule $Q_{r,i}$ et prévois le sens d'évolution.
3. **Mélange 2.** Même question avec $[\mathrm{Ag^+}]_i = 0{,}010$ mol/L, $[\mathrm{Fe^{2+}}]_i = 0{,}10$ mol/L et $[\mathrm{Fe^{3+}}]_i = 0{,}10$ mol/L, en présence d'argent solide.
4. Le mélange 1 a atteint l'équilibre. On ajoute alors des ions $\mathrm{Fe^{2+}}$ sans changer la température. Que se passe-t-il ?`,
        solution: String.raw`**1.** L'argent est un solide : il ne figure pas dans le quotient.

$$Q_r = \frac{[\mathrm{Fe^{3+}}]}{[\mathrm{Ag^+}] \times [\mathrm{Fe^{2+}}]}$$

**2.** $Q_{r,i} = \dfrac{0{,}010}{0{,}10 \times 0{,}10} = 1{,}0$.

$Q_{r,i} = 1{,}0 < K = 3{,}2$ : le système évolue dans le **sens direct**. Il se forme de l'argent solide et des ions $\mathrm{Fe^{3+}}$, jusqu'à ce que $Q_r = 3{,}2$.

**3.** $Q_{r,i} = \dfrac{0{,}10}{0{,}010 \times 0{,}10} = 1{,}0 \times 10^{2}$.

$Q_{r,i} = 100 > K = 3{,}2$ : le système évolue dans le **sens inverse**. De l'argent solide est consommé, il se forme des ions $\mathrm{Ag^+}$ et $\mathrm{Fe^{2+}}$.

**4.** À l'équilibre, $Q_r = K$. L'ajout d'ions $\mathrm{Fe^{2+}}$ augmente le dénominateur : $Q_r$ devient inférieur à $K$, qui n'a pas changé (température constante). Le système évolue donc dans le sens direct : l'équilibre est déplacé vers la formation d'argent et d'ions $\mathrm{Fe^{3+}}$, ce qui consomme une partie des ions $\mathrm{Fe^{2+}}$ ajoutés.`,
      },
    ],
  },

  {
    id: "reactions-acido-basiques",
    part: "Niveau 2",
    title: "Réactions acido-basiques : Ke, Ka et pKa",
    summary: "Utiliser le produit ionique de l'eau, la constante d'acidité et les domaines de prédominance, et distinguer acides forts et faibles.",
    minutes: 45,
    objectives: [
      "Utiliser le produit ionique de l'eau pour relier les concentrations des ions oxonium et hydroxyde",
      "Dire si une solution est acide, neutre ou basique",
      "Écrire et utiliser la constante d'acidité Ka et le pKa d'un couple",
      "Tracer et exploiter un diagramme de prédominance",
      "Distinguer un acide fort d'un acide faible et calculer le pH d'une solution d'acide fort ou de base forte",
    ],
    lesson: String.raw`## 1. L'autoprotolyse de l'eau

L'eau est un ampholyte : une molécule d'eau peut céder un $\mathrm{H^+}$ à une autre. C'est l'**autoprotolyse de l'eau** :

$$\mathrm{2\,H_2O \rightleftharpoons H_3O^+ + HO^-}$$

Cette réaction est très limitée, mais elle a lieu dans toute solution aqueuse. Sa constante d'équilibre s'appelle le **produit ionique de l'eau** :

$$K_e = [\mathrm{H_3O^+}] \times [\mathrm{HO^-}]$$

À 25 °C, $K_e = 1{,}0 \times 10^{-14}$, soit $\mathrm{p}K_e = -\log K_e = 14$. Cette relation est vraie dans **toutes** les solutions aqueuses, acides comme basiques. Elle permet de calculer une concentration à partir de l'autre :

$$[\mathrm{HO^-}] = \frac{K_e}{[\mathrm{H_3O^+}]}$$

### Solutions acides, neutres, basiques (à 25 °C)

| Solution | Comparaison | pH |
|---|---|---|
| Acide | $[\mathrm{H_3O^+}] > [\mathrm{HO^-}]$ | $\mathrm{pH} < 7$ |
| Neutre | $[\mathrm{H_3O^+}] = [\mathrm{HO^-}] = 1{,}0 \times 10^{-7}$ mol/L | $\mathrm{pH} = 7$ |
| Basique | $[\mathrm{H_3O^+}] < [\mathrm{HO^-}]$ | $\mathrm{pH} > 7$ |

### Exemple 1 : une solution basique

Une eau de Javel diluée a un pH de 11,0. Alors $[\mathrm{H_3O^+}] = 10^{-11{,}0} = 1{,}0 \times 10^{-11}$ mol/L et

$$[\mathrm{HO^-}] = \frac{1{,}0 \times 10^{-14}}{1{,}0 \times 10^{-11}} = 1{,}0 \times 10^{-3}\ \mathrm{mol/L}$$

Les ions hydroxyde sont bien majoritaires : la solution est basique.

## 2. La constante d'acidité

Pour un couple $\mathrm{AH/A^-}$, on considère la réaction de l'acide avec l'eau :

$$\mathrm{AH + H_2O \rightleftharpoons A^- + H_3O^+}$$

Sa constante d'équilibre est la **constante d'acidité** $K_a$ du couple :

$$K_a = \frac{[\mathrm{A^-}]_{\text{éq}} \times [\mathrm{H_3O^+}]_{\text{éq}}}{[\mathrm{AH}]_{\text{éq}}}$$

On utilise aussi $\mathrm{p}K_a = -\log K_a$, soit $K_a = 10^{-\mathrm{p}K_a}$.

$K_a$ ne dépend que de la température. Plus $K_a$ est **grande** (donc plus le $\mathrm{p}K_a$ est **petit**), plus l'acide cède facilement son $\mathrm{H^+}$ à l'eau.

En prenant le logarithme de l'expression de $K_a$, on obtient une relation très utile :

$$\mathrm{pH} = \mathrm{p}K_a + \log\left(\frac{[\mathrm{A^-}]}{[\mathrm{AH}]}\right)$$

## 3. Les domaines de prédominance

Une espèce **prédomine** sur l'autre si sa concentration est la plus grande. La relation précédente donne directement :

- si $\mathrm{pH} < \mathrm{p}K_a$ : $[\mathrm{AH}] > [\mathrm{A^-}]$, l'**acide** prédomine ;
- si $\mathrm{pH} = \mathrm{p}K_a$ : $[\mathrm{AH}] = [\mathrm{A^-}]$ ;
- si $\mathrm{pH} > \mathrm{p}K_a$ : $[\mathrm{A^-}] > [\mathrm{AH}]$, la **base** prédomine.

On le résume sur un axe gradué en pH, le **diagramme de prédominance** :

| $\mathrm{pH} < \mathrm{p}K_a$ | $\mathrm{pH} = \mathrm{p}K_a$ | $\mathrm{pH} > \mathrm{p}K_a$ |
|---|---|---|
| AH prédomine | $[\mathrm{AH}] = [\mathrm{A^-}]$ | $\mathrm{A^-}$ prédomine |

Moyen de s'en souvenir : en milieu acide (pH petit), il y a beaucoup de $\mathrm{H^+}$ disponibles, donc c'est la forme qui porte le $\mathrm{H^+}$, l'acide, qui domine.

### Exemple 2 : le vinaigre

Le couple $\mathrm{CH_3COOH/CH_3COO^-}$ a un $\mathrm{p}K_a$ de 4,8. Un vinaigre a un pH de 3,0.

- $3{,}0 < 4{,}8$ : c'est la forme acide $\mathrm{CH_3COOH}$ qui prédomine.
- Rapport des concentrations : $\dfrac{[\mathrm{CH_3COO^-}]}{[\mathrm{CH_3COOH}]} = 10^{\mathrm{pH} - \mathrm{p}K_a} = 10^{3{,}0 - 4{,}8} = 10^{-1{,}8} = 1{,}6 \times 10^{-2}$.

Il y a environ 60 fois plus de molécules d'acide éthanoïque que d'ions éthanoate.

## 4. Acides forts et acides faibles

### Acide fort

Un acide est **fort** si sa réaction avec l'eau est **totale** ($\tau = 1$). On l'écrit avec une flèche simple. Exemple : le chlorure d'hydrogène, qui donne l'acide chlorhydrique.

$$\mathrm{HCl + H_2O \rightarrow Cl^- + H_3O^+}$$

Pour une solution d'acide fort de concentration apportée $c$ : $[\mathrm{H_3O^+}] = c$, donc

$$\mathrm{pH} = -\log c$$

### Acide faible

Un acide est **faible** si sa réaction avec l'eau est **limitée** ($\tau < 1$). C'est le cas des acides carboxyliques. Alors $[\mathrm{H_3O^+}] < c$ et $\mathrm{pH} > -\log c$. L'acide et sa base conjuguée coexistent en solution, et le couple possède un $\mathrm{p}K_a$.

### Bases fortes et faibles

De même, une base est forte si sa réaction avec l'eau est totale. La soude (hydroxyde de sodium) se dissout en libérant directement des ions $\mathrm{HO^-}$ : $[\mathrm{HO^-}] = c$. Alors $[\mathrm{H_3O^+}] = \dfrac{K_e}{c}$ et

$$\mathrm{pH} = 14 + \log c \quad (\text{à 25 °C})$$

L'ammoniac $\mathrm{NH_3}$ est une base faible : $\mathrm{NH_3 + H_2O \rightleftharpoons NH_4^+ + HO^-}$.

| Solution à $c = 1{,}0 \times 10^{-2}$ mol/L | pH | $\tau$ |
|---|---|---|
| Acide chlorhydrique (acide fort) | 2,0 | 1 |
| Acide éthanoïque (acide faible) | 3,4 | 0,04 |
| Soude (base forte) | 12,0 | |

### Exemple 3 : retrouver un Ka à partir du pH

Une solution d'acide éthanoïque de concentration $c = 1{,}0 \times 10^{-2}$ mol/L a un pH de 3,4.

- $[\mathrm{H_3O^+}]_{\text{éq}} = 10^{-3{,}4} = 4{,}0 \times 10^{-4}$ mol/L, inférieur à $c$ : l'acide est faible.
- La réaction produit autant d'ions éthanoate que d'ions oxonium : $[\mathrm{CH_3COO^-}]_{\text{éq}} = 4{,}0 \times 10^{-4}$ mol/L.
- Il reste $[\mathrm{CH_3COOH}]_{\text{éq}} = c - [\mathrm{H_3O^+}]_{\text{éq}} = 1{,}0 \times 10^{-2} - 4{,}0 \times 10^{-4} = 9{,}6 \times 10^{-3}$ mol/L.

$$K_a = \frac{(4{,}0 \times 10^{-4})^2}{9{,}6 \times 10^{-3}} = 1{,}7 \times 10^{-5} \qquad \mathrm{p}K_a = -\log(1{,}7 \times 10^{-5}) = 4{,}8$$

On retrouve la valeur des tables.

## 5. Comparer deux acides faibles

À concentration égale, l'acide dont le $\mathrm{p}K_a$ est le plus petit réagit davantage avec l'eau : son taux d'avancement est plus grand et sa solution a un pH plus faible.

| Couple | $\mathrm{p}K_a$ | $K_a$ |
|---|---|---|
| $\mathrm{HCOOH/HCOO^-}$ (acide méthanoïque) | 3,8 | $1{,}6 \times 10^{-4}$ |
| $\mathrm{CH_3COOH/CH_3COO^-}$ (acide éthanoïque) | 4,8 | $1{,}6 \times 10^{-5}$ |
| $\mathrm{NH_4^+/NH_3}$ (ion ammonium) | 9,2 | $6{,}3 \times 10^{-10}$ |

L'acide méthanoïque est donc un acide plus fort que l'acide éthanoïque, lui-même bien plus fort que l'ion ammonium. Tous les trois restent des acides faibles : aucun ne réagit totalement avec l'eau. Pour les bases, c'est l'inverse : plus le $\mathrm{p}K_a$ du couple est grand, plus la base réagit avec l'eau. L'ammoniac est ainsi une base plus forte que l'ion éthanoate.
`,
    keyPoints: [
      String.raw`Dans toute solution aqueuse à 25 °C : $[\mathrm{H_3O^+}] \times [\mathrm{HO^-}] = K_e = 1{,}0 \times 10^{-14}$.`,
      "À 25 °C : pH < 7 solution acide, pH = 7 neutre, pH > 7 basique.",
      String.raw`$K_a = \dfrac{[\mathrm{A^-}][\mathrm{H_3O^+}]}{[\mathrm{AH}]}$ et $\mathrm{p}K_a = -\log K_a$ ; $\mathrm{pH} = \mathrm{p}K_a + \log\dfrac{[\mathrm{A^-}]}{[\mathrm{AH}]}$.`,
      "pH < pKa : l'acide prédomine ; pH > pKa : la base prédomine ; pH = pKa : concentrations égales.",
      String.raw`Acide fort : réaction totale avec l'eau, $\mathrm{pH} = -\log c$. Acide faible : réaction limitée, $\mathrm{pH} > -\log c$.`,
      String.raw`Base forte de concentration $c$ : $[\mathrm{HO^-}] = c$ et $\mathrm{pH} = 14 + \log c$.`,
    ],
    pitfalls: [
      "Inverser le diagramme de prédominance : la forme acide est du côté des petits pH.",
      String.raw`Appliquer $\mathrm{pH} = -\log c$ à un acide faible : la formule ne vaut que pour un acide fort.`,
      "Croire qu'un pKa élevé correspond à un acide plus fort : c'est le contraire.",
      "Oublier qu'une solution basique contient aussi des ions oxonium (en très faible concentration).",
    ],
    sources: [
      { label: "Force des acides et des bases (cours de Terminale)", site: "labolycee.org", url: `${LL}force-des-acides-et-des-bases` },
      { label: "Transformations acide-base (cours de Terminale)", site: "labolycee.org", url: `${LL}transformations-acide-base` },
      { label: "Constante d'acidité Ka (cours de Terminale)", site: "coursphychi.github.io", url: `${CP}/tspe/ka/` },
      { label: "Solutions aqueuses (pour aller plus loin)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/chimie/solutaque/solutaque/index.html" },
    ],
    quiz: [
      {
        q: "Que vaut le produit ionique de l'eau à 25 °C ?",
        choices: [
          String.raw`$K_e = 1{,}0 \times 10^{-7}$`,
          String.raw`$K_e = 14$`,
          String.raw`$K_e = 1{,}0 \times 10^{-14}$`,
          String.raw`$K_e = 1{,}0 \times 10^{14}$`,
        ],
        answer: 2,
        explain: String.raw`$K_e = [\mathrm{H_3O^+}][\mathrm{HO^-}] = 1{,}0 \times 10^{-14}$ à 25 °C ; 14 est la valeur de $\mathrm{p}K_e$ et $10^{-7}$ mol/L la concentration de chaque ion dans l'eau pure.`,
      },
      {
        q: String.raw`À 25 °C, une solution contient $[\mathrm{H_3O^+}] = 1{,}0 \times 10^{-9}$ mol/L. Elle est :`,
        choices: ["basique", "acide", "neutre", "impossible à classer"],
        answer: 0,
        explain: "Son pH vaut 9, supérieur à 7 : la solution est basique (les ions hydroxyde sont majoritaires).",
      },
      {
        q: String.raw`À 25 °C, quelle est la concentration en ions hydroxyde d'une solution de pH = 3,0 ?`,
        choices: [
          String.raw`$1{,}0 \times 10^{-3}$ mol/L`,
          String.raw`$1{,}0 \times 10^{-11}$ mol/L`,
          String.raw`$1{,}0 \times 10^{-17}$ mol/L`,
          "0 mol/L",
        ],
        answer: 1,
        explain: String.raw`$[\mathrm{H_3O^+}] = 10^{-3}$ mol/L, donc $[\mathrm{HO^-}] = K_e / [\mathrm{H_3O^+}] = 10^{-14} / 10^{-3} = 10^{-11}$ mol/L.`,
      },
      {
        type: "input",
        q: String.raw`Quel est le pH, à 25 °C, d'une solution de soude (base forte) de concentration $1{,}0 \times 10^{-3}$ mol/L ?`,
        answer: 11,
        tolerance: 0.05,
        unit: "(sans unité)",
        explain: String.raw`$[\mathrm{HO^-}] = 1{,}0 \times 10^{-3}$ mol/L, donc $[\mathrm{H_3O^+}] = 10^{-14} / 10^{-3} = 10^{-11}$ mol/L et pH = 11.`,
      },
      {
        q: String.raw`Le couple acide éthanoïque / ion éthanoate a un $\mathrm{p}K_a$ de 4,8. Sa constante d'acidité vaut :`,
        choices: [
          String.raw`$K_a = 4{,}8$`,
          String.raw`$K_a = 6{,}3 \times 10^{4}$`,
          String.raw`$K_a = 0{,}68$`,
          String.raw`$K_a = 1{,}6 \times 10^{-5}$`,
        ],
        answer: 3,
        explain: String.raw`$K_a = 10^{-\mathrm{p}K_a} = 10^{-4{,}8} = 1{,}6 \times 10^{-5}$. Oublier le signe moins donne $6{,}3 \times 10^{4}$ ; 0,68 est $\log 4{,}8$.`,
      },
      {
        type: "input",
        q: String.raw`Une solution contient le couple $\mathrm{AH/A^-}$ de $\mathrm{p}K_a = 4{,}8$. Son pH vaut 5,8. Que vaut le rapport $[\mathrm{A^-}]/[\mathrm{AH}]$ ?`,
        answer: 10,
        tolerance: 0.2,
        unit: "(sans unité)",
        explain: String.raw`$[\mathrm{A^-}]/[\mathrm{AH}] = 10^{\mathrm{pH} - \mathrm{p}K_a} = 10^{5{,}8 - 4{,}8} = 10$ : la base est 10 fois plus concentrée que l'acide.`,
      },
      {
        q: String.raw`Le couple $\mathrm{NH_4^+/NH_3}$ a un $\mathrm{p}K_a$ de 9,2. Dans une solution de pH = 7,0, l'espèce qui prédomine est :`,
        choices: [
          String.raw`$\mathrm{NH_3}$, car la solution est neutre`,
          String.raw`$\mathrm{NH_4^+}$, car $\mathrm{pH} < \mathrm{p}K_a$`,
          "aucune, les deux concentrations sont égales",
          String.raw`$\mathrm{NH_3}$, car $\mathrm{pH} < \mathrm{p}K_a$`,
        ],
        answer: 1,
        explain: "Pour un pH inférieur au pKa, c'est la forme acide du couple qui prédomine, ici l'ion ammonium. Ce qui compte est la comparaison avec le pKa, pas avec 7.",
      },
      {
        q: String.raw`Une solution d'un acide AH de concentration apportée $1{,}0 \times 10^{-2}$ mol/L a un pH de 3,4. Cet acide est :`,
        choices: [
          String.raw`faible, car $[\mathrm{H_3O^+}] < c$`,
          String.raw`fort, car le pH est inférieur à 7`,
          String.raw`fort, car $[\mathrm{H_3O^+}] = c$`,
          "faible, car le pH est supérieur à 3",
        ],
        answer: 0,
        explain: String.raw`Un acide fort donnerait $\mathrm{pH} = -\log c = 2{,}0$. Ici $[\mathrm{H_3O^+}] = 10^{-3{,}4} = 4{,}0 \times 10^{-4}$ mol/L, inférieur à $c$ : la réaction avec l'eau est limitée.`,
      },
    ],
    flashcards: [
      { q: "Équation de l'autoprotolyse de l'eau et expression de Ke ?", a: String.raw`$\mathrm{2\,H_2O \rightleftharpoons H_3O^+ + HO^-}$ ; $K_e = [\mathrm{H_3O^+}][\mathrm{HO^-}] = 1{,}0 \times 10^{-14}$ à 25 °C.` },
      { q: String.raw`Expression de $K_a$ pour le couple $\mathrm{AH/A^-}$ ?`, a: String.raw`$K_a = \dfrac{[\mathrm{A^-}][\mathrm{H_3O^+}]}{[\mathrm{AH}]}$ à l'équilibre, et $\mathrm{p}K_a = -\log K_a$.` },
      { q: "Relation entre pH, pKa et les concentrations du couple ?", a: String.raw`$\mathrm{pH} = \mathrm{p}K_a + \log\dfrac{[\mathrm{A^-}]}{[\mathrm{AH}]}$` },
      { q: "Comment lire un diagramme de prédominance ?", a: "pH < pKa : l'acide AH prédomine. pH > pKa : la base A⁻ prédomine. pH = pKa : concentrations égales." },
      { q: "Différence entre acide fort et acide faible ?", a: String.raw`Fort : réaction totale avec l'eau, $[\mathrm{H_3O^+}] = c$, $\mathrm{pH} = -\log c$. Faible : réaction limitée, $[\mathrm{H_3O^+}] < c$.` },
      { q: "pH d'une solution de base forte de concentration c à 25 °C ?", a: String.raw`$[\mathrm{HO^-}] = c$, donc $\mathrm{pH} = 14 + \log c$.` },
    ],
    exercises: [
      {
        title: "L'acide propanoïque : fort ou faible ?",
        statement: String.raw`Une solution aqueuse d'acide propanoïque $\mathrm{C_2H_5COOH}$ de concentration apportée $c = 2{,}0 \times 10^{-2}$ mol/L a un pH de 3,3 à 25 °C.

1. Écris l'équation de la réaction de l'acide propanoïque avec l'eau et donne le couple acide/base mis en jeu.
2. Quel serait le pH de la solution si l'acide était fort ? Conclus.
3. Calcule les concentrations à l'équilibre de $\mathrm{H_3O^+}$, $\mathrm{C_2H_5COO^-}$ et $\mathrm{C_2H_5COOH}$.
4. Calcule la constante d'acidité $K_a$ du couple, puis son $\mathrm{p}K_a$.
5. Trace le diagramme de prédominance du couple. Quelle espèce prédomine dans la solution étudiée ?`,
        solution: String.raw`**1.** $\mathrm{C_2H_5COOH + H_2O \rightleftharpoons C_2H_5COO^- + H_3O^+}$

Couple : $\mathrm{C_2H_5COOH/C_2H_5COO^-}$ (acide propanoïque / ion propanoate).

**2.** Pour un acide fort, $[\mathrm{H_3O^+}] = c$ et $\mathrm{pH} = -\log(2{,}0 \times 10^{-2}) = 1{,}7$.

Le pH mesuré (3,3) est supérieur à 1,7 : il y a moins d'ions oxonium que si la réaction était totale. L'acide propanoïque est un **acide faible**.

**3.** $[\mathrm{H_3O^+}]_{\text{éq}} = 10^{-3{,}3} = 5{,}0 \times 10^{-4}$ mol/L.

La réaction forme autant d'ions propanoate que d'ions oxonium : $[\mathrm{C_2H_5COO^-}]_{\text{éq}} = 5{,}0 \times 10^{-4}$ mol/L.

$[\mathrm{C_2H_5COOH}]_{\text{éq}} = c - [\mathrm{H_3O^+}]_{\text{éq}} = 2{,}0 \times 10^{-2} - 5{,}0 \times 10^{-4} = 1{,}95 \times 10^{-2}$ mol/L.

**4.**

$$K_a = \frac{[\mathrm{C_2H_5COO^-}]_{\text{éq}} \times [\mathrm{H_3O^+}]_{\text{éq}}}{[\mathrm{C_2H_5COOH}]_{\text{éq}}} = \frac{(5{,}0 \times 10^{-4})^2}{1{,}95 \times 10^{-2}} = 1{,}3 \times 10^{-5}$$

$\mathrm{p}K_a = -\log(1{,}3 \times 10^{-5}) = 4{,}9$.

**5.** Sur un axe de pH : à gauche de $\mathrm{p}K_a = 4{,}9$ prédomine l'acide $\mathrm{C_2H_5COOH}$ ; à droite prédomine la base $\mathrm{C_2H_5COO^-}$.

Ici $\mathrm{pH} = 3{,}3 < 4{,}9$ : c'est l'**acide propanoïque** qui prédomine, ce que confirment les concentrations calculées ($1{,}95 \times 10^{-2}$ contre $5{,}0 \times 10^{-4}$ mol/L).`,
      },
      {
        title: "Ammoniac et soude",
        statement: String.raw`Toutes les solutions sont à 25 °C. Données : $K_e = 1{,}0 \times 10^{-14}$ ; $\mathrm{p}K_a(\mathrm{NH_4^+/NH_3}) = 9{,}2$.

**Partie A.** Un produit ménager à base d'ammoniac a un pH de 10,2.

1. Calcule les concentrations en ions oxonium et en ions hydroxyde de cette solution.
2. Trace le diagramme de prédominance du couple $\mathrm{NH_4^+/NH_3}$. Quelle espèce prédomine dans le produit ?
3. Calcule le rapport $\dfrac{[\mathrm{NH_3}]}{[\mathrm{NH_4^+}]}$.

**Partie B.** On prépare une solution de soude (hydroxyde de sodium, base forte) de concentration $c = 5{,}0 \times 10^{-3}$ mol/L.

4. Calcule le pH de cette solution.`,
        solution: String.raw`**1.** $[\mathrm{H_3O^+}] = 10^{-10{,}2} = 6{,}3 \times 10^{-11}$ mol/L.

$[\mathrm{HO^-}] = \dfrac{K_e}{[\mathrm{H_3O^+}]} = \dfrac{1{,}0 \times 10^{-14}}{6{,}3 \times 10^{-11}} = 1{,}6 \times 10^{-4}$ mol/L.

**2.** Sur un axe de pH : pour $\mathrm{pH} < 9{,}2$ l'acide $\mathrm{NH_4^+}$ prédomine ; pour $\mathrm{pH} > 9{,}2$ la base $\mathrm{NH_3}$ prédomine.

Ici $\mathrm{pH} = 10{,}2 > 9{,}2$ : c'est l'**ammoniac** $\mathrm{NH_3}$ qui prédomine.

**3.** $\mathrm{pH} = \mathrm{p}K_a + \log\dfrac{[\mathrm{NH_3}]}{[\mathrm{NH_4^+}]}$, donc

$$\frac{[\mathrm{NH_3}]}{[\mathrm{NH_4^+}]} = 10^{\mathrm{pH} - \mathrm{p}K_a} = 10^{10{,}2 - 9{,}2} = 10$$

Il y a 10 fois plus d'ammoniac que d'ions ammonium.

**4.** La soude est une base forte : $[\mathrm{HO^-}] = c = 5{,}0 \times 10^{-3}$ mol/L.

$[\mathrm{H_3O^+}] = \dfrac{K_e}{[\mathrm{HO^-}]} = \dfrac{1{,}0 \times 10^{-14}}{5{,}0 \times 10^{-3}} = 2{,}0 \times 10^{-12}$ mol/L.

$\mathrm{pH} = -\log(2{,}0 \times 10^{-12}) = 11{,}7$.

Le pH est supérieur à 7 : la solution est bien basique.`,
      },
    ],
  },

  {
    id: "piles-electrolyses",
    part: "Niveau 2",
    title: "Piles et électrolyses",
    summary: "Décrire le fonctionnement d'une pile et d'une électrolyse et relier la charge électrique aux quantités de matière transformées.",
    minutes: 45,
    objectives: [
      "Décrire une pile : demi-piles, pont salin, polarité, sens de circulation des porteurs de charge",
      "Écrire les équations aux électrodes et le schéma conventionnel d'une pile",
      "Relier quantité d'électricité, intensité, durée et quantité d'électrons avec la constante de Faraday",
      "Calculer une variation de quantité de matière ou de masse à une électrode",
      "Expliquer le principe d'une électrolyse",
    ],
    lesson: String.raw`## 1. Constitution d'une pile

Quand on plonge une lame de zinc dans une solution d'ions cuivre, les électrons passent directement du zinc aux ions $\mathrm{Cu^{2+}}$ : l'énergie est perdue en chaleur. Dans une **pile**, on sépare les deux réactifs pour obliger les électrons à passer par un circuit extérieur : on récupère de l'énergie électrique.

Une pile comporte :

- deux **demi-piles**, chacune formée d'une **électrode** (plaque métallique) plongeant dans une solution contenant l'ion du même couple. Exemple : une lame de zinc dans une solution de $\mathrm{Zn^{2+}}$, une lame de cuivre dans une solution de $\mathrm{Cu^{2+}}$ ;
- un **pont salin** (ou une paroi poreuse) qui relie les deux solutions.

## 2. Fonctionnement : l'exemple de la pile zinc-cuivre

La réaction spontanée est $\mathrm{Zn + Cu^{2+} \rightarrow Zn^{2+} + Cu}$ (sa constante d'équilibre est immense : $Q_{r,i} < K$).

| | Électrode de zinc | Électrode de cuivre |
|---|---|---|
| Réaction | oxydation : $\mathrm{Zn = Zn^{2+} + 2\,e^-}$ | réduction : $\mathrm{Cu^{2+} + 2\,e^- = Cu}$ |
| Nom | **anode** | **cathode** |
| Pôle de la pile | pôle **négatif** | pôle **positif** |
| Évolution | la lame de zinc est rongée | du cuivre se dépose |

À retenir :

- l'**anode** est l'électrode où a lieu l'**oxydation** ; la **cathode** est celle où a lieu la **réduction** ;
- dans une pile, les électrons partent de l'anode, qui est donc le pôle négatif ;
- dans le circuit extérieur, les **électrons** vont du pôle − vers le pôle + ; le **courant** va, par convention, du pôle + vers le pôle − ;
- dans les solutions et le pont salin, ce sont des **ions** qui se déplacent.

### Le rôle du pont salin

Il **ferme le circuit** et assure la **neutralité électrique** des solutions : du côté du zinc apparaissent des charges positives ($\mathrm{Zn^{2+}}$), du côté du cuivre il en disparaît. Les anions du pont migrent vers la demi-pile du zinc, les cations vers celle du cuivre. Sans pont salin, la pile ne débite pas.

### Schéma conventionnel

On écrit le pôle négatif à gauche, un trait pour chaque séparation électrode/solution et un double trait pour le pont salin :

$$\ominus\ \ \mathrm{Zn(s)} \ \vert\ \mathrm{Zn^{2+}(aq)} \ \Vert\ \mathrm{Cu^{2+}(aq)} \ \vert\ \mathrm{Cu(s)}\ \ \oplus$$

Une pile est usée quand un réactif est épuisé ou quand le système a atteint l'équilibre.

## 3. Quantité d'électricité

Quand une pile débite un courant d'intensité constante $I$ pendant une durée $\Delta t$, elle fait circuler une **quantité d'électricité** (charge) :

$$Q = I \times \Delta t$$

avec $Q$ en coulombs (C), $I$ en ampères (A) et $\Delta t$ en **secondes**.

Cette charge est transportée par des électrons. Une mole d'électrons porte une charge égale à la **constante de Faraday** : $F = N_A \times e = 96\,500$ C/mol. Donc :

$$Q = n(\mathrm{e^-}) \times F \qquad \text{soit} \qquad n(\mathrm{e^-}) = \frac{I \times \Delta t}{F}$$

## 4. Variation des quantités de matière

Les demi-équations relient la quantité d'électrons échangés aux quantités de matière formées ou consommées.

**Méthode**

1. Calcule $Q = I \times \Delta t$ (durée en secondes).
2. Calcule $n(\mathrm{e^-}) = Q / F$.
3. Utilise la demi-équation : si elle fait intervenir $z$ électrons pour une entité, alors $n(\text{espèce}) = \dfrac{n(\mathrm{e^-})}{z}$.
4. Passe à la masse avec $m = n \times M$.

### Exemple 1 : usure d'une pile zinc-cuivre

La pile débite $I = 0{,}10$ A pendant 1,0 h. Quelle masse de zinc est consommée ? Quelle masse de cuivre se dépose ?

Données : $M(\mathrm{Zn}) = 65{,}4$ g/mol ; $M(\mathrm{Cu}) = 63{,}5$ g/mol.

- $\Delta t = 1{,}0\ \mathrm{h} = 3600$ s, donc $Q = 0{,}10 \times 3600 = 360$ C.
- $n(\mathrm{e^-}) = \dfrac{360}{96\,500} = 3{,}7 \times 10^{-3}$ mol.
- $\mathrm{Zn = Zn^{2+} + 2\,e^-}$ : il faut 2 électrons par atome de zinc, donc $n(\mathrm{Zn}) = \dfrac{n(\mathrm{e^-})}{2} = 1{,}87 \times 10^{-3}$ mol.
- $m(\mathrm{Zn}) = 1{,}87 \times 10^{-3} \times 65{,}4 = 0{,}12$ g de zinc consommé.
- De même $n(\mathrm{Cu}) = \dfrac{n(\mathrm{e^-})}{2}$, donc $m(\mathrm{Cu}) = 1{,}87 \times 10^{-3} \times 63{,}5 = 0{,}12$ g de cuivre déposé.

## 5. L'électrolyse

Une **électrolyse** est une transformation **forcée** : un générateur impose le passage du courant et oblige le système à évoluer dans le sens **inverse** du sens spontané. Le système reçoit de l'énergie électrique.

- L'électrode reliée au pôle **+** du générateur est l'**anode** : il s'y produit une **oxydation**.
- L'électrode reliée au pôle **−** du générateur est la **cathode** : il s'y produit une **réduction**.

Les définitions de l'anode et de la cathode ne changent pas. Seuls les signes des pôles sont inversés par rapport à la pile.

Applications : dépôt d'une couche de métal sur un objet (cuivrage, zingage, argenture), préparation de métaux et de gaz, recharge des accumulateurs (une batterie qu'on recharge fonctionne en électrolyse).

Les relations $Q = I \times \Delta t = n(\mathrm{e^-}) \times F$ s'appliquent de la même façon.

### Exemple 2 : cuivrage d'un objet

On dépose du cuivre sur un objet métallique placé à la cathode d'un électrolyseur contenant des ions $\mathrm{Cu^{2+}}$. Le courant vaut $I = 2{,}0$ A pendant 30 min.

- Réduction à la cathode : $\mathrm{Cu^{2+} + 2\,e^- = Cu}$
- $Q = 2{,}0 \times 30 \times 60 = 3{,}6 \times 10^{3}$ C.
- $n(\mathrm{e^-}) = \dfrac{3{,}6 \times 10^{3}}{96\,500} = 3{,}7 \times 10^{-2}$ mol.
- $n(\mathrm{Cu}) = \dfrac{n(\mathrm{e^-})}{2} = 1{,}87 \times 10^{-2}$ mol.
- $m(\mathrm{Cu}) = 1{,}87 \times 10^{-2} \times 63{,}5 = 1{,}2$ g de cuivre déposé.

## 6. Pile ou électrolyse ?

| | Pile | Électrolyse |
|---|---|---|
| Transformation | spontanée | forcée par un générateur |
| Énergie | fournit de l'énergie électrique | reçoit de l'énergie électrique |
| Anode (oxydation) | pôle − | reliée au pôle + du générateur |
| Cathode (réduction) | pôle + | reliée au pôle − du générateur |
`,
    keyPoints: [
      "Anode : oxydation. Cathode : réduction. C'est vrai pour une pile comme pour une électrolyse.",
      "Dans une pile, l'anode est le pôle négatif ; les électrons vont du pôle − au pôle + dans le circuit extérieur.",
      "Le pont salin ferme le circuit et maintient la neutralité électrique des solutions grâce au déplacement d'ions.",
      String.raw`$Q = I \times \Delta t = n(\mathrm{e^-}) \times F$ avec $\Delta t$ en secondes et $F = 96\,500$ C/mol.`,
      "La demi-équation donne le lien entre la quantité d'électrons et la quantité de matière transformée.",
      "L'électrolyse est une transformation forcée par un générateur, dans le sens inverse du sens spontané.",
    ],
    pitfalls: [
      "Laisser la durée en minutes ou en heures dans Q = I × Δt.",
      "Oublier de diviser par le nombre d'électrons de la demi-équation (2 pour Cu²⁺/Cu, 1 pour Ag⁺/Ag).",
      "Confondre le sens des électrons (du − vers le +) et le sens conventionnel du courant (du + vers le −).",
      "Croire que l'anode est toujours le pôle négatif : c'est vrai pour la pile, pas pour l'électrolyse.",
    ],
    sources: [
      { label: "Piles et électrolyses (cours de Terminale)", site: "coursphychi.github.io", url: `${CP}/tspe/piles/` },
      { label: "Oxydoréduction (cours de Première)", site: "coursphychi.github.io", url: `${CP}/1spe/oxydo/` },
      { label: "Annales de bac corrigées classées par thème", site: "labolycee.org", url: "https://www.labolycee.org/exercices" },
    ],
    quiz: [
      {
        q: "À l'anode d'une pile, il se produit :",
        choices: ["une réduction", "une oxydation", "une précipitation", "une réaction acide-base"],
        answer: 1,
        explain: "L'anode est par définition l'électrode où a lieu l'oxydation ; la réduction a lieu à la cathode.",
      },
      {
        q: "Dans le circuit extérieur d'une pile, les électrons circulent :",
        choices: [
          "du pôle + vers le pôle −",
          "à travers le pont salin",
          "dans les deux sens à la fois",
          "du pôle − vers le pôle +",
        ],
        answer: 3,
        explain: "Les électrons sont libérés par l'oxydation au pôle négatif et rejoignent le pôle positif par le circuit ; le courant conventionnel va en sens inverse.",
      },
      {
        q: "Quel est le rôle du pont salin ?",
        choices: [
          "Fermer le circuit et assurer la neutralité électrique des solutions",
          "Faire passer les électrons d'une solution à l'autre",
          "Augmenter la tension de la pile",
          "Empêcher la pile de s'user",
        ],
        answer: 0,
        explain: "Des ions migrent dans le pont salin pour compenser les charges créées ou consommées dans chaque demi-pile. Les électrons ne circulent pas dans les solutions.",
      },
      {
        q: String.raw`Dans la pile zinc-cuivre, la réaction est $\mathrm{Zn + Cu^{2+} \rightarrow Zn^{2+} + Cu}$. Le pôle négatif est :`,
        choices: [
          "l'électrode de cuivre, car elle reçoit les électrons",
          "l'électrode de cuivre, car le cuivre s'y dépose",
          "l'électrode de zinc, car le zinc y est oxydé",
          "le pont salin",
        ],
        answer: 2,
        explain: "Le zinc est oxydé et libère des électrons vers le circuit : l'électrode de zinc est l'anode et le pôle négatif.",
      },
      {
        q: "Une pile débite un courant de 0,50 A pendant 10 min. La quantité d'électricité qui a circulé vaut :",
        choices: ["5,0 C", "300 C", "1200 C", "0,050 C"],
        answer: 1,
        explain: "Q = I × Δt = 0,50 × 600 = 300 C. La valeur 5,0 correspond à une durée laissée en minutes.",
      },
      {
        type: "input",
        q: "Quelle quantité d'électrons (en mol) correspond à une charge de 9650 C ? Donnée : F = 96 500 C/mol.",
        answer: 0.1,
        tolerance: 0.002,
        unit: "mol",
        explain: String.raw`$n(\mathrm{e^-}) = Q / F = 9650 / 96\,500 = 0{,}100$ mol.`,
      },
      {
        q: String.raw`À la cathode d'une pile, il se produit $\mathrm{Ag^+ + e^- = Ag}$. Si 0,020 mol d'électrons ont circulé, la masse d'argent déposée (M = 107,9 g/mol) est :`,
        choices: ["1,08 g", "4,32 g", "0,020 g", "2,16 g"],
        answer: 3,
        explain: "Un électron par atome d'argent : n(Ag) = 0,020 mol, soit m = 0,020 × 107,9 = 2,16 g. Diviser par 2 serait une erreur ici.",
      },
      {
        q: "Une électrolyse est :",
        choices: [
          "une transformation spontanée qui fournit de l'énergie électrique",
          "une transformation forcée par un générateur, inverse du sens spontané",
          "une réaction acide-base accélérée par le courant",
          "une pile branchée à l'envers qui ne consomme pas d'énergie",
        ],
        answer: 1,
        explain: "Le générateur impose le sens du courant et force la transformation dans le sens inverse du sens spontané ; le système reçoit de l'énergie électrique.",
      },
    ],
    flashcards: [
      { q: "Définition de l'anode et de la cathode ?", a: "Anode : électrode où a lieu l'oxydation. Cathode : électrode où a lieu la réduction." },
      { q: "Polarité d'une pile ?", a: "L'anode est le pôle négatif (départ des électrons), la cathode le pôle positif." },
      { q: "Relations entre Q, I, Δt et n(e⁻) ?", a: String.raw`$Q = I \times \Delta t$ (A et s) et $Q = n(\mathrm{e^-}) \times F$ avec $F = 96\,500$ C/mol.` },
      { q: "Schéma conventionnel de la pile zinc-cuivre ?", a: String.raw`$\ominus\ \mathrm{Zn(s)} \ \vert\ \mathrm{Zn^{2+}(aq)} \ \Vert\ \mathrm{Cu^{2+}(aq)} \ \vert\ \mathrm{Cu(s)}\ \oplus$` },
      { q: "À quoi sert le pont salin ?", a: "À fermer le circuit par un déplacement d'ions et à assurer la neutralité électrique des deux solutions." },
      { q: "Qu'est-ce qu'une électrolyse ?", a: "Une transformation forcée : un générateur impose un courant qui fait évoluer le système dans le sens inverse du sens spontané. L'anode est reliée au pôle + du générateur." },
    ],
    exercises: [
      {
        title: "Pile aluminium-cuivre",
        statement: String.raw`On réalise une pile avec une lame d'aluminium plongeant dans une solution contenant des ions $\mathrm{Al^{3+}}$ et une lame de cuivre plongeant dans une solution contenant des ions $\mathrm{Cu^{2+}}$. Les deux solutions sont reliées par un pont salin. Quand la pile débite, la réaction est :

$$\mathrm{2\,Al + 3\,Cu^{2+} \rightarrow 2\,Al^{3+} + 3\,Cu}$$

Données : $F = 96\,500$ C/mol ; $M(\mathrm{Al}) = 27{,}0$ g/mol ; $M(\mathrm{Cu}) = 63{,}5$ g/mol.

1. Écris la demi-équation qui a lieu à chaque électrode. Précise s'il s'agit d'une oxydation ou d'une réduction.
2. Identifie l'anode, la cathode et la polarité de la pile. Donne son schéma conventionnel.
3. Indique le sens de déplacement des électrons dans le circuit extérieur.
4. La pile débite un courant d'intensité $I = 0{,}20$ A pendant 1 h 30 min. Calcule la quantité d'électricité débitée, puis la quantité d'électrons échangée.
5. Calcule la masse d'aluminium consommée et la masse de cuivre déposée.`,
        solution: String.raw`**1.** Électrode d'aluminium : $\mathrm{Al = Al^{3+} + 3\,e^-}$. C'est une **oxydation**.

Électrode de cuivre : $\mathrm{Cu^{2+} + 2\,e^- = Cu}$. C'est une **réduction**.

**2.** L'oxydation a lieu sur l'aluminium : c'est l'**anode**, pôle **négatif**. La réduction a lieu sur le cuivre : c'est la **cathode**, pôle **positif**.

$$\ominus\ \ \mathrm{Al(s)} \ \vert\ \mathrm{Al^{3+}(aq)} \ \Vert\ \mathrm{Cu^{2+}(aq)} \ \vert\ \mathrm{Cu(s)}\ \ \oplus$$

**3.** Dans le circuit extérieur, les électrons vont de l'électrode d'aluminium (pôle −) vers l'électrode de cuivre (pôle +).

**4.** $\Delta t = 1{,}5 \times 3600 = 5400$ s.

$Q = I \times \Delta t = 0{,}20 \times 5400 = 1{,}08 \times 10^{3}$ C.

$n(\mathrm{e^-}) = \dfrac{Q}{F} = \dfrac{1{,}08 \times 10^{3}}{96\,500} = 1{,}12 \times 10^{-2}$ mol.

**5.** Aluminium : 3 électrons par atome, donc $n(\mathrm{Al}) = \dfrac{n(\mathrm{e^-})}{3} = \dfrac{1{,}12 \times 10^{-2}}{3} = 3{,}73 \times 10^{-3}$ mol.

$m(\mathrm{Al}) = 3{,}73 \times 10^{-3} \times 27{,}0 = 0{,}10$ g d'aluminium consommé.

Cuivre : 2 électrons par atome, donc $n(\mathrm{Cu}) = \dfrac{n(\mathrm{e^-})}{2} = 5{,}60 \times 10^{-3}$ mol.

$m(\mathrm{Cu}) = 5{,}60 \times 10^{-3} \times 63{,}5 = 0{,}36$ g de cuivre déposé.

Vérification : $\dfrac{n(\mathrm{Al})}{2} = \dfrac{n(\mathrm{Cu})}{3} = 1{,}87 \times 10^{-3}$ mol, ce qui respecte les proportions de l'équation.`,
      },
      {
        title: "Zingage d'une pièce en acier",
        statement: String.raw`Pour protéger une pièce en acier de la corrosion, on la recouvre de zinc par électrolyse. La pièce plonge dans une solution contenant des ions $\mathrm{Zn^{2+}}$ ; l'autre électrode est une plaque de zinc. On souhaite déposer $m = 3{,}27$ g de zinc avec un courant d'intensité constante $I = 5{,}0$ A.

Données : $F = 96\,500$ C/mol ; $M(\mathrm{Zn}) = 65{,}4$ g/mol.

1. Écris la demi-équation de la réaction qui dépose le zinc sur la pièce. Est-ce une oxydation ou une réduction ?
2. La pièce est-elle l'anode ou la cathode ? À quel pôle du générateur faut-il la relier ?
3. Calcule la quantité de matière de zinc à déposer, puis la quantité d'électrons nécessaire.
4. Calcule la quantité d'électricité nécessaire, puis la durée de l'électrolyse en minutes.
5. Que se passe-t-il sur la plaque de zinc ? Comment évolue la concentration des ions $\mathrm{Zn^{2+}}$ dans la solution ?`,
        solution: String.raw`**1.** $\mathrm{Zn^{2+} + 2\,e^- = Zn}$. Les ions zinc gagnent des électrons : c'est une **réduction**.

**2.** La réduction a lieu à la **cathode** : la pièce est la cathode. Elle doit recevoir des électrons, on la relie donc au pôle **négatif** du générateur.

**3.** $n(\mathrm{Zn}) = \dfrac{m}{M} = \dfrac{3{,}27}{65{,}4} = 5{,}00 \times 10^{-2}$ mol.

Il faut 2 électrons par atome de zinc déposé : $n(\mathrm{e^-}) = 2 \times n(\mathrm{Zn}) = 0{,}100$ mol.

**4.** $Q = n(\mathrm{e^-}) \times F = 0{,}100 \times 96\,500 = 9{,}65 \times 10^{3}$ C.

$\Delta t = \dfrac{Q}{I} = \dfrac{9{,}65 \times 10^{3}}{5{,}0} = 1{,}93 \times 10^{3}$ s, soit environ 32 min.

**5.** La plaque de zinc est l'anode, reliée au pôle + du générateur. Il s'y produit l'oxydation $\mathrm{Zn = Zn^{2+} + 2\,e^-}$ : la plaque est rongée et perd 3,27 g. Il se forme à l'anode autant d'ions $\mathrm{Zn^{2+}}$ qu'il en disparaît à la cathode : la concentration des ions zinc dans la solution reste constante.`,
      },
    ],
  },

  {
    id: "esterification-hydrolyse",
    part: "Niveau 2",
    title: "Estérification et hydrolyse",
    summary: "Nommer un ester, écrire les réactions d'estérification et d'hydrolyse, calculer un rendement et savoir comment l'améliorer.",
    minutes: 40,
    objectives: [
      "Reconnaître et nommer un ester, retrouver l'acide et l'alcool dont il provient",
      "Écrire l'équation d'une estérification et de l'hydrolyse inverse",
      "Décrire les caractéristiques de ces transformations : lentes et limitées",
      "Calculer un rendement et proposer des moyens de l'augmenter",
      "Distinguer ce qui agit sur la vitesse de ce qui agit sur l'état d'équilibre",
    ],
    lesson: String.raw`## 1. Les esters

Un **ester** contient le groupe caractéristique $\mathrm{{-}COO{-}}$ relié à deux chaînes carbonées. Sa formule générale est $\mathrm{R{-}COO{-}R'}$, où R peut être un atome H mais où R' est forcément un groupe carboné. Les esters ont souvent une odeur fruitée : ce sont des arômes.

### Nomenclature

Le nom comporte deux parties :

- la partie qui contient le carbone du groupe $\mathrm{{-}COO{-}}$ vient de l'**acide** : on remplace « acide ...oïque » par « ...**oate** » ;
- la partie liée à l'atome d'oxygène vient de l'**alcool** : c'est un groupe alkyle, terminaison « **yle** ».

| Ester | Acide d'origine | Alcool d'origine | Nom |
|---|---|---|---|
| $\mathrm{CH_3{-}COO{-}CH_2{-}CH_3}$ | acide éthanoïque | éthanol | éthanoate d'éthyle |
| $\mathrm{H{-}COO{-}CH_2{-}CH_3}$ | acide méthanoïque | éthanol | méthanoate d'éthyle |
| $\mathrm{CH_3{-}CH_2{-}COO{-}CH_3}$ | acide propanoïque | méthanol | propanoate de méthyle |

## 2. Deux réactions inverses

### L'estérification

Un acide carboxylique réagit avec un alcool pour donner un ester et de l'eau :

$$\mathrm{R{-}COOH + R'{-}OH \rightleftharpoons R{-}COO{-}R' + H_2O}$$

### L'hydrolyse d'un ester

C'est la réaction inverse : l'ester réagit avec l'eau et redonne l'acide et l'alcool.

$$\mathrm{R{-}COO{-}R' + H_2O \rightleftharpoons R{-}COOH + R'{-}OH}$$

### Caractéristiques communes

Ces deux transformations sont :

- **lentes** : à température ambiante et sans catalyseur, il faut des mois pour atteindre l'état final ;
- **limitées** : comme elles sont inverses l'une de l'autre et se produisent en même temps, le système aboutit à un **état d'équilibre** où les quatre espèces coexistent.

Que l'on parte d'un mélange acide + alcool ou d'un mélange ester + eau en mêmes proportions, on arrive au même état d'équilibre.

Ici l'eau n'est pas le solvant : c'est un réactif ou un produit comme les autres. Elle figure dans le quotient de réaction, que l'on peut écrire avec les quantités de matière car le volume se simplifie :

$$Q_r = \frac{n(\text{ester}) \times n(\text{eau})}{n(\text{acide}) \times n(\text{alcool})}$$

Pour un acide carboxylique et un alcool primaire, la constante d'équilibre de l'estérification vaut environ $K = 4$.

## 3. Le rendement

Le **rendement** compare la quantité de produit réellement obtenue à la quantité maximale que l'on obtiendrait si la transformation était totale :

$$\eta = \frac{n_{\text{obtenu}}}{n_{\text{max}}}$$

On l'exprime souvent en pourcentage. $n_{\text{max}}$ se calcule à partir du **réactif limitant**.

### Exemple 1 : mélange équimolaire

On mélange $1{,}0$ mol d'acide éthanoïque et $1{,}0$ mol d'éthanol. Avec $K = 4$, quel est le rendement à l'équilibre ?

| État | Avancement | acide | $+$ alcool | $\rightleftharpoons$ ester | $+$ eau |
|---|---|---|---|---|---|
| Initial | $0$ | $1{,}0$ | $1{,}0$ | $0$ | $0$ |
| Équilibre | $x_f$ | $1{,}0 - x_f$ | $1{,}0 - x_f$ | $x_f$ | $x_f$ |

À l'équilibre, $Q_r = K$ :

$$\frac{x_f^2}{(1{,}0 - x_f)^2} = 4 \quad \text{donc} \quad \frac{x_f}{1{,}0 - x_f} = 2 \quad \text{d'où} \quad x_f = \frac{2}{3} = 0{,}67\ \mathrm{mol}$$

Si la réaction était totale, on obtiendrait $n_{\text{max}} = 1{,}0$ mol d'ester. Le rendement vaut $\eta = \dfrac{0{,}67}{1{,}0} = 67\ \%$.

C'est le résultat classique : **67 %** pour un mélange équimolaire d'acide et d'alcool primaire. Pour l'hydrolyse d'un mélange équimolaire d'ester et d'eau, le rendement n'est que de 33 %.

## 4. Atteindre l'équilibre plus vite : la cinétique

Deux moyens permettent d'accélérer la transformation **sans changer l'état final** :

- **élever la température** : on chauffe le mélange. Le **chauffage à reflux** permet de chauffer longtemps sans perdre de matière : les vapeurs se condensent dans le réfrigérant et retombent dans le ballon ;
- **ajouter un catalyseur** : quelques gouttes d'acide sulfurique concentré (qui apporte des ions $\mathrm{H^+}$). Un **catalyseur** est une espèce qui accélère une réaction sans figurer dans son équation ; on le retrouve intact à la fin.

Ni la température ni le catalyseur ne modifient le rendement à l'équilibre de l'estérification : ils permettent seulement de l'atteindre en une heure au lieu de plusieurs mois.

## 5. Obtenir plus d'ester : déplacer l'équilibre

Pour augmenter le rendement, il faut rendre $Q_r$ inférieur à $K$ afin que le système évolue dans le sens direct :

- **mettre un réactif en excès** (le moins cher, souvent l'alcool) : le dénominateur de $Q_r$ augmente ;
- **éliminer un produit au fur et à mesure** : distiller l'ester s'il est le plus volatil, ou retirer l'eau formée. Le numérateur de $Q_r$ diminue.

| Action | Effet sur la vitesse | Effet sur le rendement |
|---|---|---|
| Chauffer | augmente | aucun |
| Ajouter un catalyseur | augmente | aucun |
| Mettre un réactif en excès | | augmente |
| Éliminer un produit | | augmente |

### Exemple 2 : calcul de rendement avec un réactif en excès

On chauffe à reflux 12,0 g d'acide éthanoïque avec 18,0 g de propan-1-ol et quelques gouttes d'acide sulfurique. Après traitement, on recueille 15,3 g d'ester.

Données : $M(\text{acide éthanoïque}) = 60{,}0$ g/mol ; $M(\text{propan-1-ol}) = 60{,}0$ g/mol ; $M(\text{ester}) = 102{,}0$ g/mol.

- Équation : $\mathrm{CH_3{-}COOH + CH_3{-}CH_2{-}CH_2{-}OH \rightleftharpoons CH_3{-}COO{-}CH_2{-}CH_2{-}CH_3 + H_2O}$. L'ester est l'éthanoate de propyle.
- Quantités initiales : $n(\text{acide}) = \dfrac{12{,}0}{60{,}0} = 0{,}200$ mol ; $n(\text{alcool}) = \dfrac{18{,}0}{60{,}0} = 0{,}300$ mol.
- Les nombres stœchiométriques valent 1 : le réactif limitant est l'acide et $n_{\text{max}} = 0{,}200$ mol.
- Quantité obtenue : $n_{\text{obtenu}} = \dfrac{15{,}3}{102{,}0} = 0{,}150$ mol.
- Rendement : $\eta = \dfrac{0{,}150}{0{,}200} = 0{,}75 = 75\ \%$.

Le rendement dépasse 67 % grâce à l'excès d'alcool.
`,
    keyPoints: [
      "Ester : groupe −COO− ; nom en « alcanoate d'alkyle » (partie acide en « oate », partie alcool en « yle »).",
      "Acide carboxylique + alcool ⇌ ester + eau ; l'hydrolyse est la réaction inverse.",
      "Estérification et hydrolyse sont lentes et limitées : elles conduisent à un état d'équilibre.",
      String.raw`Rendement : $\eta = n_{\text{obtenu}} / n_{\text{max}}$, avec $n_{\text{max}}$ calculé à partir du réactif limitant.`,
      "Chauffer et catalyser (acide sulfurique) accélèrent la réaction sans changer le rendement à l'équilibre.",
      "Un réactif en excès ou l'élimination d'un produit déplacent l'équilibre et augmentent le rendement.",
    ],
    pitfalls: [
      "Croire que le catalyseur augmente le rendement : il ne joue que sur la vitesse.",
      "Inverser les deux parties du nom : dans l'éthanoate de méthyle, « éthanoate » vient de l'acide et « méthyle » de l'alcool.",
      "Calculer le rendement avec la quantité du réactif en excès au lieu du réactif limitant.",
      "Oublier l'eau dans l'équation ou dans le quotient de réaction : ici elle n'est pas le solvant.",
    ],
    sources: [
      { label: "Synthèses organiques (cours de Première, PDF)", site: "profjahier.github.io", url: `${PJ}P1-3B-synthese_orga.pdf` },
      { label: "Structure et propriétés des molécules organiques (Terminale)", site: "coursphychi.github.io", url: `${CP}/tspe/molecules/` },
      { label: "Nomenclature en chimie organique (pour aller plus loin)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/chimie/nomen/nomen/index.html" },
      { label: "Annales de bac corrigées classées par thème", site: "labolycee.org", url: "https://www.labolycee.org/exercices" },
    ],
    quiz: [
      {
        q: "Quel est le groupe caractéristique des esters ?",
        choices: [
          String.raw`$\mathrm{{-}COOH}$`,
          String.raw`$\mathrm{{-}CO{-}}$ entre deux carbones`,
          String.raw`$\mathrm{{-}COO{-}}$ lié à deux groupes carbonés`,
          String.raw`$\mathrm{{-}OH}$`,
        ],
        answer: 2,
        explain: "Dans un ester R−COO−R', le H du groupe carboxyle de l'acide est remplacé par un groupe carboné R'.",
      },
      {
        q: String.raw`Quel est le nom de $\mathrm{CH_3{-}COO{-}CH_2{-}CH_3}$ ?`,
        choices: ["éthanoate d'éthyle", "éthanoate de méthyle", "méthanoate d'éthyle", "propanoate de méthyle"],
        answer: 0,
        explain: String.raw`La partie $\mathrm{CH_3{-}COO}$ (2 carbones) vient de l'acide éthanoïque ; la partie $\mathrm{CH_2{-}CH_3}$ liée à l'oxygène vient de l'éthanol.`,
      },
      {
        q: "Quel ester obtient-on en faisant réagir l'acide propanoïque avec le méthanol ?",
        choices: ["méthanoate de propyle", "propanoate de méthyle", "éthanoate d'éthyle", "propanoate de propyle"],
        answer: 1,
        explain: "L'acide donne la partie en « oate » (propanoate) et l'alcool la partie en « yle » (méthyle).",
      },
      {
        q: "La réaction d'estérification est :",
        choices: ["rapide et totale", "rapide et limitée", "lente et totale", "lente et limitée"],
        answer: 3,
        explain: "Elle est lente (d'où le chauffage et le catalyseur) et limitée par la réaction inverse d'hydrolyse : on atteint un équilibre.",
      },
      {
        q: "Lors d'une estérification, l'ajout de quelques gouttes d'acide sulfurique :",
        choices: [
          "augmente le rendement à l'équilibre",
          "rend la transformation totale",
          "permet d'atteindre plus vite le même état d'équilibre",
          "transforme l'ester en acide",
        ],
        answer: 2,
        explain: "L'acide sulfurique est un catalyseur : il augmente la vitesse de la réaction (dans les deux sens) sans modifier l'état final.",
      },
      {
        q: "L'hydrolyse d'un ester produit :",
        choices: [
          "un acide carboxylique et un alcool",
          "un ester plus court et de l'eau",
          "un aldéhyde et un alcool",
          "un alcène et de l'eau",
        ],
        answer: 0,
        explain: "L'hydrolyse est la réaction inverse de l'estérification : ester + eau ⇌ acide carboxylique + alcool.",
      },
      {
        type: "input",
        q: "Une synthèse pourrait fournir au maximum 0,40 mol d'ester. On en obtient 0,26 mol. Quel est le rendement, en pourcentage ?",
        answer: 65,
        tolerance: 0.5,
        unit: "%",
        explain: "η = n(obtenu) / n(max) = 0,26 / 0,40 = 0,65, soit 65 %.",
      },
      {
        q: "Pour augmenter le rendement d'une estérification, on peut :",
        choices: [
          "ajouter davantage de catalyseur",
          "utiliser un large excès d'alcool ou éliminer l'eau formée",
          "chauffer plus fort",
          "attendre plus longtemps une fois l'équilibre atteint",
        ],
        answer: 1,
        explain: "Un excès de réactif ou l'élimination d'un produit rend le quotient de réaction inférieur à K et déplace l'équilibre dans le sens direct. Catalyseur et chauffage ne jouent que sur la vitesse.",
      },
    ],
    flashcards: [
      { q: "Équation générale de l'estérification ?", a: String.raw`$\mathrm{R{-}COOH + R'{-}OH \rightleftharpoons R{-}COO{-}R' + H_2O}$` },
      { q: "Comment nomme-t-on un ester ?", a: "Alcanoate d'alkyle : « oate » pour la chaîne venant de l'acide (avec le carbone du groupe −COO−), « yle » pour la chaîne venant de l'alcool." },
      { q: "Caractéristiques de l'estérification et de l'hydrolyse ?", a: "Lentes et limitées ; elles sont inverses l'une de l'autre et conduisent à un état d'équilibre." },
      { q: "Définition du rendement ?", a: String.raw`$\eta = \dfrac{n_{\text{obtenu}}}{n_{\text{max}}}$, où $n_{\text{max}}$ correspond à une transformation totale (réactif limitant).` },
      { q: "Comment accélérer une estérification ?", a: "En chauffant (à reflux) et en ajoutant un catalyseur (acide sulfurique). Le rendement à l'équilibre ne change pas." },
      { q: "Comment augmenter le rendement d'une estérification ?", a: "En mettant un réactif en excès ou en éliminant un produit (ester ou eau) au fur et à mesure." },
    ],
    exercises: [
      {
        title: "Synthèse du méthanoate d'éthyle",
        statement: String.raw`Le méthanoate d'éthyle est un ester à odeur de rhum. On le prépare en chauffant à reflux un mélange de 0,50 mol d'acide méthanoïque $\mathrm{HCOOH}$ et de 0,50 mol d'éthanol $\mathrm{CH_3{-}CH_2{-}OH}$, avec quelques gouttes d'acide sulfurique. Quand le système n'évolue plus, il contient 0,33 mol d'ester.

1. Écris l'équation de la réaction avec les formules semi-développées.
2. Quel est le rôle du chauffage à reflux ? Celui de l'acide sulfurique ?
3. Dresse le tableau d'avancement et donne la composition du mélange à l'état final.
4. Calcule le rendement de la synthèse. La transformation est-elle totale ?
5. Calcule le quotient de réaction à l'état final. Que représente cette valeur ?
6. Propose deux moyens d'augmenter le rendement.`,
        solution: String.raw`**1.** $\mathrm{H{-}COOH + CH_3{-}CH_2{-}OH \rightleftharpoons H{-}COO{-}CH_2{-}CH_3 + H_2O}$

**2.** Le chauffage accélère la réaction ; le montage à reflux évite les pertes de matière, car les vapeurs se condensent dans le réfrigérant et retombent dans le ballon. L'acide sulfurique est un catalyseur : il accélère la réaction sans modifier l'état final.

**3.**

| État | Avancement | acide | $+$ alcool | $\rightleftharpoons$ ester | $+$ eau |
|---|---|---|---|---|---|
| Initial | $0$ | $0{,}50$ | $0{,}50$ | $0$ | $0$ |
| Final | $x_f$ | $0{,}50 - x_f$ | $0{,}50 - x_f$ | $x_f$ | $x_f$ |

$x_f = n(\text{ester})_f = 0{,}33$ mol. Composition finale :

- ester : 0,33 mol ; eau : 0,33 mol ;
- acide : $0{,}50 - 0{,}33 = 0{,}17$ mol ; alcool : 0,17 mol.

**4.** Si la transformation était totale : $x_{max} = 0{,}50$ mol, donc $n_{\text{max}} = 0{,}50$ mol d'ester.

$$\eta = \frac{0{,}33}{0{,}50} = 0{,}66 = 66\ \%$$

Le rendement est inférieur à 100 % et il reste les deux réactifs : la transformation est limitée.

**5.**

$$Q_{r,f} = \frac{n(\text{ester}) \times n(\text{eau})}{n(\text{acide}) \times n(\text{alcool})} = \frac{0{,}33 \times 0{,}33}{0{,}17 \times 0{,}17} = 3{,}8$$

Le système n'évolue plus : il est à l'équilibre. Cette valeur est donc la constante d'équilibre $K$ de la réaction, proche de 4.

**6.** On peut utiliser un excès de l'un des réactifs (par exemple l'éthanol), ou éliminer un produit au fur et à mesure (distiller l'ester, qui est ici l'espèce la plus volatile, ou retirer l'eau). Dans les deux cas $Q_r$ devient inférieur à $K$ et l'équilibre est déplacé dans le sens direct.`,
      },
      {
        title: "Un arôme d'ananas",
        statement: String.raw`Le butanoate d'éthyle est utilisé comme arôme d'ananas. On le synthétise à partir de 17,6 g d'acide butanoïque et de 23,0 g d'éthanol, en présence d'acide sulfurique, par chauffage à reflux pendant une heure. Après séparation et purification, on obtient 19,7 g d'ester.

Données : $M(\text{acide butanoïque}) = 88{,}0$ g/mol ; $M(\text{éthanol}) = 46{,}0$ g/mol ; $M(\text{ester}) = 116{,}0$ g/mol.

1. Donne les formules semi-développées de l'acide butanoïque, de l'éthanol et du butanoate d'éthyle. Écris l'équation de la réaction.
2. Calcule les quantités de matière initiales des réactifs. Quel est le réactif limitant ?
3. Quelle quantité maximale d'ester pourrait-on obtenir ?
4. Calcule le rendement de la synthèse.
5. Un mélange équimolaire donnerait un rendement de 67 % à l'équilibre. Explique pourquoi le rendement est meilleur ici.
6. Écris l'équation de l'hydrolyse du butanoate d'éthyle.`,
        solution: String.raw`**1.** Acide butanoïque : $\mathrm{CH_3{-}CH_2{-}CH_2{-}COOH}$. Éthanol : $\mathrm{CH_3{-}CH_2{-}OH}$. Butanoate d'éthyle : $\mathrm{CH_3{-}CH_2{-}CH_2{-}COO{-}CH_2{-}CH_3}$.

$$\mathrm{CH_3{-}CH_2{-}CH_2{-}COOH + CH_3{-}CH_2{-}OH \rightleftharpoons CH_3{-}CH_2{-}CH_2{-}COO{-}CH_2{-}CH_3 + H_2O}$$

**2.** $n(\text{acide}) = \dfrac{17{,}6}{88{,}0} = 0{,}200$ mol.

$n(\text{alcool}) = \dfrac{23{,}0}{46{,}0} = 0{,}500$ mol.

Les nombres stœchiométriques valent 1 et $0{,}200 < 0{,}500$ : le réactif limitant est l'**acide butanoïque**. L'éthanol est en excès.

**3.** Si la transformation était totale, tout l'acide réagirait : $n_{\text{max}}(\text{ester}) = 0{,}200$ mol.

**4.** $n_{\text{obtenu}} = \dfrac{19{,}7}{116{,}0} = 0{,}170$ mol.

$$\eta = \frac{n_{\text{obtenu}}}{n_{\text{max}}} = \frac{0{,}170}{0{,}200} = 0{,}85 = 85\ \%$$

**5.** L'éthanol est en large excès (0,500 mol pour 0,200 mol d'acide). Un excès de réactif diminue le quotient de réaction, qui reste plus longtemps inférieur à $K$ : l'équilibre est déplacé dans le sens direct, celui de la formation de l'ester. Une plus grande part de l'acide, réactif limitant, est transformée.

**6.** $\mathrm{CH_3{-}CH_2{-}CH_2{-}COO{-}CH_2{-}CH_3 + H_2O \rightleftharpoons CH_3{-}CH_2{-}CH_2{-}COOH + CH_3{-}CH_2{-}OH}$`,
      },
    ],
  },
];
