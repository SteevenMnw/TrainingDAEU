// Examens blancs de Mathématiques niveau 2 (DAEU B, Université d'Artois).
// Sujets d'entraînement originaux : l'Artois ne publie pas ses annales.

const BASED_ON =
  "Sujet d'entraînement original. Il est bâti sur le programme du module « Mathématiques niveau 2 » du DAEU B de l'Université d'Artois et sur le format de l'écrit final : 3 heures, 4 exercices indépendants notés sur 20 points (format également utilisé par le DAEU B à distance SONATE). L'Université d'Artois ne publie pas ses annales : ce n'est donc pas un sujet réellement tombé.";

const INTRO =
  "Le sujet comporte 4 exercices indépendants, que tu peux traiter dans l'ordre de ton choix. Indique clairement le numéro de chaque exercice et de chaque question. Toutes les réponses doivent être justifiées : un résultat sans calcul ni explication ne rapporte pas tous les points. Le soin, la clarté de la rédaction et la précision des raisonnements entrent dans la notation. Si tu bloques sur une question, admets son résultat et continue. Durée : 3 heures.";

const CALC = "Autorisée (à confirmer sur ta convocation)";

export default [
  // ---------------------------------------------------------------------------
  // SUJET BLANC N° 1
  // ---------------------------------------------------------------------------
  {
    id: "maths-blanc-1",
    subject: "maths",
    title: "Mathématiques · sujet blanc n° 1",
    subtitle: "Second degré, étude d'un polynôme de degré 3, fonction rationnelle, probabilités",
    duration: 180,
    calculator: CALC,
    intro: INTRO,
    basedOn: BASED_ON,
    sections: [
      {
        title: "Exercice 1 · Second degré et calcul algébrique",
        points: 5,
        rows: 14,
        statement: String.raw`**1.** Résoudre dans $\mathbb{R}$ les équations suivantes.

- a) $2x^2 - 7x + 3 = 0$
- b) $x^2 - 6x + 9 = 0$
- c) $3x^2 + 2x + 1 = 0$

**2.** Donner la forme factorisée du trinôme $2x^2 - 7x + 3$.

**3.** Dresser le tableau de signes de $2x^2 - 7x + 3$, puis résoudre l'inéquation $2x^2 - 7x + 3 \leq 0$.

**4.** On pose $A(x) = (2x - 3)^2 - (x + 1)(x - 4)$.

- a) Développer et réduire $A(x)$.
- b) Résoudre l'équation $A(x) = 13$.`,
        solution: String.raw`**1. a)** $2x^2 - 7x + 3 = 0$ : $a = 2$, $b = -7$, $c = 3$.

$$\Delta = (-7)^2 - 4 \times 2 \times 3 = 49 - 24 = 25.$$

$\Delta > 0$ et $\sqrt{25} = 5$, donc l'équation a deux solutions :

$$x_1 = \frac{7 - 5}{4} = \frac{1}{2} \qquad x_2 = \frac{7 + 5}{4} = 3.$$

$S = \left\{ \dfrac{1}{2} \,;\, 3 \right\}$.

**1. b)** $x^2 - 6x + 9 = 0$ : $\Delta = (-6)^2 - 4 \times 1 \times 9 = 36 - 36 = 0$.

L'équation a une seule solution : $x_0 = -\dfrac{b}{2a} = \dfrac{6}{2} = 3$. $S = \{3\}$.

(On peut aussi reconnaître l'identité remarquable $x^2 - 6x + 9 = (x - 3)^2$.)

**1. c)** $3x^2 + 2x + 1 = 0$ : $\Delta = 2^2 - 4 \times 3 \times 1 = 4 - 12 = -8$.

$\Delta < 0$ : l'équation n'a aucune solution réelle. $S = \varnothing$.

**2.** Le trinôme a pour racines $\dfrac{1}{2}$ et $3$, et $a = 2$ :

$$2x^2 - 7x + 3 = 2\left(x - \frac{1}{2}\right)(x - 3) = (2x - 1)(x - 3).$$

**3.** Le trinôme est du signe de $a = 2$ (positif) à l'extérieur des racines et négatif entre les racines.

| $x$ | $-\infty$ | | $\frac{1}{2}$ | | $3$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $2x^2 - 7x + 3$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |

L'inéquation $2x^2 - 7x + 3 \leq 0$ a pour ensemble de solutions $S = \left[ \dfrac{1}{2} \,;\, 3 \right]$ (bornes comprises, car l'inégalité est large).

**4. a)** $(2x - 3)^2 = 4x^2 - 12x + 9$ et $(x + 1)(x - 4) = x^2 - 4x + x - 4 = x^2 - 3x - 4$.

$$A(x) = 4x^2 - 12x + 9 - (x^2 - 3x - 4) = 4x^2 - 12x + 9 - x^2 + 3x + 4 = 3x^2 - 9x + 13.$$

**4. b)** $A(x) = 13$ équivaut à $3x^2 - 9x + 13 = 13$, soit $3x^2 - 9x = 0$.

On factorise : $3x(x - 3) = 0$. Un produit est nul si et seulement si l'un de ses facteurs est nul : $3x = 0$ ou $x - 3 = 0$.

$S = \{0 \,;\, 3\}$.

**Barème indicatif.** Question 1 : 2 points ; question 2 : 0,5 point ; question 3 : 1 point ; question 4 : 1,5 point.`,
      },
      {
        title: "Exercice 2 · Étude d'une fonction polynôme et tangente",
        points: 6,
        rows: 18,
        statement: String.raw`Soit $f$ la fonction définie sur l'intervalle $[-3 \,;\, 4]$ par

$$f(x) = 2x^3 - 3x^2 - 12x + 5.$$

On note $C$ sa courbe représentative dans un repère.

**1.** Calculer $f'(x)$.

**2.** Étudier le signe de $f'(x)$ sur $[-3 \,;\, 4]$.

**3.** Dresser le tableau de variations complet de $f$ sur $[-3 \,;\, 4]$ (avec les images aux bornes et aux valeurs où la dérivée s'annule).

**4.** Préciser le maximum et le minimum de $f$ sur $[-3 \,;\, 4]$, ainsi que les valeurs de $x$ pour lesquelles ils sont atteints.

**5.** Déterminer l'équation de la tangente $T$ à la courbe $C$ au point d'abscisse $0$.

**6.** Existe-t-il un autre point de $C$ où la tangente est parallèle à $T$ ? Justifier.

**7.** À l'aide du tableau de variations, déterminer le nombre de solutions de l'équation $f(x) = 0$ sur $[-3 \,;\, 4]$.`,
        solution: String.raw`**1.** $f'(x) = 2 \times 3x^2 - 3 \times 2x - 12 = 6x^2 - 6x - 12$.

**2.** $f'(x) = 6(x^2 - x - 2)$. On étudie le trinôme $x^2 - x - 2$ :

$$\Delta = (-1)^2 - 4 \times 1 \times (-2) = 1 + 8 = 9 \qquad x_1 = \frac{1 - 3}{2} = -1 \qquad x_2 = \frac{1 + 3}{2} = 2.$$

Le coefficient de $x^2$ dans $f'(x)$ est $6 > 0$ : $f'(x)$ est positif à l'extérieur des racines et négatif entre elles.

Donc $f'(x) \geq 0$ sur $[-3 \,;\, -1]$ et sur $[2 \,;\, 4]$, et $f'(x) \leq 0$ sur $[-1 \,;\, 2]$.

**3.** Images :

- $f(-3) = 2 \times (-27) - 3 \times 9 + 36 + 5 = -54 - 27 + 36 + 5 = -40$ ;
- $f(-1) = -2 - 3 + 12 + 5 = 12$ ;
- $f(2) = 16 - 12 - 24 + 5 = -15$ ;
- $f(4) = 128 - 48 - 48 + 5 = 37$.

| $x$ | $-3$ | | $-1$ | | $2$ | | $4$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | $-40$ | ↗ | $12$ | ↘ | $-15$ | ↗ | $37$ |

**4.** On compare les valeurs du tableau. Sur $[-3 \,;\, 4]$ :

- le maximum de $f$ est $37$, atteint en $x = 4$ ;
- le minimum de $f$ est $-40$, atteint en $x = -3$.

(Les valeurs $12$ et $-15$ sont seulement un maximum local et un minimum local.)

**5.** $f(0) = 5$ et $f'(0) = -12$.

$$T : y = f'(0)(x - 0) + f(0) = -12x + 5.$$

**6.** Deux droites sont parallèles quand elles ont le même coefficient directeur. On cherche donc les valeurs de $x$ telles que $f'(x) = -12$ :

$$6x^2 - 6x - 12 = -12 \iff 6x^2 - 6x = 0 \iff 6x(x - 1) = 0 \iff x = 0 \text{ ou } x = 1.$$

La valeur $x = 0$ correspond à $T$ elle-même. Il existe donc un autre point : celui d'abscisse $1$. Son ordonnée est $f(1) = 2 - 3 - 12 + 5 = -8$.

Au point de coordonnées $(1 \,;\, -8)$, la tangente à $C$ est parallèle à $T$.

**7.** D'après le tableau de variations :

- sur $[-3 \,;\, -1]$, $f$ est strictement croissante et passe de $-40$ à $12$ : elle s'annule une seule fois ;
- sur $[-1 \,;\, 2]$, $f$ est strictement décroissante et passe de $12$ à $-15$ : elle s'annule une seule fois ;
- sur $[2 \,;\, 4]$, $f$ est strictement croissante et passe de $-15$ à $37$ : elle s'annule une seule fois.

L'équation $f(x) = 0$ a donc **trois solutions** sur $[-3 \,;\, 4]$.

**Barème indicatif.** Question 1 : 0,5 point ; question 2 : 1 point ; question 3 : 1,5 point ; question 4 : 0,5 point ; question 5 : 1 point ; question 6 : 0,75 point ; question 7 : 0,75 point.`,
      },
      {
        title: "Exercice 3 · Fonction rationnelle et asymptotes",
        points: 5,
        rows: 16,
        statement: String.raw`Soit $f$ la fonction définie par

$$f(x) = \frac{2x - 1}{x + 2}$$

et $C$ sa courbe représentative dans un repère.

**1.** Déterminer l'ensemble de définition $D_f$ de la fonction $f$.

**2.** Déterminer les limites de $f$ en $+\infty$ et en $-\infty$. En déduire l'existence d'une asymptote à $C$ dont on donnera une équation.

**3.** Déterminer les limites de $f$ à droite et à gauche de $-2$. Interpréter graphiquement.

**4.** Montrer que, pour tout $x$ de $D_f$, $f'(x) = \dfrac{5}{(x + 2)^2}$.

**5.** En déduire le sens de variation de $f$ et dresser son tableau de variations complet.

**6.** Déterminer l'équation de la tangente à $C$ au point d'abscisse $-1$.

**7.** Montrer que $f(x) - 2 = \dfrac{-5}{x + 2}$. En déduire la position de la courbe $C$ par rapport à la droite d'équation $y = 2$.`,
        solution: String.raw`**1.** Le dénominateur s'annule pour $x + 2 = 0$, soit $x = -2$.

$D_f = \mathbb{R} \setminus \{-2\} = \,]-\infty \,;\, -2[ \,\cup\, ]-2 \,;\, +\infty[$.

**2.** En l'infini, une fonction rationnelle a la même limite que le quotient de ses termes de plus haut degré : $\dfrac{2x}{x} = 2$.

$$\lim_{x \to +\infty} f(x) = 2 \qquad \lim_{x \to -\infty} f(x) = 2.$$

La droite d'équation $y = 2$ est asymptote horizontale à $C$ en $+\infty$ et en $-\infty$.

**3.** Quand $x$ tend vers $-2$, le numérateur $2x - 1$ tend vers $2 \times (-2) - 1 = -5$, qui est négatif.

- Si $x > -2$, alors $x + 2 > 0$ : le dénominateur tend vers $0$ en restant positif. « Négatif sur positif » donne $\lim\limits_{x \to -2^+} f(x) = -\infty$.
- Si $x < -2$, alors $x + 2 < 0$ : le dénominateur tend vers $0$ en restant négatif. « Négatif sur négatif » donne $\lim\limits_{x \to -2^-} f(x) = +\infty$.

La droite d'équation $x = -2$ est asymptote verticale à $C$.

**4.** $f = \dfrac{u}{v}$ avec $u(x) = 2x - 1$, $v(x) = x + 2$, $u'(x) = 2$ et $v'(x) = 1$.

$$f'(x) = \frac{u'v - uv'}{v^2} = \frac{2(x + 2) - (2x - 1) \times 1}{(x + 2)^2} = \frac{2x + 4 - 2x + 1}{(x + 2)^2} = \frac{5}{(x + 2)^2}.$$

**5.** Pour tout $x \neq -2$, $(x + 2)^2 > 0$ et $5 > 0$, donc $f'(x) > 0$.

La fonction $f$ est strictement croissante sur $]-\infty \,;\, -2[$ et sur $]-2 \,;\, +\infty[$.

| $x$ | $-\infty$ | | $-2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | ‖ | $+$ | |
| $f(x)$ | $2$ | ↗ $+\infty$ | ‖ | $-\infty$ ↗ | $2$ |

**6.** $f(-1) = \dfrac{2 \times (-1) - 1}{-1 + 2} = \dfrac{-3}{1} = -3$ et $f'(-1) = \dfrac{5}{(-1 + 2)^2} = 5$.

$$y = f'(-1)(x - (-1)) + f(-1) = 5(x + 1) - 3 = 5x + 2.$$

La tangente au point d'abscisse $-1$ a pour équation $y = 5x + 2$.

**7.** On réduit au même dénominateur :

$$f(x) - 2 = \frac{2x - 1}{x + 2} - \frac{2(x + 2)}{x + 2} = \frac{2x - 1 - 2x - 4}{x + 2} = \frac{-5}{x + 2}.$$

Le numérateur $-5$ est négatif, donc le signe de $f(x) - 2$ est le contraire de celui de $x + 2$.

- Si $x > -2$ : $x + 2 > 0$, donc $f(x) - 2 < 0$. La courbe $C$ est **au-dessous** de la droite $y = 2$.
- Si $x < -2$ : $x + 2 < 0$, donc $f(x) - 2 > 0$. La courbe $C$ est **au-dessus** de la droite $y = 2$.

C'est cohérent avec le tableau de variations.

**Barème indicatif.** Question 1 : 0,5 point ; question 2 : 0,75 point ; question 3 : 1 point ; question 4 : 0,75 point ; question 5 : 0,75 point ; question 6 : 0,5 point ; question 7 : 0,75 point.`,
      },
      {
        title: "Exercice 4 · Probabilités",
        points: 4,
        rows: 12,
        statement: String.raw`Un centre de formation prépare au DAEU. Parmi les inscrits, $55\ \%$ préparent l'option A (littéraire) et les autres préparent l'option B (scientifique). Le taux de réussite à l'examen est de $70\ \%$ pour l'option A et de $60\ \%$ pour l'option B.

On choisit au hasard la fiche d'un inscrit. On note :

- $A$ l'événement « l'inscrit prépare l'option A » ;
- $B$ l'événement « l'inscrit prépare l'option B » (c'est l'événement contraire de $A$) ;
- $R$ l'événement « l'inscrit a réussi l'examen ».

Les résultats seront arrondis au millième si nécessaire.

**1.** Traduire les données de l'énoncé en termes de probabilités, puis représenter la situation par un arbre pondéré complet.

**2.** Calculer la probabilité que l'inscrit prépare l'option A et ait réussi l'examen.

**3.** Montrer que $P(R) = 0{,}655$.

**4.** L'inscrit choisi a réussi l'examen. Quelle est la probabilité qu'il ait préparé l'option B ?

**5.** Les événements $A$ et $R$ sont-ils indépendants ? Justifier.

**6.** Calculer la probabilité que l'inscrit prépare l'option A ou ait réussi l'examen.`,
        solution: String.raw`**1.** D'après l'énoncé : $P(A) = 0{,}55$, $P_A(R) = 0{,}70$ et $P_B(R) = 0{,}60$.

On complète avec la règle des nœuds (la somme des branches issues d'un même nœud vaut $1$) :

$P(B) = 1 - 0{,}55 = 0{,}45$, $P_A(\overline{R}) = 0{,}30$ et $P_B(\overline{R}) = 0{,}40$.

**Arbre pondéré.** Au premier niveau, deux branches : $A$ (probabilité $0{,}55$) et $B$ (probabilité $0{,}45$). De $A$ partent les branches $R$ ($0{,}70$) et $\overline{R}$ ($0{,}30$). De $B$ partent les branches $R$ ($0{,}60$) et $\overline{R}$ ($0{,}40$).

**2.** $P(A \cap R) = P(A) \times P_A(R) = 0{,}55 \times 0{,}70 = 0{,}385$.

**3.** $A$ et $B$ forment une partition de l'univers (tout inscrit prépare soit A, soit B). D'après la formule des probabilités totales :

$$P(R) = P(A \cap R) + P(B \cap R) = 0{,}385 + 0{,}45 \times 0{,}60 = 0{,}385 + 0{,}27 = 0{,}655.$$

**4.** On cherche $P_R(B)$ :

$$P_R(B) = \frac{P(B \cap R)}{P(R)} = \frac{0{,}27}{0{,}655} \approx 0{,}412.$$

Sachant que l'inscrit a réussi, la probabilité qu'il ait préparé l'option B est environ $0{,}412$.

**5.** $P_A(R) = 0{,}70$ alors que $P(R) = 0{,}655$. Comme $P_A(R) \neq P(R)$, les événements $A$ et $R$ ne sont pas indépendants.

(Autre justification : $P(A) \times P(R) = 0{,}55 \times 0{,}655 \approx 0{,}360$, différent de $P(A \cap R) = 0{,}385$.)

**6.** $P(A \cup R) = P(A) + P(R) - P(A \cap R) = 0{,}55 + 0{,}655 - 0{,}385 = 0{,}82$.

*Vérification.* L'événement contraire est « l'inscrit prépare l'option B et a échoué » : $1 - 0{,}45 \times 0{,}40 = 1 - 0{,}18 = 0{,}82$.

**Barème indicatif.** Question 1 : 1 point ; question 2 : 0,5 point ; question 3 : 0,75 point ; question 4 : 0,75 point ; question 5 : 0,5 point ; question 6 : 0,5 point.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // SUJET BLANC N° 2
  // ---------------------------------------------------------------------------
  {
    id: "maths-blanc-2",
    subject: "maths",
    title: "Mathématiques · sujet blanc n° 2",
    subtitle: "Second degré, polynôme de degré 3 et position d'une tangente, fonction rationnelle à deux asymptotes verticales, statistiques",
    duration: 180,
    calculator: CALC,
    intro: INTRO,
    basedOn: BASED_ON,
    sections: [
      {
        title: "Exercice 1 · Second degré et calcul algébrique",
        points: 5,
        rows: 16,
        statement: String.raw`Les trois parties sont indépendantes.

**Partie A**

**1.** Résoudre dans $\mathbb{R}$ l'équation $-3x^2 + 5x + 2 = 0$.

**2.** En déduire l'ensemble des solutions de l'inéquation $-3x^2 + 5x + 2 > 0$.

**Partie B**

On considère la fonction $g$ définie sur $\mathbb{R}$ par $g(x) = x^2 - 8x + 7$.

**3.** Déterminer la forme canonique de $g(x)$.

**4.** En déduire, sans calculer de discriminant, la forme factorisée de $g(x)$.

**5.** Quel est le minimum de $g$ ? Pour quelle valeur de $x$ est-il atteint ?

**Partie C**

**6.** Résoudre l'équation $\dfrac{2x + 1}{x - 3} = x - 1$. On donnera les valeurs exactes des solutions.

**7.** Déterminer les valeurs du réel $m$ pour lesquelles l'équation $x^2 + mx + 4 = 0$ admet une seule solution.`,
        solution: String.raw`**Partie A**

**1.** $-3x^2 + 5x + 2 = 0$ : $a = -3$, $b = 5$, $c = 2$.

$$\Delta = 5^2 - 4 \times (-3) \times 2 = 25 + 24 = 49 \qquad \sqrt{\Delta} = 7.$$

$$x_1 = \frac{-5 + 7}{2 \times (-3)} = \frac{2}{-6} = -\frac{1}{3} \qquad x_2 = \frac{-5 - 7}{-6} = \frac{-12}{-6} = 2.$$

$S = \left\{ -\dfrac{1}{3} \,;\, 2 \right\}$.

**2.** Le trinôme est du signe de $a = -3$ (négatif) à l'extérieur des racines, donc positif entre les racines.

| $x$ | $-\infty$ | | $-\frac{1}{3}$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $-3x^2 + 5x + 2$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |

L'inégalité est stricte : $S = \left] -\dfrac{1}{3} \,;\, 2 \right[$.

**Partie B**

**3.** $\alpha = -\dfrac{b}{2a} = \dfrac{8}{2} = 4$ et $\beta = g(4) = 16 - 32 + 7 = -9$.

$$g(x) = (x - 4)^2 - 9.$$

**4.** On reconnaît une différence de deux carrés, $A^2 - B^2 = (A - B)(A + B)$, avec $A = x - 4$ et $B = 3$ :

$$g(x) = (x - 4)^2 - 3^2 = (x - 4 - 3)(x - 4 + 3) = (x - 7)(x - 1).$$

**5.** Comme $a = 1 > 0$, la parabole est tournée vers le haut. D'après la forme canonique, $g$ admet un minimum égal à $-9$, atteint pour $x = 4$.

**Partie C**

**6.** L'équation n'a de sens que si $x - 3 \neq 0$, c'est-à-dire $x \neq 3$.

Pour $x \neq 3$, on multiplie les deux membres par $x - 3$ :

$$2x + 1 = (x - 1)(x - 3) \iff 2x + 1 = x^2 - 4x + 3 \iff x^2 - 6x + 2 = 0.$$

$\Delta = (-6)^2 - 4 \times 1 \times 2 = 36 - 8 = 28$, et $\sqrt{28} = \sqrt{4 \times 7} = 2\sqrt{7}$.

$$x_1 = \frac{6 - 2\sqrt{7}}{2} = 3 - \sqrt{7} \qquad x_2 = \frac{6 + 2\sqrt{7}}{2} = 3 + \sqrt{7}.$$

Ces deux valeurs sont différentes de $3$ (elles valent environ $0{,}35$ et $5{,}65$), donc elles conviennent.

$S = \left\{ 3 - \sqrt{7} \,;\, 3 + \sqrt{7} \right\}$.

**7.** Une équation du second degré admet une seule solution quand son discriminant est nul.

$$\Delta = m^2 - 4 \times 1 \times 4 = m^2 - 16.$$

$\Delta = 0 \iff m^2 = 16 \iff m = 4 \text{ ou } m = -4$.

L'équation admet une seule solution pour $m = 4$ (elle s'écrit alors $(x + 2)^2 = 0$) et pour $m = -4$ (elle s'écrit $(x - 2)^2 = 0$).

**Barème indicatif.** Partie A : 1,5 point ; partie B : 1,5 point ; partie C : 2 points (1,25 pour la question 6 et 0,75 pour la question 7).`,
      },
      {
        title: "Exercice 2 · Étude d'une fonction polynôme et tangente",
        points: 6,
        rows: 18,
        statement: String.raw`Soit $f$ la fonction définie sur l'intervalle $[-3 \,;\, 5]$ par

$$f(x) = -x^3 + 3x^2 + 9x - 7.$$

On note $C$ sa courbe représentative dans un repère.

**1.** Calculer $f'(x)$ et vérifier que $f'(x) = -3(x + 1)(x - 3)$.

**2.** Étudier le signe de $f'(x)$ sur $[-3 \,;\, 5]$.

**3.** Dresser le tableau de variations complet de $f$ sur $[-3 \,;\, 5]$.

**4.** Quel est le maximum de $f$ sur $[-3 \,;\, 5]$ ? En quelles valeurs est-il atteint ?

**5.** Justifier que l'équation $f(x) = 0$ admet une seule solution dans l'intervalle $[-1 \,;\, 3]$, puis encadrer cette solution par deux entiers consécutifs.

**6.** Déterminer l'équation de la tangente $T$ à la courbe $C$ au point d'abscisse $1$.

**7.** a) Développer $(x - 1)^3$. On pourra écrire $(x - 1)^3 = (x - 1)(x - 1)^2$.

b) En déduire que $f(x) - (12x - 8) = -(x - 1)^3$.

c) Étudier la position de la courbe $C$ par rapport à la tangente $T$ sur $[-3 \,;\, 5]$.`,
        solution: String.raw`**1.** $f'(x) = -3x^2 + 6x + 9$.

Vérification : $-3(x + 1)(x - 3) = -3(x^2 - 3x + x - 3) = -3(x^2 - 2x - 3) = -3x^2 + 6x + 9$. On retrouve bien $f'(x)$.

**2.** D'après la forme factorisée, $f'(x)$ est un trinôme qui s'annule en $-1$ et en $3$. Son coefficient $a = -3$ est négatif : $f'(x)$ est négatif à l'extérieur des racines et positif entre elles.

Donc $f'(x) \leq 0$ sur $[-3 \,;\, -1]$, $f'(x) \geq 0$ sur $[-1 \,;\, 3]$ et $f'(x) \leq 0$ sur $[3 \,;\, 5]$.

**3.** Images :

- $f(-3) = -(-27) + 3 \times 9 + 9 \times (-3) - 7 = 27 + 27 - 27 - 7 = 20$ ;
- $f(-1) = -(-1) + 3 \times 1 - 9 - 7 = 1 + 3 - 9 - 7 = -12$ ;
- $f(3) = -27 + 27 + 27 - 7 = 20$ ;
- $f(5) = -125 + 75 + 45 - 7 = -12$.

| $x$ | $-3$ | | $-1$ | | $3$ | | $5$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |
| $f(x)$ | $20$ | ↘ | $-12$ | ↗ | $20$ | ↘ | $-12$ |

**4.** Le maximum de $f$ sur $[-3 \,;\, 5]$ est $20$. Il est atteint en $x = -3$ et en $x = 3$.

**5.** Sur $[-1 \,;\, 3]$, $f$ est strictement croissante et passe de $f(-1) = -12$ (négatif) à $f(3) = 20$ (positif). Elle prend donc une seule fois la valeur $0$ : l'équation $f(x) = 0$ admet une seule solution dans $[-1 \,;\, 3]$.

On calcule des images d'entiers : $f(0) = -7 < 0$ et $f(1) = -1 + 3 + 9 - 7 = 4 > 0$.

Comme $f$ est croissante sur $[-1 \,;\, 3]$ et change de signe entre $0$ et $1$, la solution est comprise entre $0$ et $1$.

**6.** $f(1) = 4$ et $f'(1) = -3 + 6 + 9 = 12$.

$$T : y = f'(1)(x - 1) + f(1) = 12(x - 1) + 4 = 12x - 8.$$

**7. a)** $(x - 1)^2 = x^2 - 2x + 1$, donc

$$(x - 1)^3 = (x - 1)(x^2 - 2x + 1) = x^3 - 2x^2 + x - x^2 + 2x - 1 = x^3 - 3x^2 + 3x - 1.$$

**7. b)** $f(x) - (12x - 8) = -x^3 + 3x^2 + 9x - 7 - 12x + 8 = -x^3 + 3x^2 - 3x + 1$.

Or $-(x - 1)^3 = -(x^3 - 3x^2 + 3x - 1) = -x^3 + 3x^2 - 3x + 1$.

Donc $f(x) - (12x - 8) = -(x - 1)^3$.

**7. c)** La position de $C$ par rapport à $T$ est donnée par le signe de $f(x) - (12x - 8) = -(x - 1)^3$.

Un cube a le même signe que le nombre qu'on élève au cube : $(x - 1)^3$ a le signe de $x - 1$. Donc $-(x - 1)^3$ a le signe contraire de $x - 1$.

| $x$ | $-3$ | | $1$ | | $5$ |
|---|---|---|---|---|---|
| $x - 1$ | | $-$ | $0$ | $+$ | |
| $f(x) - (12x - 8)$ | | $+$ | $0$ | $-$ | |

- Sur $[-3 \,;\, 1[$, $f(x) > 12x - 8$ : la courbe $C$ est **au-dessus** de $T$.
- En $x = 1$, la courbe et la tangente se touchent (point de contact).
- Sur $]1 \,;\, 5]$, $f(x) < 12x - 8$ : la courbe $C$ est **au-dessous** de $T$.

La courbe traverse donc sa tangente au point d'abscisse $1$.

**Barème indicatif.** Question 1 : 0,75 point ; question 2 : 0,5 point ; question 3 : 1,25 point ; question 4 : 0,5 point ; question 5 : 1 point ; question 6 : 0,75 point ; question 7 : 1,25 point.`,
      },
      {
        title: "Exercice 3 · Fonction rationnelle et asymptotes",
        points: 5,
        rows: 18,
        statement: String.raw`Soit $f$ la fonction définie par

$$f(x) = \frac{2x^2}{x^2 - 1}$$

et $C$ sa courbe représentative dans un repère.

**1.** Déterminer l'ensemble de définition $D_f$ de la fonction $f$.

**2.** Dresser le tableau de signes de $x^2 - 1$.

**3.** Déterminer les limites de $f$ en $+\infty$ et en $-\infty$. Interpréter graphiquement.

**4.** Déterminer les limites de $f$ à droite et à gauche de $1$, puis à droite et à gauche de $-1$. Interpréter graphiquement.

**5.** Montrer que, pour tout $x$ de $D_f$, $f'(x) = \dfrac{-4x}{(x^2 - 1)^2}$.

**6.** Étudier le signe de $f'(x)$ et dresser le tableau de variations complet de $f$.

**7.** Résoudre l'équation $f(x) = 3$.

**8.** Montrer que $f(x) - 2 = \dfrac{2}{x^2 - 1}$. En déduire la position de $C$ par rapport à la droite d'équation $y = 2$.`,
        solution: String.raw`**1.** $x^2 - 1 = 0 \iff x^2 = 1 \iff x = 1 \text{ ou } x = -1$.

$D_f = \mathbb{R} \setminus \{-1 \,;\, 1\} = \,]-\infty \,;\, -1[ \,\cup\, ]-1 \,;\, 1[ \,\cup\, ]1 \,;\, +\infty[$.

**2.** $x^2 - 1$ est un trinôme de racines $-1$ et $1$, avec $a = 1 > 0$ : il est positif à l'extérieur des racines et négatif entre elles.

| $x$ | $-\infty$ | | $-1$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $x^2 - 1$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |

**3.** En l'infini, $f$ a la même limite que le quotient de ses termes de plus haut degré : $\dfrac{2x^2}{x^2} = 2$.

$$\lim_{x \to +\infty} f(x) = 2 \qquad \lim_{x \to -\infty} f(x) = 2.$$

La droite d'équation $y = 2$ est asymptote horizontale à $C$ en $+\infty$ et en $-\infty$.

**4.** Quand $x$ tend vers $1$ ou vers $-1$, le numérateur $2x^2$ tend vers $2$, qui est positif. Le dénominateur tend vers $0$, et son signe est donné par le tableau de la question 2.

*En $1$.*

- Pour $x > 1$, $x^2 - 1 > 0$ : $\lim\limits_{x \to 1^+} f(x) = +\infty$.
- Pour $x < 1$ (et proche de $1$), $x^2 - 1 < 0$ : $\lim\limits_{x \to 1^-} f(x) = -\infty$.

*En $-1$.*

- Pour $x > -1$ (et proche de $-1$), $x^2 - 1 < 0$ : $\lim\limits_{x \to -1^+} f(x) = -\infty$.
- Pour $x < -1$, $x^2 - 1 > 0$ : $\lim\limits_{x \to -1^-} f(x) = +\infty$.

Les droites d'équations $x = 1$ et $x = -1$ sont asymptotes verticales à $C$.

**5.** $f = \dfrac{u}{v}$ avec $u(x) = 2x^2$, $v(x) = x^2 - 1$, $u'(x) = 4x$ et $v'(x) = 2x$.

$$f'(x) = \frac{4x(x^2 - 1) - 2x^2 \times 2x}{(x^2 - 1)^2} = \frac{4x^3 - 4x - 4x^3}{(x^2 - 1)^2} = \frac{-4x}{(x^2 - 1)^2}.$$

**6.** Sur $D_f$, $(x^2 - 1)^2 > 0$. Le signe de $f'(x)$ est donc celui de $-4x$ : positif si $x < 0$, nul si $x = 0$, négatif si $x > 0$.

$f(0) = \dfrac{0}{-1} = 0$.

| $x$ | $-\infty$ | | $-1$ | | $0$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | ‖ | $+$ | $0$ | $-$ | ‖ | $-$ | |
| $f(x)$ | $2$ | ↗ $+\infty$ | ‖ | $-\infty$ ↗ | $0$ | ↘ $-\infty$ | ‖ | $+\infty$ ↘ | $2$ |

$f$ est strictement croissante sur $]-\infty \,;\, -1[$ et sur $]-1 \,;\, 0]$, strictement décroissante sur $[0 \,;\, 1[$ et sur $]1 \,;\, +\infty[$. Elle admet un maximum local égal à $0$, atteint en $x = 0$.

**7.** Pour $x \in D_f$ :

$$\frac{2x^2}{x^2 - 1} = 3 \iff 2x^2 = 3(x^2 - 1) \iff 2x^2 = 3x^2 - 3 \iff x^2 = 3.$$

Donc $x = \sqrt{3}$ ou $x = -\sqrt{3}$. Ces deux valeurs (environ $1{,}73$ et $-1{,}73$) appartiennent à $D_f$.

$S = \left\{ -\sqrt{3} \,;\, \sqrt{3} \right\}$.

**8.** On réduit au même dénominateur :

$$f(x) - 2 = \frac{2x^2}{x^2 - 1} - \frac{2(x^2 - 1)}{x^2 - 1} = \frac{2x^2 - 2x^2 + 2}{x^2 - 1} = \frac{2}{x^2 - 1}.$$

Le numérateur $2$ est positif : $f(x) - 2$ a le même signe que $x^2 - 1$ (tableau de la question 2).

- Sur $]-\infty \,;\, -1[$ et sur $]1 \,;\, +\infty[$ : $f(x) - 2 > 0$, la courbe $C$ est **au-dessus** de la droite $y = 2$.
- Sur $]-1 \,;\, 1[$ : $f(x) - 2 < 0$, la courbe $C$ est **au-dessous** de la droite $y = 2$.

**Barème indicatif.** Questions 1 et 2 : 0,75 point ; question 3 : 0,5 point ; question 4 : 1 point ; question 5 : 0,75 point ; question 6 : 1 point ; question 7 : 0,5 point ; question 8 : 0,5 point.`,
      },
      {
        title: "Exercice 4 · Statistiques et probabilités",
        points: 4,
        rows: 14,
        statement: String.raw`On a demandé aux $25$ stagiaires d'un groupe de DAEU combien d'heures ils consacrent chaque semaine à leurs révisions de mathématiques.

| Durée (en heures) | $2$ | $4$ | $5$ | $6$ | $8$ | $10$ | $12$ |
|---|---|---|---|---|---|---|---|
| Effectif | $2$ | $4$ | $6$ | $5$ | $4$ | $3$ | $1$ |

**1.** Compléter le tableau par la ligne des effectifs cumulés croissants.

**2.** Déterminer la médiane, le premier quartile $Q_1$ et le troisième quartile $Q_3$ de cette série. Calculer l'écart interquartile.

**3.** Calculer la durée moyenne $\bar{x}$ de révision.

**4.** Calculer la variance, puis l'écart type $\sigma$ de la série (arrondir l'écart type au centième).

**5.** Dans un second groupe de $25$ stagiaires, on a obtenu : médiane $6$ ; $Q_1 = 3$ ; $Q_3 = 10$ ; moyenne $6{,}4$ ; écart type $3{,}9$. Comparer les deux groupes.

**6.** On choisit au hasard un stagiaire du premier groupe.

- a) Quelle est la probabilité qu'il révise au moins $8$ heures par semaine ?
- b) Sachant qu'il révise au moins $6$ heures par semaine, quelle est la probabilité qu'il révise au moins $8$ heures ? Arrondir au centième.`,
        solution: String.raw`**1.**

| Durée (en heures) | $2$ | $4$ | $5$ | $6$ | $8$ | $10$ | $12$ |
|---|---|---|---|---|---|---|---|
| Effectif | $2$ | $4$ | $6$ | $5$ | $4$ | $3$ | $1$ |
| Effectif cumulé croissant | $2$ | $6$ | $12$ | $17$ | $21$ | $24$ | $25$ |

**2.** $N = 25$.

*Médiane.* $N$ est impair : la médiane est la 13e valeur ($12$ valeurs avant, $12$ après). L'effectif cumulé vaut $12$ pour la durée $5$ et $17$ pour la durée $6$ : la 13e valeur est $6$. Donc $Me = 6$ heures.

*Premier quartile.* $\dfrac{N}{4} = 6{,}25$, on arrondit à $7$ : $Q_1$ est la 7e valeur. L'effectif cumulé atteint $6$ pour la durée $4$ et $12$ pour la durée $5$ : $Q_1 = 5$ heures.

*Troisième quartile.* $\dfrac{3N}{4} = 18{,}75$, on arrondit à $19$ : $Q_3$ est la 19e valeur. L'effectif cumulé atteint $17$ pour la durée $6$ et $21$ pour la durée $8$ : $Q_3 = 8$ heures.

*Écart interquartile.* $Q_3 - Q_1 = 8 - 5 = 3$ heures.

**3.**

$$\bar{x} = \frac{2 \times 2 + 4 \times 4 + 6 \times 5 + 5 \times 6 + 4 \times 8 + 3 \times 10 + 1 \times 12}{25} = \frac{4 + 16 + 30 + 30 + 32 + 30 + 12}{25} = \frac{154}{25} = 6{,}16.$$

La durée moyenne de révision est $6{,}16$ heures par semaine.

**4.** On utilise la formule « moyenne des carrés moins carré de la moyenne ».

Somme des carrés pondérés :

$$2 \times 2^2 + 4 \times 4^2 + 6 \times 5^2 + 5 \times 6^2 + 4 \times 8^2 + 3 \times 10^2 + 1 \times 12^2 = 8 + 64 + 150 + 180 + 256 + 300 + 144 = 1102.$$

$$V = \frac{1102}{25} - 6{,}16^2 = 44{,}08 - 37{,}9456 = 6{,}1344.$$

$$\sigma = \sqrt{6{,}1344} \approx 2{,}48 \text{ heures}.$$

**5.** *Position.* Les deux groupes ont la même médiane ($6$ heures) et des moyennes voisines ($6{,}16$ et $6{,}4$) : en tendance centrale, ils révisent à peu près autant.

*Dispersion.* L'écart interquartile du second groupe est $10 - 3 = 7$ heures, contre $3$ heures pour le premier. Son écart type ($3{,}9$) est aussi nettement plus grand ($2{,}48$ pour le premier).

*Conclusion.* Les durées de révision sont beaucoup plus dispersées dans le second groupe : il est plus hétérogène, avec des stagiaires qui révisent très peu et d'autres beaucoup. Le premier groupe est plus homogène.

**6. a)** Le stagiaire est choisi au hasard : il y a équiprobabilité. Le nombre de stagiaires qui révisent au moins $8$ heures est $4 + 3 + 1 = 8$.

$$P(\text{« au moins 8 heures »}) = \frac{8}{25} = 0{,}32.$$

**6. b)** Le nombre de stagiaires qui révisent au moins $6$ heures est $5 + 4 + 3 + 1 = 13$. Parmi eux, $8$ révisent au moins $8$ heures.

$$P_{\text{au moins 6 h}}(\text{« au moins 8 heures »}) = \frac{8}{13} \approx 0{,}62.$$

(On retrouve ce résultat avec la définition : $\dfrac{8/25}{13/25} = \dfrac{8}{13}$.)

**Barème indicatif.** Question 1 : 0,25 point ; question 2 : 1 point ; question 3 : 0,5 point ; question 4 : 0,75 point ; question 5 : 0,75 point ; question 6 : 0,75 point.`,
      },
    ],
  },
];
