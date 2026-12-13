// Module optionnel « Mathématiques approfondies » (DAEU B, Université d'Artois).
// Prolonge Maths niveau 2 : exponentielle, logarithme, primitives et intégrales,
// nombres complexes, équations différentielles.

const PART = "Mathématiques approfondies (module optionnel)";

export default [
  // ---------------------------------------------------------------------------
  {
    id: "exponentielle",
    part: PART,
    title: "La fonction exponentielle",
    summary:
      "Calculer avec l'exponentielle, résoudre des équations et des inéquations, dériver et étudier une fonction qui contient une exponentielle.",
    minutes: 40,
    objectives: [
      "Utiliser les propriétés algébriques de l'exponentielle pour simplifier une expression",
      "Résoudre une équation ou une inéquation avec des exponentielles",
      String.raw`Dériver une fonction de la forme $e^{u}$ ou un produit contenant une exponentielle`,
      "Connaître les limites de l'exponentielle et dresser un tableau de variations complet",
    ],
    lesson: String.raw`## 1. Une nouvelle fonction

### Définition

Il existe une seule fonction $f$, dérivable sur $\mathbb{R}$, qui est **égale à sa propre dérivée** et qui vaut $1$ en $0$ :

$$f'(x) = f(x) \quad \text{et} \quad f(0) = 1$$

On l'appelle la **fonction exponentielle**. On la note $\exp(x)$ ou, le plus souvent, $e^{x}$.

Le nombre $e = e^{1}$ vaut environ $2{,}718$. Sur la calculatrice, tu utilises la touche $e^{x}$.

À retenir tout de suite :

- $e^{0} = 1$ et $e^{1} = e$ ;
- pour tout réel $x$, $e^{x} > 0$. Une exponentielle n'est **jamais nulle et jamais négative**.

### Propriétés algébriques

L'écriture $e^{x}$ se manipule comme une puissance. Pour tous réels $a$ et $b$, et tout entier $n$ :

| Propriété | Formule |
|---|---|
| Produit | $e^{a} \times e^{b} = e^{a+b}$ |
| Inverse | $e^{-a} = \dfrac{1}{e^{a}}$ |
| Quotient | $\dfrac{e^{a}}{e^{b}} = e^{a-b}$ |
| Puissance | $\left(e^{a}\right)^{n} = e^{na}$ |

**Exemple.** Simplifie $A = \dfrac{e^{2x} \times e^{3}}{e^{x+1}}$.

Au numérateur, on additionne les exposants : $e^{2x} \times e^{3} = e^{2x+3}$. Puis on soustrait l'exposant du dénominateur :

$$A = e^{2x+3-(x+1)} = e^{x+2}$$

## 2. Dérivée, variations et limites

Par définition, la dérivée de $e^{x}$ est $e^{x}$. Comme $e^{x} > 0$, la dérivée est toujours positive : **la fonction exponentielle est strictement croissante sur $\mathbb{R}$**.

Ses limites sont :

$$\lim_{x \to -\infty} e^{x} = 0 \qquad \lim_{x \to +\infty} e^{x} = +\infty$$

| $x$ | $-\infty$ | | $0$ | | $+\infty$ |
|---|---|---|---|---|---|
| $e^{x}$ | $0$ | croît | $1$ | croît | $+\infty$ |

L'exponentielle grandit beaucoup plus vite que $x$. On parle de **croissances comparées** :

$$\lim_{x \to +\infty} \frac{e^{x}}{x} = +\infty \qquad \lim_{x \to -\infty} x\,e^{x} = 0$$

En pratique : dans un produit ou un quotient où $x$ et $e^{x}$ s'opposent, c'est l'exponentielle qui l'emporte.

## 3. Équations et inéquations

Comme la fonction est strictement croissante, on peut « enlever » les exponentielles en gardant le sens de l'inégalité :

$$e^{a} = e^{b} \iff a = b \qquad\qquad e^{a} < e^{b} \iff a < b$$

### Méthode

1. Écris chaque membre sous la forme d'**une seule** exponentielle. Pense à $1 = e^{0}$.
2. Compare les exposants.
3. Résous l'équation ou l'inéquation obtenue.

**Exemple 1.** Résous $e^{2x-1} = e^{x+3}$.

On compare les exposants : $2x - 1 = x + 3$, donc $x = 4$. La solution est $4$.

**Exemple 2.** Résous $e^{3x-6} > 1$.

On écrit $1 = e^{0}$. L'inéquation devient $e^{3x-6} > e^{0}$, soit $3x - 6 > 0$, donc $x > 2$. L'ensemble des solutions est $]2 ; +\infty[$.

**Exemple 3 (changement de variable).** Résous $e^{2x} + e^{x} - 2 = 0$.

On remarque que $e^{2x} = \left(e^{x}\right)^{2}$. On pose $X = e^{x}$ : l'équation devient $X^{2} + X - 2 = 0$.

Le discriminant vaut $\Delta = 1 + 8 = 9$, d'où $X = 1$ ou $X = -2$.

- $e^{x} = 1$ donne $x = 0$.
- $e^{x} = -2$ est impossible, car une exponentielle est toujours positive.

L'équation a une seule solution : $x = 0$.

Quand tu arrives à $e^{x} = k$ avec $k > 0$ quelconque (par exemple $e^{x} = 5$), il faut un nouvel outil : le logarithme, vu au chapitre suivant.

## 4. Dériver $e^{u}$

Si $u$ est une fonction dérivable, alors :

$$\left(e^{u}\right)' = u' \times e^{u}$$

On recopie l'exponentielle et on multiplie par la dérivée de l'exposant.

| Fonction | $u$ | $u'$ | Dérivée |
|---|---|---|---|
| $e^{-2x+1}$ | $-2x+1$ | $-2$ | $-2e^{-2x+1}$ |
| $e^{x^{2}}$ | $x^{2}$ | $2x$ | $2x\,e^{x^{2}}$ |
| $e^{0{,}5x}$ | $0{,}5x$ | $0{,}5$ | $0{,}5\,e^{0{,}5x}$ |

Le signe de la dérivée est celui de $u'$, puisque $e^{u} > 0$.

## 5. Étudier une fonction avec exponentielle

### Méthode

1. Dérive (souvent avec la formule du produit $(uv)' = u'v + uv'$).
2. **Factorise** par l'exponentielle.
3. Étudie le signe du facteur restant : l'exponentielle est positive et ne change rien au signe.
4. Dresse le tableau de variations et complète avec les limites.

### Exemple résolu

Étudie $f(x) = (x - 2)e^{x}$ sur $\mathbb{R}$.

**Dérivée.** On pose $u(x) = x - 2$ et $v(x) = e^{x}$, donc $u'(x) = 1$ et $v'(x) = e^{x}$.

$$f'(x) = 1 \times e^{x} + (x-2)e^{x} = (x - 1)e^{x}$$

**Signe.** Comme $e^{x} > 0$, $f'(x)$ a le signe de $x - 1$ : négatif avant $1$, positif après.

**Limites.** En $+\infty$, les deux facteurs tendent vers $+\infty$, donc $f(x)$ tend vers $+\infty$. En $-\infty$, on développe : $f(x) = x\,e^{x} - 2e^{x}$. Par croissances comparées, $x\,e^{x}$ tend vers $0$, et $e^{x}$ aussi : la limite est $0$.

**Tableau.** Le minimum vaut $f(1) = -e \approx -2{,}72$.

| $x$ | $-\infty$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | $0$ | décroît | $-e$ | croît | $+\infty$ |
`,
    keyPoints: [
      String.raw`$e^{0} = 1$, $e^{1} = e \approx 2{,}718$ et $e^{x} > 0$ pour tout réel $x$.`,
      String.raw`$e^{a} \times e^{b} = e^{a+b}$, $\dfrac{e^{a}}{e^{b}} = e^{a-b}$, $\left(e^{a}\right)^{n} = e^{na}$.`,
      String.raw`La fonction exponentielle est strictement croissante : $e^{a} = e^{b} \iff a = b$ et $e^{a} < e^{b} \iff a < b$.`,
      String.raw`$\lim\limits_{x \to -\infty} e^{x} = 0$ et $\lim\limits_{x \to +\infty} e^{x} = +\infty$ ; l'exponentielle l'emporte sur $x$.`,
      String.raw`$\left(e^{u}\right)' = u'\,e^{u}$ : le signe de la dérivée est celui de $u'$.`,
    ],
    pitfalls: [
      String.raw`Écrire $e^{a} + e^{b} = e^{a+b}$ : la formule ne vaut que pour un **produit**.`,
      String.raw`Chercher une solution à $e^{x} = -2$ ou $e^{x} = 0$ : il n'y en a pas.`,
      String.raw`Dériver $e^{-3x}$ en $e^{-3x}$ : il faut multiplier par la dérivée de l'exposant, ici $-3$.`,
      String.raw`Dériver $e^{x}$ comme une puissance ($x\,e^{x-1}$) : la variable est dans l'exposant, la règle de $x^{n}$ ne s'applique pas.`,
    ],
    sources: [
      {
        label: "Fonction exponentielle (cours PDF)",
        site: "maths-et-tiques.fr",
        url: "https://www.maths-et-tiques.fr/telech/19ExpoPM.pdf",
      },
      {
        label: "Cours sur la fonction exponentielle",
        site: "xymaths.fr",
        url: "https://xymaths.fr/Lycee/premiere-generale-specialite-mathematiques/Cours/Cours-fonction-exponentielle.php",
      },
      {
        label: "La fonction exponentielle (cours PDF)",
        site: "lyceedadultes.fr",
        url: "https://lyceedadultes.fr/sitepedagogique/documents/math/math1spe/05_fonction_exponentielle/05_Cours_fonction_exponentielle.pdf",
      },
    ],
    quiz: [
      {
        q: String.raw`$e^{3} \times e^{4}$ est égal à :`,
        choices: ["$e^{12}$", "$e^{7}$", "$2e^{7}$", "$e^{34}$"],
        answer: 1,
        explain: "Quand on multiplie deux exponentielles, on additionne les exposants : 3 + 4 = 7.",
      },
      {
        q: "Laquelle de ces équations n'a aucune solution réelle ?",
        choices: ["$e^{x} = 1$", "$e^{x} = 0{,}5$", "$e^{x} = e$", "$e^{x} = -2$"],
        answer: 3,
        explain: "Une exponentielle est toujours strictement positive : elle ne peut pas valoir -2.",
      },
      {
        type: "input",
        q: String.raw`Résous l'équation $e^{2x-1} = e^{5}$. Quelle est la valeur de $x$ ?`,
        answer: 3,
        tolerance: 0.001,
        explain: String.raw`On compare les exposants : $2x - 1 = 5$, donc $2x = 6$ et $x = 3$.`,
      },
      {
        q: String.raw`Quelle est la limite de $e^{x}$ quand $x$ tend vers $-\infty$ ?`,
        choices: [String.raw`$0$`, String.raw`$-\infty$`, String.raw`$1$`, String.raw`$+\infty$`],
        answer: 0,
        explain: String.raw`Par exemple $e^{-10} = \dfrac{1}{e^{10}}$ est minuscule : la courbe se rapproche de l'axe des abscisses sans jamais devenir négative.`,
      },
      {
        q: String.raw`La dérivée de $f(x) = e^{-3x}$ est :`,
        choices: ["$e^{-3x}$", "$-3x\\,e^{-3x-1}$", "$-3e^{-3x}$", "$3e^{-3x}$"],
        answer: 2,
        explain: String.raw`Avec $u(x) = -3x$, on a $u'(x) = -3$ et $\left(e^{u}\right)' = u'e^{u} = -3e^{-3x}$.`,
      },
      {
        q: String.raw`L'ensemble des solutions de l'inéquation $e^{2x-6} < 1$ est :`,
        choices: [
          String.raw`$]3 ; +\infty[$`,
          String.raw`$]-\infty ; 3{,}5[$`,
          String.raw`$]-\infty ; 3[$`,
          String.raw`$]-\infty ; 6[$`,
        ],
        answer: 2,
        explain: String.raw`On écrit $1 = e^{0}$ : l'inéquation devient $2x - 6 < 0$, soit $x < 3$.`,
      },
      {
        type: "input",
        q: String.raw`Soit $f(x) = (x - 3)e^{x}$. Pour quelle valeur de $x$ la fonction $f$ atteint-elle son minimum ?`,
        answer: 2,
        tolerance: 0.001,
        explain: String.raw`$f'(x) = e^{x} + (x-3)e^{x} = (x-2)e^{x}$, du signe de $x - 2$ : négatif avant 2, positif après. Le minimum est atteint en $x = 2$.`,
      },
      {
        q: String.raw`Combien l'équation $e^{2x} + 2e^{x} - 3 = 0$ a-t-elle de solutions, et lesquelles ?`,
        choices: [
          "Une seule : $x = 0$",
          "Deux : $x = 0$ et $x = -3$",
          "Deux : $x = 1$ et $x = -3$",
          "Aucune",
        ],
        answer: 0,
        explain: String.raw`Avec $X = e^{x}$ : $X^{2} + 2X - 3 = 0$ donne $X = 1$ ou $X = -3$. Seul $e^{x} = 1$ est possible, d'où $x = 0$.`,
      },
    ],
    flashcards: [
      {
        q: "Quelle est la définition de la fonction exponentielle ?",
        a: String.raw`C'est la seule fonction dérivable sur $\mathbb{R}$ telle que $f' = f$ et $f(0) = 1$. On la note $e^{x}$.`,
      },
      {
        q: String.raw`Quel est le signe de $e^{x}$ ?`,
        a: String.raw`$e^{x} > 0$ pour tout réel $x$. Jamais nul, jamais négatif.`,
      },
      {
        q: String.raw`$e^{a} \times e^{b}$, $\dfrac{e^{a}}{e^{b}}$ et $\left(e^{a}\right)^{n}$ ?`,
        a: String.raw`$e^{a+b}$, $e^{a-b}$ et $e^{na}$.`,
      },
      {
        q: String.raw`Limites de $e^{x}$ en $-\infty$ et en $+\infty$ ?`,
        a: String.raw`$0$ en $-\infty$ et $+\infty$ en $+\infty$.`,
      },
      {
        q: String.raw`Dérivée de $e^{u}$ ?`,
        a: String.raw`$u' \times e^{u}$. Exemple : $\left(e^{5x}\right)' = 5e^{5x}$.`,
      },
      {
        q: String.raw`Comment résoudre $e^{a} < e^{b}$ ?`,
        a: String.raw`L'exponentielle est strictement croissante : $e^{a} < e^{b} \iff a < b$. On compare les exposants sans changer le sens.`,
      },
    ],
    exercises: [
      {
        title: "Équations et inéquations avec exponentielles",
        statement: String.raw`Résous dans $\mathbb{R}$ :

1. $e^{3x+1} = e^{x-5}$
2. $e^{x^{2}} = e^{2x+3}$
3. $e^{-x+2} > 1$
4. $e^{2x} - e^{x} \leqslant 0$`,
        solution: String.raw`**1.** La fonction exponentielle est strictement croissante, donc $e^{3x+1} = e^{x-5} \iff 3x + 1 = x - 5 \iff 2x = -6 \iff x = -3$.

$S = \{-3\}$.

**2.** $e^{x^{2}} = e^{2x+3} \iff x^{2} = 2x + 3 \iff x^{2} - 2x - 3 = 0$.

$\Delta = (-2)^{2} - 4 \times 1 \times (-3) = 16 > 0$. Les solutions sont $x_1 = \dfrac{2 - 4}{2} = -1$ et $x_2 = \dfrac{2 + 4}{2} = 3$.

$S = \{-1 ; 3\}$.

**3.** On écrit $1 = e^{0}$. Alors $e^{-x+2} > e^{0} \iff -x + 2 > 0 \iff x < 2$.

$S = \,]-\infty ; 2[$.

**4.** On factorise : $e^{2x} - e^{x} = e^{x}\left(e^{x} - 1\right)$.

Comme $e^{x} > 0$, l'inéquation équivaut à $e^{x} - 1 \leqslant 0$, soit $e^{x} \leqslant e^{0}$, donc $x \leqslant 0$.

$S = \,]-\infty ; 0]$.`,
      },
      {
        title: "Étude d'une fonction avec exponentielle",
        statement: String.raw`Soit $f$ la fonction définie sur $\mathbb{R}$ par $f(x) = (2x + 1)e^{-x}$.

1. Détermine les limites de $f$ en $-\infty$ et en $+\infty$. (On pourra écrire $f(x) = \dfrac{2x}{e^{x}} + \dfrac{1}{e^{x}}$.)
2. Montre que $f'(x) = (1 - 2x)e^{-x}$.
3. Dresse le tableau de variations de $f$.
4. Détermine l'équation de la tangente à la courbe de $f$ au point d'abscisse $0$.`,
        solution: String.raw`**1.** En $-\infty$ : $2x + 1$ tend vers $-\infty$ et $e^{-x}$ tend vers $+\infty$. Par produit, $\lim\limits_{x \to -\infty} f(x) = -\infty$.

En $+\infty$ : $f(x) = 2 \times \dfrac{x}{e^{x}} + \dfrac{1}{e^{x}}$. Par croissances comparées, $\dfrac{e^{x}}{x}$ tend vers $+\infty$, donc $\dfrac{x}{e^{x}}$ tend vers $0$. De plus $\dfrac{1}{e^{x}}$ tend vers $0$. Donc $\lim\limits_{x \to +\infty} f(x) = 0$.

**2.** $f = uv$ avec $u(x) = 2x + 1$, $u'(x) = 2$, $v(x) = e^{-x}$, $v'(x) = -e^{-x}$.

$$f'(x) = 2e^{-x} + (2x+1)\times\left(-e^{-x}\right) = (2 - 2x - 1)e^{-x} = (1 - 2x)e^{-x}$$

**3.** Pour tout réel $x$, $e^{-x} > 0$, donc $f'(x)$ a le signe de $1 - 2x$, qui s'annule en $x = \dfrac{1}{2}$, est positif avant et négatif après.

$f\left(\dfrac{1}{2}\right) = 2e^{-0{,}5} \approx 1{,}21$.

| $x$ | $-\infty$ | | $\dfrac{1}{2}$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | $-\infty$ | croît | $2e^{-0{,}5}$ | décroît | $0$ |

**4.** $f(0) = 1 \times e^{0} = 1$ et $f'(0) = 1 \times e^{0} = 1$.

La tangente a pour équation $y = f'(0)(x - 0) + f(0)$, soit $y = x + 1$.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    id: "logarithme",
    part: PART,
    title: "Le logarithme népérien",
    summary:
      "Utiliser le logarithme népérien pour résoudre des équations avec exponentielles, transformer des expressions et étudier des fonctions.",
    minutes: 40,
    objectives: [
      "Passer de l'exponentielle au logarithme et inversement",
      "Appliquer les propriétés algébriques du logarithme",
      "Résoudre une équation ou une inéquation avec ln en tenant compte des conditions d'existence",
      String.raw`Dériver $\ln x$ et $\ln(u)$, connaître les variations et les limites de la fonction ln`,
    ],
    lesson: String.raw`## 1. Le logarithme, réciproque de l'exponentielle

### Définition

L'exponentielle prend une fois et une seule chaque valeur strictement positive. Autrement dit, pour tout nombre $a > 0$, l'équation $e^{x} = a$ a une unique solution. On l'appelle le **logarithme népérien** de $a$ et on la note $\ln a$.

$$e^{x} = a \iff x = \ln a \qquad (a > 0)$$

La fonction $\ln$ est donc définie **seulement sur $]0 ; +\infty[$**. Écrire $\ln 0$ ou $\ln(-3)$ n'a pas de sens.

### Conséquences immédiates

- $\ln 1 = 0$ car $e^{0} = 1$, et $\ln e = 1$ car $e^{1} = e$.
- Pour tout $x > 0$ : $e^{\ln x} = x$.
- Pour tout réel $x$ : $\ln\left(e^{x}\right) = x$.

Les deux fonctions « se défont » l'une l'autre, comme le carré et la racine carrée sur les nombres positifs.

## 2. Propriétés algébriques

Le logarithme transforme les produits en sommes. Pour $a > 0$, $b > 0$ et $n$ entier :

| Propriété | Formule |
|---|---|
| Produit | $\ln(ab) = \ln a + \ln b$ |
| Inverse | $\ln\left(\dfrac{1}{a}\right) = -\ln a$ |
| Quotient | $\ln\left(\dfrac{a}{b}\right) = \ln a - \ln b$ |
| Puissance | $\ln\left(a^{n}\right) = n \ln a$ |
| Racine | $\ln\sqrt{a} = \dfrac{1}{2}\ln a$ |

**Exemple.** Écris $B = \ln 8 + \ln 3 - \ln 6$ en fonction de $\ln 2$.

$$B = \ln\left(\frac{8 \times 3}{6}\right) = \ln 4 = \ln\left(2^{2}\right) = 2\ln 2$$

Attention : il n'existe **aucune formule** pour $\ln(a + b)$.

## 3. Dérivée, variations et limites

La fonction $\ln$ est dérivable sur $]0 ; +\infty[$ et :

$$(\ln x)' = \frac{1}{x}$$

Comme $\dfrac{1}{x} > 0$ pour $x > 0$, la fonction $\ln$ est **strictement croissante**. Ses limites sont :

$$\lim_{x \to 0^{+}} \ln x = -\infty \qquad \lim_{x \to +\infty} \ln x = +\infty$$

| $x$ | $0$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|
| $\ln x$ | $-\infty$ | croît | $0$ | croît | $+\infty$ |

On lit aussi le **signe** : $\ln x < 0$ si $0 < x < 1$, et $\ln x > 0$ si $x > 1$.

Le logarithme croît très lentement : par croissances comparées, $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x} = 0$ et $\lim\limits_{x \to 0^{+}} x \ln x = 0$. Face à $x$, c'est $x$ qui l'emporte.

## 4. Équations et inéquations

Comme $\ln$ est strictement croissante, pour $a > 0$ et $b > 0$ :

$$\ln a = \ln b \iff a = b \qquad\qquad \ln a < \ln b \iff a < b$$

### Méthode

1. **Conditions d'existence** : tout ce qui est dans un $\ln$ doit être strictement positif.
2. Ramène-toi à $\ln A = \ln B$ (ou $\ln A < \ln B$). Un nombre $k$ s'écrit $\ln\left(e^{k}\right)$.
3. Résous $A = B$ (ou $A < B$).
4. Ne garde que les solutions qui respectent les conditions de l'étape 1.

**Exemple 1.** Résous $\ln(2x - 1) = \ln(x + 4)$.

Conditions : $2x - 1 > 0$ et $x + 4 > 0$, soit $x > \dfrac{1}{2}$. Ensuite $2x - 1 = x + 4$ donne $x = 5$, qui est bien supérieur à $\dfrac{1}{2}$. La solution est $5$.

**Exemple 2.** Résous $\ln(3 - x) < 0$.

Condition : $3 - x > 0$, soit $x < 3$. Puis $0 = \ln 1$, donc $3 - x < 1$, soit $x > 2$. Les solutions sont les nombres de $]2 ; 3[$.

### Équations avec exponentielles

Le logarithme permet enfin de résoudre $e^{x} = k$ pour $k > 0$ : on « prend le ln » des deux côtés.

**Exemple 3.** $e^{2x} = 5 \iff 2x = \ln 5 \iff x = \dfrac{\ln 5}{2} \approx 0{,}80$.

**Exemple 4 (inconnue en exposant).** Un capital augmente de 5 % par an. Au bout de combien d'années a-t-il doublé ? On cherche $n$ tel que $1{,}05^{n} \geqslant 2$.

On prend le logarithme : $n \ln 1{,}05 \geqslant \ln 2$. Comme $\ln 1{,}05 > 0$, on divise sans changer le sens : $n \geqslant \dfrac{\ln 2}{\ln 1{,}05} \approx 14{,}2$. Il faut donc 15 ans.

## 5. Dériver $\ln(u)$

Si $u$ est dérivable et **strictement positive**, alors :

$$\left(\ln u\right)' = \frac{u'}{u}$$

| Fonction | $u$ | $u'$ | Dérivée |
|---|---|---|---|
| $\ln(3x + 1)$ | $3x+1$ | $3$ | $\dfrac{3}{3x+1}$ |
| $\ln\left(x^{2} + 1\right)$ | $x^{2}+1$ | $2x$ | $\dfrac{2x}{x^{2}+1}$ |

### Exemple résolu : étude de $f(x) = x - \ln x$

$f$ est définie sur $]0 ; +\infty[$ et $f'(x) = 1 - \dfrac{1}{x} = \dfrac{x - 1}{x}$.

Sur $]0 ; +\infty[$, le dénominateur $x$ est positif : $f'(x)$ a le signe de $x - 1$.

| $x$ | $0$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | $+\infty$ | décroît | $1$ | croît | $+\infty$ |

En $0^{+}$, $-\ln x$ tend vers $+\infty$, donc $f(x)$ aussi. En $+\infty$, on écrit $f(x) = x\left(1 - \dfrac{\ln x}{x}\right)$ : la parenthèse tend vers $1$, donc $f(x)$ tend vers $+\infty$.

Le minimum de $f$ vaut $f(1) = 1$. On en déduit que $x - \ln x > 0$, c'est-à-dire $\ln x < x$ pour tout $x > 0$.
`,
    keyPoints: [
      String.raw`Pour $a > 0$ : $e^{x} = a \iff x = \ln a$. La fonction $\ln$ n'existe que sur $]0 ; +\infty[$.`,
      String.raw`$\ln 1 = 0$, $\ln e = 1$, $\ln\left(e^{x}\right) = x$ et $e^{\ln x} = x$ (pour $x > 0$).`,
      String.raw`$\ln(ab) = \ln a + \ln b$, $\ln\left(\dfrac{a}{b}\right) = \ln a - \ln b$, $\ln\left(a^{n}\right) = n\ln a$.`,
      String.raw`$(\ln x)' = \dfrac{1}{x}$ et $(\ln u)' = \dfrac{u'}{u}$ ; la fonction $\ln$ est strictement croissante.`,
      String.raw`$\ln x < 0$ sur $]0 ; 1[$, $\ln x > 0$ sur $]1 ; +\infty[$ ; limites $-\infty$ en $0^{+}$ et $+\infty$ en $+\infty$.`,
      "Dans une équation ou une inéquation avec ln, on commence toujours par les conditions d'existence.",
    ],
    pitfalls: [
      String.raw`Écrire $\ln(a + b) = \ln a + \ln b$ : faux. La somme de logarithmes correspond à un **produit**.`,
      "Oublier les conditions d'existence et garder une solution pour laquelle un logarithme n'est pas défini.",
      String.raw`Croire que $\ln x$ est toujours positif : $\ln x$ est négatif dès que $0 < x < 1$.`,
      String.raw`Diviser une inéquation par $\ln(0{,}8)$ sans changer le sens : $\ln q < 0$ quand $0 < q < 1$.`,
    ],
    sources: [
      {
        label: "Fonction logarithme népérien, partie 1 (cours PDF)",
        site: "maths-et-tiques.fr",
        url: "https://www.maths-et-tiques.fr/telech/20LogT1.pdf",
      },
      {
        label: "Fonction logarithme népérien, partie 2 (cours PDF)",
        site: "maths-et-tiques.fr",
        url: "https://www.maths-et-tiques.fr/telech/20LogT2.pdf",
      },
      {
        label: "Cours sur le logarithme népérien",
        site: "xymaths.fr",
        url: "https://xymaths.fr/Lycee/Terminale-generale-specialite-mathematiques/Cours/Cours-Logarithme-neperien.php",
      },
      {
        label: "Logarithme népérien (vidéos et exercices corrigés)",
        site: "jaicompris.com",
        url: "https://www.jaicompris.com/lycee/math/fonction/logarithme/logarithme.php",
      },
    ],
    quiz: [
      {
        q: String.raw`Que vaut $\ln 1$ ?`,
        choices: ["$1$", "$e$", "$0$", "Ce n'est pas défini"],
        answer: 2,
        explain: String.raw`$\ln 1$ est le nombre $x$ tel que $e^{x} = 1$ : c'est $0$.`,
      },
      {
        type: "input",
        q: String.raw`Que vaut $\ln\left(e^{5}\right)$ ?`,
        answer: 5,
        tolerance: 0.001,
        explain: String.raw`Le logarithme « défait » l'exponentielle : $\ln\left(e^{x}\right) = x$, donc $\ln\left(e^{5}\right) = 5$.`,
      },
      {
        q: String.raw`$\ln 6$ est égal à :`,
        choices: [
          String.raw`$\ln 2 \times \ln 3$`,
          String.raw`$\ln 2 + \ln 3$`,
          String.raw`$\ln 4 + \ln 2$`,
          String.raw`$3 \ln 2$`,
        ],
        answer: 1,
        explain: String.raw`$6 = 2 \times 3$ et le logarithme d'un produit est la somme des logarithmes. $\ln 4 + \ln 2$ vaudrait $\ln 8$.`,
      },
      {
        q: String.raw`Sur quel ensemble la fonction $f(x) = \ln(x - 2)$ est-elle définie ?`,
        choices: [
          String.raw`$]0 ; +\infty[$`,
          String.raw`$[2 ; +\infty[$`,
          String.raw`$]-2 ; +\infty[$`,
          String.raw`$]2 ; +\infty[$`,
        ],
        answer: 3,
        explain: String.raw`Il faut $x - 2 > 0$, c'est-à-dire $x > 2$, strictement : $\ln 0$ n'existe pas.`,
      },
      {
        q: String.raw`La solution de l'équation $e^{x} = 7$ est :`,
        choices: [
          String.raw`$x = \ln 7$`,
          String.raw`$x = \dfrac{7}{e}$`,
          String.raw`$x = e^{7}$`,
          String.raw`$x = 7 - e$`,
        ],
        answer: 0,
        explain: String.raw`Par définition du logarithme, $e^{x} = a \iff x = \ln a$ pour $a > 0$.`,
      },
      {
        q: String.raw`La dérivée de $f(x) = \ln(5x + 2)$ est :`,
        choices: [
          String.raw`$\dfrac{1}{5x+2}$`,
          String.raw`$\dfrac{5}{x}$`,
          String.raw`$\dfrac{5}{5x+2}$`,
          String.raw`$5\ln(5x+2)$`,
        ],
        answer: 2,
        explain: String.raw`$(\ln u)' = \dfrac{u'}{u}$ avec $u(x) = 5x + 2$ et $u'(x) = 5$.`,
      },
      {
        q: String.raw`L'ensemble des solutions de l'inéquation $\ln x \leqslant 0$ est :`,
        choices: [
          String.raw`$]-\infty ; 1]$`,
          String.raw`$]0 ; 1]$`,
          String.raw`$]-\infty ; 0]$`,
          String.raw`$[1 ; +\infty[$`,
        ],
        answer: 1,
        explain: String.raw`Il faut d'abord $x > 0$. Ensuite $\ln x \leqslant \ln 1 \iff x \leqslant 1$. On obtient $]0 ; 1]$.`,
      },
      {
        q: String.raw`Quelles sont les solutions de l'équation $\ln x + \ln(x - 3) = \ln 4$ ?`,
        choices: [
          "$x = 4$ et $x = -1$",
          "$x = 3{,}5$",
          "Aucune solution",
          "$x = 4$ seulement",
        ],
        answer: 3,
        explain: String.raw`Condition : $x > 3$. Puis $\ln\left(x(x-3)\right) = \ln 4$ donne $x^{2} - 3x - 4 = 0$, soit $x = 4$ ou $x = -1$. Seul $4$ respecte la condition.`,
      },
    ],
    flashcards: [
      {
        q: String.raw`Que signifie $x = \ln a$ ?`,
        a: String.raw`$x$ est le nombre tel que $e^{x} = a$. Cela n'a de sens que pour $a > 0$.`,
      },
      {
        q: String.raw`$\ln 1$, $\ln e$, $\ln\left(e^{x}\right)$, $e^{\ln x}$ ?`,
        a: String.raw`$0$, $1$, $x$ (pour tout réel $x$), $x$ (pour $x > 0$).`,
      },
      {
        q: String.raw`$\ln(ab)$, $\ln\left(\dfrac{a}{b}\right)$, $\ln\left(a^{n}\right)$ ?`,
        a: String.raw`$\ln a + \ln b$, $\ln a - \ln b$, $n \ln a$.`,
      },
      {
        q: String.raw`Dérivées de $\ln x$ et de $\ln(u)$ ?`,
        a: String.raw`$\dfrac{1}{x}$ et $\dfrac{u'}{u}$ (avec $u > 0$).`,
      },
      {
        q: String.raw`Signe de $\ln x$ ?`,
        a: String.raw`Négatif sur $]0 ; 1[$, nul en $1$, positif sur $]1 ; +\infty[$.`,
      },
      {
        q: String.raw`Limites de $\ln x$ en $0^{+}$ et en $+\infty$ ?`,
        a: String.raw`$-\infty$ en $0^{+}$ et $+\infty$ en $+\infty$.`,
      },
    ],
    exercises: [
      {
        title: "Équations et inéquations avec ln et exp",
        statement: String.raw`Résous dans $\mathbb{R}$ :

1. $\ln(x + 2) = \ln(8 - x)$
2. $\ln(2x - 4) \leqslant \ln(x + 1)$
3. $(\ln x)^{2} - 3\ln x + 2 = 0$ (pose $X = \ln x$)
4. $e^{2x} - 5e^{x} + 6 = 0$ (pose $X = e^{x}$)`,
        solution: String.raw`**1.** Conditions d'existence : $x + 2 > 0$ et $8 - x > 0$, soit $-2 < x < 8$.

Pour ces valeurs, $\ln(x+2) = \ln(8-x) \iff x + 2 = 8 - x \iff 2x = 6 \iff x = 3$.

$3$ appartient à $]-2 ; 8[$, donc $S = \{3\}$.

**2.** Conditions : $2x - 4 > 0$ et $x + 1 > 0$, soit $x > 2$.

La fonction $\ln$ est strictement croissante, donc $\ln(2x-4) \leqslant \ln(x+1) \iff 2x - 4 \leqslant x + 1 \iff x \leqslant 5$.

En tenant compte de la condition $x > 2$ : $S = \,]2 ; 5]$.

**3.** Condition : $x > 0$. On pose $X = \ln x$. L'équation devient $X^{2} - 3X + 2 = 0$.

$\Delta = 9 - 8 = 1$, donc $X = \dfrac{3 - 1}{2} = 1$ ou $X = \dfrac{3 + 1}{2} = 2$.

- $\ln x = 1 \iff x = e$ ;
- $\ln x = 2 \iff x = e^{2}$.

Ces deux nombres sont strictement positifs : $S = \{e ; e^{2}\}$.

**4.** On pose $X = e^{x}$ (donc $X > 0$). Comme $e^{2x} = \left(e^{x}\right)^{2}$, l'équation devient $X^{2} - 5X + 6 = 0$.

$\Delta = 25 - 24 = 1$, donc $X = 2$ ou $X = 3$. Les deux valeurs sont strictement positives.

- $e^{x} = 2 \iff x = \ln 2$ ;
- $e^{x} = 3 \iff x = \ln 3$.

$S = \{\ln 2 ; \ln 3\}$.`,
      },
      {
        title: "Étude d'une fonction avec logarithme",
        statement: String.raw`Soit $f$ la fonction définie sur $]0 ; +\infty[$ par $f(x) = 2\ln x - x$.

1. Détermine la limite de $f$ en $0^{+}$, puis en $+\infty$ (on pourra factoriser par $x$).
2. Calcule $f'(x)$ et étudie son signe.
3. Dresse le tableau de variations de $f$.
4. Déduis-en que, pour tout $x > 0$, $2\ln x < x$.
5. Détermine l'équation de la tangente à la courbe de $f$ au point d'abscisse $1$.`,
        solution: String.raw`**1.** En $0^{+}$ : $\ln x$ tend vers $-\infty$, donc $2\ln x$ aussi, et $-x$ tend vers $0$. Par somme, $\lim\limits_{x \to 0^{+}} f(x) = -\infty$.

En $+\infty$ : $f(x) = x\left(\dfrac{2\ln x}{x} - 1\right)$. Par croissances comparées, $\dfrac{\ln x}{x}$ tend vers $0$, donc la parenthèse tend vers $-1$. Par produit, $\lim\limits_{x \to +\infty} f(x) = -\infty$.

**2.** Pour $x > 0$ : $f'(x) = \dfrac{2}{x} - 1 = \dfrac{2 - x}{x}$.

Le dénominateur $x$ est strictement positif, donc $f'(x)$ a le signe de $2 - x$ : positif si $x < 2$, nul en $2$, négatif si $x > 2$.

**3.** $f(2) = 2\ln 2 - 2 \approx -0{,}61$.

| $x$ | $0$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | $-\infty$ | croît | $2\ln 2 - 2$ | décroît | $-\infty$ |

**4.** D'après le tableau, le maximum de $f$ sur $]0 ; +\infty[$ est $f(2) = 2\ln 2 - 2 \approx -0{,}61$, qui est strictement négatif.

Donc, pour tout $x > 0$, $f(x) < 0$, c'est-à-dire $2\ln x - x < 0$, soit $2\ln x < x$.

**5.** $f(1) = 2\ln 1 - 1 = -1$ et $f'(1) = \dfrac{2 - 1}{1} = 1$.

La tangente a pour équation $y = f'(1)(x - 1) + f(1) = (x - 1) - 1$, soit $y = x - 2$.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    id: "primitives",
    part: PART,
    title: "Primitives et intégrales",
    summary:
      "Trouver une primitive d'une fonction, puis s'en servir pour calculer une intégrale et l'aire sous une courbe.",
    minutes: 45,
    objectives: [
      "Reconnaître et utiliser les primitives des fonctions usuelles",
      String.raw`Trouver une primitive des formes $u'e^{u}$, $\dfrac{u'}{u}$ et $u'u^{n}$`,
      "Déterminer la primitive qui vérifie une condition donnée",
      "Calculer une intégrale à l'aide d'une primitive et l'interpréter comme une aire",
    ],
    lesson: String.raw`## 1. Primitives d'une fonction

### Définition

Chercher une primitive, c'est faire le chemin inverse de la dérivation. Une fonction $F$ est une **primitive** de $f$ sur un intervalle $I$ si, pour tout $x$ de $I$ :

$$F'(x) = f(x)$$

Par exemple, $F(x) = x^{2}$ est une primitive de $f(x) = 2x$. Mais $x^{2} + 5$ et $x^{2} - 1$ aussi, car la dérivée d'une constante est nulle.

**Propriété.** Si $F$ est une primitive de $f$, alors toutes les primitives de $f$ sont les fonctions $F(x) + k$, où $k$ est une constante réelle. Une condition du type $F(x_0) = y_0$ permet de fixer $k$ : il reste alors une seule primitive.

### Primitives usuelles

On lit le tableau des dérivées « à l'envers ».

| Fonction $f(x)$ | Une primitive $F(x)$ | Intervalle |
|---|---|---|
| $a$ (constante) | $ax$ | $\mathbb{R}$ |
| $x^{n}$ ($n$ entier positif) | $\dfrac{x^{n+1}}{n+1}$ | $\mathbb{R}$ |
| $\dfrac{1}{x^{2}}$ | $-\dfrac{1}{x}$ | $]0 ; +\infty[$ |
| $\dfrac{1}{x}$ | $\ln x$ | $]0 ; +\infty[$ |
| $\dfrac{1}{\sqrt{x}}$ | $2\sqrt{x}$ | $]0 ; +\infty[$ |
| $e^{x}$ | $e^{x}$ | $\mathbb{R}$ |

Deux règles permettent de combiner ces résultats :

- une primitive d'une **somme** est la somme des primitives ;
- une primitive de $c \times f$ ($c$ constante) est $c \times F$.

Il n'existe pas de règle simple pour un produit ou un quotient.

**Exemple 1.** Trouve la primitive $F$ de $f(x) = 3x^{2} - 4x + 5$ telle que $F(1) = 0$.

On traite chaque terme : $3x^{2}$ donne $x^{3}$, $-4x$ donne $-2x^{2}$ et $5$ donne $5x$. Les primitives sont donc $F(x) = x^{3} - 2x^{2} + 5x + k$.

La condition $F(1) = 0$ s'écrit $1 - 2 + 5 + k = 0$, d'où $k = -4$.

$$F(x) = x^{3} - 2x^{2} + 5x - 4$$

**Réflexe.** Pour vérifier une primitive, dérive-la : tu dois retrouver $f$.

## 2. Primitives de fonctions composées

Trois formes reviennent sans cesse. Ici $u$ est une fonction dérivable.

| Forme de $f$ | Une primitive | Condition |
|---|---|---|
| $u'e^{u}$ | $e^{u}$ | aucune |
| $\dfrac{u'}{u}$ | $\ln(u)$ | $u > 0$ |
| $u'u^{n}$ | $\dfrac{u^{n+1}}{n+1}$ | $n$ entier positif |

### Méthode

1. Repère la fonction « intérieure » $u$ et calcule $u'$.
2. Vérifie si $u'$ apparaît dans $f$, **éventuellement à un coefficient près**.
3. S'il manque un coefficient, fais-le apparaître et compense en multipliant par son inverse.
4. Applique la formule, puis vérifie en dérivant.

**Exemple 2.** $f(x) = 2x\,e^{x^{2}}$. Avec $u(x) = x^{2}$, on a $u'(x) = 2x$ : la forme $u'e^{u}$ est exacte. Une primitive est $F(x) = e^{x^{2}}$.

**Exemple 3.** $f(x) = e^{3x}$. Avec $u(x) = 3x$, on a $u'(x) = 3$, mais ce $3$ n'est pas dans $f$. On écrit $f(x) = \dfrac{1}{3} \times 3e^{3x}$, donc $F(x) = \dfrac{1}{3}e^{3x}$. De façon générale, une primitive de $e^{ax}$ est $\dfrac{1}{a}e^{ax}$.

**Exemple 4.** $f(x) = \dfrac{x}{x^{2}+1}$. Avec $u(x) = x^{2} + 1$ (toujours positif), $u'(x) = 2x$. On écrit $f(x) = \dfrac{1}{2} \times \dfrac{2x}{x^{2}+1}$, donc $F(x) = \dfrac{1}{2}\ln\left(x^{2}+1\right)$.

**Exemple 5.** $f(x) = (2x+1)^{3}$. Avec $u(x) = 2x + 1$ et $u'(x) = 2$ : $f(x) = \dfrac{1}{2} \times 2(2x+1)^{3}$, donc $F(x) = \dfrac{1}{2} \times \dfrac{(2x+1)^{4}}{4} = \dfrac{(2x+1)^{4}}{8}$.

## 3. Intégrale et aire

### Définition

Soit $f$ une fonction **continue et positive** sur $[a ; b]$. L'**intégrale** de $f$ entre $a$ et $b$, notée $\displaystyle\int_{a}^{b} f(x)\,dx$, est l'aire de la surface située entre la courbe de $f$, l'axe des abscisses et les droites verticales $x = a$ et $x = b$.

Cette aire s'exprime en **unités d'aire** : une unité d'aire est l'aire du rectangle construit sur une unité de chaque axe.

### Calcul avec une primitive

Si $F$ est une primitive de $f$ sur $[a ; b]$ :

$$\int_{a}^{b} f(x)\,dx = \Big[F(x)\Big]_{a}^{b} = F(b) - F(a)$$

Le résultat ne dépend pas de la primitive choisie : on prend la plus simple, sans constante.

### Méthode

1. Trouve une primitive $F$ de $f$.
2. Calcule $F(b)$ puis $F(a)$ (dans cet ordre : borne du haut d'abord).
3. Soustrais : $F(b) - F(a)$.

**Exemple 6.** Calcule $I = \displaystyle\int_{1}^{3} (2x+1)\,dx$.

Une primitive de $2x + 1$ est $F(x) = x^{2} + x$. Donc :

$$I = \Big[x^{2} + x\Big]_{1}^{3} = (9 + 3) - (1 + 1) = 10$$

On peut contrôler : la surface est un trapèze de bases $f(1) = 3$ et $f(3) = 7$ et de hauteur $2$. Son aire est $\dfrac{(3+7) \times 2}{2} = 10$ unités d'aire.

**Exemple 7.** Calcule $J = \displaystyle\int_{0}^{1} e^{2x}\,dx$.

Une primitive de $e^{2x}$ est $\dfrac{1}{2}e^{2x}$. Donc :

$$J = \left[\frac{1}{2}e^{2x}\right]_{0}^{1} = \frac{1}{2}e^{2} - \frac{1}{2}e^{0} = \frac{e^{2} - 1}{2} \approx 3{,}19$$

Attention à $e^{0} = 1$ : la valeur en $0$ n'est pas nulle.

La formule $F(b) - F(a)$ reste valable pour une fonction continue de signe quelconque, mais le résultat ne s'interprète comme une aire que si $f$ est positive sur $[a ; b]$.
`,
    keyPoints: [
      String.raw`$F$ est une primitive de $f$ si $F' = f$. Toutes les primitives s'écrivent $F(x) + k$.`,
      String.raw`Primitives usuelles : $x^{n} \to \dfrac{x^{n+1}}{n+1}$, $\dfrac{1}{x} \to \ln x$, $e^{x} \to e^{x}$, $e^{ax} \to \dfrac{1}{a}e^{ax}$.`,
      String.raw`Formes composées : $u'e^{u} \to e^{u}$, $\dfrac{u'}{u} \to \ln(u)$, $u'u^{n} \to \dfrac{u^{n+1}}{n+1}$.`,
      String.raw`$\displaystyle\int_{a}^{b} f(x)\,dx = F(b) - F(a)$.`,
      String.raw`Si $f$ est continue et positive sur $[a ; b]$, l'intégrale est l'aire sous la courbe, en unités d'aire.`,
      "On vérifie toujours une primitive en la dérivant.",
    ],
    pitfalls: [
      String.raw`Confondre primitive et dérivée : une primitive de $e^{3x}$ est $\dfrac{1}{3}e^{3x}$, pas $3e^{3x}$.`,
      String.raw`Calculer $F(a) - F(b)$ au lieu de $F(b) - F(a)$, ou oublier que $e^{0} = 1$ et $\ln 1 = 0$.`,
      String.raw`Appliquer $\dfrac{u'}{u} \to \ln(u)$ alors que le numérateur n'est pas exactement $u'$ : il faut d'abord ajuster le coefficient.`,
      "Chercher une primitive d'un produit en multipliant les primitives : cette règle n'existe pas.",
    ],
    sources: [
      {
        label: "Primitives et équations différentielles (cours PDF)",
        site: "maths-et-tiques.fr",
        url: "https://www.maths-et-tiques.fr/telech/20Prim-EdT.pdf",
      },
      {
        label: "Intégration, partie 1 (cours PDF)",
        site: "maths-et-tiques.fr",
        url: "https://www.maths-et-tiques.fr/telech/20IntegT1.pdf",
      },
      {
        label: "Cours sur l'intégration",
        site: "xymaths.fr",
        url: "https://xymaths.fr/Lycee/Terminale-generale-specialite-mathematiques/Cours/Cours-Integration.php",
      },
      {
        label: "Calcul intégral (cours PDF)",
        site: "lyceedadultes.fr",
        url: "https://lyceedadultes.fr/sitepedagogique/documents/math/mathTermSpe/08_calcul_integral/08_cours_calcul_integral.pdf",
      },
    ],
    quiz: [
      {
        q: String.raw`Une primitive de $f(x) = 6x^{2}$ est :`,
        choices: ["$12x$", "$6x^{3}$", "$3x^{3}$", "$2x^{3}$"],
        answer: 3,
        explain: String.raw`Une primitive de $x^{2}$ est $\dfrac{x^{3}}{3}$, donc $6 \times \dfrac{x^{3}}{3} = 2x^{3}$. Vérification : $(2x^{3})' = 6x^{2}$.`,
      },
      {
        q: String.raw`Sur $]0 ; +\infty[$, une primitive de $f(x) = \dfrac{1}{x}$ est :`,
        choices: [
          String.raw`$\ln x$`,
          String.raw`$-\dfrac{1}{x^{2}}$`,
          String.raw`$\dfrac{1}{x^{2}}$`,
          String.raw`$e^{x}$`,
        ],
        answer: 0,
        explain: String.raw`La dérivée de $\ln x$ est $\dfrac{1}{x}$. La réponse $-\dfrac{1}{x^{2}}$ est la dérivée de $\dfrac{1}{x}$, pas une primitive.`,
      },
      {
        q: String.raw`$F$ est la primitive de $f(x) = 2x$ telle que $F(1) = 5$. Alors $F(x)$ vaut :`,
        choices: ["$x^{2} + 5$", "$x^{2} + 4$", "$2x + 3$", "$x^{2} - 4$"],
        answer: 1,
        explain: String.raw`Les primitives sont $x^{2} + k$. La condition $F(1) = 5$ donne $1 + k = 5$, donc $k = 4$.`,
      },
      {
        type: "input",
        q: String.raw`Calcule $\displaystyle\int_{0}^{2} 3x^{2}\,dx$.`,
        answer: 8,
        tolerance: 0.001,
        explain: String.raw`Une primitive de $3x^{2}$ est $x^{3}$. L'intégrale vaut $2^{3} - 0^{3} = 8$.`,
      },
      {
        q: String.raw`Une primitive de $f(x) = e^{4x}$ est :`,
        choices: [
          String.raw`$4e^{4x}$`,
          String.raw`$e^{4x}$`,
          String.raw`$\dfrac{1}{4}e^{4x}$`,
          String.raw`$\dfrac{e^{4x+1}}{4x+1}$`,
        ],
        answer: 2,
        explain: String.raw`Une primitive de $e^{ax}$ est $\dfrac{1}{a}e^{ax}$. On vérifie : $\left(\dfrac{1}{4}e^{4x}\right)' = \dfrac{1}{4} \times 4e^{4x} = e^{4x}$.`,
      },
      {
        q: String.raw`Une primitive de $f(x) = \dfrac{2x}{x^{2}+3}$ est :`,
        choices: [
          String.raw`$2\ln\left(x^{2}+3\right)$`,
          String.raw`$\ln\left(x^{2}+3\right)$`,
          String.raw`$-\dfrac{1}{x^{2}+3}$`,
          String.raw`$\dfrac{x^{2}}{x^{2}+3}$`,
        ],
        answer: 1,
        explain: String.raw`Avec $u(x) = x^{2} + 3$, on a $u'(x) = 2x$ : $f$ est exactement de la forme $\dfrac{u'}{u}$, de primitive $\ln(u)$.`,
      },
      {
        q: String.raw`Une primitive de $f(x) = 3x^{2}\left(x^{3}+1\right)^{4}$ est :`,
        choices: [
          String.raw`$\left(x^{3}+1\right)^{5}$`,
          String.raw`$x^{3}\,\dfrac{\left(x^{3}+1\right)^{5}}{5}$`,
          String.raw`$12x^{2}\left(x^{3}+1\right)^{3}$`,
          String.raw`$\dfrac{\left(x^{3}+1\right)^{5}}{5}$`,
        ],
        answer: 3,
        explain: String.raw`Avec $u(x) = x^{3} + 1$ et $u'(x) = 3x^{2}$, $f$ est de la forme $u'u^{4}$, de primitive $\dfrac{u^{5}}{5}$.`,
      },
      {
        q: String.raw`$\displaystyle\int_{0}^{1} e^{-x}\,dx$ est égale à :`,
        choices: [
          String.raw`$1 - \dfrac{1}{e}$`,
          String.raw`$\dfrac{1}{e} - 1$`,
          String.raw`$e - 1$`,
          String.raw`$-\dfrac{1}{e}$`,
        ],
        answer: 0,
        explain: String.raw`Une primitive de $e^{-x}$ est $-e^{-x}$. L'intégrale vaut $-e^{-1} - \left(-e^{0}\right) = 1 - \dfrac{1}{e} \approx 0{,}63$. Elle est positive, comme toute aire.`,
      },
    ],
    flashcards: [
      {
        q: String.raw`Que signifie « $F$ est une primitive de $f$ » ?`,
        a: String.raw`$F' = f$. Les autres primitives sont $F + k$, avec $k$ constante.`,
      },
      {
        q: String.raw`Primitives de $x^{n}$, $\dfrac{1}{x}$ et $e^{x}$ ?`,
        a: String.raw`$\dfrac{x^{n+1}}{n+1}$, $\ln x$ (sur $]0 ; +\infty[$) et $e^{x}$.`,
      },
      {
        q: String.raw`Primitive de $e^{ax}$ ($a \neq 0$) ?`,
        a: String.raw`$\dfrac{1}{a}e^{ax}$. Exemple : $e^{-2x} \to -\dfrac{1}{2}e^{-2x}$.`,
      },
      {
        q: String.raw`Primitives de $u'e^{u}$, $\dfrac{u'}{u}$ et $u'u^{n}$ ?`,
        a: String.raw`$e^{u}$, $\ln(u)$ (si $u > 0$) et $\dfrac{u^{n+1}}{n+1}$.`,
      },
      {
        q: String.raw`Comment calculer $\displaystyle\int_{a}^{b} f(x)\,dx$ ?`,
        a: String.raw`On trouve une primitive $F$ de $f$, puis on calcule $F(b) - F(a)$.`,
      },
      {
        q: "Que représente l'intégrale d'une fonction continue et positive ?",
        a: String.raw`L'aire, en unités d'aire, entre la courbe, l'axe des abscisses et les droites $x = a$ et $x = b$.`,
      },
    ],
    exercises: [
      {
        title: "Recherche de primitives",
        statement: String.raw`1. Détermine une primitive sur $\mathbb{R}$ de chacune des fonctions suivantes :
   - $f(x) = 4x^{3} - 6x + 2$
   - $g(x) = 5e^{-2x}$
   - $h(x) = \dfrac{6x}{3x^{2}+1}$
   - $k(x) = (2x - 1)^{3}$
2. Détermine la primitive $G$ de $g$ qui s'annule en $0$.`,
        solution: String.raw`**1.**

- $f(x) = 4x^{3} - 6x + 2$. On intègre terme à terme : $F(x) = 4 \times \dfrac{x^{4}}{4} - 6 \times \dfrac{x^{2}}{2} + 2x = x^{4} - 3x^{2} + 2x$.

- $g(x) = 5e^{-2x}$. Une primitive de $e^{ax}$ est $\dfrac{1}{a}e^{ax}$, ici avec $a = -2$. Donc une primitive de $g$ est $5 \times \left(-\dfrac{1}{2}\right)e^{-2x} = -\dfrac{5}{2}e^{-2x}$.

- $h(x) = \dfrac{6x}{3x^{2}+1}$. On pose $u(x) = 3x^{2} + 1$, strictement positif sur $\mathbb{R}$, et $u'(x) = 6x$. Donc $h = \dfrac{u'}{u}$ et une primitive est $H(x) = \ln\left(3x^{2}+1\right)$.

- $k(x) = (2x-1)^{3}$. On pose $u(x) = 2x - 1$, $u'(x) = 2$. Alors $k(x) = \dfrac{1}{2} \times 2(2x-1)^{3} = \dfrac{1}{2}u'u^{3}$, et une primitive est $K(x) = \dfrac{1}{2} \times \dfrac{(2x-1)^{4}}{4} = \dfrac{(2x-1)^{4}}{8}$.

Vérification pour $K$ : $K'(x) = \dfrac{4 \times 2 \times (2x-1)^{3}}{8} = (2x-1)^{3}$.

**2.** Les primitives de $g$ sont $G(x) = -\dfrac{5}{2}e^{-2x} + c$, où $c$ est une constante.

$G(0) = 0 \iff -\dfrac{5}{2}e^{0} + c = 0 \iff c = \dfrac{5}{2}$.

Donc $G(x) = -\dfrac{5}{2}e^{-2x} + \dfrac{5}{2} = \dfrac{5}{2}\left(1 - e^{-2x}\right)$.`,
      },
      {
        title: "Calculs d'intégrales et aire",
        statement: String.raw`1. Soit $f(x) = x\,e^{x}$ et $F(x) = (x - 1)e^{x}$, définies sur $\mathbb{R}$.
   - a. Montre que $F$ est une primitive de $f$.
   - b. Calcule $I = \displaystyle\int_{0}^{1} x\,e^{x}\,dx$.
   - c. Interprète graphiquement ce résultat.
2. Calcule $J = \displaystyle\int_{1}^{3} \left(x + \dfrac{1}{x}\right)dx$. Donne la valeur exacte, puis une valeur approchée à $0{,}01$ près.`,
        solution: String.raw`**1. a.** $F$ est un produit : $F = uv$ avec $u(x) = x - 1$, $u'(x) = 1$, $v(x) = e^{x}$, $v'(x) = e^{x}$.

$$F'(x) = 1 \times e^{x} + (x - 1)e^{x} = (1 + x - 1)e^{x} = x\,e^{x} = f(x)$$

Donc $F$ est bien une primitive de $f$ sur $\mathbb{R}$.

**b.** $I = \Big[(x-1)e^{x}\Big]_{0}^{1} = F(1) - F(0) = 0 \times e^{1} - (-1) \times e^{0} = 0 + 1 = 1$.

**c.** Sur $[0 ; 1]$, $x \geqslant 0$ et $e^{x} > 0$, donc $f$ est continue et positive. L'intégrale $I$ est donc l'aire du domaine compris entre la courbe de $f$, l'axe des abscisses et les droites d'équations $x = 0$ et $x = 1$ : cette aire vaut $1$ unité d'aire.

**2.** Sur $[1 ; 3]$, une primitive de $x + \dfrac{1}{x}$ est $\dfrac{x^{2}}{2} + \ln x$.

$$J = \left[\frac{x^{2}}{2} + \ln x\right]_{1}^{3} = \left(\frac{9}{2} + \ln 3\right) - \left(\frac{1}{2} + \ln 1\right) = 4 + \ln 3$$

car $\ln 1 = 0$. Valeur approchée : $J \approx 4 + 1{,}10 = 5{,}10$.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    id: "nombres-complexes",
    part: PART,
    title: "Les nombres complexes",
    summary:
      "Calculer avec les nombres complexes sous forme algébrique, résoudre les équations du second degré à discriminant négatif et placer un complexe dans le plan.",
    minutes: 40,
    objectives: [
      "Additionner, multiplier et diviser des nombres complexes sous forme algébrique",
      "Utiliser le conjugué et calculer un module",
      "Résoudre une équation du second degré à coefficients réels dont le discriminant est négatif",
      "Représenter un nombre complexe par un point du plan et calculer une distance avec les affixes",
    ],
    lesson: String.raw`## 1. Un nouvel ensemble de nombres

Dans $\mathbb{R}$, l'équation $x^{2} = -1$ n'a pas de solution, car un carré est toujours positif. On invente donc un nombre, noté $i$, tel que :

$$i^{2} = -1$$

### Forme algébrique

Un **nombre complexe** est un nombre de la forme $z = a + ib$, où $a$ et $b$ sont deux réels. Cette écriture est la **forme algébrique** de $z$.

- $a$ est la **partie réelle** de $z$, notée $\text{Re}(z)$.
- $b$ est la **partie imaginaire** de $z$, notée $\text{Im}(z)$. C'est un nombre réel : elle ne contient pas $i$.

L'ensemble des nombres complexes se note $\mathbb{C}$. Si $b = 0$, $z$ est un réel. Si $a = 0$, on dit que $z$ est un **imaginaire pur** (exemple : $3i$).

Deux complexes sont égaux quand ils ont la même partie réelle **et** la même partie imaginaire.

## 2. Opérations

On calcule comme avec les réels, en remplaçant $i^{2}$ par $-1$ dès qu'il apparaît.

**Addition.** On regroupe les parties réelles entre elles et les parties imaginaires entre elles :

$$(2 + 3i) + (1 - 5i) = 3 - 2i$$

**Multiplication.** On développe par double distributivité :

$$(2 + 3i)(1 - 5i) = 2 - 10i + 3i - 15i^{2} = 2 - 7i + 15 = 17 - 7i$$

## 3. Conjugué et quotient

### Conjugué

Le **conjugué** de $z = a + ib$ est le nombre $\overline{z} = a - ib$ : on change le signe de la partie imaginaire. Par exemple, $\overline{3 - 4i} = 3 + 4i$.

Propriété essentielle : le produit d'un complexe par son conjugué est un réel positif.

$$z \times \overline{z} = (a + ib)(a - ib) = a^{2} - (ib)^{2} = a^{2} + b^{2}$$

### Méthode pour un quotient

Pour écrire un quotient sous forme algébrique, on multiplie le numérateur et le dénominateur par le **conjugué du dénominateur**. Le dénominateur devient alors un réel.

**Exemple résolu.** Écris $z = \dfrac{1 + 2i}{3 - i}$ sous forme algébrique.

Le conjugué de $3 - i$ est $3 + i$ :

$$z = \frac{(1 + 2i)(3 + i)}{(3 - i)(3 + i)} = \frac{3 + i + 6i + 2i^{2}}{3^{2} + 1^{2}} = \frac{1 + 7i}{10}$$

Donc $z = 0{,}1 + 0{,}7i$.

## 4. Représentation dans le plan

Dans un repère orthonormé d'origine $O$, on associe au complexe $z = a + ib$ le point $M$ de coordonnées $(a ; b)$.

- $M$ est le **point image** de $z$.
- $z$ est l'**affixe** du point $M$.

Les réels sont sur l'axe des abscisses, les imaginaires purs sur l'axe des ordonnées. Les points d'affixes $z$ et $\overline{z}$ sont symétriques par rapport à l'axe des abscisses.

### Module

Le **module** de $z = a + ib$ est la distance $OM$. D'après le théorème de Pythagore :

$$\lvert z \rvert = \sqrt{a^{2} + b^{2}}$$

Par exemple, $\lvert 3 - 4i \rvert = \sqrt{9 + 16} = 5$. On remarque que $\lvert z \rvert^{2} = z \times \overline{z}$.

| Objet géométrique | Calcul avec les affixes |
|---|---|
| Distance $OM$ | $\lvert z_M \rvert$ |
| Distance $AB$ | $\lvert z_B - z_A \rvert$ |
| Milieu de $[AB]$ | affixe $\dfrac{z_A + z_B}{2}$ |

**Exemple.** Avec $z_A = 1 + i$ et $z_B = 4 + 5i$ : $z_B - z_A = 3 + 4i$, donc $AB = \sqrt{9 + 16} = 5$.

## 5. Équations du second degré

Dans $\mathbb{C}$, toute équation $az^{2} + bz + c = 0$ à coefficients réels ($a \neq 0$) a des solutions. On calcule toujours $\Delta = b^{2} - 4ac$.

| Signe de $\Delta$ | Solutions |
|---|---|
| $\Delta > 0$ | deux réels : $\dfrac{-b \pm \sqrt{\Delta}}{2a}$ |
| $\Delta = 0$ | un réel : $-\dfrac{b}{2a}$ |
| $\Delta < 0$ | deux complexes conjugués : $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$ |

Quand $\Delta$ est négatif, $-\Delta$ est positif : on peut prendre sa racine carrée.

**Exemple résolu.** Résous dans $\mathbb{C}$ l'équation $z^{2} - 4z + 13 = 0$.

1. $\Delta = (-4)^{2} - 4 \times 1 \times 13 = 16 - 52 = -36$. Il est négatif, et $\sqrt{-\Delta} = \sqrt{36} = 6$.
2. $z_1 = \dfrac{4 - 6i}{2} = 2 - 3i$ et $z_2 = \dfrac{4 + 6i}{2} = 2 + 3i$.
3. Contrôle : les deux solutions sont conjuguées, leur somme vaut $4$ et leur produit $2^{2} + 3^{2} = 13$. On retrouve bien $-\dfrac{b}{a}$ et $\dfrac{c}{a}$.

## 6. Ouverture : la forme trigonométrique

Un point $M$ du plan, différent de $O$, peut aussi être repéré par sa distance à l'origine $r = \lvert z \rvert$ et par l'angle $\theta$ entre l'axe des abscisses et la demi-droite $[OM)$. Cet angle est un **argument** de $z$. On obtient la **forme trigonométrique** :

$$z = r(\cos\theta + i\sin\theta)$$

Par exemple, $1 + i$ a pour module $\sqrt{2}$ et pour argument $\dfrac{\pi}{4}$, donc $1 + i = \sqrt{2}\left(\cos\dfrac{\pi}{4} + i\sin\dfrac{\pi}{4}\right)$. Cette forme est pratique pour les produits et les rotations, mais à l'examen c'est surtout la forme algébrique qui te sera demandée.
`,
    keyPoints: [
      String.raw`$i^{2} = -1$ ; tout complexe s'écrit $z = a + ib$ avec $a$ (partie réelle) et $b$ (partie imaginaire) réels.`,
      String.raw`Conjugué : $\overline{z} = a - ib$, et $z \times \overline{z} = a^{2} + b^{2}$.`,
      "Pour un quotient, on multiplie en haut et en bas par le conjugué du dénominateur.",
      String.raw`Module : $\lvert z \rvert = \sqrt{a^{2}+b^{2}}$ ; distance $AB = \lvert z_B - z_A \rvert$.`,
      String.raw`Si $\Delta < 0$, les solutions de $az^{2}+bz+c=0$ sont $\dfrac{-b \pm i\sqrt{-\Delta}}{2a}$ : deux complexes conjugués.`,
    ],
    pitfalls: [
      String.raw`Oublier que $i^{2} = -1$ dans un produit : $-15i^{2}$ vaut $+15$, pas $-15$.`,
      String.raw`Calculer le module avec $i$ : $\lvert 3 - 4i \rvert = \sqrt{3^{2} + (-4)^{2}}$, et non $\sqrt{3^{2} + (4i)^{2}}$.`,
      String.raw`Dire que la partie imaginaire de $2 - 5i$ est $-5i$ : c'est le réel $-5$.`,
      String.raw`Écrire $\sqrt{\Delta}$ avec $\Delta$ négatif : on utilise $i\sqrt{-\Delta}$.`,
    ],
    sources: [
      {
        label: "Nombres complexes (cours et exercices, maths expertes)",
        site: "Khan Academy",
        url: "https://fr.khanacademy.org/math/terminale-option-math-expertes",
      },
      {
        label: "Index des cours de Terminale (rubrique nombres complexes)",
        site: "maths-et-tiques.fr",
        url: "https://www.maths-et-tiques.fr/index.php/cours-maths/niveau-terminale",
      },
    ],
    quiz: [
      {
        q: String.raw`Que vaut $i^{2}$ ?`,
        choices: ["$1$", "$-1$", "$i$", "$-i$"],
        answer: 1,
        explain: String.raw`C'est la définition du nombre $i$ : son carré vaut $-1$.`,
      },
      {
        q: String.raw`Quelle est la partie imaginaire de $z = 4 - 7i$ ?`,
        choices: ["$-7i$", "$7$", "$4$", "$-7$"],
        answer: 3,
        explain: String.raw`Dans $z = a + ib$, la partie imaginaire est le réel $b$, sans le $i$. Ici $b = -7$.`,
      },
      {
        q: String.raw`La forme algébrique de $(1 + 2i)(3 - i)$ est :`,
        choices: ["$5 + 5i$", "$3 - 2i$", "$1 + 5i$", "$3 + 5i$"],
        answer: 0,
        explain: String.raw`$(1+2i)(3-i) = 3 - i + 6i - 2i^{2} = 3 + 5i + 2 = 5 + 5i$, car $-2i^{2} = +2$.`,
      },
      {
        q: String.raw`Le conjugué de $z = -2 + 5i$ est :`,
        choices: ["$2 - 5i$", "$2 + 5i$", "$-2 - 5i$", "$5 - 2i$"],
        answer: 2,
        explain: "On change seulement le signe de la partie imaginaire. La partie réelle reste -2.",
      },
      {
        type: "input",
        q: String.raw`Calcule le module de $z = 6 - 8i$.`,
        answer: 10,
        tolerance: 0.001,
        explain: String.raw`$\lvert z \rvert = \sqrt{6^{2} + (-8)^{2}} = \sqrt{36 + 64} = \sqrt{100} = 10$.`,
      },
      {
        q: String.raw`La forme algébrique de $\dfrac{2 + i}{1 - i}$ est :`,
        choices: [
          String.raw`$1 + 3i$`,
          String.raw`$\dfrac{3}{2} + \dfrac{3}{2}i$`,
          String.raw`$2 - i$`,
          String.raw`$\dfrac{1}{2} + \dfrac{3}{2}i$`,
        ],
        answer: 3,
        explain: String.raw`On multiplie par le conjugué $1 + i$ : $\dfrac{(2+i)(1+i)}{1^{2}+1^{2}} = \dfrac{2 + 3i + i^{2}}{2} = \dfrac{1 + 3i}{2}$.`,
      },
      {
        type: "input",
        q: String.raw`Les points $A$ et $B$ ont pour affixes $z_A = 1 + i$ et $z_B = 4 + 5i$. Calcule la distance $AB$.`,
        answer: 5,
        tolerance: 0.001,
        explain: String.raw`$z_B - z_A = 3 + 4i$, donc $AB = \lvert 3 + 4i \rvert = \sqrt{9 + 16} = 5$.`,
      },
      {
        q: String.raw`Dans $\mathbb{C}$, les solutions de $z^{2} + 2z + 5 = 0$ sont :`,
        choices: [
          String.raw`$1 - 2i$ et $1 + 2i$`,
          String.raw`$-2 - 4i$ et $-2 + 4i$`,
          String.raw`$-1 - 2i$ et $-1 + 2i$`,
          String.raw`$-1 - 4i$ et $-1 + 4i$`,
        ],
        answer: 2,
        explain: String.raw`$\Delta = 4 - 20 = -16$ et $\sqrt{-\Delta} = 4$. Donc $z = \dfrac{-2 \pm 4i}{2} = -1 \pm 2i$ : on divise les deux termes par 2.`,
      },
    ],
    flashcards: [
      {
        q: "Qu'est-ce que la forme algébrique d'un nombre complexe ?",
        a: String.raw`$z = a + ib$ avec $a$ et $b$ réels et $i^{2} = -1$. $a$ est la partie réelle, $b$ la partie imaginaire.`,
      },
      {
        q: String.raw`Conjugué de $z = a + ib$ ? Que vaut $z \times \overline{z}$ ?`,
        a: String.raw`$\overline{z} = a - ib$ et $z \times \overline{z} = a^{2} + b^{2}$ (un réel positif).`,
      },
      {
        q: "Comment mettre un quotient de complexes sous forme algébrique ?",
        a: "On multiplie le numérateur et le dénominateur par le conjugué du dénominateur.",
      },
      {
        q: String.raw`Module de $z = a + ib$ ?`,
        a: String.raw`$\lvert z \rvert = \sqrt{a^{2} + b^{2}}$. C'est la distance $OM$, où $M$ est le point d'affixe $z$.`,
      },
      {
        q: String.raw`Solutions de $az^{2} + bz + c = 0$ quand $\Delta < 0$ ?`,
        a: String.raw`Deux complexes conjugués : $\dfrac{-b - i\sqrt{-\Delta}}{2a}$ et $\dfrac{-b + i\sqrt{-\Delta}}{2a}$.`,
      },
      {
        q: String.raw`Comment calculer la distance $AB$ avec les affixes ?`,
        a: String.raw`$AB = \lvert z_B - z_A \rvert$.`,
      },
    ],
    exercises: [
      {
        title: "Calculs sous forme algébrique",
        statement: String.raw`On donne $z_1 = 2 - 3i$ et $z_2 = 1 + 4i$.

1. Écris sous forme algébrique : $z_1 + z_2$, $z_1 \times z_2$ et $\dfrac{z_1}{z_2}$.
2. Calcule $\lvert z_1 \rvert$ et $\lvert z_2 \rvert$.
3. Calcule $\lvert z_1 \times z_2 \rvert$ et vérifie que $\lvert z_1 \times z_2 \rvert = \lvert z_1 \rvert \times \lvert z_2 \rvert$.`,
        solution: String.raw`**1.** Somme : $z_1 + z_2 = (2 + 1) + (-3 + 4)i = 3 + i$.

Produit : $z_1 \times z_2 = (2 - 3i)(1 + 4i) = 2 + 8i - 3i - 12i^{2} = 2 + 5i + 12 = 14 + 5i$.

Quotient : on multiplie par le conjugué du dénominateur, $1 - 4i$.

$$\frac{z_1}{z_2} = \frac{(2 - 3i)(1 - 4i)}{(1 + 4i)(1 - 4i)} = \frac{2 - 8i - 3i + 12i^{2}}{1^{2} + 4^{2}} = \frac{-10 - 11i}{17}$$

Donc $\dfrac{z_1}{z_2} = -\dfrac{10}{17} - \dfrac{11}{17}i$.

**2.** $\lvert z_1 \rvert = \sqrt{2^{2} + (-3)^{2}} = \sqrt{13}$ et $\lvert z_2 \rvert = \sqrt{1^{2} + 4^{2}} = \sqrt{17}$.

**3.** $\lvert z_1 \times z_2 \rvert = \lvert 14 + 5i \rvert = \sqrt{14^{2} + 5^{2}} = \sqrt{196 + 25} = \sqrt{221}$.

Par ailleurs $\lvert z_1 \rvert \times \lvert z_2 \rvert = \sqrt{13} \times \sqrt{17} = \sqrt{13 \times 17} = \sqrt{221}$.

L'égalité est bien vérifiée.`,
      },
      {
        title: "Équation du second degré et géométrie",
        statement: String.raw`1. Résous dans $\mathbb{C}$ l'équation $z^{2} - 6z + 25 = 0$.
2. Dans le plan muni d'un repère orthonormé d'origine $O$, on considère les points $A$, $B$ et $C$ d'affixes $z_A = 3 + 4i$, $z_B = 3 - 4i$ et $z_C = -5$.
   - a. Montre que $A$, $B$ et $C$ sont sur un même cercle de centre $O$. Quel est son rayon ?
   - b. Calcule les distances $AB$, $AC$ et $BC$.
   - c. Quelle est la nature du triangle $ABC$ ?`,
        solution: String.raw`**1.** $\Delta = (-6)^{2} - 4 \times 1 \times 25 = 36 - 100 = -64$.

$\Delta < 0$, donc l'équation a deux solutions complexes conjuguées, avec $\sqrt{-\Delta} = \sqrt{64} = 8$ :

$$z_1 = \frac{6 - 8i}{2} = 3 - 4i \qquad z_2 = \frac{6 + 8i}{2} = 3 + 4i$$

$S = \{3 - 4i ; 3 + 4i\}$.

**2. a.** $OA = \lvert z_A \rvert = \sqrt{3^{2} + 4^{2}} = \sqrt{25} = 5$.

$OB = \lvert z_B \rvert = \sqrt{3^{2} + (-4)^{2}} = 5$.

$OC = \lvert z_C \rvert = \lvert -5 \rvert = 5$.

On a $OA = OB = OC = 5$ : les points $A$, $B$ et $C$ sont sur le cercle de centre $O$ et de rayon $5$.

**b.** $z_B - z_A = (3 - 4i) - (3 + 4i) = -8i$, donc $AB = \lvert -8i \rvert = 8$.

$z_C - z_A = -5 - 3 - 4i = -8 - 4i$, donc $AC = \sqrt{(-8)^{2} + (-4)^{2}} = \sqrt{80} = 4\sqrt{5}$.

$z_C - z_B = -5 - 3 + 4i = -8 + 4i$, donc $BC = \sqrt{(-8)^{2} + 4^{2}} = \sqrt{80} = 4\sqrt{5}$.

**c.** $AC = BC$ : le triangle $ABC$ est isocèle en $C$.

Il n'est pas rectangle : le plus grand côté est $AC = BC = \sqrt{80}$ (car $AB = 8 = \sqrt{64}$), et $AC^{2} = 80$ alors que $AB^{2} + BC^{2} = 64 + 80 = 144$. L'égalité de Pythagore n'est pas vérifiée. Il n'est pas équilatéral non plus puisque $AB \neq AC$.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  {
    id: "equations-differentielles",
    part: PART,
    title: "Équations différentielles",
    summary:
      "Résoudre les équations y' = ay et y' = ay + b, utiliser une condition initiale et modéliser une désintégration, une charge ou un refroidissement.",
    minutes: 40,
    objectives: [
      "Vérifier qu'une fonction est solution d'une équation différentielle",
      String.raw`Donner toutes les solutions de $y' = ay$ et de $y' = ay + b$`,
      "Déterminer la solution qui vérifie une condition initiale",
      "Exploiter un modèle exponentiel : décroissance radioactive, charge d'un condensateur, refroidissement",
    ],
    lesson: String.raw`## 1. Qu'est-ce qu'une équation différentielle ?

Dans une équation ordinaire, l'inconnue est un nombre. Dans une **équation différentielle**, l'inconnue est une **fonction**, notée $y$, et l'équation relie cette fonction à sa dérivée $y'$.

Exemple : $y' = 2y$ signifie « je cherche les fonctions dont la dérivée vaut deux fois la fonction ».

### Vérifier qu'une fonction est solution

On calcule séparément les deux membres et on compare.

La fonction $f(x) = 5e^{2x}$ est-elle solution de $y' = 2y$ ? On a $f'(x) = 5 \times 2e^{2x} = 10e^{2x}$, et $2f(x) = 10e^{2x}$. Les deux expressions sont égales : oui, $f$ est solution.

## 2. L'équation $y' = ay$

**Théorème.** Soit $a$ un réel. Les solutions de l'équation $y' = ay$ sont les fonctions :

$$y(x) = Ce^{ax}$$

où $C$ est une constante réelle quelconque.

Il y a donc une infinité de solutions, une pour chaque valeur de $C$. Si $a > 0$, ce sont des croissances exponentielles ; si $a < 0$, des décroissances.

Pense à mettre l'équation sous la bonne forme : $2y' + 6y = 0$ s'écrit $y' = -3y$, donc $a = -3$ et les solutions sont $y(x) = Ce^{-3x}$.

## 3. L'équation $y' = ay + b$

Ici $a$ et $b$ sont deux réels, avec $a \neq 0$.

### Solution constante

Cherchons une solution constante $y(x) = k$. Sa dérivée est nulle, donc $0 = ak + b$, soit $k = -\dfrac{b}{a}$.

### Toutes les solutions

**Théorème.** Les solutions de $y' = ay + b$ sont les fonctions :

$$y(x) = Ce^{ax} - \frac{b}{a}$$

où $C$ est une constante réelle. Autrement dit : solutions de $y' = ay$ **plus** la solution constante.

## 4. Condition initiale

Si on impose en plus une valeur, par exemple $y(0) = y_0$, il ne reste qu'**une seule** solution : la condition permet de calculer $C$.

### Méthode

1. Écris l'équation sous la forme $y' = ay + b$ et repère $a$ et $b$.
2. Calcule la solution constante $-\dfrac{b}{a}$ (elle vaut $0$ si $b = 0$).
3. Écris la forme générale $y(x) = Ce^{ax} - \dfrac{b}{a}$.
4. Remplace $x$ par la valeur donnée pour trouver $C$. Souviens-toi que $e^{0} = 1$.
5. Conclus en écrivant la solution, et vérifie si tu as le temps.

**Exemple résolu.** Trouve la solution de $y' = 2y - 6$ telle que $y(0) = 1$.

1. $a = 2$ et $b = -6$.
2. Solution constante : $-\dfrac{b}{a} = \dfrac{6}{2} = 3$.
3. Forme générale : $y(x) = Ce^{2x} + 3$.
4. $y(0) = 1$ donne $C + 3 = 1$, donc $C = -2$.
5. La solution est $y(x) = -2e^{2x} + 3$.

Vérification : $y'(x) = -4e^{2x}$ et $2y(x) - 6 = -4e^{2x} + 6 - 6 = -4e^{2x}$. C'est bon.

## 5. Applications

Beaucoup de phénomènes évoluent à une vitesse proportionnelle à une quantité. La variable est alors le temps $t$.

| Situation | Équation | Solution |
|---|---|---|
| Décroissance radioactive | $N' = -\lambda N$ | $N(t) = N_0 e^{-\lambda t}$ |
| Charge d'un condensateur | $RC\,u' + u = E$ | $u(t) = E\left(1 - e^{-t/RC}\right)$ |
| Refroidissement | $T' = -k(T - T_a)$ | $T(t) = T_a + (T_0 - T_a)e^{-kt}$ |

- **Radioactivité.** $N(t)$ est le nombre de noyaux restants, $N_0$ le nombre initial. La **demi-vie** est la durée au bout de laquelle il reste la moitié des noyaux : $e^{-\lambda t} = \dfrac{1}{2}$ donne $t_{1/2} = \dfrac{\ln 2}{\lambda}$.
- **Condensateur.** L'équation s'écrit $u' = -\dfrac{1}{RC}u + \dfrac{E}{RC}$. La solution constante est $E$, et $u(0) = 0$ donne $C = -E$. La tension monte vers $E$ ; le produit $\tau = RC$ est la constante de temps.
- **Refroidissement.** $T_a$ est la température ambiante. La température de l'objet se rapproche de $T_a$ sans la dépasser.

### Exemple résolu : un café qui refroidit

Un café à 80 °C est posé dans une pièce à 20 °C. Sa température $T(t)$, en degrés Celsius, après $t$ minutes vérifie $T' = -0{,}1(T - 20)$.

**Résolution.** On développe : $T' = -0{,}1T + 2$, donc $a = -0{,}1$ et $b = 2$. La solution constante est $-\dfrac{2}{-0{,}1} = 20$. Les solutions sont $T(t) = Ce^{-0{,}1t} + 20$.

La condition $T(0) = 80$ donne $C + 20 = 80$, donc $C = 60$ :

$$T(t) = 60e^{-0{,}1t} + 20$$

**Température après 10 minutes.** $T(10) = 60e^{-1} + 20 \approx 42{,}1$ °C.

**Quand le café est-il à 40 °C ?** On résout $60e^{-0{,}1t} + 20 = 40$ :

$$e^{-0{,}1t} = \frac{1}{3} \iff -0{,}1t = \ln\frac{1}{3} = -\ln 3 \iff t = 10\ln 3 \approx 11$$

Le café est à 40 °C au bout d'environ 11 minutes.

**Limite.** Quand $t$ tend vers $+\infty$, $e^{-0{,}1t}$ tend vers $0$, donc $T(t)$ tend vers $20$ : le café finit à la température de la pièce.
`,
    keyPoints: [
      "Dans une équation différentielle, l'inconnue est une fonction y, liée à sa dérivée y'.",
      String.raw`Les solutions de $y' = ay$ sont les fonctions $y(x) = Ce^{ax}$, avec $C$ réel.`,
      String.raw`Les solutions de $y' = ay + b$ ($a \neq 0$) sont les fonctions $y(x) = Ce^{ax} - \dfrac{b}{a}$.`,
      String.raw`$-\dfrac{b}{a}$ est la solution constante : on la trouve en écrivant $0 = ay + b$.`,
      String.raw`Une condition initiale (par exemple $y(0) = y_0$) fixe la constante $C$ : la solution devient unique.`,
      String.raw`Demi-vie d'une décroissance $N_0e^{-\lambda t}$ : $t_{1/2} = \dfrac{\ln 2}{\lambda}$.`,
    ],
    pitfalls: [
      String.raw`Se tromper de signe sur la solution constante : pour $y' = 2y - 6$, elle vaut $+3$ et non $-3$.`,
      String.raw`Appliquer la condition initiale avant d'ajouter la constante : dans $y = Ce^{ax} - \dfrac{b}{a}$, on a $y(0) = C - \dfrac{b}{a}$, pas $C$.`,
      String.raw`Oublier de mettre l'équation sous la forme $y' = ay + b$ avant de lire $a$ et $b$ (par exemple pour $2y' + 6y = 0$).`,
      String.raw`Écrire les solutions de $y' = ay$ sous la forme $e^{ax} + C$ : la constante **multiplie** l'exponentielle.`,
    ],
    sources: [
      {
        label: "Primitives et équations différentielles (cours PDF)",
        site: "maths-et-tiques.fr",
        url: "https://www.maths-et-tiques.fr/telech/20Prim-EdT.pdf",
      },
      {
        label: "Cours sur les primitives et les équations différentielles",
        site: "xymaths.fr",
        url: "https://xymaths.fr/Lycee/Terminale-generale-specialite-mathematiques/Cours/Cours-Primitives-Equations-differentielles.php",
      },
      {
        label: "Primitives et équations différentielles (cours PDF)",
        site: "lyceedadultes.fr",
        url: "https://lyceedadultes.fr/sitepedagogique/documents/math/mathTermSpe/07_primitives-eq_diff/07_cours_primitives_eq_diff.pdf",
      },
    ],
    quiz: [
      {
        q: String.raw`Les solutions de l'équation différentielle $y' = 4y$ sont les fonctions :`,
        choices: [
          String.raw`$y(x) = Ce^{4x}$`,
          String.raw`$y(x) = e^{4x} + C$`,
          String.raw`$y(x) = 2x^{2} + C$`,
          String.raw`$y(x) = Ce^{-4x}$`,
        ],
        answer: 0,
        explain: String.raw`Les solutions de $y' = ay$ sont $Ce^{ax}$ : la constante multiplie l'exponentielle. Ici $a = 4$.`,
      },
      {
        q: String.raw`Laquelle de ces fonctions est solution de $y' = -2y$ ?`,
        choices: [
          String.raw`$f(x) = -2e^{x}$`,
          String.raw`$f(x) = e^{2x}$`,
          String.raw`$f(x) = -2x$`,
          String.raw`$f(x) = 3e^{-2x}$`,
        ],
        answer: 3,
        explain: String.raw`Pour $f(x) = 3e^{-2x}$ : $f'(x) = -6e^{-2x}$ et $-2f(x) = -6e^{-2x}$. Les deux membres sont égaux.`,
      },
      {
        q: String.raw`La solution de $y' = 3y$ telle que $y(0) = 5$ est :`,
        choices: [
          String.raw`$y(x) = e^{3x} + 4$`,
          String.raw`$y(x) = 3e^{5x}$`,
          String.raw`$y(x) = 5e^{3x}$`,
          String.raw`$y(x) = 5e^{-3x}$`,
        ],
        answer: 2,
        explain: String.raw`Les solutions sont $Ce^{3x}$ et $y(0) = C = 5$. La fonction $e^{3x} + 4$ vaut bien 5 en 0, mais elle ne vérifie pas l'équation.`,
      },
      {
        type: "input",
        q: String.raw`Quelle est la valeur de la solution constante de l'équation $y' = 2y - 8$ ?`,
        answer: 4,
        tolerance: 0.001,
        explain: String.raw`Une fonction constante a une dérivée nulle : $0 = 2y - 8$, donc $y = 4$. C'est bien $-\dfrac{b}{a} = \dfrac{8}{2}$.`,
      },
      {
        q: String.raw`Les solutions de $y' = -y + 3$ sont les fonctions :`,
        choices: [
          String.raw`$y(x) = Ce^{-x} - 3$`,
          String.raw`$y(x) = Ce^{-x} + 3$`,
          String.raw`$y(x) = Ce^{x} + 3$`,
          String.raw`$y(x) = Ce^{3x} - 1$`,
        ],
        answer: 1,
        explain: String.raw`$a = -1$ et $b = 3$ : la solution constante est $-\dfrac{b}{a} = 3$, d'où $y(x) = Ce^{-x} + 3$.`,
      },
      {
        q: String.raw`La solution de $y' = 2y + 4$ telle que $y(0) = 1$ est :`,
        choices: [
          String.raw`$y(x) = e^{2x} - 2$`,
          String.raw`$y(x) = -e^{2x} + 2$`,
          String.raw`$y(x) = 3e^{2x} + 2$`,
          String.raw`$y(x) = 3e^{2x} - 2$`,
        ],
        answer: 3,
        explain: String.raw`Solution constante : $-\dfrac{4}{2} = -2$, donc $y(x) = Ce^{2x} - 2$. Puis $y(0) = C - 2 = 1$ donne $C = 3$.`,
      },
      {
        type: "input",
        q: String.raw`Un échantillon radioactif suit la loi $N(t) = N_0e^{-0{,}1t}$, avec $t$ en années. Quelle est sa demi-vie, en années, arrondie au dixième ?`,
        answer: 6.9,
        tolerance: 0.05,
        unit: "ans",
        explain: String.raw`$t_{1/2} = \dfrac{\ln 2}{\lambda} = \dfrac{\ln 2}{0{,}1} \approx 6{,}93$, soit environ 6,9 ans.`,
      },
      {
        q: String.raw`La température $T$ d'un objet vérifie $T' = -0{,}2(T - 20)$ et $T(0) = 90$ ($t$ en minutes, $T$ en degrés Celsius). Alors $T(t)$ vaut :`,
        choices: [
          String.raw`$90e^{-0{,}2t}$`,
          String.raw`$20 + 90e^{-0{,}2t}$`,
          String.raw`$20 + 70e^{-0{,}2t}$`,
          String.raw`$70 + 20e^{-0{,}2t}$`,
        ],
        answer: 2,
        explain: String.raw`La solution constante est 20, donc $T(t) = 20 + Ce^{-0{,}2t}$. La condition $T(0) = 90$ donne $20 + C = 90$, soit $C = 70$.`,
      },
    ],
    flashcards: [
      {
        q: String.raw`Solutions de $y' = ay$ ?`,
        a: String.raw`$y(x) = Ce^{ax}$, où $C$ est une constante réelle quelconque.`,
      },
      {
        q: String.raw`Solutions de $y' = ay + b$ (avec $a \neq 0$) ?`,
        a: String.raw`$y(x) = Ce^{ax} - \dfrac{b}{a}$, où $C$ est une constante réelle.`,
      },
      {
        q: String.raw`Comment trouver la solution constante de $y' = ay + b$ ?`,
        a: String.raw`On écrit $y' = 0$, donc $ay + b = 0$ : $y = -\dfrac{b}{a}$.`,
      },
      {
        q: "À quoi sert la condition initiale ?",
        a: String.raw`À calculer la constante $C$. Avec elle, il n'y a plus qu'une seule solution.`,
      },
      {
        q: String.raw`Demi-vie pour $N(t) = N_0e^{-\lambda t}$ ?`,
        a: String.raw`$t_{1/2} = \dfrac{\ln 2}{\lambda}$ : durée au bout de laquelle il reste la moitié des noyaux.`,
      },
      {
        q: String.raw`Vers quoi tend $Ce^{ax} - \dfrac{b}{a}$ en $+\infty$ quand $a < 0$ ?`,
        a: String.raw`Vers la solution constante $-\dfrac{b}{a}$, car $e^{ax}$ tend vers $0$. C'est la valeur d'équilibre (température ambiante, tension $E$).`,
      },
    ],
    exercises: [
      {
        title: "Décroissance radioactive",
        statement: String.raw`Un laboratoire dispose de $50$ g d'une substance radioactive. On note $m(t)$ la masse restante, en grammes, au bout de $t$ années. On admet que $m$ vérifie l'équation différentielle $m' = -0{,}04\,m$.

1. Donne toutes les solutions de cette équation, puis l'expression de $m(t)$ compte tenu de la masse initiale.
2. Quelle masse reste-t-il au bout de 10 ans ? Arrondis au dixième.
3. Calcule la demi-vie de cette substance, arrondie au dixième d'année.
4. Au bout de combien de temps la masse devient-elle inférieure à $5$ g ?`,
        solution: String.raw`**1.** L'équation est de la forme $y' = ay$ avec $a = -0{,}04$. Ses solutions sont les fonctions $m(t) = Ce^{-0{,}04t}$, où $C$ est une constante réelle.

La condition initiale $m(0) = 50$ donne $Ce^{0} = 50$, donc $C = 50$.

$$m(t) = 50e^{-0{,}04t}$$

**2.** $m(10) = 50e^{-0{,}4} \approx 50 \times 0{,}6703 \approx 33{,}5$.

Au bout de 10 ans, il reste environ $33{,}5$ g.

**3.** La demi-vie est la durée $t$ telle que $m(t) = 25$ :

$$50e^{-0{,}04t} = 25 \iff e^{-0{,}04t} = \frac{1}{2} \iff -0{,}04t = -\ln 2 \iff t = \frac{\ln 2}{0{,}04} \approx 17{,}3$$

La demi-vie est d'environ $17{,}3$ ans.

**4.** On résout $m(t) < 5$ :

$$50e^{-0{,}04t} < 5 \iff e^{-0{,}04t} < 0{,}1 \iff -0{,}04t < \ln 0{,}1$$

On divise par $-0{,}04$, qui est négatif : le sens de l'inégalité change.

$$t > \frac{\ln 0{,}1}{-0{,}04} = \frac{\ln 10}{0{,}04} \approx 57{,}6$$

La masse devient inférieure à $5$ g au bout d'environ $57{,}6$ ans.`,
      },
      {
        title: "Charge d'un condensateur",
        statement: String.raw`On charge un condensateur à travers une résistance avec un générateur de tension $E = 12$ V. La tension $u(t)$ aux bornes du condensateur, en volts, à l'instant $t$ en secondes, vérifie :

$$2u' + u = 12 \qquad \text{et} \qquad u(0) = 0$$

1. Écris l'équation sous la forme $u' = au + b$.
2. Détermine la solution constante, puis toutes les solutions de l'équation.
3. Montre que $u(t) = 12\left(1 - e^{-0{,}5t}\right)$.
4. Calcule $u(2)$, arrondie au centième.
5. Détermine la limite de $u$ en $+\infty$ et interprète-la.
6. Au bout de combien de temps la tension atteint-elle $11{,}4$ V (soit 95 % de $E$) ?`,
        solution: String.raw`**1.** $2u' + u = 12 \iff 2u' = -u + 12 \iff u' = -0{,}5u + 6$. Donc $a = -0{,}5$ et $b = 6$.

**2.** Solution constante : $0 = -0{,}5u + 6$ donne $u = 12$.

Les solutions sont donc les fonctions $u(t) = Ke^{-0{,}5t} + 12$, où $K$ est une constante réelle.

**3.** $u(0) = 0 \iff K + 12 = 0 \iff K = -12$.

Donc $u(t) = -12e^{-0{,}5t} + 12 = 12\left(1 - e^{-0{,}5t}\right)$.

**4.** $u(2) = 12\left(1 - e^{-1}\right) \approx 12 \times 0{,}6321 \approx 7{,}59$ V.

**5.** Quand $t$ tend vers $+\infty$, $-0{,}5t$ tend vers $-\infty$, donc $e^{-0{,}5t}$ tend vers $0$ et $\lim\limits_{t \to +\infty} u(t) = 12$.

Interprétation : à la longue, la tension du condensateur se stabilise à $12$ V, la tension du générateur. Le condensateur est alors chargé.

**6.** On résout $u(t) = 11{,}4$ :

$$12\left(1 - e^{-0{,}5t}\right) = 11{,}4 \iff 1 - e^{-0{,}5t} = 0{,}95 \iff e^{-0{,}5t} = 0{,}05$$

$$-0{,}5t = \ln 0{,}05 \iff t = -2\ln 0{,}05 = 2\ln 20 \approx 5{,}99$$

La tension atteint $11{,}4$ V au bout d'environ $6$ secondes.`,
      },
    ],
  },
];
