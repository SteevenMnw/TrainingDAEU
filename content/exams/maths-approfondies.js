// Examen blanc du module optionnel « Mathématiques approfondies » (DAEU B).

export default [
  {
    id: "maths-blanc-3",
    subject: "maths",
    title: "Mathématiques approfondies · sujet blanc",
    subtitle: "Nombres complexes, ln et exp, primitives et intégrales, équation différentielle, étude de fonction",
    duration: 180,
    calculator: "Autorisée (à confirmer sur ta convocation)",
    intro:
      "Le sujet comporte 5 exercices indépendants, notés sur 20 points au total. Tu peux les traiter dans l'ordre de ton choix. Toutes les réponses doivent être justifiées : la clarté de la rédaction et le soin des calculs comptent dans la note. Donne les valeurs exactes, puis une valeur approchée seulement quand elle est demandée.",
    basedOn:
      "Sujet d'entraînement original. Sa structure (courts exercices indépendants : complexes, équations avec ln et exp, intégrales, étude de fonction) s'inspire de l'examen final de mathématiques du DAEU B de l'Université d'Orléans (juin 2021). Les contenus suivent le programme du module « Mathématiques approfondies » de l'Université d'Artois.",
    sections: [
      {
        title: "Exercice 1 · Nombres complexes",
        points: 4,
        rows: 14,
        statement: String.raw`On considère les nombres complexes $z_1 = 3 + 2i$ et $z_2 = 1 - i$.

1. Écris sous forme algébrique les nombres $z_1 + 2z_2$, $z_1 \times z_2$ et $\dfrac{z_1}{z_2}$. *(1,5 point)*
2. Calcule le module de $z_1$ et le module de $z_2$. *(0,5 point)*
3. Résous dans $\mathbb{C}$ l'équation $z^{2} - 2z + 10 = 0$. *(1 point)*
4. Dans le plan muni d'un repère orthonormé, on note $A$, $B$ et $C$ les points d'affixes $z_A = 1 + 3i$, $z_B = 1 - 3i$ et $z_C = 4$. Calcule les distances $CA$, $CB$ et $AB$, puis montre que le triangle $ABC$ est rectangle et isocèle en $C$. *(1 point)*`,
        solution: String.raw`**1.** $z_1 + 2z_2 = 3 + 2i + 2(1 - i) = 3 + 2i + 2 - 2i = 5$. C'est un nombre réel.

$z_1 \times z_2 = (3 + 2i)(1 - i) = 3 - 3i + 2i - 2i^{2} = 3 - i + 2 = 5 - i$, car $i^{2} = -1$.

Pour le quotient, on multiplie le numérateur et le dénominateur par le conjugué de $1 - i$, c'est-à-dire $1 + i$ :

$$\frac{z_1}{z_2} = \frac{(3 + 2i)(1 + i)}{(1 - i)(1 + i)} = \frac{3 + 3i + 2i + 2i^{2}}{1^{2} + 1^{2}} = \frac{1 + 5i}{2} = \frac{1}{2} + \frac{5}{2}i$$

**2.** $\lvert z_1 \rvert = \sqrt{3^{2} + 2^{2}} = \sqrt{13}$ et $\lvert z_2 \rvert = \sqrt{1^{2} + (-1)^{2}} = \sqrt{2}$.

**3.** $\Delta = (-2)^{2} - 4 \times 1 \times 10 = 4 - 40 = -36$.

$\Delta < 0$ : l'équation a deux solutions complexes conjuguées. Comme $\sqrt{-\Delta} = \sqrt{36} = 6$ :

$$z' = \frac{2 - 6i}{2} = 1 - 3i \qquad z'' = \frac{2 + 6i}{2} = 1 + 3i$$

$S = \{1 - 3i ; 1 + 3i\}$.

**4.** $z_A - z_C = 1 + 3i - 4 = -3 + 3i$, donc $CA = \sqrt{(-3)^{2} + 3^{2}} = \sqrt{18} = 3\sqrt{2}$.

$z_B - z_C = 1 - 3i - 4 = -3 - 3i$, donc $CB = \sqrt{(-3)^{2} + (-3)^{2}} = \sqrt{18} = 3\sqrt{2}$.

$z_B - z_A = (1 - 3i) - (1 + 3i) = -6i$, donc $AB = 6$.

- $CA = CB$ : le triangle $ABC$ est isocèle en $C$.
- $CA^{2} + CB^{2} = 18 + 18 = 36$ et $AB^{2} = 36$. D'après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $C$.

Le triangle $ABC$ est donc rectangle et isocèle en $C$.`,
      },
      {
        title: "Exercice 2 · Équations et inéquations avec ln et exp",
        points: 4,
        rows: 16,
        statement: String.raw`Résous dans $\mathbb{R}$ les équations et inéquations suivantes. Pense à préciser, quand c'est nécessaire, pour quelles valeurs de $x$ l'écriture a un sens.

1. $\ln(3x - 2) = \ln(x + 6)$ *(1 point)*
2. $2e^{x} - 6 \leqslant 0$ *(1 point)*
3. $\ln(x - 1) < 1$ *(1 point)*
4. $(\ln x)^{2} - \ln x - 6 = 0$ (on pourra poser $X = \ln x$) *(1 point)*`,
        solution: String.raw`**1.** Conditions d'existence : $3x - 2 > 0$ et $x + 6 > 0$, soit $x > \dfrac{2}{3}$ et $x > -6$. On résout donc sur $\left]\dfrac{2}{3} ; +\infty\right[$.

$\ln(3x - 2) = \ln(x + 6) \iff 3x - 2 = x + 6 \iff 2x = 8 \iff x = 4$.

Comme $4 > \dfrac{2}{3}$, la valeur convient : $S = \{4\}$.

**2.** L'inéquation est définie pour tout réel $x$.

$2e^{x} - 6 \leqslant 0 \iff e^{x} \leqslant 3 \iff e^{x} \leqslant e^{\ln 3} \iff x \leqslant \ln 3$, car la fonction exponentielle est strictement croissante.

$S = \,]-\infty ; \ln 3]$.

**3.** Condition d'existence : $x - 1 > 0$, soit $x > 1$.

On écrit $1 = \ln e$. Comme la fonction $\ln$ est strictement croissante :

$\ln(x - 1) < \ln e \iff x - 1 < e \iff x < 1 + e$.

Avec la condition $x > 1$ : $S = \,]1 ; 1 + e[$ (avec $1 + e \approx 3{,}72$).

**4.** Condition d'existence : $x > 0$.

On pose $X = \ln x$. L'équation devient $X^{2} - X - 6 = 0$.

$\Delta = (-1)^{2} - 4 \times 1 \times (-6) = 25$, donc $X_1 = \dfrac{1 - 5}{2} = -2$ et $X_2 = \dfrac{1 + 5}{2} = 3$.

On revient à $x$ :

- $\ln x = -2 \iff x = e^{-2}$ ;
- $\ln x = 3 \iff x = e^{3}$.

Ces deux nombres sont strictement positifs, donc ils conviennent : $S = \{e^{-2} ; e^{3}\}$.`,
      },
      {
        title: "Exercice 3 · Primitives et intégrales",
        points: 3.5,
        rows: 14,
        statement: String.raw`1. Détermine une primitive sur $\mathbb{R}$ de chacune des fonctions suivantes : *(1,5 point)*
   - $f(x) = 6x^{2} - 4x + 1$
   - $g(x) = 4e^{2x}$
   - $h(x) = \dfrac{2x}{x^{2} + 4}$
2. Calcule les intégrales $I = \displaystyle\int_{0}^{1} \left(6x^{2} - 4x + 1\right)dx$ et $J = \displaystyle\int_{0}^{2} \dfrac{2x}{x^{2}+4}\,dx$. Donne la valeur exacte de $J$ sous la forme $\ln a$, où $a$ est un entier. *(1,5 point)*
3. Justifie que $h$ est positive sur $[0 ; 2]$, puis interprète graphiquement l'intégrale $J$. *(0,5 point)*`,
        solution: String.raw`**1.**

- On intègre terme à terme : $F(x) = 6 \times \dfrac{x^{3}}{3} - 4 \times \dfrac{x^{2}}{2} + x = 2x^{3} - 2x^{2} + x$.

- Une primitive de $e^{2x}$ est $\dfrac{1}{2}e^{2x}$, donc $G(x) = 4 \times \dfrac{1}{2}e^{2x} = 2e^{2x}$.

- On pose $u(x) = x^{2} + 4$. Alors $u'(x) = 2x$ et $u(x) > 0$ pour tout réel $x$. La fonction $h$ est de la forme $\dfrac{u'}{u}$, donc $H(x) = \ln\left(x^{2} + 4\right)$.

**2.** $I = \Big[2x^{3} - 2x^{2} + x\Big]_{0}^{1} = (2 - 2 + 1) - 0 = 1$.

$J = \Big[\ln\left(x^{2}+4\right)\Big]_{0}^{2} = \ln 8 - \ln 4 = \ln\left(\dfrac{8}{4}\right) = \ln 2$.

Donc $J = \ln 2 \approx 0{,}69$.

**3.** Sur $[0 ; 2]$, le numérateur $2x$ est positif ou nul et le dénominateur $x^{2} + 4$ est strictement positif. Donc $h(x) \geqslant 0$ sur $[0 ; 2]$.

Comme $h$ est continue et positive sur $[0 ; 2]$, l'intégrale $J$ est l'aire, en unités d'aire, du domaine compris entre la courbe de $h$, l'axe des abscisses et les droites d'équations $x = 0$ et $x = 2$. Cette aire vaut $\ln 2$, soit environ $0{,}69$ unité d'aire.`,
      },
      {
        title: "Exercice 4 · Équation différentielle : refroidissement",
        points: 3.5,
        rows: 16,
        statement: String.raw`Une pièce métallique sort d'un four à 220 °C. On la laisse refroidir dans un atelier dont la température est constante et égale à 20 °C. On note $\theta(t)$ la température de la pièce, en degrés Celsius, $t$ minutes après sa sortie du four. On admet que $\theta$ est solution de l'équation différentielle :

$$(E) : \quad y' = -0{,}05\,y + 1$$

1. Détermine la solution constante de $(E)$. *(0,5 point)*
2. Donne toutes les solutions de $(E)$. *(0,5 point)*
3. En utilisant la température initiale, montre que $\theta(t) = 200e^{-0{,}05t} + 20$. *(0,5 point)*
4. Calcule la température de la pièce au bout de 30 minutes, arrondie au dixième. *(0,5 point)*
5. Détermine la limite de $\theta$ en $+\infty$ et interprète le résultat. *(0,5 point)*
6. On peut manipuler la pièce sans danger quand sa température est inférieure ou égale à 50 °C. Au bout de combien de minutes est-ce possible ? Arrondis à la minute supérieure. *(1 point)*`,
        solution: String.raw`**1.** Une fonction constante $y = k$ a une dérivée nulle. Elle est solution de $(E)$ si $0 = -0{,}05k + 1$, soit $k = \dfrac{1}{0{,}05} = 20$.

La solution constante est $y = 20$.

**2.** $(E)$ est de la forme $y' = ay + b$ avec $a = -0{,}05$ et $b = 1$. Ses solutions sont les fonctions

$$y(t) = Ce^{-0{,}05t} + 20$$

où $C$ est une constante réelle.

**3.** À l'instant $t = 0$, la pièce est à 220 °C : $\theta(0) = 220$.

$\theta(0) = Ce^{0} + 20 = C + 20$, donc $C + 20 = 220$ et $C = 200$.

On a bien $\theta(t) = 200e^{-0{,}05t} + 20$.

**4.** $\theta(30) = 200e^{-0{,}05 \times 30} + 20 = 200e^{-1{,}5} + 20 \approx 200 \times 0{,}2231 + 20 \approx 64{,}6$.

Au bout de 30 minutes, la pièce est à environ $64{,}6$ °C.

**5.** Quand $t$ tend vers $+\infty$, $-0{,}05t$ tend vers $-\infty$, donc $e^{-0{,}05t}$ tend vers $0$. Par produit et somme, $\lim\limits_{t \to +\infty} \theta(t) = 20$.

Interprétation : à la longue, la température de la pièce se rapproche de 20 °C, la température de l'atelier.

**6.** On résout $\theta(t) \leqslant 50$ :

$$200e^{-0{,}05t} + 20 \leqslant 50 \iff 200e^{-0{,}05t} \leqslant 30 \iff e^{-0{,}05t} \leqslant 0{,}15$$

La fonction $\ln$ est strictement croissante, donc cela équivaut à $-0{,}05t \leqslant \ln 0{,}15$.

On divise par $-0{,}05$, qui est négatif : le sens de l'inégalité change.

$$t \geqslant \frac{\ln 0{,}15}{-0{,}05} \approx 37{,}9$$

On peut manipuler la pièce au bout d'environ 38 minutes.`,
      },
      {
        title: "Exercice 5 · Étude d'une fonction avec logarithme",
        points: 5,
        rows: 22,
        statement: String.raw`Soit $f$ la fonction définie sur $]0 ; +\infty[$ par :

$$f(x) = x^{2} - 8\ln x$$

On note $\mathcal{C}$ sa courbe représentative dans un repère.

1. Détermine la limite de $f$ en $0^{+}$. Que peut-on en déduire pour la courbe $\mathcal{C}$ ? *(0,5 point)*
2. En écrivant $f(x) = x^{2}\left(1 - \dfrac{8\ln x}{x^{2}}\right)$, détermine la limite de $f$ en $+\infty$. On rappelle que $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x} = 0$. *(0,5 point)*
3. Montre que, pour tout $x > 0$, $f'(x) = \dfrac{2(x - 2)(x + 2)}{x}$. *(1 point)*
4. Étudie le signe de $f'(x)$ et dresse le tableau de variations de $f$. Donne la valeur exacte du minimum, puis une valeur approchée au centième. *(1,5 point)*
5. Détermine l'équation de la tangente $T$ à la courbe $\mathcal{C}$ au point d'abscisse $1$. *(0,75 point)*
6. Calcule $f(1)$ et $f(3)$. Combien l'équation $f(x) = 0$ a-t-elle de solutions sur $]0 ; +\infty[$ ? Justifie avec le tableau de variations. *(0,75 point)*`,
        solution: String.raw`**1.** Quand $x$ tend vers $0^{+}$ : $x^{2}$ tend vers $0$ et $\ln x$ tend vers $-\infty$, donc $-8\ln x$ tend vers $+\infty$. Par somme :

$$\lim_{x \to 0^{+}} f(x) = +\infty$$

La droite d'équation $x = 0$ (l'axe des ordonnées) est asymptote verticale à la courbe $\mathcal{C}$.

**2.** Pour $x > 0$, $\dfrac{\ln x}{x^{2}} = \dfrac{\ln x}{x} \times \dfrac{1}{x}$. Les deux facteurs tendent vers $0$ en $+\infty$, donc $\dfrac{8\ln x}{x^{2}}$ tend vers $0$ et la parenthèse tend vers $1$.

Comme $x^{2}$ tend vers $+\infty$, par produit :

$$\lim_{x \to +\infty} f(x) = +\infty$$

**3.** $f$ est dérivable sur $]0 ; +\infty[$ et :

$$f'(x) = 2x - 8 \times \frac{1}{x} = \frac{2x^{2} - 8}{x} = \frac{2\left(x^{2} - 4\right)}{x} = \frac{2(x - 2)(x + 2)}{x}$$

**4.** Sur $]0 ; +\infty[$, on a $x > 0$ et $x + 2 > 0$. Donc $f'(x)$ a le signe de $x - 2$ : négatif sur $]0 ; 2[$, nul en $2$, positif sur $]2 ; +\infty[$.

$f$ est donc strictement décroissante sur $]0 ; 2]$ et strictement croissante sur $[2 ; +\infty[$.

Minimum : $f(2) = 4 - 8\ln 2 \approx -1{,}55$.

| $x$ | $0$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | $+\infty$ | décroît | $4 - 8\ln 2$ | croît | $+\infty$ |

**5.** $f(1) = 1 - 8\ln 1 = 1$ et $f'(1) = \dfrac{2 \times (-1) \times 3}{1} = -6$.

$T$ a pour équation $y = f'(1)(x - 1) + f(1) = -6(x - 1) + 1$, soit :

$$y = -6x + 7$$

**6.** $f(1) = 1 > 0$ et $f(3) = 9 - 8\ln 3 \approx 0{,}21 > 0$. Le minimum $f(2) \approx -1{,}55$ est strictement négatif.

- Sur $]0 ; 2]$, $f$ est continue et strictement décroissante, de $+\infty$ à $f(2) < 0$ : elle s'annule une fois et une seule. Comme $f(1) > 0$ et $f(2) < 0$, cette solution est entre $1$ et $2$.
- Sur $[2 ; +\infty[$, $f$ est continue et strictement croissante, de $f(2) < 0$ à $+\infty$ : elle s'annule une fois et une seule. Comme $f(2) < 0$ et $f(3) > 0$, cette solution est entre $2$ et $3$.

L'équation $f(x) = 0$ a donc exactement deux solutions sur $]0 ; +\infty[$.`,
      },
    ],
  },
];
