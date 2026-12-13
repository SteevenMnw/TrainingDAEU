// Mathématiques niveau 2 (UC2 obligatoire du DAEU B, Université d'Artois).
// Rédaction originale. Les formules sont en LaTeX (KaTeX), d'où l'usage de String.raw.

const PART = "Niveau 2 · Programme de l'examen";
const MT = "https://www.maths-et-tiques.fr/telech/";
const XY1 = "https://xymaths.fr/Lycee/premiere-generale-specialite-mathematiques/Cours/";
const LA1 = "https://lyceedadultes.fr/sitepedagogique/documents/math/math1spe/";
const UGA = "https://www-fourier.univ-grenoble-alpes.fr/~meilhan/";

export default [
  // ---------------------------------------------------------------------------
  // 1. SECOND DEGRÉ
  // ---------------------------------------------------------------------------
  {
    id: "second-degre",
    part: PART,
    title: "Équations et inéquations du second degré",
    summary:
      "Résoudre une équation ou une inéquation du second degré avec le discriminant, factoriser un trinôme, trouver son signe et décrire sa parabole.",
    minutes: 40,
    objectives: [
      "Calculer le discriminant et en déduire le nombre de solutions d'une équation du second degré",
      "Calculer les racines et factoriser un trinôme",
      "Dresser le tableau de signes d'un trinôme et résoudre une inéquation",
      "Écrire la forme canonique et donner le sommet de la parabole",
    ],
    lesson: String.raw`## 1. Le trinôme du second degré

Un **trinôme du second degré** est une expression de la forme

$$f(x) = ax^2 + bx + c \quad \text{avec } a \neq 0.$$

Les nombres $a$, $b$ et $c$ sont les **coefficients**. Avant tout calcul, repère-les avec leur signe. Par exemple, dans $-x^2 + 4x - 3$, on a $a = -1$, $b = 4$ et $c = -3$.

Une **racine** du trinôme est une valeur de $x$ pour laquelle $f(x) = 0$. Chercher les racines, c'est résoudre l'équation $ax^2 + bx + c = 0$.

## 2. Le discriminant

### Définition

Le **discriminant** du trinôme est le nombre

$$\Delta = b^2 - 4ac.$$

### Nombre de solutions

| Signe de $\Delta$ | Solutions de $ax^2 + bx + c = 0$ | Factorisation |
|---|---|---|
| $\Delta > 0$ | deux solutions : $x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ et $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$ | $a(x - x_1)(x - x_2)$ |
| $\Delta = 0$ | une seule solution (racine double) : $x_0 = -\dfrac{b}{2a}$ | $a(x - x_0)^2$ |
| $\Delta < 0$ | aucune solution réelle | pas de factorisation |

### Méthode pas à pas

1. Mets l'équation sous la forme $ax^2 + bx + c = 0$ (tout dans le même membre).
2. Relève $a$, $b$, $c$ avec leurs signes.
3. Calcule $\Delta = b^2 - 4ac$.
4. Conclus selon le signe de $\Delta$ et calcule les racines si elles existent.

### Exemple 1 : résoudre $2x^2 - 5x - 3 = 0$

Ici $a = 2$, $b = -5$, $c = -3$.

$$\Delta = (-5)^2 - 4 \times 2 \times (-3) = 25 + 24 = 49.$$

$\Delta > 0$ et $\sqrt{49} = 7$, donc il y a deux solutions :

$$x_1 = \frac{5 - 7}{4} = -\frac{1}{2} \qquad x_2 = \frac{5 + 7}{4} = 3.$$

L'ensemble des solutions est $S = \left\{ -\frac{1}{2} \,;\, 3 \right\}$. On en déduit la factorisation :

$$2x^2 - 5x - 3 = 2\left(x + \frac{1}{2}\right)(x - 3).$$

### Quand le discriminant est inutile

Certaines équations se résolvent plus vite sans $\Delta$ :

- $x^2 = 9$ donne $x = 3$ ou $x = -3$ ;
- $x^2 - 4x = 0$ se factorise en $x(x - 4) = 0$, donc $x = 0$ ou $x = 4$ ;
- $x^2 + 5 = 0$ n'a pas de solution, car un carré n'est jamais négatif.

## 3. Signe du trinôme

### Propriété

- Si $\Delta > 0$ : le trinôme est **du signe de $a$ à l'extérieur des racines** et du signe contraire entre les racines.
- Si $\Delta = 0$ : le trinôme est du signe de $a$ partout, et il s'annule en $x_0$.
- Si $\Delta < 0$ : le trinôme est toujours du signe de $a$, sans jamais s'annuler.

### Exemple 2 : résoudre $-x^2 + 4x - 3 \geq 0$

On a $a = -1$, $b = 4$, $c = -3$, donc $\Delta = 16 - 4 \times (-1) \times (-3) = 16 - 12 = 4$.

Les racines sont :

$$x_1 = \frac{-4 + 2}{-2} = 1 \qquad x_2 = \frac{-4 - 2}{-2} = 3.$$

Comme $a = -1$ est négatif, le trinôme est négatif à l'extérieur des racines et positif entre elles.

| $x$ | $-\infty$ | | $1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $-x^2 + 4x - 3$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |

On veut que le trinôme soit positif ou nul : $S = [1 \,;\, 3]$. Les crochets sont fermés parce que l'inégalité est large (les racines conviennent).

## 4. Forme canonique et parabole

### Forme canonique

Tout trinôme peut s'écrire

$$f(x) = a(x - \alpha)^2 + \beta \quad \text{avec } \alpha = -\frac{b}{2a} \text{ et } \beta = f(\alpha).$$

### La parabole

La courbe de $f$ est une **parabole**.

- Son **sommet** est le point $S(\alpha \,;\, \beta)$.
- Elle admet pour **axe de symétrie** la droite verticale d'équation $x = \alpha$.
- Si $a > 0$, elle est tournée vers le haut : $f$ admet un **minimum** $\beta$, atteint en $\alpha$.
- Si $a < 0$, elle est tournée vers le bas : $f$ admet un **maximum** $\beta$, atteint en $\alpha$.
- Les racines, quand elles existent, sont les abscisses des points où la parabole coupe l'axe des abscisses.

### Exemple 3 : forme canonique de $f(x) = x^2 - 6x + 5$

$$\alpha = -\frac{-6}{2 \times 1} = 3 \qquad \beta = f(3) = 9 - 18 + 5 = -4.$$

Donc $f(x) = (x - 3)^2 - 4$. La parabole a pour sommet $S(3 \,;\, -4)$. Comme $a = 1 > 0$, elle est tournée vers le haut et $f$ a pour minimum $-4$, atteint en $x = 3$.

| $x$ | $-\infty$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f(x)$ | | ↘ | $-4$ | ↗ | |

### Les trois formes d'un même trinôme

| Forme | Écriture | Ce qu'elle montre |
|---|---|---|
| développée | $ax^2 + bx + c$ | l'image de $0$ (c'est $c$) |
| factorisée | $a(x - x_1)(x - x_2)$ | les racines, le signe |
| canonique | $a(x - \alpha)^2 + \beta$ | le sommet, l'extremum |

À l'examen, choisis la forme la plus adaptée à la question posée.`,
    keyPoints: [
      String.raw`Discriminant : $\Delta = b^2 - 4ac$. Deux racines si $\Delta > 0$, une racine double si $\Delta = 0$, aucune si $\Delta < 0$.`,
      String.raw`Racines quand $\Delta > 0$ : $x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ et $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$.`,
      String.raw`Factorisation : $a(x - x_1)(x - x_2)$, sans oublier le coefficient $a$ devant.`,
      "Le trinôme est du signe de $a$ à l'extérieur des racines, du signe contraire entre les racines.",
      String.raw`Sommet de la parabole : $S(\alpha \,;\, \beta)$ avec $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$.`,
    ],
    pitfalls: [
      String.raw`Se tromper de signe dans $\Delta$ quand $c$ ou $a$ est négatif : $-4ac$ devient alors positif.`,
      "Oublier le coefficient $a$ dans la factorisation : $2x^2 - 8x + 6$ vaut $2(x-1)(x-3)$ et non $(x-1)(x-3)$.",
      "Résoudre une inéquation comme une équation : il faut un tableau de signes, pas seulement les racines.",
      "Diviser par $2$ au lieu de $2a$ dans la formule des racines.",
    ],
    sources: [
      { label: "Second degré, partie 1 : équations (cours de Première)", site: "maths-et-tiques.fr", url: MT + "19SecdegP1M.pdf" },
      { label: "Second degré, partie 2 : signe et inéquations (cours de Première)", site: "maths-et-tiques.fr", url: MT + "19SecdegP2M.pdf" },
      { label: "Cours sur le second degré", site: "xymaths.fr", url: XY1 + "Cours-2nd-degre.php" },
      { label: "Cours sur le second degré (Lycée d'Adultes de Paris)", site: "lyceedadultes.fr", url: LA1 + "01_second_degre/01_cours_second_degre.pdf" },
    ],
    quiz: [
      {
        q: "Quel est le discriminant du trinôme $x^2 - 5x + 6$ ?",
        choices: ["$49$", "$1$", "$-1$", "$11$"],
        answer: 1,
        explain: String.raw`$\Delta = b^2 - 4ac = (-5)^2 - 4 \times 1 \times 6 = 25 - 24 = 1$.`,
      },
      {
        q: "Combien de solutions réelles possède l'équation $x^2 + 2x + 5 = 0$ ?",
        choices: ["Deux solutions", "Une seule solution", "Aucune solution", "Une infinité de solutions"],
        answer: 2,
        explain: String.raw`$\Delta = 2^2 - 4 \times 1 \times 5 = 4 - 20 = -16$. Le discriminant est négatif, donc il n'y a aucune solution réelle.`,
      },
      {
        q: "Quelles sont les solutions de l'équation $x^2 - 5x + 6 = 0$ ?",
        choices: ["$-2$ et $-3$", "$1$ et $6$", "$-1$ et $6$", "$2$ et $3$"],
        answer: 3,
        explain: String.raw`$\Delta = 1$, donc $x_1 = \frac{5 - 1}{2} = 2$ et $x_2 = \frac{5 + 1}{2} = 3$. Vérification : $2^2 - 5 \times 2 + 6 = 0$.`,
      },
      {
        type: "input",
        q: "Calcule le discriminant du trinôme $3x^2 - 4x - 1$.",
        answer: 28,
        tolerance: 0,
        explain: String.raw`$\Delta = (-4)^2 - 4 \times 3 \times (-1) = 16 + 12 = 28$. Attention : $c$ est négatif, donc $-4ac$ est positif.`,
      },
      {
        q: "Quelle est la forme factorisée de $2x^2 - 8x + 6$ ?",
        choices: ["$2(x - 1)(x - 3)$", "$(x - 1)(x - 3)$", "$2(x + 1)(x + 3)$", "$(2x - 1)(x - 3)$"],
        answer: 0,
        explain: String.raw`$\Delta = 64 - 48 = 16$, les racines sont $\frac{8 - 4}{4} = 1$ et $\frac{8 + 4}{4} = 3$. La factorisation est $a(x - x_1)(x - x_2)$ avec $a = 2$.`,
      },
      {
        q: "Quel est l'ensemble des solutions de l'inéquation $x^2 - 4x + 3 < 0$ ?",
        choices: [
          String.raw`$]-\infty \,;\, 1[ \,\cup\, ]3 \,;\, +\infty[$`,
          String.raw`$[1 \,;\, 3]$`,
          String.raw`$]1 \,;\, 3[$`,
          String.raw`$]-3 \,;\, -1[$`,
        ],
        answer: 2,
        explain: "Les racines sont $1$ et $3$. Comme $a = 1 > 0$, le trinôme est négatif entre les racines. L'inégalité est stricte, donc les crochets sont ouverts.",
      },
      {
        q: "Quel est le sommet de la parabole d'équation $y = -2x^2 + 8x - 5$ ?",
        choices: ["$S(-2 ; -29)$", "$S(4 ; -5)$", "$S(2 ; -5)$", "$S(2 ; 3)$"],
        answer: 3,
        explain: String.raw`$\alpha = -\frac{b}{2a} = -\frac{8}{-4} = 2$ et $\beta = f(2) = -8 + 16 - 5 = 3$.`,
      },
      {
        type: "input",
        q: "Pour quelle valeur de $m$ l'équation $2x^2 - 8x + m = 0$ a-t-elle une seule solution ?",
        answer: 8,
        tolerance: 0,
        explain: String.raw`Il faut $\Delta = 0$, soit $64 - 8m = 0$, donc $m = 8$. L'équation devient $2(x - 2)^2 = 0$.`,
      },
    ],
    flashcards: [
      { q: "Formule du discriminant de $ax^2 + bx + c$", a: String.raw`$\Delta = b^2 - 4ac$` },
      {
        q: String.raw`Racines du trinôme quand $\Delta > 0$`,
        a: String.raw`$x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ et $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$`,
      },
      {
        q: String.raw`Que se passe-t-il quand $\Delta = 0$ ?`,
        a: String.raw`Une seule racine (double) : $x_0 = -\dfrac{b}{2a}$. Le trinôme s'écrit $a(x - x_0)^2$.`,
      },
      {
        q: "Règle du signe d'un trinôme qui a deux racines",
        a: "Il est du signe de $a$ à l'extérieur des racines et du signe contraire entre les racines.",
      },
      {
        q: "Coordonnées du sommet de la parabole $y = ax^2 + bx + c$",
        a: String.raw`$S(\alpha \,;\, \beta)$ avec $\alpha = -\dfrac{b}{2a}$ et $\beta = f(\alpha)$.`,
      },
      {
        q: "Dans quel sens est tournée la parabole ?",
        a: "Vers le haut si $a > 0$ (minimum au sommet), vers le bas si $a < 0$ (maximum au sommet).",
      },
    ],
    exercises: [
      {
        title: "Étude complète d'un trinôme",
        statement: String.raw`On considère la fonction $f$ définie sur $\mathbb{R}$ par $f(x) = -x^2 + 2x + 8$.

1. Résoudre l'équation $f(x) = 0$.
2. En déduire la forme factorisée de $f(x)$.
3. Déterminer la forme canonique de $f(x)$.
4. Dresser le tableau de signes de $f(x)$, puis résoudre l'inéquation $f(x) > 0$.
5. La fonction $f$ admet-elle un maximum ou un minimum ? Préciser sa valeur et la valeur de $x$ pour laquelle il est atteint.`,
        solution: String.raw`**1.** On a $a = -1$, $b = 2$, $c = 8$.

$$\Delta = 2^2 - 4 \times (-1) \times 8 = 4 + 32 = 36.$$

$\Delta > 0$ et $\sqrt{36} = 6$, donc l'équation a deux solutions :

$$x_1 = \frac{-2 + 6}{2 \times (-1)} = \frac{4}{-2} = -2 \qquad x_2 = \frac{-2 - 6}{-2} = \frac{-8}{-2} = 4.$$

$S = \{-2 \,;\, 4\}$.

**2.** $f(x) = a(x - x_1)(x - x_2) = -(x + 2)(x - 4)$.

**3.** $\alpha = -\dfrac{b}{2a} = -\dfrac{2}{-2} = 1$ et $\beta = f(1) = -1 + 2 + 8 = 9$.

Donc $f(x) = -(x - 1)^2 + 9$.

**4.** Comme $a = -1 < 0$, le trinôme est négatif à l'extérieur des racines et positif entre les racines.

| $x$ | $-\infty$ | | $-2$ | | $4$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |

L'inéquation $f(x) > 0$ a pour ensemble de solutions $S = \,]-2 \,;\, 4[$ (crochets ouverts car l'inégalité est stricte).

**5.** Comme $a < 0$, la parabole est tournée vers le bas : $f$ admet un **maximum**. D'après la forme canonique, ce maximum vaut $9$ et il est atteint pour $x = 1$.`,
      },
      {
        title: "Problème : dimensions d'un terrain",
        statement: String.raw`Un terrain rectangulaire a un périmètre de $34$ m. On note $x$ sa largeur, en mètres.

1. Exprimer la longueur du terrain en fonction de $x$, puis montrer que son aire vaut $A(x) = -x^2 + 17x$.
2. On veut que l'aire soit égale à $60\ \text{m}^2$. Déterminer les dimensions du terrain.
3. Pour quelles valeurs de $x$ l'aire est-elle supérieure ou égale à $60\ \text{m}^2$ ?
4. Pour quelle valeur de $x$ l'aire est-elle maximale ? Que vaut alors cette aire ?`,
        solution: String.raw`**1.** Le périmètre vaut $2 \times (\text{largeur} + \text{longueur}) = 34$, donc largeur $+$ longueur $= 17$. La longueur vaut $17 - x$.

L'aire est $A(x) = x(17 - x) = 17x - x^2 = -x^2 + 17x$.

**2.** On résout $-x^2 + 17x = 60$, c'est-à-dire $-x^2 + 17x - 60 = 0$.

$a = -1$, $b = 17$, $c = -60$ : $\Delta = 17^2 - 4 \times (-1) \times (-60) = 289 - 240 = 49$.

$$x_1 = \frac{-17 + 7}{-2} = 5 \qquad x_2 = \frac{-17 - 7}{-2} = 12.$$

Si $x = 5$, la longueur vaut $17 - 5 = 12$ ; si $x = 12$, elle vaut $5$. Dans les deux cas, le terrain mesure **5 m sur 12 m**. Vérification : $5 \times 12 = 60$ et $2 \times (5 + 12) = 34$.

**3.** On résout $-x^2 + 17x - 60 \geq 0$. Ce trinôme a pour racines $5$ et $12$ et $a = -1 < 0$ : il est positif entre les racines.

Donc l'aire est supérieure ou égale à $60\ \text{m}^2$ pour $x \in [5 \,;\, 12]$.

**4.** $A$ est un trinôme avec $a = -1 < 0$ : il admet un maximum, atteint en

$$\alpha = -\frac{b}{2a} = -\frac{17}{-2} = 8{,}5.$$

$A(8{,}5) = 8{,}5 \times (17 - 8{,}5) = 8{,}5 \times 8{,}5 = 72{,}25$.

L'aire est maximale pour $x = 8{,}5$ m (le terrain est alors un carré) et elle vaut $72{,}25\ \text{m}^2$.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. FONCTIONS AFFINES
  // ---------------------------------------------------------------------------
  {
    id: "fonctions-affines",
    part: PART,
    title: "Fonctions linéaires et affines",
    summary:
      "Calculer une image et un antécédent, lire un graphique, puis étudier une fonction affine : droite, variations, signe et expression à partir de deux points.",
    minutes: 30,
    objectives: [
      "Calculer une image, chercher un antécédent et les lire sur un graphique",
      "Reconnaître une fonction affine ou linéaire et tracer sa droite",
      "Donner le sens de variation et le tableau de signes de $ax + b$",
      "Déterminer l'expression d'une fonction affine à partir de deux points",
    ],
    lesson: String.raw`## 1. Généralités sur les fonctions

### Image et antécédent

Une **fonction** $f$ associe à chaque nombre $x$ d'un ensemble (son **ensemble de définition**) un seul nombre, noté $f(x)$.

- $f(x)$ est l'**image** de $x$ par $f$. Un nombre a une seule image.
- Si $f(x) = k$, on dit que $x$ est un **antécédent** de $k$. Un nombre peut avoir zéro, un ou plusieurs antécédents.

**Par le calcul.** Pour une image, on remplace $x$ par la valeur. Pour un antécédent, on résout une équation.

Avec $f(x) = 2x - 3$ :

- image de $4$ : $f(4) = 2 \times 4 - 3 = 5$ ;
- antécédent de $7$ : on résout $2x - 3 = 7$, soit $2x = 10$, donc $x = 5$.

### Lecture graphique

La **courbe** de $f$ est l'ensemble des points de coordonnées $(x \,;\, f(x))$. Les $x$ se lisent sur l'axe horizontal (abscisses), les images sur l'axe vertical (ordonnées).

| Ce qu'on cherche | Comment lire |
|---|---|
| l'image de $2$ | on part de $2$ sur l'axe des abscisses, on rejoint la courbe verticalement, on lit l'ordonnée |
| les antécédents de $3$ | on trace la droite horizontale à la hauteur $3$, on lit les abscisses des points d'intersection avec la courbe |
| les solutions de $f(x) = 0$ | abscisses des points où la courbe coupe l'axe des abscisses |
| le signe de $f(x)$ | positif quand la courbe est au-dessus de l'axe des abscisses, négatif quand elle est au-dessous |

Une lecture graphique donne des valeurs approchées : écris « environ » si le point ne tombe pas sur le quadrillage.

## 2. Fonctions affines et linéaires

### Définition

Une fonction **affine** est une fonction de la forme

$$f(x) = ax + b$$

où $a$ et $b$ sont deux nombres fixés.

- Si $b = 0$, $f(x) = ax$ : la fonction est **linéaire**. Elle traduit une situation de proportionnalité.
- Si $a = 0$, $f(x) = b$ : la fonction est **constante**.

### Représentation graphique

La courbe d'une fonction affine est une **droite**.

- $b$ est l'**ordonnée à l'origine** : la droite passe par le point $(0 \,;\, b)$.
- $a$ est le **coefficient directeur** : quand $x$ augmente de $1$, $f(x)$ varie de $a$.
- La droite d'une fonction linéaire passe par l'origine du repère.

Pour tracer la droite, deux points suffisent. Pour $f(x) = 2x - 3$ : $f(0) = -3$ et $f(2) = 1$, on place $(0 \,;\, -3)$ et $(2 \,;\, 1)$ puis on trace à la règle.

### Calcul du coefficient directeur

Si la droite passe par $A(x_A \,;\, y_A)$ et $B(x_B \,;\, y_B)$ avec $x_A \neq x_B$ :

$$a = \frac{y_B - y_A}{x_B - x_A}.$$

C'est « la différence des ordonnées divisée par la différence des abscisses », en gardant le même ordre en haut et en bas.

## 3. Variations et signe

### Sens de variation

| Signe de $a$ | Sens de variation de $f(x) = ax + b$ | Allure de la droite |
|---|---|---|
| $a > 0$ | strictement croissante sur $\mathbb{R}$ | elle monte |
| $a < 0$ | strictement décroissante sur $\mathbb{R}$ | elle descend |
| $a = 0$ | constante | horizontale |

Le nombre $b$ ne joue aucun rôle dans le sens de variation.

### Signe de $ax + b$

Si $a \neq 0$, $ax + b$ s'annule pour $x = -\dfrac{b}{a}$. Le signe est celui de $a$ **à droite** de cette valeur.

### Exemple 1 : signe de $-2x + 6$

On résout $-2x + 6 = 0$ : $-2x = -6$, donc $x = 3$. Comme $a = -2$ est négatif, la fonction est décroissante : elle est positive avant $3$, négative après.

| $x$ | $-\infty$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|
| $-2x + 6$ | | $+$ | $0$ | $-$ | |

Ainsi, l'inéquation $-2x + 6 > 0$ a pour solutions $x < 3$, soit $S = \,]-\infty \,;\, 3[$.

**Rappel sur les inéquations.** Quand on multiplie ou divise les deux membres par un nombre **négatif**, on change le sens de l'inégalité : $-2x > -6$ donne $x < 3$.

## 4. Déterminer une fonction affine à partir de deux points

### Méthode

1. Calcule $a$ avec la formule du coefficient directeur.
2. Remplace dans $y = ax + b$ les coordonnées d'un des deux points pour trouver $b$.
3. Vérifie avec l'autre point.

### Exemple 2 : la droite passe par $A(1 \,;\, 2)$ et $B(4 \,;\, 11)$

**Étape 1.** $a = \dfrac{11 - 2}{4 - 1} = \dfrac{9}{3} = 3$.

**Étape 2.** Avec le point $A$ : $2 = 3 \times 1 + b$, donc $b = 2 - 3 = -1$.

**Étape 3.** Vérification avec $B$ : $3 \times 4 - 1 = 11$. C'est correct.

Donc $f(x) = 3x - 1$.

### Exemple 3 : une situation concrète

Un artisan facture $40$ euros de déplacement, puis $35$ euros par heure de travail. Le prix pour $x$ heures est $p(x) = 35x + 40$. C'est une fonction affine : $a = 35$ (prix d'une heure) et $b = 40$ (coût fixe).

- Pour $3$ heures : $p(3) = 35 \times 3 + 40 = 145$ euros.
- Une facture de $250$ euros correspond à $35x + 40 = 250$, soit $35x = 210$, donc $x = 6$ heures.

Sans les frais de déplacement, on aurait $p(x) = 35x$ : une fonction linéaire, où le prix est proportionnel à la durée.`,
    keyPoints: [
      "Une image se calcule en remplaçant $x$ ; un antécédent se trouve en résolvant une équation.",
      "$f(x) = ax + b$ : $a$ est le coefficient directeur, $b$ l'ordonnée à l'origine. Si $b = 0$, la fonction est linéaire.",
      String.raw`Coefficient directeur avec deux points : $a = \dfrac{y_B - y_A}{x_B - x_A}$.`,
      "Si $a > 0$ la fonction est croissante, si $a < 0$ elle est décroissante.",
      String.raw`$ax + b$ s'annule en $-\dfrac{b}{a}$ et prend le signe de $a$ à droite de cette valeur.`,
    ],
    pitfalls: [
      "Confondre image et antécédent : l'image de $4$ est $f(4)$, un antécédent de $4$ est une solution de $f(x) = 4$.",
      "Inverser le quotient du coefficient directeur : ce sont les ordonnées en haut, les abscisses en bas.",
      "Oublier de changer le sens de l'inégalité quand on divise par un nombre négatif.",
      "Croire que le signe de $b$ donne le sens de variation : seul le signe de $a$ compte.",
    ],
    sources: [
      { label: "Notion de fonction : image, antécédent, courbe", site: "maths-et-tiques.fr", url: MT + "19FonctionNotionM.pdf" },
      { label: "Fonctions de référence", site: "maths-et-tiques.fr", url: MT + "19FonctionsReferenceM.pdf" },
      { label: "Cours de Seconde sur les fonctions usuelles", site: "xymaths.fr", url: "https://xymaths.fr/Lycee/2nde/Cours-2nde/Cours-Fonctions-usuelles.php" },
      { label: "Cours de DAEU B : fonctions (J.-B. Meilhan)", site: "univ-grenoble-alpes.fr", url: UGA + "DAEU/Fonctions.pdf" },
    ],
    quiz: [
      {
        q: "Soit $f(x) = 3x - 2$. Quelle est l'image de $4$ par $f$ ?",
        choices: ["$2$", "$14$", "$10$", "$5$"],
        answer: 2,
        explain: String.raw`$f(4) = 3 \times 4 - 2 = 12 - 2 = 10$. La valeur $2$ est l'antécédent de $4$, pas son image.`,
      },
      {
        q: "Soit $f(x) = 3x - 2$. Quel est l'antécédent de $7$ par $f$ ?",
        choices: ["$3$", "$19$", String.raw`$\frac{5}{3}$`, "$9$"],
        answer: 0,
        explain: "On résout $3x - 2 = 7$ : $3x = 9$, donc $x = 3$. La valeur $19$ est l'image de $7$.",
      },
      {
        q: "Laquelle de ces fonctions est linéaire ?",
        choices: ["$f(x) = 2x + 1$", "$f(x) = x^2$", "$f(x) = 5$", "$f(x) = -4x$"],
        answer: 3,
        explain: "Une fonction linéaire s'écrit $f(x) = ax$ : c'est une fonction affine dont l'ordonnée à l'origine est nulle.",
      },
      {
        q: "Une droite passe par $A(1 ; 3)$ et $B(3 ; 7)$. Quel est son coefficient directeur ?",
        choices: [String.raw`$\frac{1}{2}$`, "$2$", "$4$", "$-2$"],
        answer: 1,
        explain: String.raw`$a = \frac{y_B - y_A}{x_B - x_A} = \frac{7 - 3}{3 - 1} = \frac{4}{2} = 2$.`,
      },
      {
        q: "Quel est le sens de variation de la fonction $f(x) = -2x + 5$ ?",
        choices: [
          "Croissante, car $5$ est positif",
          "Décroissante, car le coefficient directeur $-2$ est négatif",
          "Croissante puis décroissante",
          "Constante",
        ],
        answer: 1,
        explain: "Le sens de variation d'une fonction affine dépend uniquement du signe de $a$. Ici $a = -2 < 0$, donc $f$ est décroissante.",
      },
      {
        type: "input",
        q: "$f$ est une fonction affine telle que $f(0) = 4$ et $f(2) = 10$. Calcule $f(5)$.",
        answer: 19,
        tolerance: 0,
        explain: String.raw`$b = f(0) = 4$ et $a = \frac{10 - 4}{2 - 0} = 3$, donc $f(x) = 3x + 4$ et $f(5) = 15 + 4 = 19$.`,
      },
      {
        q: "Pour quelles valeurs de $x$ a-t-on $3x - 12 > 0$ ?",
        choices: ["$x < 4$", "$x > -4$", "$x > 4$", "$x > 12$"],
        answer: 2,
        explain: "$3x - 12 > 0$ donne $3x > 12$, donc $x > 4$. On divise par $3$, nombre positif : le sens de l'inégalité ne change pas.",
      },
      {
        q: "Quelle fonction affine a une droite qui passe par $A(-1 ; 5)$ et $B(2 ; -1)$ ?",
        choices: [
          "$f(x) = 2x + 7$",
          "$f(x) = -2x + 5$",
          String.raw`$f(x) = -\frac{1}{2}x + \frac{9}{2}$`,
          "$f(x) = -2x + 3$",
        ],
        answer: 3,
        explain: String.raw`$a = \frac{-1 - 5}{2 - (-1)} = \frac{-6}{3} = -2$. Avec $A$ : $5 = -2 \times (-1) + b$, donc $b = 3$. Vérification avec $B$ : $-2 \times 2 + 3 = -1$.`,
      },
    ],
    flashcards: [
      { q: "Forme générale d'une fonction affine", a: "$f(x) = ax + b$, avec $a$ le coefficient directeur et $b$ l'ordonnée à l'origine." },
      { q: "Différence entre fonction linéaire et fonction affine", a: "Une fonction linéaire est une fonction affine avec $b = 0$ : $f(x) = ax$. Sa droite passe par l'origine." },
      {
        q: "Coefficient directeur de la droite $(AB)$",
        a: String.raw`$a = \dfrac{y_B - y_A}{x_B - x_A}$ (avec $x_A \neq x_B$).`,
      },
      { q: "Comment trouver un antécédent de $k$ par $f$ ?", a: "On résout l'équation $f(x) = k$." },
      {
        q: String.raw`Signe de $ax + b$ (avec $a \neq 0$)`,
        a: String.raw`Il s'annule en $x = -\dfrac{b}{a}$ ; il est du signe de $a$ à droite de cette valeur, du signe contraire à gauche.`,
      },
      { q: "Sens de variation d'une fonction affine", a: "Croissante si $a > 0$, décroissante si $a < 0$, constante si $a = 0$." },
    ],
    exercises: [
      {
        title: "Comparer deux tarifs",
        statement: String.raw`Une salle de sport propose deux tarifs mensuels :

- **tarif A** : $8$ euros la séance ;
- **tarif B** : un abonnement de $60$ euros, puis $3$ euros la séance.

On note $x$ le nombre de séances dans le mois, $f(x)$ le prix payé avec le tarif A et $g(x)$ le prix payé avec le tarif B.

1. Exprimer $f(x)$ et $g(x)$ en fonction de $x$. Préciser la nature de chaque fonction.
2. Calculer le prix payé avec chaque tarif pour $10$ séances.
3. Avec le tarif B, combien de séances peut-on faire pour $105$ euros ?
4. Résoudre l'inéquation $8x > 3x + 60$ et interpréter le résultat.`,
        solution: String.raw`**1.** $f(x) = 8x$ : c'est une fonction linéaire (le prix est proportionnel au nombre de séances).

$g(x) = 3x + 60$ : c'est une fonction affine, de coefficient directeur $3$ et d'ordonnée à l'origine $60$.

**2.** $f(10) = 8 \times 10 = 80$ et $g(10) = 3 \times 10 + 60 = 90$.

Pour $10$ séances, on paie $80$ euros avec le tarif A et $90$ euros avec le tarif B.

**3.** On cherche l'antécédent de $105$ par $g$ : $3x + 60 = 105$, soit $3x = 45$, donc $x = 15$.

Avec $105$ euros, on peut faire $15$ séances au tarif B.

**4.** $8x > 3x + 60$ équivaut à $8x - 3x > 60$, soit $5x > 60$, donc $x > 12$ (on divise par $5$, positif : le sens ne change pas).

**Interprétation.** Le tarif A coûte plus cher que le tarif B dès que le nombre de séances dépasse $12$. Donc :

- jusqu'à $11$ séances, le tarif A est le plus avantageux ;
- pour $12$ séances, les deux tarifs coûtent le même prix ($8 \times 12 = 96$ et $3 \times 12 + 60 = 96$) ;
- à partir de $13$ séances, le tarif B est le plus avantageux.`,
      },
      {
        title: "Retrouver et étudier une fonction affine",
        statement: String.raw`$f$ est une fonction affine telle que $f(2) = 1$ et $f(6) = -7$.

1. Déterminer l'expression de $f(x)$.
2. Donner le sens de variation de $f$.
3. Déterminer les coordonnées des points d'intersection de la droite représentant $f$ avec les deux axes du repère.
4. Dresser le tableau de signes de $f(x)$.
5. Déterminer l'antécédent de $11$ par $f$, puis résoudre l'inéquation $f(x) \leq 3$.`,
        solution: String.raw`**1.** $f(x) = ax + b$ avec

$$a = \frac{f(6) - f(2)}{6 - 2} = \frac{-7 - 1}{4} = \frac{-8}{4} = -2.$$

Comme $f(2) = 1$ : $-2 \times 2 + b = 1$, donc $b = 1 + 4 = 5$.

Vérification : $-2 \times 6 + 5 = -7$. Donc $f(x) = -2x + 5$.

**2.** Le coefficient directeur $a = -2$ est négatif, donc $f$ est strictement décroissante sur $\mathbb{R}$.

**3.** Avec l'axe des ordonnées : $f(0) = 5$, le point est $(0 \,;\, 5)$.

Avec l'axe des abscisses : $-2x + 5 = 0$ donne $x = \dfrac{5}{2} = 2{,}5$, le point est $(2{,}5 \,;\, 0)$.

**4.** $f$ s'annule en $2{,}5$ et elle est décroissante :

| $x$ | $-\infty$ | | $2{,}5$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f(x)$ | | $+$ | $0$ | $-$ | |

**5.** Antécédent de $11$ : $-2x + 5 = 11$, soit $-2x = 6$, donc $x = -3$.

Inéquation : $-2x + 5 \leq 3$ équivaut à $-2x \leq -2$. On divise par $-2$, nombre négatif, donc on change le sens de l'inégalité : $x \geq 1$.

$S = [1 \,;\, +\infty[$.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. DÉRIVATION
  // ---------------------------------------------------------------------------
  {
    id: "derivation",
    part: PART,
    title: "Dérivation : nombre dérivé et calculs de dérivées",
    summary:
      "Comprendre ce qu'est un nombre dérivé et calculer la dérivée d'une fonction avec les formules usuelles, la somme, le produit et le quotient.",
    minutes: 40,
    objectives: [
      "Calculer un taux de variation et un nombre dérivé à partir de la définition",
      "Interpréter le nombre dérivé comme le coefficient directeur de la tangente",
      "Connaître les dérivées des fonctions usuelles",
      "Dériver une somme, un produit par un réel, un produit et un quotient",
    ],
    lesson: String.raw`## 1. Le nombre dérivé

### Taux de variation

Soit $f$ une fonction et $a$ un nombre. Pour un petit nombre $h \neq 0$, le **taux de variation** de $f$ entre $a$ et $a + h$ est

$$\frac{f(a + h) - f(a)}{h}.$$

C'est le coefficient directeur de la droite qui passe par les points de la courbe d'abscisses $a$ et $a + h$ (une **sécante**).

### Définition

Quand $h$ se rapproche de $0$, si ce taux se rapproche d'un nombre fixe, ce nombre est appelé **nombre dérivé de $f$ en $a$**. On le note $f'(a)$ :

$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}.$$

### Interprétation graphique

Quand $h$ tend vers $0$, la sécante se rapproche d'une droite limite : la **tangente** à la courbe au point d'abscisse $a$.

> $f'(a)$ est le **coefficient directeur de la tangente** à la courbe de $f$ au point d'abscisse $a$.

Si $f'(a) > 0$ la tangente monte, si $f'(a) < 0$ elle descend, si $f'(a) = 0$ elle est horizontale.

### Exemple 1 : nombre dérivé de $f(x) = x^2$ en $a = 3$

$$\frac{f(3 + h) - f(3)}{h} = \frac{(3 + h)^2 - 9}{h} = \frac{9 + 6h + h^2 - 9}{h} = \frac{h(6 + h)}{h} = 6 + h.$$

Quand $h$ tend vers $0$, $6 + h$ tend vers $6$. Donc $f'(3) = 6$.

## 2. La fonction dérivée

Plutôt que de refaire ce calcul pour chaque valeur de $a$, on utilise la **fonction dérivée** $f'$, qui à chaque $x$ associe le nombre dérivé $f'(x)$. On la calcule avec des formules à connaître par cœur.

### Dérivées usuelles

| Fonction $f(x)$ | Dérivée $f'(x)$ | Valable sur |
|---|---|---|
| $k$ (constante) | $0$ | $\mathbb{R}$ |
| $x$ | $1$ | $\mathbb{R}$ |
| $x^2$ | $2x$ | $\mathbb{R}$ |
| $x^3$ | $3x^2$ | $\mathbb{R}$ |
| $x^n$ ($n$ entier, $n \geq 1$) | $n\,x^{n-1}$ | $\mathbb{R}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ | $x \neq 0$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ | $x > 0$ |

Avec la formule $2x$ pour $x^2$, on retrouve bien $f'(3) = 2 \times 3 = 6$.

### Opérations

$u$ et $v$ sont deux fonctions dérivables, $k$ est un nombre.

| Fonction | Dérivée |
|---|---|
| $u + v$ | $u' + v'$ |
| $k \times u$ | $k \times u'$ |
| $u \times v$ | $u'v + uv'$ |
| $\dfrac{1}{v}$ | $-\dfrac{v'}{v^2}$ |
| $\dfrac{u}{v}$ | $\dfrac{u'v - uv'}{v^2}$ |

Les deux dernières formules sont valables là où $v(x) \neq 0$.

## 3. Méthode et exemples

### Dériver un polynôme

On dérive terme par terme : chaque constante multiplicative reste devant, et le terme constant disparaît.

**Exemple 2.** $f(x) = 4x^3 - 5x^2 + 2x - 7$.

$$f'(x) = 4 \times 3x^2 - 5 \times 2x + 2 \times 1 - 0 = 12x^2 - 10x + 2.$$

### Dériver un produit

1. Identifie $u$ et $v$.
2. Calcule $u'$ et $v'$.
3. Applique $u'v + uv'$, puis développe et réduis.

**Exemple 3.** $g(x) = (2x + 1)(x^2 - 3)$.

On pose $u(x) = 2x + 1$ et $v(x) = x^2 - 3$, donc $u'(x) = 2$ et $v'(x) = 2x$.

$$g'(x) = 2(x^2 - 3) + (2x + 1) \times 2x = 2x^2 - 6 + 4x^2 + 2x = 6x^2 + 2x - 6.$$

*Vérification.* En développant d'abord : $g(x) = 2x^3 + x^2 - 6x - 3$, donc $g'(x) = 6x^2 + 2x - 6$. On retrouve le même résultat.

### Dériver un quotient

1. Identifie $u$ (numérateur) et $v$ (dénominateur).
2. Calcule $u'$ et $v'$.
3. Applique $\dfrac{u'v - uv'}{v^2}$. Développe le numérateur, mais **laisse le dénominateur au carré sans le développer**.

**Exemple 4.** $h(x) = \dfrac{3x - 1}{x + 2}$ pour $x \neq -2$.

$u(x) = 3x - 1$, $v(x) = x + 2$, donc $u'(x) = 3$ et $v'(x) = 1$.

$$h'(x) = \frac{3(x + 2) - (3x - 1) \times 1}{(x + 2)^2} = \frac{3x + 6 - 3x + 1}{(x + 2)^2} = \frac{7}{(x + 2)^2}.$$

Remarque les parenthèses autour de $(3x - 1)$ : le signe moins s'applique à tout le produit $uv'$.

### Calculer un nombre dérivé avec la fonction dérivée

**Exemple 5.** Pour $f(x) = 4x^3 - 5x^2 + 2x - 7$, on a trouvé $f'(x) = 12x^2 - 10x + 2$. Alors

$$f'(1) = 12 - 10 + 2 = 4.$$

La tangente à la courbe de $f$ au point d'abscisse $1$ a pour coefficient directeur $4$.

## 4. À quoi sert la dérivée ?

Le signe de $f'(x)$ renseigne sur le sens de variation de $f$ : c'est l'outil central de l'étude de fonctions, traitée au chapitre suivant. Il faut donc savoir dériver vite et sans erreur avant d'aller plus loin.`,
    keyPoints: [
      String.raw`$f'(a)$ est la limite du taux de variation $\dfrac{f(a+h) - f(a)}{h}$ quand $h$ tend vers $0$.`,
      "$f'(a)$ est le coefficient directeur de la tangente à la courbe au point d'abscisse $a$.",
      String.raw`Dérivées usuelles : $(x^n)' = n\,x^{n-1}$, $\left(\dfrac{1}{x}\right)' = -\dfrac{1}{x^2}$, $(\sqrt{x})' = \dfrac{1}{2\sqrt{x}}$, et la dérivée d'une constante est $0$.`,
      "Somme et produit par un réel : $(u + v)' = u' + v'$ et $(ku)' = ku'$.",
      "Produit : $(uv)' = u'v + uv'$.",
      String.raw`Quotient : $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$.`,
    ],
    pitfalls: [
      "Écrire que la dérivée d'un produit est le produit des dérivées : $(uv)'$ n'est pas $u'v'$.",
      "Oublier les parenthèses dans $u'v - uv'$ : le signe moins porte sur tout le produit $uv'$.",
      "Garder le terme constant : la dérivée de $-7$ est $0$, pas $-7$.",
      "Confondre $f(a)$ (une ordonnée) et $f'(a)$ (une pente).",
    ],
    sources: [
      { label: "Dérivation, partie 1 : nombre dérivé et tangente", site: "maths-et-tiques.fr", url: MT + "19DeriP1M.pdf" },
      { label: "Dérivation, partie 2 : fonctions dérivées et opérations", site: "maths-et-tiques.fr", url: MT + "19DeriP2M.pdf" },
      { label: "Cours sur la dérivée des fonctions", site: "xymaths.fr", url: XY1 + "Cours-derivee-fonctions.php" },
      { label: "Cours de DAEU B : dérivation (J.-B. Meilhan)", site: "univ-grenoble-alpes.fr", url: UGA + "DAEU/Derivation.pdf" },
    ],
    quiz: [
      {
        q: "Quelle est la dérivée de $f(x) = x^3$ ?",
        choices: ["$3x$", "$x^2$", "$3x^2$", "$3x^3$"],
        answer: 2,
        explain: String.raw`On applique $(x^n)' = n\,x^{n-1}$ avec $n = 3$ : l'exposant passe devant et on le diminue de $1$.`,
      },
      {
        q: "Quelle est la dérivée de $f(x) = 5x - 3$ ?",
        choices: ["$5$", "$5x$", "$-3$", "$2$"],
        answer: 0,
        explain: "La dérivée de $5x$ est $5$ et la dérivée de la constante $-3$ est $0$.",
      },
      {
        q: "Quelle est la dérivée de $f(x) = 4x^2 - 3x + 1$ ?",
        choices: ["$8x - 2$", "$4x - 3$", "$8x^2 - 3$", "$8x - 3$"],
        answer: 3,
        explain: String.raw`$f'(x) = 4 \times 2x - 3 + 0 = 8x - 3$. Le terme constant $1$ a pour dérivée $0$.`,
      },
      {
        q: "Que représente graphiquement le nombre dérivé $f'(2)$ ?",
        choices: [
          "L'ordonnée du point de la courbe d'abscisse $2$",
          "Le coefficient directeur de la tangente à la courbe au point d'abscisse $2$",
          "L'abscisse du point où la courbe coupe l'axe des abscisses",
          "L'ordonnée à l'origine de la tangente au point d'abscisse $2$",
        ],
        answer: 1,
        explain: "Le nombre dérivé en $a$ est la pente de la tangente au point d'abscisse $a$. L'ordonnée du point, elle, est $f(2)$.",
      },
      {
        type: "input",
        q: "Soit $f(x) = x^2 - 4x$. Calcule $f'(3)$.",
        answer: 2,
        tolerance: 0,
        explain: String.raw`$f'(x) = 2x - 4$, donc $f'(3) = 2 \times 3 - 4 = 2$.`,
      },
      {
        q: "Quelle est la dérivée de $f(x) = (x + 1)(x^2 + 2)$ ?",
        choices: ["$2x$", "$3x^2 + 2x + 2$", "$3x^2 + 2$", "$x^2 + 2x + 2$"],
        answer: 1,
        explain: String.raw`Avec $u = x + 1$ et $v = x^2 + 2$ : $u'v + uv' = 1 \times (x^2 + 2) + (x + 1) \times 2x = 3x^2 + 2x + 2$. La réponse $2x$ correspond à l'erreur $u'v'$.`,
      },
      {
        q: String.raw`Quelle est la dérivée de $f(x) = \dfrac{2x + 1}{x - 3}$ (pour $x \neq 3$) ?`,
        choices: [
          String.raw`$\dfrac{7}{(x - 3)^2}$`,
          "$2$",
          String.raw`$\dfrac{-7}{x - 3}$`,
          String.raw`$\dfrac{-7}{(x - 3)^2}$`,
        ],
        answer: 3,
        explain: String.raw`$\dfrac{u'v - uv'}{v^2} = \dfrac{2(x - 3) - (2x + 1)}{(x - 3)^2} = \dfrac{2x - 6 - 2x - 1}{(x - 3)^2} = \dfrac{-7}{(x - 3)^2}$.`,
      },
      {
        q: String.raw`Soit $f(x) = \dfrac{3}{x} + x^2$ pour $x \neq 0$. Que vaut $f'(1)$ ?`,
        choices: ["$5$", "$4$", "$-1$", "$1$"],
        answer: 2,
        explain: String.raw`$f'(x) = -\dfrac{3}{x^2} + 2x$, donc $f'(1) = -3 + 2 = -1$. La valeur $4$ est $f(1)$, et $5$ vient de l'oubli du signe moins.`,
      },
    ],
    flashcards: [
      { q: "Dérivée de $x^n$", a: String.raw`$n\,x^{n-1}$. Par exemple $(x^3)' = 3x^2$.` },
      { q: String.raw`Dérivée de $\dfrac{1}{x}$`, a: String.raw`$-\dfrac{1}{x^2}$ (pour $x \neq 0$).` },
      { q: String.raw`Dérivée de $\sqrt{x}$`, a: String.raw`$\dfrac{1}{2\sqrt{x}}$ (pour $x > 0$).` },
      { q: String.raw`Dérivée d'un produit $u \times v$`, a: "$u'v + uv'$" },
      { q: String.raw`Dérivée d'un quotient $\dfrac{u}{v}$`, a: String.raw`$\dfrac{u'v - uv'}{v^2}$` },
      {
        q: "Définition du nombre dérivé $f'(a)$",
        a: String.raw`C'est la limite du taux de variation $\dfrac{f(a+h) - f(a)}{h}$ quand $h$ tend vers $0$. C'est la pente de la tangente au point d'abscisse $a$.`,
      },
    ],
    exercises: [
      {
        title: "Calculs de dérivées",
        statement: String.raw`Calculer la dérivée de chacune des fonctions suivantes.

1. $f(x) = 2x^3 - 9x^2 + 12x - 4$ sur $\mathbb{R}$.
2. $g(x) = (3x - 2)(x^2 + 1)$ sur $\mathbb{R}$.
3. $h(x) = \dfrac{x^2 + 1}{x - 1}$ pour $x \neq 1$.
4. $k(x) = 5\sqrt{x} - \dfrac{2}{x}$ pour $x > 0$.`,
        solution: String.raw`**1.** On dérive terme par terme :

$$f'(x) = 2 \times 3x^2 - 9 \times 2x + 12 = 6x^2 - 18x + 12.$$

**2.** $g = u \times v$ avec $u(x) = 3x - 2$ et $v(x) = x^2 + 1$, donc $u'(x) = 3$ et $v'(x) = 2x$.

$$g'(x) = u'v + uv' = 3(x^2 + 1) + (3x - 2) \times 2x = 3x^2 + 3 + 6x^2 - 4x.$$

Donc $g'(x) = 9x^2 - 4x + 3$.

**3.** $h = \dfrac{u}{v}$ avec $u(x) = x^2 + 1$ et $v(x) = x - 1$, donc $u'(x) = 2x$ et $v'(x) = 1$.

$$h'(x) = \frac{u'v - uv'}{v^2} = \frac{2x(x - 1) - (x^2 + 1) \times 1}{(x - 1)^2} = \frac{2x^2 - 2x - x^2 - 1}{(x - 1)^2}.$$

Donc $h'(x) = \dfrac{x^2 - 2x - 1}{(x - 1)^2}$.

**4.** On écrit $k(x) = 5 \times \sqrt{x} - 2 \times \dfrac{1}{x}$.

$$k'(x) = 5 \times \frac{1}{2\sqrt{x}} - 2 \times \left(-\frac{1}{x^2}\right) = \frac{5}{2\sqrt{x}} + \frac{2}{x^2}.$$`,
      },
      {
        title: "Nombre dérivé par la définition",
        statement: String.raw`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = x^2 + 3x$.

1. Soit $h \neq 0$. Calculer $f(1 + h)$ et $f(1)$, puis montrer que le taux de variation de $f$ entre $1$ et $1 + h$ vaut $5 + h$.
2. En déduire le nombre dérivé $f'(1)$.
3. Retrouver ce résultat à l'aide de la fonction dérivée $f'$.
4. Quel est le coefficient directeur de la tangente à la courbe de $f$ au point d'abscisse $1$ ?
5. En quel point de la courbe la tangente est-elle horizontale ?`,
        solution: String.raw`**1.** $f(1 + h) = (1 + h)^2 + 3(1 + h) = 1 + 2h + h^2 + 3 + 3h = h^2 + 5h + 4$.

$f(1) = 1 + 3 = 4$.

$$\frac{f(1 + h) - f(1)}{h} = \frac{h^2 + 5h + 4 - 4}{h} = \frac{h(h + 5)}{h} = 5 + h.$$

**2.** Quand $h$ tend vers $0$, $5 + h$ tend vers $5$. Donc $f'(1) = 5$.

**3.** $f'(x) = 2x + 3$, donc $f'(1) = 2 \times 1 + 3 = 5$. On retrouve le même résultat.

**4.** Le coefficient directeur de la tangente au point d'abscisse $1$ est $f'(1) = 5$.

**5.** La tangente est horizontale quand son coefficient directeur est nul, c'est-à-dire quand $f'(x) = 0$ :

$$2x + 3 = 0 \iff x = -\frac{3}{2} = -1{,}5.$$

$f(-1{,}5) = (-1{,}5)^2 + 3 \times (-1{,}5) = 2{,}25 - 4{,}5 = -2{,}25$.

La tangente est horizontale au point de coordonnées $(-1{,}5 \,;\, -2{,}25)$. C'est le sommet de la parabole.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. ÉTUDE DE POLYNÔMES ET TANGENTE
  // ---------------------------------------------------------------------------
  {
    id: "etude-polynomes-tangente",
    part: PART,
    title: "Étude d'une fonction polynôme et tangente",
    summary:
      "Utiliser le signe de la dérivée pour dresser un tableau de variations, trouver les extremums et écrire l'équation d'une tangente.",
    minutes: 45,
    objectives: [
      "Relier le signe de $f'(x)$ au sens de variation de $f$",
      "Dresser le tableau de variations d'un polynôme de degré 2 ou 3",
      "Repérer et calculer les extremums",
      "Déterminer l'équation réduite d'une tangente",
    ],
    lesson: String.raw`## 1. Dérivée et sens de variation

### Propriété fondamentale

Soit $f$ une fonction dérivable sur un intervalle $I$.

| Signe de $f'(x)$ sur $I$ | Sens de variation de $f$ sur $I$ |
|---|---|
| $f'(x) > 0$ | $f$ est strictement croissante |
| $f'(x) < 0$ | $f$ est strictement décroissante |
| $f'(x) = 0$ pour tout $x$ | $f$ est constante |

L'idée : $f'(x)$ est la pente de la tangente. Si les tangentes montent, la courbe monte.

### Extremums

Si $f'$ **s'annule en changeant de signe** en une valeur $a$, alors $f$ admet un **extremum local** en $a$ :

- un **maximum** si $f'$ passe du signe $+$ au signe $-$ (la courbe monte puis descend) ;
- un **minimum** si $f'$ passe du signe $-$ au signe $+$ (la courbe descend puis monte).

En un extremum, la tangente à la courbe est horizontale.

## 2. Méthode pour étudier un polynôme

1. **Dérive** la fonction.
2. **Étudie le signe** de $f'(x)$ : expression affine si $f$ est de degré 2, trinôme du second degré (discriminant, racines) si $f$ est de degré 3.
3. **Dresse le tableau** : une ligne pour $x$, une pour le signe de $f'(x)$, une pour les variations de $f$.
4. **Calcule les images** des valeurs où $f'$ s'annule et des bornes de l'intervalle, puis place-les au bout des flèches.
5. **Conclus** sur les extremums.

### Exemple 1 : un polynôme de degré 2

$f(x) = x^2 - 4x + 1$ sur $\mathbb{R}$.

$f'(x) = 2x - 4$. Cette expression affine s'annule en $x = 2$ ; son coefficient directeur $2$ est positif, donc elle est négative avant $2$ et positive après.

$f(2) = 4 - 8 + 1 = -3$.

| $x$ | $-\infty$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | | ↘ | $-3$ | ↗ | |

$f$ admet un minimum égal à $-3$, atteint en $x = 2$. On retrouve le sommet de la parabole.

### Exemple 2 : un polynôme de degré 3

$f(x) = x^3 - 3x^2 - 9x + 5$ sur $\mathbb{R}$.

**Dérivée.** $f'(x) = 3x^2 - 6x - 9$.

**Signe de la dérivée.** C'est un trinôme avec $a = 3$, $b = -6$, $c = -9$.

$$\Delta = (-6)^2 - 4 \times 3 \times (-9) = 36 + 108 = 144 \qquad \sqrt{\Delta} = 12.$$

$$x_1 = \frac{6 - 12}{6} = -1 \qquad x_2 = \frac{6 + 12}{6} = 3.$$

Comme $a = 3 > 0$, $f'(x)$ est positif à l'extérieur des racines et négatif entre elles.

**Images.** $f(-1) = -1 - 3 + 9 + 5 = 10$ et $f(3) = 27 - 27 - 27 + 5 = -22$.

**Tableau de variations.**

| $x$ | $-\infty$ | | $-1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | | ↗ | $10$ | ↘ | $-22$ | ↗ | |

**Conclusion.** $f$ admet un maximum local égal à $10$ en $x = -1$ et un minimum local égal à $-22$ en $x = 3$. On dit « local » car la fonction prend ailleurs des valeurs plus grandes que $10$ (par exemple $f(6) = 59$).

### Cas où la dérivée ne s'annule pas

Pour $f(x) = x^3 + x$, on a $f'(x) = 3x^2 + 1$, toujours strictement positif. La fonction est strictement croissante sur $\mathbb{R}$ et n'a aucun extremum.

## 3. Équation de la tangente

### Formule

La tangente à la courbe de $f$ au point d'abscisse $a$ a pour équation

$$y = f'(a)(x - a) + f(a).$$

### Méthode

1. Calcule $f(a)$ : c'est l'ordonnée du point de contact.
2. Calcule $f'(a)$ : c'est le coefficient directeur.
3. Remplace dans la formule, puis développe pour obtenir la forme $y = mx + p$.

### Exemple 3

Reprenons $f(x) = x^3 - 3x^2 - 9x + 5$, avec $f'(x) = 3x^2 - 6x - 9$. Cherchons la tangente au point d'abscisse $a = 1$.

- $f(1) = 1 - 3 - 9 + 5 = -6$ ;
- $f'(1) = 3 - 6 - 9 = -12$.

$$y = -12(x - 1) + (-6) = -12x + 12 - 6 = -12x + 6.$$

La tangente au point d'abscisse $1$ a pour équation $y = -12x + 6$.

*Contrôle rapide.* Pour $x = 1$, on trouve $y = -12 + 6 = -6$ : la droite passe bien par le point de la courbe.

### Tangente horizontale

La tangente est horizontale quand $f'(a) = 0$ ; son équation est alors $y = f(a)$. Dans l'exemple 2, les tangentes aux points d'abscisses $-1$ et $3$ sont les droites $y = 10$ et $y = -22$.

## 4. Sur un intervalle fermé

Quand la fonction est étudiée sur un intervalle $[c \,;\, d]$, calcule aussi $f(c)$ et $f(d)$ et place-les dans le tableau. Le **maximum sur l'intervalle** est la plus grande des valeurs situées en haut des flèches (bornes comprises), le **minimum** la plus petite des valeurs situées en bas.

Avec l'exemple 2 sur $[-2 \,;\, 5]$ : $f(-2) = 3$ et $f(5) = 10$. Le maximum de $f$ sur cet intervalle est $10$ (atteint en $-1$ et en $5$) et le minimum est $-22$ (atteint en $3$).`,
    keyPoints: [
      "$f' > 0$ sur un intervalle : $f$ y est croissante. $f' < 0$ : $f$ y est décroissante.",
      "Si $f'$ s'annule en changeant de signe en $a$, alors $f$ admet un extremum local en $a$.",
      "Pour un polynôme de degré 3, la dérivée est un trinôme : son signe s'étudie avec le discriminant.",
      "Équation de la tangente au point d'abscisse $a$ : $y = f'(a)(x - a) + f(a)$.",
      "La tangente est horizontale là où $f'(a) = 0$.",
    ],
    pitfalls: [
      "Mettre dans le tableau le signe de $f(x)$ au lieu du signe de $f'(x)$.",
      "Calculer les extremums avec $f'$ : les valeurs au bout des flèches sont $f(-1)$ et $f(3)$, pas $f'(-1)$ et $f'(3)$.",
      "Échanger $f(a)$ et $f'(a)$ dans la formule de la tangente.",
      "Oublier les images des bornes quand l'étude se fait sur un intervalle fermé.",
    ],
    sources: [
      { label: "Dérivation, partie 3 : variations et extremums", site: "maths-et-tiques.fr", url: MT + "19DeriP3M.pdf" },
      { label: "Dérivation, partie 1 : nombre dérivé et tangente", site: "maths-et-tiques.fr", url: MT + "19DeriP1M.pdf" },
      { label: "Cours sur la fonction dérivée (Lycée d'Adultes de Paris)", site: "lyceedadultes.fr", url: LA1 + "04_fonction_derivee/04_cours_fonction_derivee.pdf" },
      { label: "Cours de DAEU B : dérivation (J.-B. Meilhan)", site: "univ-grenoble-alpes.fr", url: UGA + "DAEU/Derivation.pdf" },
    ],
    quiz: [
      {
        q: "Si $f'(x) > 0$ pour tout $x$ d'un intervalle $I$, que peut-on dire de $f$ sur $I$ ?",
        choices: [
          "$f$ est positive sur $I$",
          "$f$ est strictement décroissante sur $I$",
          "$f$ est strictement croissante sur $I$",
          "$f$ admet un maximum sur $I$",
        ],
        answer: 2,
        explain: "Le signe de la dérivée donne le sens de variation, pas le signe de la fonction : dérivée positive, fonction croissante.",
      },
      {
        q: "Soit $f(x) = x^2 - 6x + 2$. Pour quelle valeur de $x$ la dérivée s'annule-t-elle ?",
        choices: ["$x = 3$", "$x = -3$", "$x = 6$", "$x = 2$"],
        answer: 0,
        explain: "$f'(x) = 2x - 6$, qui s'annule quand $2x = 6$, soit $x = 3$.",
      },
      {
        q: "Quelle est l'équation de la tangente à la courbe de $f$ au point d'abscisse $a$ ?",
        choices: [
          "$y = f(a)(x - a) + f'(a)$",
          "$y = f'(a)(x - a) + f(a)$",
          "$y = f'(a)(x + a) + f(a)$",
          "$y = f'(x)(x - a) + f(a)$",
        ],
        answer: 1,
        explain: "Le coefficient directeur est le nombre dérivé $f'(a)$, et la droite passe par le point $(a ; f(a))$.",
      },
      {
        type: "input",
        q: "Soit $f(x) = x^2 - 6x + 2$. Quelle est la valeur du minimum de $f$ ?",
        answer: -7,
        tolerance: 0,
        explain: "$f'(x) = 2x - 6$ s'annule en $3$ en passant du négatif au positif. Le minimum vaut $f(3) = 9 - 18 + 2 = -7$.",
      },
      {
        q: "Soit $f(x) = x^3 - 12x$. Sur quel intervalle $f$ est-elle décroissante ?",
        choices: [
          String.raw`$]-\infty \,;\, -2]$`,
          String.raw`$[2 \,;\, +\infty[$`,
          String.raw`$]-\infty \,;\, 0]$`,
          String.raw`$[-2 \,;\, 2]$`,
        ],
        answer: 3,
        explain: "$f'(x) = 3x^2 - 12 = 3(x - 2)(x + 2)$. Ce trinôme, avec $a = 3 > 0$, est négatif entre ses racines $-2$ et $2$.",
      },
      {
        q: "Quelle est l'équation de la tangente à la courbe de $f(x) = x^2$ au point d'abscisse $3$ ?",
        choices: ["$y = 6x + 9$", "$y = 6x - 18$", "$y = 6x - 9$", "$y = 9x - 6$"],
        answer: 2,
        explain: "$f(3) = 9$ et $f'(3) = 6$, donc $y = 6(x - 3) + 9 = 6x - 18 + 9 = 6x - 9$. La réponse $6x - 18$ oublie d'ajouter $f(3)$.",
      },
      {
        q: "Soit $f(x) = x^3 - 3x + 1$. Quel est le maximum local de $f$ ?",
        choices: [
          "$-1$, atteint en $x = 1$",
          "$3$, atteint en $x = -1$",
          "$1$, atteint en $x = 0$",
          "$3$, atteint en $x = 1$",
        ],
        answer: 1,
        explain: "$f'(x) = 3x^2 - 3$ s'annule en $-1$ et $1$. Elle passe du positif au négatif en $-1$ : maximum local $f(-1) = -1 + 3 + 1 = 3$.",
      },
      {
        q: "Soit $f(x) = x^3 + 3x^2 - 9x + 1$. En quelles abscisses la courbe admet-elle une tangente horizontale ?",
        choices: [
          "$x = -1$ seulement",
          "$x = 3$ et $x = -1$",
          "$x = 0$ et $x = -2$",
          "$x = -3$ et $x = 1$",
        ],
        answer: 3,
        explain: String.raw`$f'(x) = 3x^2 + 6x - 9 = 3(x^2 + 2x - 3)$. Pour $x^2 + 2x - 3$ : $\Delta = 16$, racines $\frac{-2 - 4}{2} = -3$ et $\frac{-2 + 4}{2} = 1$.`,
      },
    ],
    flashcards: [
      { q: "Lien entre le signe de $f'$ et les variations de $f$", a: "Si $f' > 0$ sur un intervalle, $f$ y est croissante. Si $f' < 0$, $f$ y est décroissante." },
      { q: "Équation de la tangente au point d'abscisse $a$", a: "$y = f'(a)(x - a) + f(a)$" },
      { q: "Quand $f$ admet-elle un extremum local en $a$ ?", a: "Quand $f'$ s'annule en $a$ en changeant de signe : maximum si $+$ puis $-$, minimum si $-$ puis $+$." },
      { q: "Les étapes de l'étude d'un polynôme", a: "Dériver, étudier le signe de $f'$, dresser le tableau, calculer les images utiles, conclure sur les extremums." },
      { q: "Quand la tangente est-elle horizontale ?", a: "Quand $f'(a) = 0$. Son équation est alors $y = f(a)$." },
      { q: "Quelle est la nature de la dérivée d'un polynôme de degré 3 ?", a: "C'est un trinôme du second degré : son signe s'étudie avec le discriminant et la règle « signe de $a$ à l'extérieur des racines »." },
    ],
    exercises: [
      {
        title: "Étude d'un polynôme de degré 3",
        statement: String.raw`Soit $f$ la fonction définie sur l'intervalle $[0 \,;\, 5]$ par $f(x) = x^3 - 6x^2 + 9x + 1$.

1. Calculer $f'(x)$.
2. Étudier le signe de $f'(x)$ sur $[0 \,;\, 5]$.
3. Dresser le tableau de variations complet de $f$ sur $[0 \,;\, 5]$.
4. Quels sont le maximum et le minimum de $f$ sur $[0 \,;\, 5]$ ?
5. Déterminer l'équation de la tangente $T$ à la courbe de $f$ au point d'abscisse $2$.
6. À l'aide du tableau de variations, donner le nombre de solutions de l'équation $f(x) = 3$ sur $[0 \,;\, 5]$.`,
        solution: String.raw`**1.** $f'(x) = 3x^2 - 12x + 9$.

**2.** $f'(x)$ est un trinôme avec $a = 3$, $b = -12$, $c = 9$.

$$\Delta = (-12)^2 - 4 \times 3 \times 9 = 144 - 108 = 36 \qquad \sqrt{\Delta} = 6.$$

$$x_1 = \frac{12 - 6}{6} = 1 \qquad x_2 = \frac{12 + 6}{6} = 3.$$

Comme $a = 3 > 0$, $f'(x)$ est positif à l'extérieur des racines et négatif entre elles : $f'(x) \geq 0$ sur $[0 \,;\, 1]$ et sur $[3 \,;\, 5]$, $f'(x) \leq 0$ sur $[1 \,;\, 3]$.

**3.** Images utiles :

- $f(0) = 1$ ;
- $f(1) = 1 - 6 + 9 + 1 = 5$ ;
- $f(3) = 27 - 54 + 27 + 1 = 1$ ;
- $f(5) = 125 - 150 + 45 + 1 = 21$.

| $x$ | $0$ | | $1$ | | $3$ | | $5$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $1$ | ↗ | $5$ | ↘ | $1$ | ↗ | $21$ |

**4.** Sur $[0 \,;\, 5]$, le maximum de $f$ est $21$, atteint en $x = 5$. Le minimum est $1$, atteint en $x = 0$ et en $x = 3$.

**5.** $f(2) = 8 - 24 + 18 + 1 = 3$ et $f'(2) = 12 - 24 + 9 = -3$.

$$T : y = f'(2)(x - 2) + f(2) = -3(x - 2) + 3 = -3x + 9.$$

**6.** D'après le tableau de variations :

- sur $[0 \,;\, 1]$, $f$ croît de $1$ à $5$ : elle prend une seule fois la valeur $3$ ;
- sur $[1 \,;\, 3]$, $f$ décroît de $5$ à $1$ : elle prend une seule fois la valeur $3$ (c'est en $x = 2$, d'après la question 5) ;
- sur $[3 \,;\, 5]$, $f$ croît de $1$ à $21$ : elle prend une seule fois la valeur $3$.

L'équation $f(x) = 3$ a donc **trois solutions** sur $[0 \,;\, 5]$.`,
      },
      {
        title: "Bénéfice maximal d'une entreprise",
        statement: String.raw`Une entreprise fabrique entre $0$ et $30$ centaines d'objets par mois. Le bénéfice mensuel, en euros, pour $x$ centaines d'objets vendus est modélisé par

$$B(x) = -2x^2 + 80x - 350 \quad \text{pour } x \in [0 \,;\, 30].$$

1. Calculer $B'(x)$ et étudier son signe sur $[0 \,;\, 30]$.
2. Dresser le tableau de variations de $B$ sur $[0 \,;\, 30]$.
3. Pour quelle production le bénéfice est-il maximal ? Quel est ce bénéfice ?
4. Déterminer l'équation de la tangente à la courbe de $B$ au point d'abscisse $10$.
5. Résoudre $B(x) = 0$ sur $\mathbb{R}$, puis indiquer pour quelles productions l'entreprise réalise un bénéfice strictement positif.`,
        solution: String.raw`**1.** $B'(x) = -4x + 80$.

$-4x + 80 = 0$ pour $x = 20$. Le coefficient directeur $-4$ est négatif, donc $B'(x) > 0$ pour $x < 20$ et $B'(x) < 0$ pour $x > 20$.

**2.** $B(0) = -350$ ; $B(20) = -2 \times 400 + 1600 - 350 = 450$ ; $B(30) = -2 \times 900 + 2400 - 350 = 250$.

| $x$ | $0$ | | $20$ | | $30$ |
|---|---|---|---|---|---|
| $B'(x)$ | | $+$ | $0$ | $-$ | |
| $B(x)$ | $-350$ | ↗ | $450$ | ↘ | $250$ |

**3.** Le bénéfice est maximal pour $x = 20$, c'est-à-dire pour $2\,000$ objets vendus. Il vaut alors $450$ euros.

**4.** $B(10) = -200 + 800 - 350 = 250$ et $B'(10) = -40 + 80 = 40$.

$$y = B'(10)(x - 10) + B(10) = 40(x - 10) + 250 = 40x - 150.$$

**5.** $-2x^2 + 80x - 350 = 0$ : $\Delta = 80^2 - 4 \times (-2) \times (-350) = 6400 - 2800 = 3600$, $\sqrt{\Delta} = 60$.

$$x_1 = \frac{-80 + 60}{-4} = 5 \qquad x_2 = \frac{-80 - 60}{-4} = 35.$$

Le trinôme $B(x)$ a un coefficient $a = -2$ négatif : il est strictement positif entre ses racines, c'est-à-dire pour $5 < x < 35$.

Sur l'intervalle $[0 \,;\, 30]$, le bénéfice est donc strictement positif pour $x \in \,]5 \,;\, 30]$ : l'entreprise gagne de l'argent dès qu'elle vend plus de $500$ objets.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. FONCTIONS RATIONNELLES ET ASYMPTOTES
  // ---------------------------------------------------------------------------
  {
    id: "fonctions-rationnelles-asymptotes",
    part: PART,
    title: "Fonctions rationnelles, limites et asymptotes",
    summary:
      "Trouver l'ensemble de définition d'une fonction rationnelle, calculer ses limites, en déduire ses asymptotes et mener son étude complète.",
    minutes: 45,
    objectives: [
      "Déterminer l'ensemble de définition d'une fonction rationnelle",
      "Calculer une limite en l'infini et en une valeur interdite",
      "Interpréter une limite en termes d'asymptote horizontale ou verticale",
      "Mener l'étude complète d'une fonction rationnelle : limites, dérivée, variations",
    ],
    lesson: String.raw`## 1. Fonction rationnelle et ensemble de définition

Une **fonction rationnelle** est le quotient de deux polynômes, par exemple

$$f(x) = \frac{2x + 1}{x - 1}.$$

On ne peut pas diviser par zéro. Les valeurs de $x$ qui annulent le dénominateur sont les **valeurs interdites**. L'**ensemble de définition** $D_f$ est l'ensemble des réels privé de ces valeurs.

**Méthode.** Résous « dénominateur $= 0$ » et retire les solutions.

- Pour $f(x) = \dfrac{2x + 1}{x - 1}$ : $x - 1 = 0$ donne $x = 1$. Donc $D_f = \mathbb{R} \setminus \{1\}$, c'est-à-dire $]-\infty \,;\, 1[ \,\cup\, ]1 \,;\, +\infty[$.
- Pour $g(x) = \dfrac{3}{x^2 - 9}$ : $x^2 = 9$ donne $x = 3$ ou $x = -3$. Donc $D_g = \mathbb{R} \setminus \{-3 \,;\, 3\}$.
- Pour $h(x) = \dfrac{x}{x^2 + 4}$ : $x^2 + 4$ ne s'annule jamais, donc $D_h = \mathbb{R}$.

## 2. Limites : l'idée

Chercher la **limite** de $f$ en $+\infty$, c'est se demander de quoi se rapproche $f(x)$ quand $x$ devient de plus en plus grand.

Regarde $\dfrac{1}{x}$ : pour $x = 10$, cela vaut $0{,}1$ ; pour $x = 1\,000$, cela vaut $0{,}001$. Plus $x$ grandit, plus $\dfrac{1}{x}$ se rapproche de $0$. On écrit

$$\lim_{x \to +\infty} \frac{1}{x} = 0.$$

À l'inverse, quand $x$ se rapproche de $0$ en restant positif ($0{,}1$ puis $0{,}001$...), $\dfrac{1}{x}$ vaut $10$ puis $1\,000$ : il devient aussi grand qu'on veut.

### Limites de référence

| Limite | Valeur |
|---|---|
| $\lim\limits_{x \to +\infty} \dfrac{1}{x}$ et $\lim\limits_{x \to -\infty} \dfrac{1}{x}$ | $0$ |
| $\lim\limits_{x \to 0^+} \dfrac{1}{x}$ (par valeurs positives) | $+\infty$ |
| $\lim\limits_{x \to 0^-} \dfrac{1}{x}$ (par valeurs négatives) | $-\infty$ |
| $\lim\limits_{x \to +\infty} x^2$ et $\lim\limits_{x \to -\infty} x^2$ | $+\infty$ |
| $\lim\limits_{x \to +\infty} x^3$ | $+\infty$ |
| $\lim\limits_{x \to -\infty} x^3$ | $-\infty$ |

## 3. Limite en l'infini d'une fonction rationnelle

### Règle

> En $+\infty$ et en $-\infty$, une fonction rationnelle a la même limite que le **quotient de ses termes de plus haut degré**.

### Exemple 1

- $\dfrac{2x + 1}{x - 1}$ : les termes de plus haut degré sont $2x$ et $x$. Or $\dfrac{2x}{x} = 2$, donc la limite en $+\infty$ et en $-\infty$ vaut $2$.
- $\dfrac{x + 5}{x^2 + 1}$ : $\dfrac{x}{x^2} = \dfrac{1}{x}$, qui tend vers $0$. La limite vaut $0$.
- $\dfrac{x^2 + 1}{x - 2}$ : $\dfrac{x^2}{x} = x$. La limite est $+\infty$ en $+\infty$ et $-\infty$ en $-\infty$.

| Degrés | Limite en $\pm\infty$ |
|---|---|
| numérateur de degré plus petit | $0$ |
| même degré | quotient des coefficients des termes de plus haut degré |
| numérateur de degré plus grand | infinie |

## 4. Limite en une valeur interdite

Quand $x$ se rapproche d'une valeur interdite $a$, le dénominateur tend vers $0$. Si le numérateur tend vers un nombre **non nul**, le quotient devient infini. Il reste à trouver le signe, avec la règle des signes.

**Méthode.**

1. Calcule la limite du numérateur en $a$ et note son signe.
2. Étudie le signe du dénominateur à droite de $a$ (noté $a^+$, pour $x > a$) et à gauche ($a^-$, pour $x < a$).
3. Applique la règle des signes : la limite est $+\infty$ ou $-\infty$.

### Exemple 2 : $f(x) = \dfrac{2x + 1}{x - 1}$ en $1$

Le numérateur tend vers $2 \times 1 + 1 = 3$, positif.

- Si $x > 1$, alors $x - 1 > 0$ : le dénominateur tend vers $0$ en restant positif. « Positif sur positif » : $\lim\limits_{x \to 1^+} f(x) = +\infty$.
- Si $x < 1$, alors $x - 1 < 0$ : « positif sur négatif » : $\lim\limits_{x \to 1^-} f(x) = -\infty$.

## 5. Asymptotes

Une **asymptote** est une droite dont la courbe se rapproche indéfiniment.

| Résultat du calcul de limite | Conclusion graphique |
|---|---|
| $\lim\limits_{x \to +\infty} f(x) = \ell$ ou $\lim\limits_{x \to -\infty} f(x) = \ell$ (un nombre) | la droite $y = \ell$ est **asymptote horizontale** |
| $\lim\limits_{x \to a} f(x) = +\infty$ ou $-\infty$ | la droite $x = a$ est **asymptote verticale** |

Pour l'exemple : la courbe de $f$ admet la droite $y = 2$ comme asymptote horizontale (en $+\infty$ et en $-\infty$) et la droite $x = 1$ comme asymptote verticale.

## 6. Étude complète : exemple rédigé

Étudions $f(x) = \dfrac{2x + 1}{x - 1}$.

**Ensemble de définition.** $D_f = \mathbb{R} \setminus \{1\}$.

**Limites et asymptotes.** Vues ci-dessus : asymptote horizontale $y = 2$, asymptote verticale $x = 1$.

**Dérivée.** Avec $u(x) = 2x + 1$, $v(x) = x - 1$, $u'(x) = 2$, $v'(x) = 1$ :

$$f'(x) = \frac{2(x - 1) - (2x + 1)}{(x - 1)^2} = \frac{-3}{(x - 1)^2}.$$

**Signe de la dérivée.** Un carré est toujours positif, donc $(x - 1)^2 > 0$ pour $x \neq 1$. Le numérateur $-3$ est négatif : $f'(x) < 0$ sur $D_f$.

**Tableau de variations.** La double barre signale la valeur interdite.

| $x$ | $-\infty$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $-$ | ‖ | $-$ | |
| $f(x)$ | $2$ | ↘ $-\infty$ | ‖ | $+\infty$ ↘ | $2$ |

$f$ est strictement décroissante sur $]-\infty \,;\, 1[$ et sur $]1 \,;\, +\infty[$.

**Attention à la rédaction.** On ne dit pas que $f$ est décroissante « sur $D_f$ » : elle l'est sur chacun des deux intervalles, séparément. D'ailleurs $f(0) = -1$ et $f(2) = 5$ : la fonction « remonte » en franchissant la valeur interdite.

### Position par rapport à l'asymptote horizontale

Pour savoir si la courbe est au-dessus ou au-dessous de la droite $y = 2$, on étudie le signe de $f(x) - 2$ :

$$f(x) - 2 = \frac{2x + 1 - 2(x - 1)}{x - 1} = \frac{3}{x - 1}.$$

C'est positif pour $x > 1$ (courbe au-dessus de l'asymptote) et négatif pour $x < 1$ (courbe au-dessous).`,
    keyPoints: [
      "Les valeurs interdites d'une fonction rationnelle sont celles qui annulent le dénominateur.",
      "En l'infini, une fonction rationnelle a la même limite que le quotient de ses termes de plus haut degré.",
      "En une valeur interdite, si le numérateur ne tend pas vers $0$, la limite est infinie ; son signe s'obtient par la règle des signes, à droite et à gauche.",
      String.raw`Limite finie $\ell$ en l'infini : asymptote horizontale $y = \ell$. Limite infinie en $a$ : asymptote verticale $x = a$.`,
      "Dans la dérivée d'un quotient, le dénominateur $v^2$ est positif : le signe de $f'$ est celui du numérateur.",
    ],
    pitfalls: [
      "Écrire l'asymptote verticale sous la forme $y = a$ : une droite verticale a une équation du type $x = a$.",
      "Oublier de distinguer la limite à droite et la limite à gauche d'une valeur interdite.",
      "Écrire que la fonction est monotone sur tout son ensemble de définition, alors qu'elle l'est sur chaque intervalle séparément.",
      "Développer inutilement le dénominateur $(x - 1)^2$ de la dérivée, ce qui cache son signe.",
    ],
    sources: [
      { label: "Limites de fonctions (cours en version allégée)", site: "maths-et-tiques.fr", url: MT + "20LimFctC.pdf" },
      { label: "Cours de DAEU B : limites (J.-B. Meilhan)", site: "univ-grenoble-alpes.fr", url: UGA + "DAEU/Limites.pdf" },
      { label: "Cours sur les limites de fonctions", site: "xymaths.fr", url: "https://xymaths.fr/Lycee/Terminale-generale-specialite-mathematiques/Cours/Cours-Limites-Fonctions.php" },
      { label: "Limites et continuité (Lycée d'Adultes de Paris)", site: "lyceedadultes.fr", url: "https://lyceedadultes.fr/sitepedagogique/documents/math/mathTermSpe/03_limites_et_continuite/03_Cours_limites_et_continuite.pdf" },
    ],
    quiz: [
      {
        q: String.raw`Quel est l'ensemble de définition de $f(x) = \dfrac{x + 2}{x - 5}$ ?`,
        choices: [
          String.raw`$\mathbb{R} \setminus \{-2\}$`,
          String.raw`$\mathbb{R} \setminus \{-5\}$`,
          String.raw`$\mathbb{R} \setminus \{5\}$`,
          String.raw`$\mathbb{R}$`,
        ],
        answer: 2,
        explain: "La valeur interdite annule le dénominateur : $x - 5 = 0$ donne $x = 5$. La valeur $-2$ annule le numérateur, ce qui n'est pas interdit.",
      },
      {
        q: String.raw`Que vaut $\lim\limits_{x \to +\infty} \dfrac{1}{x}$ ?`,
        choices: ["$0$", String.raw`$+\infty$`, "$1$", String.raw`$-\infty$`],
        answer: 0,
        explain: "Quand on divise $1$ par un nombre de plus en plus grand, le résultat se rapproche de $0$.",
      },
      {
        q: String.raw`Que vaut $\lim\limits_{x \to +\infty} \dfrac{4x - 1}{2x + 3}$ ?`,
        choices: ["$4$", String.raw`$-\dfrac{1}{3}$`, String.raw`$+\infty$`, "$2$"],
        answer: 3,
        explain: String.raw`On garde les termes de plus haut degré : $\dfrac{4x}{2x} = 2$. La valeur $-\dfrac{1}{3}$ est $f(0)$, sans rapport avec la limite.`,
      },
      {
        q: String.raw`La courbe de $f(x) = \dfrac{3x + 1}{x - 2}$ admet une asymptote horizontale. Laquelle ?`,
        choices: ["$x = 2$", "$y = 3$", "$y = 2$", "$x = 3$"],
        answer: 1,
        explain: String.raw`La limite de $f$ en $\pm\infty$ est $\dfrac{3x}{x} = 3$ : l'asymptote horizontale est $y = 3$. La droite $x = 2$ est l'asymptote verticale.`,
      },
      {
        q: String.raw`Que vaut $\lim\limits_{x \to 2^+} \dfrac{1}{x - 2}$ (limite à droite de $2$) ?`,
        choices: [String.raw`$-\infty$`, "$0$", String.raw`$+\infty$`, String.raw`$\dfrac{1}{2}$`],
        answer: 2,
        explain: String.raw`Pour $x > 2$, le dénominateur $x - 2$ tend vers $0$ en restant positif. Le numérateur $1$ est positif, donc le quotient tend vers $+\infty$.`,
      },
      {
        type: "input",
        q: String.raw`Quelle est la valeur interdite de la fonction $f(x) = \dfrac{x - 1}{2x + 6}$ ?`,
        answer: -3,
        tolerance: 0,
        explain: "On résout $2x + 6 = 0$ : $2x = -6$, donc $x = -3$.",
      },
      {
        q: String.raw`Que vaut $\lim\limits_{x \to 3^-} \dfrac{x + 1}{x - 3}$ (limite à gauche de $3$) ?`,
        choices: [String.raw`$+\infty$`, String.raw`$-\infty$`, "$4$", "$0$"],
        answer: 1,
        explain: String.raw`Le numérateur tend vers $4$, positif. Pour $x < 3$, le dénominateur tend vers $0$ en restant négatif. Positif sur négatif : la limite est $-\infty$.`,
      },
      {
        q: String.raw`Soit $f(x) = \dfrac{x + 3}{x - 1}$. Quelle affirmation est correcte ?`,
        choices: [
          String.raw`$f$ est croissante sur $]-\infty \,;\, 1[$ et sur $]1 \,;\, +\infty[$`,
          String.raw`$f$ est décroissante sur $\mathbb{R}$`,
          String.raw`$f$ est croissante sur $]-\infty \,;\, 1[$ puis décroissante sur $]1 \,;\, +\infty[$`,
          String.raw`$f$ est décroissante sur $]-\infty \,;\, 1[$ et sur $]1 \,;\, +\infty[$`,
        ],
        answer: 3,
        explain: String.raw`$f'(x) = \dfrac{(x - 1) - (x + 3)}{(x - 1)^2} = \dfrac{-4}{(x - 1)^2} < 0$. La fonction est décroissante sur chaque intervalle, mais elle n'est pas définie en $1$, donc pas « sur $\mathbb{R}$ ».`,
      },
    ],
    flashcards: [
      { q: "Comment trouver les valeurs interdites d'une fonction rationnelle ?", a: "On résout l'équation « dénominateur $= 0$ ». Les solutions sont retirées de l'ensemble de définition." },
      { q: "Règle pour la limite en l'infini d'une fonction rationnelle", a: "Même limite que le quotient des termes de plus haut degré du numérateur et du dénominateur." },
      { q: String.raw`Que traduit graphiquement $\lim\limits_{x \to +\infty} f(x) = \ell$ ?`, a: String.raw`La droite d'équation $y = \ell$ est asymptote horizontale à la courbe.` },
      { q: String.raw`Que traduit graphiquement $\lim\limits_{x \to a} f(x) = \pm\infty$ ?`, a: "La droite d'équation $x = a$ est asymptote verticale à la courbe." },
      { q: String.raw`Limites de $\dfrac{1}{x}$ en $0$`, a: String.raw`$+\infty$ à droite de $0$ (valeurs positives), $-\infty$ à gauche de $0$ (valeurs négatives).` },
      { q: "Comment trouver le signe de la dérivée d'un quotient ?", a: "Le dénominateur $v^2$ est un carré, donc positif : le signe de $f'(x)$ est celui du numérateur $u'v - uv'$." },
    ],
    exercises: [
      {
        title: "Étude d'une fonction homographique",
        statement: String.raw`Soit $f$ la fonction définie par $f(x) = \dfrac{3x - 2}{x + 1}$ et $C$ sa courbe représentative.

1. Déterminer l'ensemble de définition $D_f$.
2. Déterminer les limites de $f$ en $+\infty$ et en $-\infty$. Interpréter graphiquement.
3. Déterminer les limites de $f$ à droite et à gauche de $-1$. Interpréter graphiquement.
4. Calculer $f'(x)$ et étudier son signe.
5. Dresser le tableau de variations complet de $f$.
6. Déterminer les coordonnées des points d'intersection de $C$ avec les axes du repère.
7. Déterminer l'équation de la tangente à $C$ au point d'abscisse $0$.`,
        solution: String.raw`**1.** $x + 1 = 0$ pour $x = -1$. Donc $D_f = \mathbb{R} \setminus \{-1\} = \,]-\infty \,;\, -1[ \,\cup\, ]-1 \,;\, +\infty[$.

**2.** En l'infini, $f$ a la même limite que le quotient de ses termes de plus haut degré : $\dfrac{3x}{x} = 3$.

$$\lim_{x \to +\infty} f(x) = 3 \qquad \lim_{x \to -\infty} f(x) = 3.$$

La droite d'équation $y = 3$ est asymptote horizontale à $C$ en $+\infty$ et en $-\infty$.

**3.** Quand $x$ tend vers $-1$, le numérateur tend vers $3 \times (-1) - 2 = -5$, négatif.

- Si $x > -1$, alors $x + 1 > 0$ : le dénominateur tend vers $0$ en restant positif. « Négatif sur positif » : $\lim\limits_{x \to -1^+} f(x) = -\infty$.
- Si $x < -1$, alors $x + 1 < 0$ : « négatif sur négatif » : $\lim\limits_{x \to -1^-} f(x) = +\infty$.

La droite d'équation $x = -1$ est asymptote verticale à $C$.

**4.** $u(x) = 3x - 2$, $v(x) = x + 1$, $u'(x) = 3$, $v'(x) = 1$.

$$f'(x) = \frac{3(x + 1) - (3x - 2)}{(x + 1)^2} = \frac{3x + 3 - 3x + 2}{(x + 1)^2} = \frac{5}{(x + 1)^2}.$$

Pour $x \neq -1$, $(x + 1)^2 > 0$ et $5 > 0$, donc $f'(x) > 0$.

**5.** $f$ est strictement croissante sur $]-\infty \,;\, -1[$ et sur $]-1 \,;\, +\infty[$.

| $x$ | $-\infty$ | | $-1$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | ‖ | $+$ | |
| $f(x)$ | $3$ | ↗ $+\infty$ | ‖ | $-\infty$ ↗ | $3$ |

**6.** Axe des ordonnées : $f(0) = \dfrac{-2}{1} = -2$, point $(0 \,;\, -2)$.

Axe des abscisses : $f(x) = 0$ quand le numérateur est nul, soit $3x - 2 = 0$, $x = \dfrac{2}{3}$. Point $\left(\dfrac{2}{3} \,;\, 0\right)$.

**7.** $f(0) = -2$ et $f'(0) = \dfrac{5}{1^2} = 5$.

$$y = f'(0)(x - 0) + f(0) = 5x - 2.$$`,
      },
      {
        title: "Fonction rationnelle avec extremums",
        statement: String.raw`Soit $f$ la fonction définie sur $\mathbb{R} \setminus \{1\}$ par $f(x) = \dfrac{x^2 + 3}{x - 1}$.

1. Déterminer les limites de $f$ en $+\infty$ et en $-\infty$. La courbe admet-elle une asymptote horizontale ?
2. Déterminer les limites de $f$ à droite et à gauche de $1$. Interpréter graphiquement.
3. Montrer que $f'(x) = \dfrac{x^2 - 2x - 3}{(x - 1)^2}$.
4. Étudier le signe de $f'(x)$.
5. Dresser le tableau de variations complet de $f$ et préciser les extremums locaux.`,
        solution: String.raw`**1.** Quotient des termes de plus haut degré : $\dfrac{x^2}{x} = x$.

$$\lim_{x \to +\infty} f(x) = +\infty \qquad \lim_{x \to -\infty} f(x) = -\infty.$$

Les limites en l'infini ne sont pas finies : la courbe n'a pas d'asymptote horizontale.

**2.** Quand $x$ tend vers $1$, le numérateur tend vers $1 + 3 = 4$, positif.

- Si $x > 1$, $x - 1$ tend vers $0$ en restant positif : $\lim\limits_{x \to 1^+} f(x) = +\infty$.
- Si $x < 1$, $x - 1$ tend vers $0$ en restant négatif : $\lim\limits_{x \to 1^-} f(x) = -\infty$.

La droite d'équation $x = 1$ est asymptote verticale à la courbe.

**3.** $u(x) = x^2 + 3$, $v(x) = x - 1$, $u'(x) = 2x$, $v'(x) = 1$.

$$f'(x) = \frac{2x(x - 1) - (x^2 + 3) \times 1}{(x - 1)^2} = \frac{2x^2 - 2x - x^2 - 3}{(x - 1)^2} = \frac{x^2 - 2x - 3}{(x - 1)^2}.$$

**4.** Le dénominateur $(x - 1)^2$ est strictement positif pour $x \neq 1$. Le signe de $f'(x)$ est donc celui du trinôme $x^2 - 2x - 3$.

$\Delta = (-2)^2 - 4 \times 1 \times (-3) = 16$, d'où les racines $x_1 = \dfrac{2 - 4}{2} = -1$ et $x_2 = \dfrac{2 + 4}{2} = 3$.

Comme $a = 1 > 0$, le trinôme est positif à l'extérieur des racines et négatif entre elles.

**5.** $f(-1) = \dfrac{1 + 3}{-2} = -2$ et $f(3) = \dfrac{9 + 3}{2} = 6$.

| $x$ | $-\infty$ | | $-1$ | | $1$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | ‖ | $-$ | $0$ | $+$ | |
| $f(x)$ | $-\infty$ | ↗ | $-2$ | ↘ $-\infty$ | ‖ | $+\infty$ ↘ | $6$ | ↗ | $+\infty$ |

$f$ admet un maximum local égal à $-2$, atteint en $x = -1$, et un minimum local égal à $6$, atteint en $x = 3$.

*Remarque.* Le maximum local ($-2$) est plus petit que le minimum local ($6$). Ce n'est pas une erreur : les deux extremums ne sont pas sur le même intervalle de l'ensemble de définition.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. PROBABILITÉS
  // ---------------------------------------------------------------------------
  {
    id: "probabilites",
    part: PART,
    title: "Probabilités et probabilités conditionnelles",
    summary:
      "Calculer des probabilités avec un tableau ou un arbre pondéré, utiliser les probabilités conditionnelles et tester l'indépendance de deux événements.",
    minutes: 40,
    objectives: [
      "Utiliser le vocabulaire des probabilités et calculer en situation d'équiprobabilité",
      "Calculer la probabilité d'un événement contraire, d'une union, d'une intersection",
      "Exploiter un tableau à double entrée et un arbre pondéré",
      "Calculer une probabilité conditionnelle et reconnaître deux événements indépendants",
    ],
    lesson: String.raw`## 1. Vocabulaire

- Une **expérience aléatoire** est une expérience dont on ne peut pas prévoir le résultat (lancer un dé, tirer une carte).
- Chaque résultat possible est une **issue**. L'ensemble des issues est l'**univers**, noté $\Omega$.
- Un **événement** est un ensemble d'issues. Pour un dé, « obtenir un nombre pair » est l'événement $\{2 \,;\, 4 \,;\, 6\}$.
- La **probabilité** d'un événement $A$, notée $P(A)$, est un nombre compris entre $0$ et $1$. La somme des probabilités de toutes les issues vaut $1$.

Une probabilité peut s'écrire en fraction, en nombre décimal ou en pourcentage : $\dfrac{1}{4} = 0{,}25 = 25\ \%$.

## 2. Calculer une probabilité

### Équiprobabilité

Quand toutes les issues ont la même chance de se produire (dé équilibré, tirage « au hasard »), on dit qu'il y a **équiprobabilité**. Alors

$$P(A) = \frac{\text{nombre d'issues favorables à } A}{\text{nombre total d'issues}}.$$

Avec un dé équilibré, $P(\text{« nombre pair »}) = \dfrac{3}{6} = \dfrac{1}{2}$.

### Événement contraire

L'événement contraire de $A$, noté $\overline{A}$, se réalise quand $A$ ne se réalise pas.

$$P(\overline{A}) = 1 - P(A).$$

### Intersection et union

- $A \cap B$ (« $A$ **et** $B$ ») : les deux événements se réalisent en même temps.
- $A \cup B$ (« $A$ **ou** $B$ ») : au moins l'un des deux se réalise.

$$P(A \cup B) = P(A) + P(B) - P(A \cap B).$$

On retire $P(A \cap B)$ pour ne pas compter deux fois les issues communes. Si $A$ et $B$ ne peuvent pas se produire ensemble (événements **incompatibles**), $P(A \cap B) = 0$ et la formule devient $P(A \cup B) = P(A) + P(B)$.

## 3. Probabilités conditionnelles

### Définition

La **probabilité de $B$ sachant $A$**, notée $P_A(B)$, est la probabilité que $B$ se réalise quand on sait déjà que $A$ est réalisé. Pour $P(A) \neq 0$ :

$$P_A(B) = \frac{P(A \cap B)}{P(A)} \qquad \text{et donc} \qquad P(A \cap B) = P(A) \times P_A(B).$$

Dans un énoncé, les mots « parmi », « sachant que », « si... alors » signalent une probabilité conditionnelle.

### Exemple 1 : tableau à double entrée

On interroge $200$ stagiaires. On note $F$ « la personne est une femme » et $S$ « la personne pratique un sport ».

| | Sport ($S$) | Pas de sport ($\overline{S}$) | Total |
|---|---|---|---|
| Femmes ($F$) | $45$ | $75$ | $120$ |
| Hommes ($\overline{F}$) | $35$ | $45$ | $80$ |
| Total | $80$ | $120$ | $200$ |

On choisit une personne au hasard (équiprobabilité).

- $P(F) = \dfrac{120}{200} = 0{,}6$ et $P(S) = \dfrac{80}{200} = 0{,}4$.
- $P(F \cap S) = \dfrac{45}{200} = 0{,}225$ : on lit la case au croisement, divisée par le **total général**.
- $P(F \cup S) = 0{,}6 + 0{,}4 - 0{,}225 = 0{,}775$.
- $P_F(S) = \dfrac{45}{120} = 0{,}375$ : **parmi les femmes**, on divise par le total de la ligne « Femmes ».
- $P_S(F) = \dfrac{45}{80} = 0{,}5625$ : **parmi les sportifs**, on divise par le total de la colonne « Sport ».

Remarque que $P_F(S)$ et $P_S(F)$ sont différentes : l'ordre compte.

## 4. Arbres pondérés

Un arbre pondéré décrit une expérience en deux étapes. Trois règles suffisent.

1. **Règle des nœuds.** La somme des probabilités des branches partant d'un même nœud vaut $1$.
2. **Règle du produit.** La probabilité d'un chemin est le produit des probabilités de ses branches : $P(A \cap B) = P(A) \times P_A(B)$.
3. **Règle de la somme (probabilités totales).** La probabilité d'un événement est la somme des probabilités des chemins qui y mènent :

$$P(B) = P(A \cap B) + P(\overline{A} \cap B).$$

Les branches du premier niveau portent $P(A)$ et $P(\overline{A})$. Celles du second niveau portent des probabilités conditionnelles : $P_A(B)$, $P_A(\overline{B})$, $P_{\overline{A}}(B)$, $P_{\overline{A}}(\overline{B})$.

### Exemple 2

Une usine a deux machines. La machine A fabrique $60\ \%$ des pièces, la machine B le reste. $5\ \%$ des pièces de A ont un défaut, contre $10\ \%$ des pièces de B. On prend une pièce au hasard et on note $A$ « elle vient de la machine A » et $D$ « elle a un défaut ».

L'énoncé donne $P(A) = 0{,}6$, $P_A(D) = 0{,}05$ et $P_{\overline{A}}(D) = 0{,}10$. On complète avec la règle des nœuds : $P(\overline{A}) = 0{,}4$, $P_A(\overline{D}) = 0{,}95$, $P_{\overline{A}}(\overline{D}) = 0{,}90$.

| Chemin de l'arbre | Calcul | Probabilité |
|---|---|---|
| $A$ puis $D$ | $0{,}6 \times 0{,}05$ | $0{,}03$ |
| $A$ puis $\overline{D}$ | $0{,}6 \times 0{,}95$ | $0{,}57$ |
| $\overline{A}$ puis $D$ | $0{,}4 \times 0{,}10$ | $0{,}04$ |
| $\overline{A}$ puis $\overline{D}$ | $0{,}4 \times 0{,}90$ | $0{,}36$ |

La somme des quatre chemins vaut bien $1$.

**Probabilité qu'une pièce ait un défaut.** Deux chemins mènent à $D$ :

$$P(D) = 0{,}03 + 0{,}04 = 0{,}07.$$

**Une pièce a un défaut. Quelle est la probabilité qu'elle vienne de A ?** On « remonte » l'arbre avec la définition :

$$P_D(A) = \frac{P(A \cap D)}{P(D)} = \frac{0{,}03}{0{,}07} = \frac{3}{7} \approx 0{,}43.$$

## 5. Indépendance

Deux événements $A$ et $B$ sont **indépendants** quand la réalisation de l'un ne change pas la probabilité de l'autre. Cela se traduit par

$$P(A \cap B) = P(A) \times P(B),$$

ou, ce qui revient au même, par $P_A(B) = P(B)$.

**Méthode.** Calcule séparément $P(A \cap B)$ et $P(A) \times P(B)$, puis compare.

- Exemple 1 : $P(F) \times P(S) = 0{,}6 \times 0{,}4 = 0{,}24$ alors que $P(F \cap S) = 0{,}225$. Les événements $F$ et $S$ ne sont pas indépendants.
- Exemple 2 : $P_A(D) = 0{,}05$ alors que $P(D) = 0{,}07$. Les événements $A$ et $D$ ne sont pas indépendants.

Ne confonds pas **indépendants** ($P(A \cap B) = P(A) \times P(B)$) et **incompatibles** ($P(A \cap B) = 0$).`,
    keyPoints: [
      "Équiprobabilité : $P(A)$ = nombre d'issues favorables divisé par le nombre total d'issues.",
      String.raw`$P(\overline{A}) = 1 - P(A)$ et $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.`,
      String.raw`Probabilité conditionnelle : $P_A(B) = \dfrac{P(A \cap B)}{P(A)}$.`,
      "Arbre : on multiplie le long d'un chemin, on additionne les chemins qui mènent au même événement.",
      String.raw`$A$ et $B$ sont indépendants si $P(A \cap B) = P(A) \times P(B)$.`,
    ],
    pitfalls: [
      "Confondre $P_A(B)$ et $P_B(A)$ : « parmi les femmes, les sportives » n'est pas « parmi les sportifs, les femmes ».",
      String.raw`Confondre $P(A \cap B)$ (on divise par le total général) et $P_A(B)$ (on divise par le total de $A$).`,
      String.raw`Oublier de retirer $P(A \cap B)$ dans le calcul de $P(A \cup B)$.`,
      "Confondre événements indépendants et événements incompatibles.",
    ],
    sources: [
      { label: "Probabilités (cours)", site: "maths-et-tiques.fr", url: MT + "19ProbabilitesM.pdf" },
      { label: "Probabilités conditionnelles (cours de Première)", site: "maths-et-tiques.fr", url: MT + "19CondPM.pdf" },
      { label: "Cours sur les probabilités conditionnelles", site: "xymaths.fr", url: XY1 + "Cours-probabilites-conditionnelles.php" },
      { label: "Cours de Seconde sur les probabilités", site: "xymaths.fr", url: "https://xymaths.fr/Lycee/2nde/Cours-2nde/Cours-2nde-Probabilites.php" },
    ],
    quiz: [
      {
        q: "On lance un dé équilibré à six faces. Quelle est la probabilité d'obtenir un multiple de $3$ ?",
        choices: [String.raw`$\dfrac{1}{6}$`, String.raw`$\dfrac{1}{3}$`, String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{2}{3}$`],
        answer: 1,
        explain: String.raw`Les multiples de $3$ sont $3$ et $6$ : deux issues favorables sur six, soit $\dfrac{2}{6} = \dfrac{1}{3}$.`,
      },
      {
        q: String.raw`On sait que $P(A) = 0{,}35$. Que vaut $P(\overline{A})$ ?`,
        choices: ["$0{,}75$", "$0{,}35$", "$1{,}35$", "$0{,}65$"],
        answer: 3,
        explain: String.raw`$P(\overline{A}) = 1 - P(A) = 1 - 0{,}35 = 0{,}65$. Une probabilité ne peut jamais dépasser $1$.`,
      },
      {
        q: String.raw`On donne $P(A) = 0{,}5$, $P(B) = 0{,}3$ et $P(A \cap B) = 0{,}1$. Que vaut $P(A \cup B)$ ?`,
        choices: ["$0{,}7$", "$0{,}8$", "$0{,}15$", "$0{,}9$"],
        answer: 0,
        explain: String.raw`$P(A \cup B) = P(A) + P(B) - P(A \cap B) = 0{,}5 + 0{,}3 - 0{,}1 = 0{,}7$. La réponse $0{,}8$ oublie de retirer l'intersection.`,
      },
      {
        q: "On tire au hasard une carte dans un jeu de $32$ cartes. Quelle est la probabilité de tirer un roi ou un cœur ?",
        choices: [String.raw`$\dfrac{3}{8}$`, String.raw`$\dfrac{1}{32}$`, String.raw`$\dfrac{11}{32}$`, String.raw`$\dfrac{1}{8}$`],
        answer: 2,
        explain: String.raw`Il y a $4$ rois, $8$ cœurs et $1$ roi de cœur compté deux fois : $\dfrac{4 + 8 - 1}{32} = \dfrac{11}{32}$.`,
      },
      {
        type: "input",
        q: String.raw`On donne $P(A) = 0{,}4$ et $P(A \cap B) = 0{,}1$. Calcule $P_A(B)$ (réponse décimale).`,
        answer: 0.25,
        tolerance: 0.001,
        explain: String.raw`$P_A(B) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{0{,}1}{0{,}4} = 0{,}25$.`,
      },
      {
        q: String.raw`Dans un arbre pondéré : $P(A) = 0{,}3$, $P_A(B) = 0{,}2$ et $P_{\overline{A}}(B) = 0{,}5$. Que vaut $P(B)$ ?`,
        choices: ["$0{,}7$", "$0{,}06$", "$0{,}35$", "$0{,}41$"],
        answer: 3,
        explain: String.raw`$P(B) = 0{,}3 \times 0{,}2 + 0{,}7 \times 0{,}5 = 0{,}06 + 0{,}35 = 0{,}41$. Il faut additionner les deux chemins qui mènent à $B$.`,
      },
      {
        q: String.raw`Avec les mêmes données ($P(A) = 0{,}3$, $P_A(B) = 0{,}2$, $P_{\overline{A}}(B) = 0{,}5$), que vaut $P_B(A)$, arrondi au centième ?`,
        choices: ["$0{,}20$", "$0{,}15$", "$0{,}06$", "$0{,}30$"],
        answer: 1,
        explain: String.raw`$P_B(A) = \dfrac{P(A \cap B)}{P(B)} = \dfrac{0{,}06}{0{,}41} \approx 0{,}15$. La valeur $0{,}20$ est $P_A(B)$ : ce n'est pas la même probabilité.`,
      },
      {
        q: String.raw`$A$ et $B$ sont deux événements indépendants avec $P(A) = 0{,}4$ et $P(B) = 0{,}5$. Que vaut $P(A \cup B)$ ?`,
        choices: ["$0{,}9$", "$0{,}2$", "$0{,}7$", "$0{,}45$"],
        answer: 2,
        explain: String.raw`Par indépendance, $P(A \cap B) = 0{,}4 \times 0{,}5 = 0{,}2$. Donc $P(A \cup B) = 0{,}4 + 0{,}5 - 0{,}2 = 0{,}7$.`,
      },
    ],
    flashcards: [
      { q: "Probabilité de l'événement contraire", a: String.raw`$P(\overline{A}) = 1 - P(A)$` },
      { q: "Formule de la probabilité de l'union", a: String.raw`$P(A \cup B) = P(A) + P(B) - P(A \cap B)$` },
      { q: "Définition de $P_A(B)$", a: String.raw`Probabilité de $B$ sachant $A$ : $P_A(B) = \dfrac{P(A \cap B)}{P(A)}$.` },
      { q: "Les trois règles d'un arbre pondéré", a: "La somme des branches d'un nœud vaut $1$ ; on multiplie le long d'un chemin ; on additionne les chemins menant au même événement." },
      { q: "Quand deux événements sont-ils indépendants ?", a: String.raw`Quand $P(A \cap B) = P(A) \times P(B)$, ou de façon équivalente $P_A(B) = P(B)$.` },
      { q: "Formule des probabilités totales (arbre à deux branches)", a: String.raw`$P(B) = P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B)$` },
    ],
    exercises: [
      {
        title: "Tableau à double entrée",
        statement: String.raw`Un organisme de formation accueille $400$ adultes. Parmi eux, $240$ sont salariés et les autres sont demandeurs d'emploi. $150$ salariés et $50$ demandeurs d'emploi suivent leur formation à distance ; les autres la suivent en présentiel.

On choisit un adulte au hasard. On note $S$ l'événement « l'adulte est salarié » et $D$ l'événement « l'adulte suit la formation à distance ».

1. Compléter un tableau à double entrée résumant la situation.
2. Calculer $P(S)$, $P(D)$ et $P(S \cap D)$.
3. Calculer $P(S \cup D)$ et interpréter le résultat.
4. Calculer $P_S(D)$ et $P_D(S)$. Traduire chaque résultat par une phrase.
5. Les événements $S$ et $D$ sont-ils indépendants ?`,
        solution: String.raw`**1.** Demandeurs d'emploi : $400 - 240 = 160$. Salariés en présentiel : $240 - 150 = 90$. Demandeurs d'emploi en présentiel : $160 - 50 = 110$.

| | À distance ($D$) | En présentiel ($\overline{D}$) | Total |
|---|---|---|---|
| Salariés ($S$) | $150$ | $90$ | $240$ |
| Demandeurs d'emploi ($\overline{S}$) | $50$ | $110$ | $160$ |
| Total | $200$ | $200$ | $400$ |

**2.** Le choix se fait au hasard : il y a équiprobabilité.

$$P(S) = \frac{240}{400} = 0{,}6 \qquad P(D) = \frac{200}{400} = 0{,}5 \qquad P(S \cap D) = \frac{150}{400} = 0{,}375.$$

**3.** $P(S \cup D) = P(S) + P(D) - P(S \cap D) = 0{,}6 + 0{,}5 - 0{,}375 = 0{,}725$.

La probabilité que l'adulte soit salarié ou suive la formation à distance (ou les deux) est $0{,}725$.

*Vérification.* Les seuls adultes qui ne conviennent pas sont les $110$ demandeurs d'emploi en présentiel : $1 - \dfrac{110}{400} = 0{,}725$.

**4.** $P_S(D) = \dfrac{P(S \cap D)}{P(S)} = \dfrac{150}{240} = 0{,}625$.

Parmi les salariés, $62{,}5\ \%$ suivent la formation à distance.

$P_D(S) = \dfrac{P(S \cap D)}{P(D)} = \dfrac{150}{200} = 0{,}75$.

Parmi les adultes qui suivent la formation à distance, $75\ \%$ sont salariés.

**5.** $P(S) \times P(D) = 0{,}6 \times 0{,}5 = 0{,}3$, alors que $P(S \cap D) = 0{,}375$.

Comme $P(S \cap D) \neq P(S) \times P(D)$, les événements $S$ et $D$ ne sont pas indépendants. (On le voit aussi avec $P_S(D) = 0{,}625 \neq P(D) = 0{,}5$ : les salariés choisissent plus souvent la formation à distance.)`,
      },
      {
        title: "Arbre pondéré",
        statement: String.raw`Un site de vente en ligne constate que $40\ \%$ de ses commandes sont passées depuis un téléphone, les autres depuis un ordinateur. Parmi les commandes passées depuis un téléphone, $25\ \%$ sont en livraison express. Parmi celles passées depuis un ordinateur, $10\ \%$ sont en livraison express.

On choisit une commande au hasard. On note $M$ l'événement « la commande est passée depuis un téléphone » et $E$ l'événement « la commande est en livraison express ».

1. Donner $P(M)$, $P_M(E)$ et $P_{\overline{M}}(E)$, puis décrire l'arbre pondéré complet.
2. Calculer $P(M \cap E)$.
3. Montrer que $P(E) = 0{,}16$.
4. Une commande est en livraison express. Quelle est la probabilité qu'elle ait été passée depuis un téléphone ?
5. Les événements $M$ et $E$ sont-ils indépendants ?`,
        solution: String.raw`**1.** D'après l'énoncé : $P(M) = 0{,}4$, $P_M(E) = 0{,}25$ et $P_{\overline{M}}(E) = 0{,}10$.

On complète avec la règle des nœuds : $P(\overline{M}) = 0{,}6$, $P_M(\overline{E}) = 0{,}75$ et $P_{\overline{M}}(\overline{E}) = 0{,}90$.

L'arbre a deux branches au premier niveau ($M$ avec $0{,}4$ et $\overline{M}$ avec $0{,}6$). De $M$ partent les branches $E$ ($0{,}25$) et $\overline{E}$ ($0{,}75$) ; de $\overline{M}$ partent les branches $E$ ($0{,}10$) et $\overline{E}$ ($0{,}90$).

**2.** $P(M \cap E) = P(M) \times P_M(E) = 0{,}4 \times 0{,}25 = 0{,}10$.

**3.** Deux chemins mènent à $E$. D'après la formule des probabilités totales :

$$P(E) = P(M \cap E) + P(\overline{M} \cap E) = 0{,}10 + 0{,}6 \times 0{,}10 = 0{,}10 + 0{,}06 = 0{,}16.$$

**4.** On cherche $P_E(M)$ :

$$P_E(M) = \frac{P(M \cap E)}{P(E)} = \frac{0{,}10}{0{,}16} = 0{,}625.$$

Sachant qu'une commande est en livraison express, la probabilité qu'elle ait été passée depuis un téléphone est $0{,}625$.

**5.** $P(M) \times P(E) = 0{,}4 \times 0{,}16 = 0{,}064$, alors que $P(M \cap E) = 0{,}10$.

Comme $P(M \cap E) \neq P(M) \times P(E)$, les événements $M$ et $E$ ne sont pas indépendants.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. STATISTIQUES
  // ---------------------------------------------------------------------------
  {
    id: "statistiques-2",
    part: PART,
    title: "Statistiques : quartiles, variance et écart type",
    summary:
      "Mesurer la dispersion d'une série avec les quartiles, l'écart interquartile, la variance et l'écart type, puis comparer deux séries.",
    minutes: 35,
    objectives: [
      "Déterminer les quartiles et l'écart interquartile d'une série",
      "Construire et lire une boîte à moustaches",
      "Calculer la variance et l'écart type d'une série",
      "Comparer deux séries à l'aide d'un indicateur de position et d'un indicateur de dispersion",
    ],
    lesson: String.raw`## 1. Position et dispersion

*Rappel en une ligne :* la moyenne $\bar{x}$ et la médiane $Me$ indiquent le « centre » d'une série, l'étendue (maximum $-$ minimum) sa largeur totale, et la fréquence d'une valeur est son effectif divisé par l'effectif total.

Deux séries peuvent avoir le même centre et être très différentes : l'une regroupée, l'autre étalée. Les **indicateurs de dispersion** mesurent cet étalement. Il y en a deux familles :

- l'**écart interquartile**, qui accompagne la médiane ;
- l'**écart type**, qui accompagne la moyenne.

## 2. Quartiles et écart interquartile

### Définitions

La série est rangée dans l'**ordre croissant**.

- Le **premier quartile** $Q_1$ est la plus petite valeur de la série telle qu'au moins $25\ \%$ des valeurs lui sont inférieures ou égales.
- Le **troisième quartile** $Q_3$ est la plus petite valeur de la série telle qu'au moins $75\ \%$ des valeurs lui sont inférieures ou égales.
- L'**écart interquartile** est $Q_3 - Q_1$. Il mesure la largeur de la zone qui contient environ la moitié centrale des valeurs.

### Méthode

Pour une série de $N$ valeurs rangées dans l'ordre croissant :

1. Calcule $\dfrac{N}{4}$. Si ce n'est pas un entier, arrondis à l'entier **supérieur**. Le résultat est le rang de $Q_1$.
2. Fais de même avec $\dfrac{3N}{4}$ pour obtenir le rang de $Q_3$.
3. Lis les valeurs situées à ces rangs.

Les quartiles ainsi définis sont toujours des valeurs de la série (contrairement à la médiane, qui peut être une moyenne de deux valeurs).

### Exemple 1 : douze notes

$$4 \quad 6 \quad 7 \quad 8 \quad 9 \quad 10 \quad 11 \quad 12 \quad 12 \quad 14 \quad 15 \quad 18$$

$N = 12$.

- $\dfrac{N}{4} = 3$ : $Q_1$ est la 3e valeur, donc $Q_1 = 7$.
- $\dfrac{3N}{4} = 9$ : $Q_3$ est la 9e valeur, donc $Q_3 = 12$.
- Médiane : $N$ est pair, on prend la moyenne des 6e et 7e valeurs, $Me = \dfrac{10 + 11}{2} = 10{,}5$.
- Écart interquartile : $Q_3 - Q_1 = 12 - 7 = 5$.

Avec $N = 15$, on aurait $\dfrac{N}{4} = 3{,}75$ : on arrondit à $4$, et $Q_1$ serait la 4e valeur.

### Avec un tableau d'effectifs

Quand la série est donnée par un tableau, on calcule les **effectifs cumulés croissants** : $Q_1$ est la première valeur dont l'effectif cumulé atteint ou dépasse le rang trouvé.

## 3. Boîte à moustaches

La **boîte à moustaches** (ou diagramme en boîte) résume une série par cinq nombres : minimum, $Q_1$, médiane, $Q_3$, maximum.

**Construction**, au-dessus d'un axe gradué :

1. trace un rectangle (la boîte) qui va de $Q_1$ à $Q_3$ ;
2. partage-le par un trait vertical au niveau de la médiane ;
3. trace deux segments (les moustaches), l'un du minimum à $Q_1$, l'autre de $Q_3$ au maximum.

Pour l'exemple 1 : moustache de $4$ à $7$, boîte de $7$ à $12$ avec un trait en $10{,}5$, moustache de $12$ à $18$.

**Lecture.** La boîte contient environ $50\ \%$ des valeurs, chaque moustache environ $25\ \%$. Plus la boîte est longue, plus la série est dispersée autour de sa médiane.

## 4. Variance et écart type

### Définitions

La **variance** $V$ est la moyenne des carrés des écarts à la moyenne. Pour une série de valeurs $x_1, x_2, \ldots, x_p$ d'effectifs $n_1, n_2, \ldots, n_p$ et d'effectif total $N$ :

$$V = \frac{n_1(x_1 - \bar{x})^2 + n_2(x_2 - \bar{x})^2 + \cdots + n_p(x_p - \bar{x})^2}{N}.$$

L'**écart type** est sa racine carrée :

$$\sigma = \sqrt{V}.$$

L'écart type s'exprime dans la même unité que les données. Plus il est grand, plus les valeurs sont dispersées autour de la moyenne. Il vaut $0$ seulement si toutes les valeurs sont égales.

### Méthode

1. Calcule la moyenne $\bar{x}$.
2. Pour chaque valeur, calcule l'écart $x_i - \bar{x}$, puis son carré.
3. Multiplie chaque carré par l'effectif, additionne, divise par $N$ : tu obtiens $V$.
4. Prends la racine carrée : tu obtiens $\sigma$.

### Exemple 2 : notes d'un groupe de dix stagiaires

| Note $x_i$ | $8$ | $10$ | $12$ | Total |
|---|---|---|---|---|
| Effectif $n_i$ | $2$ | $5$ | $3$ | $10$ |

**Moyenne.** $\bar{x} = \dfrac{2 \times 8 + 5 \times 10 + 3 \times 12}{10} = \dfrac{102}{10} = 10{,}2$.

**Carrés des écarts.**

| Note $x_i$ | $8$ | $10$ | $12$ |
|---|---|---|---|
| Écart $x_i - \bar{x}$ | $-2{,}2$ | $-0{,}2$ | $1{,}8$ |
| Carré de l'écart | $4{,}84$ | $0{,}04$ | $3{,}24$ |
| Effectif $\times$ carré | $9{,}68$ | $0{,}20$ | $9{,}72$ |

**Variance.** $V = \dfrac{9{,}68 + 0{,}20 + 9{,}72}{10} = \dfrac{19{,}6}{10} = 1{,}96$.

**Écart type.** $\sigma = \sqrt{1{,}96} = 1{,}4$.

### Autre formule

On peut aussi calculer « la moyenne des carrés moins le carré de la moyenne » :

$$V = \frac{n_1 x_1^2 + n_2 x_2^2 + \cdots + n_p x_p^2}{N} - \bar{x}^2.$$

Vérification : $\dfrac{2 \times 64 + 5 \times 100 + 3 \times 144}{10} - 10{,}2^2 = 106 - 104{,}04 = 1{,}96$.

À l'examen, le mode statistique de la calculatrice donne directement $\bar{x}$ et $\sigma$. Entraîne-toi à l'utiliser, mais sache aussi mener le calcul à la main.

## 5. Comparer deux séries

On compare toujours **un indicateur de position et un indicateur de dispersion**, en restant dans la même famille :

| Couple | Position | Dispersion | Sensibilité aux valeurs extrêmes |
|---|---|---|---|
| médiane et écart interquartile | $Me$ | $Q_3 - Q_1$ | faible |
| moyenne et écart type | $\bar{x}$ | $\sigma$ | forte |

### Exemple 3

Le groupe A de l'exemple 2 a pour moyenne $10{,}2$ et pour écart type $1{,}4$. Un groupe B a pour moyenne $10{,}2$ et pour écart type $3{,}5$.

Rédaction attendue : « Les deux groupes ont la même moyenne, donc le même niveau d'ensemble. L'écart type du groupe B est nettement plus grand : ses notes sont plus dispersées autour de la moyenne. Le groupe A est plus homogène. »`,
    keyPoints: [
      String.raw`Rang de $Q_1$ : $\dfrac{N}{4}$ arrondi à l'entier supérieur. Rang de $Q_3$ : $\dfrac{3N}{4}$ arrondi à l'entier supérieur. La série doit être ordonnée.`,
      "Écart interquartile : $Q_3 - Q_1$. La boîte du diagramme va de $Q_1$ à $Q_3$ et contient environ la moitié des valeurs.",
      String.raw`Variance : moyenne des carrés des écarts à la moyenne. Écart type : $\sigma = \sqrt{V}$.`,
      "Plus l'écart type (ou l'écart interquartile) est grand, plus la série est dispersée.",
      "Pour comparer deux séries, on donne un indicateur de position et un indicateur de dispersion : (médiane, écart interquartile) ou (moyenne, écart type).",
    ],
    pitfalls: [
      "Chercher les quartiles dans une série qui n'est pas rangée dans l'ordre croissant.",
      "Confondre le rang d'un quartile et sa valeur : avec $N = 12$, $Q_1$ est la 3e valeur, il ne vaut pas $3$.",
      "S'arrêter à la variance : l'écart type est sa racine carrée.",
      "Oublier les effectifs dans le calcul de la variance.",
    ],
    sources: [
      { label: "Statistiques (cours)", site: "maths-et-tiques.fr", url: MT + "19StatistiquesM.pdf" },
      { label: "Statistiques (cours complémentaire)", site: "maths-et-tiques.fr", url: MT + "20StatTC.pdf" },
      { label: "Cours de Seconde sur les statistiques", site: "xymaths.fr", url: "https://xymaths.fr/Lycee/2nde/Cours-2nde/Cours-Statistiques.php" },
    ],
    quiz: [
      {
        q: "Une série ordonnée compte $20$ valeurs. Quel est le rang du premier quartile $Q_1$ ?",
        choices: ["$4$", "$5$", "$6$", "$10$"],
        answer: 1,
        explain: String.raw`$\dfrac{N}{4} = \dfrac{20}{4} = 5$ : c'est un entier, donc $Q_1$ est la 5e valeur.`,
      },
      {
        q: "On considère la série ordonnée : $3$ ; $5$ ; $6$ ; $8$ ; $9$ ; $11$ ; $12$ ; $15$. Que vaut $Q_1$ ?",
        choices: ["$3$", "$5{,}5$", "$6$", "$5$"],
        answer: 3,
        explain: String.raw`$N = 8$ et $\dfrac{N}{4} = 2$ : $Q_1$ est la 2e valeur, soit $5$. Un quartile est toujours une valeur de la série.`,
      },
      {
        q: "Pour la même série ($3$ ; $5$ ; $6$ ; $8$ ; $9$ ; $11$ ; $12$ ; $15$), que vaut l'écart interquartile ?",
        choices: ["$6$", "$12$", "$4$", "$8$"],
        answer: 0,
        explain: String.raw`$Q_1 = 5$ (2e valeur) et $Q_3 = 11$ (6e valeur, car $\dfrac{3N}{4} = 6$). Donc $Q_3 - Q_1 = 6$. La valeur $12$ est l'étendue.`,
      },
      {
        q: "Dans une boîte à moustaches, que représente le rectangle (la boîte) ?",
        choices: [
          "Toutes les valeurs de la série, du minimum au maximum",
          "Les valeurs comprises entre la moyenne moins l'écart type et la moyenne plus l'écart type",
          "Les valeurs comprises entre $Q_1$ et $Q_3$, soit environ la moitié des valeurs",
          "Les $25\\ \\%$ de valeurs les plus grandes",
        ],
        answer: 2,
        explain: "La boîte va de $Q_1$ à $Q_3$ et contient environ la moitié centrale de la série. Les moustaches rejoignent le minimum et le maximum.",
      },
      {
        q: "Une série ordonnée compte $11$ valeurs. Quel est le rang du troisième quartile $Q_3$ ?",
        choices: ["$8$", "$8{,}25$", "$6$", "$9$"],
        answer: 3,
        explain: String.raw`$\dfrac{3N}{4} = \dfrac{33}{4} = 8{,}25$. Ce n'est pas un entier : on arrondit à l'entier supérieur, donc $Q_3$ est la 9e valeur.`,
      },
      {
        type: "input",
        q: "Calcule la variance de la série : $2$ ; $4$ ; $6$ ; $8$.",
        answer: 5,
        tolerance: 0.01,
        explain: String.raw`La moyenne est $5$. Les écarts sont $-3$, $-1$, $1$, $3$ ; leurs carrés $9$, $1$, $1$, $9$. $V = \dfrac{9 + 1 + 1 + 9}{4} = 5$.`,
      },
      {
        q: String.raw`Deux classes ont la même moyenne, $11$. L'écart type vaut $1{,}5$ dans la classe A et $4$ dans la classe B. Que peut-on dire ?`,
        choices: [
          "La classe B a de meilleurs résultats que la classe A",
          "Les notes de la classe A sont plus regroupées autour de la moyenne",
          "Les notes de la classe B sont plus regroupées autour de la moyenne",
          "La médiane de la classe B est plus grande que celle de la classe A",
        ],
        answer: 1,
        explain: "À moyenne égale, un écart type plus petit signifie des valeurs moins dispersées : la classe A est plus homogène.",
      },
      {
        q: "On ajoute $2$ à toutes les valeurs d'une série. Que devient son écart type ?",
        choices: [
          "Il augmente de $2$",
          "Il est multiplié par $2$",
          "Il ne change pas",
          String.raw`Il augmente de $\sqrt{2}$`,
        ],
        answer: 2,
        explain: "La moyenne augmente aussi de $2$, donc les écarts à la moyenne restent les mêmes. La dispersion, et donc l'écart type, ne change pas.",
      },
    ],
    flashcards: [
      { q: "Comment trouver le rang de $Q_1$ dans une série de $N$ valeurs ordonnées ?", a: String.raw`On calcule $\dfrac{N}{4}$ et, si besoin, on arrondit à l'entier supérieur. Pour $Q_3$, on fait de même avec $\dfrac{3N}{4}$.` },
      { q: "Écart interquartile", a: "$Q_3 - Q_1$. Il mesure la dispersion de la moitié centrale de la série." },
      { q: "Les cinq nombres d'une boîte à moustaches", a: "Minimum, $Q_1$, médiane, $Q_3$, maximum." },
      { q: "Définition de la variance", a: "C'est la moyenne des carrés des écarts à la moyenne. On peut aussi la calculer comme la moyenne des carrés moins le carré de la moyenne." },
      { q: "Lien entre variance et écart type", a: String.raw`$\sigma = \sqrt{V}$. L'écart type est dans la même unité que les données.` },
      { q: "Quels couples d'indicateurs utiliser pour comparer deux séries ?", a: "Médiane et écart interquartile, ou moyenne et écart type." },
    ],
    exercises: [
      {
        title: "Quartiles et boîte à moustaches",
        statement: String.raw`On a relevé le temps de trajet, en minutes, de $15$ stagiaires pour se rendre à l'université :

$$25 \quad 12 \quad 40 \quad 15 \quad 20 \quad 60 \quad 10 \quad 22 \quad 35 \quad 18 \quad 25 \quad 45 \quad 15 \quad 30 \quad 20$$

1. Ranger la série dans l'ordre croissant.
2. Déterminer la médiane, le premier quartile et le troisième quartile.
3. Calculer l'étendue et l'écart interquartile.
4. Décrire la boîte à moustaches de cette série.
5. Calculer le temps moyen de trajet, arrondi au dixième. Pourquoi la moyenne est-elle supérieure à la médiane ?`,
        solution: String.raw`**1.** Série ordonnée ($N = 15$) :

$$10 \quad 12 \quad 15 \quad 15 \quad 18 \quad 20 \quad 20 \quad 22 \quad 25 \quad 25 \quad 30 \quad 35 \quad 40 \quad 45 \quad 60$$

**2.** *Médiane.* $N = 15$ est impair : la médiane est la 8e valeur (il y a $7$ valeurs avant et $7$ après). $Me = 22$ minutes.

*Premier quartile.* $\dfrac{N}{4} = 3{,}75$, on arrondit à $4$ : $Q_1$ est la 4e valeur, $Q_1 = 15$ minutes.

*Troisième quartile.* $\dfrac{3N}{4} = 11{,}25$, on arrondit à $12$ : $Q_3$ est la 12e valeur, $Q_3 = 35$ minutes.

**3.** Étendue : $60 - 10 = 50$ minutes.

Écart interquartile : $Q_3 - Q_1 = 35 - 15 = 20$ minutes.

**4.** Sur un axe gradué de $0$ à $60$ :

- la boîte est un rectangle qui va de $Q_1 = 15$ à $Q_3 = 35$ ;
- un trait vertical la partage au niveau de la médiane, $22$ ;
- la moustache de gauche va du minimum $10$ à $15$ ;
- la moustache de droite va de $35$ au maximum $60$.

La moustache de droite est bien plus longue que celle de gauche : les temps de trajet élevés sont très étalés.

**5.** Somme des valeurs : $10 + 12 + 15 + 15 + 18 + 20 + 20 + 22 + 25 + 25 + 30 + 35 + 40 + 45 + 60 = 392$.

$$\bar{x} = \frac{392}{15} \approx 26{,}1 \text{ minutes}.$$

La moyenne ($26{,}1$) est supérieure à la médiane ($22$) parce que quelques trajets très longs ($45$ et $60$ minutes) tirent la moyenne vers le haut. La médiane, elle, n'est pas sensible à ces valeurs extrêmes.`,
      },
      {
        title: "Comparer deux groupes avec l'écart type",
        statement: String.raw`Deux groupes de $10$ stagiaires ont passé le même devoir.

**Groupe A**

| Note | $8$ | $10$ | $12$ | $14$ |
|---|---|---|---|---|
| Effectif | $2$ | $3$ | $3$ | $2$ |

**Groupe B**

| Note | $5$ | $9$ | $11$ | $13$ | $17$ |
|---|---|---|---|---|---|
| Effectif | $2$ | $2$ | $2$ | $2$ | $2$ |

1. Calculer la moyenne de chaque groupe.
2. Calculer la variance puis l'écart type du groupe A (arrondir l'écart type au centième).
3. Calculer la variance puis l'écart type du groupe B.
4. Comparer les deux groupes.`,
        solution: String.raw`**1.** Groupe A : $\bar{x}_A = \dfrac{2 \times 8 + 3 \times 10 + 3 \times 12 + 2 \times 14}{10} = \dfrac{16 + 30 + 36 + 28}{10} = \dfrac{110}{10} = 11$.

Groupe B : $\bar{x}_B = \dfrac{2 \times 5 + 2 \times 9 + 2 \times 11 + 2 \times 13 + 2 \times 17}{10} = \dfrac{10 + 18 + 22 + 26 + 34}{10} = \dfrac{110}{10} = 11$.

Les deux groupes ont la même moyenne : $11$.

**2.** Groupe A, écarts à la moyenne et carrés :

| Note | $8$ | $10$ | $12$ | $14$ |
|---|---|---|---|---|
| Écart à $11$ | $-3$ | $-1$ | $1$ | $3$ |
| Carré | $9$ | $1$ | $1$ | $9$ |
| Effectif | $2$ | $3$ | $3$ | $2$ |

$$V_A = \frac{2 \times 9 + 3 \times 1 + 3 \times 1 + 2 \times 9}{10} = \frac{42}{10} = 4{,}2.$$

$$\sigma_A = \sqrt{4{,}2} \approx 2{,}05.$$

**3.** Groupe B, écarts à la moyenne : $-6$, $-2$, $0$, $2$, $6$ ; carrés : $36$, $4$, $0$, $4$, $36$.

$$V_B = \frac{2 \times 36 + 2 \times 4 + 2 \times 0 + 2 \times 4 + 2 \times 36}{10} = \frac{160}{10} = 16.$$

$$\sigma_B = \sqrt{16} = 4.$$

**4.** Les deux groupes ont la même moyenne ($11$), donc le même niveau d'ensemble. En revanche, l'écart type du groupe B ($4$) est presque deux fois plus grand que celui du groupe A (environ $2{,}05$).

Les notes du groupe B sont donc beaucoup plus dispersées autour de la moyenne : ce groupe est hétérogène, avec des notes très basses et des notes très hautes. Le groupe A est plus homogène.`,
      },
    ],
  },
];
