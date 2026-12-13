// Mathématiques · Niveau 1 · Les bases (module « Mathématiques niveau 1 » du livret Programme, Université d'Artois)
const PART = "Niveau 1 · Les bases";
const MT = "https://www.maths-et-tiques.fr/telech/";
const XY2 = "https://xymaths.fr/Lycee/2nde/Cours-2nde/";

export default [
  // ---------------------------------------------------------------------------
  // 1. Priorités, relatifs, fractions
  // ---------------------------------------------------------------------------
  {
    id: "priorites-fractions",
    part: PART,
    title: "Priorités, nombres relatifs et fractions",
    summary: "Calculer sans erreur une expression avec des parenthèses, des nombres négatifs et des fractions.",
    minutes: 30,
    objectives: [
      "Appliquer les priorités opératoires dans un calcul à plusieurs opérations",
      "Additionner, soustraire, multiplier et diviser des nombres relatifs",
      "Simplifier une fraction jusqu'à sa forme irréductible",
      "Additionner, soustraire, multiplier et diviser des fractions",
    ],
    lesson: String.raw`## 1. Les priorités opératoires

Dans un calcul, on ne lit pas toujours de gauche à droite. On respecte cet ordre :

1. les calculs **entre parenthèses** (en commençant par les plus intérieures) ;
2. les **puissances** (carrés, cubes...) ;
3. les **multiplications et divisions**, de gauche à droite ;
4. les **additions et soustractions**, de gauche à droite.

### Exemple résolu 1

Calcule $A = 5 + 3 \times (8 - 2)^2 \div 4$.

- Parenthèse : $8 - 2 = 6$, donc $A = 5 + 3 \times 6^2 \div 4$.
- Puissance : $6^2 = 36$, donc $A = 5 + 3 \times 36 \div 4$.
- Multiplication et division, de gauche à droite : $3 \times 36 = 108$, puis $108 \div 4 = 27$.
- Addition : $A = 5 + 27 = 32$.

Conseil : recopie toute l'expression à chaque étape et ne fais qu'une seule chose à la fois.

## 2. Les nombres relatifs

Un nombre relatif est un nombre positif ou négatif : $-7$ ; $3$ ; $-2{,}5$ ; $0$.

### Additionner et soustraire

- **Même signe** : on garde le signe et on additionne les distances à zéro. Exemple : $-5 + (-8) = -13$.
- **Signes contraires** : on prend le signe de celui qui est le plus loin de zéro et on soustrait les distances. Exemple : $-7 + 3 = -4$.
- **Soustraire, c'est ajouter l'opposé** : $4 - (-6) = 4 + 6 = 10$ et $-5 - 8 = -5 + (-8) = -13$.

### Multiplier et diviser : la règle des signes

| Signes des deux nombres | Signe du résultat | Exemple |
|---|---|---|
| $+$ et $+$ | $+$ | $3 \times 5 = 15$ |
| $-$ et $-$ | $+$ | $(-3) \times (-5) = 15$ |
| $+$ et $-$ | $-$ | $3 \times (-5) = -15$ |
| $-$ et $+$ | $-$ | $(-12) \div 4 = -3$ |

Attention aux carrés : $(-3)^2 = (-3) \times (-3) = 9$, mais $-3^2 = -(3 \times 3) = -9$. Sans parenthèses, le signe moins n'est pas au carré.

## 3. Les fractions

Dans la fraction $\dfrac{a}{b}$, $a$ est le **numérateur** et $b$ le **dénominateur** ($b \neq 0$). Une fraction est une division : $\dfrac{3}{4} = 3 \div 4 = 0{,}75$.

### Fractions égales et simplification

On ne change pas une fraction quand on multiplie ou divise le numérateur **et** le dénominateur par un même nombre non nul :

$$\dfrac{a}{b} = \dfrac{a \times k}{b \times k}$$

**Simplifier** une fraction, c'est diviser le haut et le bas par un diviseur commun. Quand il n'y en a plus (à part 1), la fraction est **irréductible**.

Exemple : $\dfrac{84}{126} = \dfrac{42}{63} = \dfrac{14}{21} = \dfrac{2}{3}$ (on a divisé par 2, puis par 3, puis par 7).

### Additionner et soustraire

Il faut d'abord le **même dénominateur**. Ensuite on additionne (ou soustrait) seulement les numérateurs.

$$\dfrac{5}{6} + \dfrac{3}{4} = \dfrac{10}{12} + \dfrac{9}{12} = \dfrac{19}{12}$$

Ici 12 est un multiple commun à 6 et à 4.

Comment trouver un dénominateur commun ? Récite la table du plus grand dénominateur (6, 12, 18...) et arrête-toi au premier nombre qui est aussi dans la table de l'autre. Le produit des deux dénominateurs ($6 \times 4 = 24$) marche toujours, mais il donne des nombres plus grands et il faudra simplifier à la fin.

Pour une soustraction, la méthode est la même : $\dfrac{5}{6} - \dfrac{3}{4} = \dfrac{10}{12} - \dfrac{9}{12} = \dfrac{1}{12}$.

Une fraction peut être négative. Le signe moins se place où l'on veut : $\dfrac{-3}{4} = \dfrac{3}{-4} = -\dfrac{3}{4}$. On l'écrit de préférence devant la fraction.

### Multiplier

On multiplie les numérateurs entre eux et les dénominateurs entre eux. Pense à simplifier avant de calculer :

$$\dfrac{4}{15} \times \dfrac{25}{8} = \dfrac{4 \times 25}{15 \times 8} = \dfrac{4 \times 5 \times 5}{3 \times 5 \times 2 \times 4} = \dfrac{5}{6}$$

### Diviser

Diviser par une fraction, c'est **multiplier par son inverse**. L'inverse de $\dfrac{c}{d}$ est $\dfrac{d}{c}$.

$$\dfrac{2}{3} \div \dfrac{4}{9} = \dfrac{2}{3} \times \dfrac{9}{4} = \dfrac{18}{12} = \dfrac{3}{2}$$

### Résumé

| Opération | Méthode |
|---|---|
| $\dfrac{a}{b} + \dfrac{c}{b}$ | $\dfrac{a + c}{b}$ (même dénominateur obligatoire) |
| $\dfrac{a}{b} \times \dfrac{c}{d}$ | $\dfrac{a \times c}{b \times d}$ |
| $\dfrac{a}{b} \div \dfrac{c}{d}$ | $\dfrac{a}{b} \times \dfrac{d}{c}$ |
| Un entier $n$ | s'écrit $\dfrac{n}{1}$ |

## 4. Tout ensemble

Les priorités s'appliquent aussi aux fractions.

### Exemple résolu 2

Calcule $B = \dfrac{2}{3} - \dfrac{5}{3} \times \dfrac{1}{4}$.

- La multiplication est prioritaire : $\dfrac{5}{3} \times \dfrac{1}{4} = \dfrac{5}{12}$.
- Même dénominateur : $\dfrac{2}{3} = \dfrac{8}{12}$.
- Soustraction : $B = \dfrac{8}{12} - \dfrac{5}{12} = \dfrac{3}{12} = \dfrac{1}{4}$.

### Exemple résolu 3

Calcule $C = \left(\dfrac{3}{4} - \dfrac{1}{3}\right) \div \dfrac{5}{6}$.

- Parenthèse d'abord : $\dfrac{3}{4} - \dfrac{1}{3} = \dfrac{9}{12} - \dfrac{4}{12} = \dfrac{5}{12}$.
- Division : $C = \dfrac{5}{12} \times \dfrac{6}{5} = \dfrac{30}{60} = \dfrac{1}{2}$.

## Méthode à retenir

1. Repère les parenthèses et les opérations prioritaires.
2. Fais un seul calcul par ligne.
3. Pour une somme de fractions, cherche un dénominateur commun.
4. Simplifie toujours le résultat final.`,
    keyPoints: [
      "Ordre des calculs : parenthèses, puissances, multiplications et divisions, puis additions et soustractions.",
      "Soustraire un nombre, c'est ajouter son opposé.",
      "Le produit ou le quotient de deux nombres de même signe est positif, de signes contraires il est négatif.",
      "On n'additionne des fractions qu'après les avoir mises au même dénominateur.",
      "Diviser par une fraction, c'est multiplier par son inverse.",
      "Un résultat en fraction se donne sous forme irréductible.",
    ],
    pitfalls: [
      String.raw`Additionner les numérateurs et les dénominateurs : $\dfrac{1}{2} + \dfrac{1}{3}$ ne vaut pas $\dfrac{2}{5}$ mais $\dfrac{5}{6}$.`,
      String.raw`Confondre $-3^2 = -9$ et $(-3)^2 = 9$.`,
      String.raw`Calculer de gauche à droite sans regarder les priorités : $3 + 4 \times 5$ vaut $23$, pas $35$.`,
      "Appliquer la règle des signes du produit à une addition : (-7) + 3 ne donne pas un résultat positif.",
    ],
    sources: [
      { label: "Calcul numérique et algébrique (cours de Seconde)", site: "xymaths.fr", url: XY2 + "Cours-2nde-Calcul-numerique-et-algebrique.php" },
      { label: "Cours et vidéos de Seconde (index)", site: "maths-et-tiques.fr", url: "https://www.maths-et-tiques.fr/index.php/cours-maths/niveau-seconde" },
      { label: "Test de positionnement DAEU B, avec corrigé", site: "cned.fr", url: "https://www.cned.fr/sites/cned.fr/files/2022-08/test-daeu-b-maths2.pdf" },
    ],
    quiz: [
      {
        q: String.raw`Combien vaut $3 + 4 \times 5$ ?`,
        choices: ["35", "23", "27", "60"],
        answer: 1,
        explain: String.raw`La multiplication est prioritaire : $4 \times 5 = 20$, puis $3 + 20 = 23$.`,
      },
      {
        q: String.raw`Combien vaut $-8 + 5$ ?`,
        choices: [String.raw`$-13$`, String.raw`$3$`, String.raw`$-3$`, String.raw`$13$`],
        answer: 2,
        explain: String.raw`Les signes sont contraires : on garde le signe de $-8$ (le plus loin de zéro) et on calcule $8 - 5 = 3$. Résultat : $-3$.`,
      },
      {
        q: String.raw`Combien vaut $(-4) \times (-6) \div (-3)$ ?`,
        choices: [String.raw`$-8$`, String.raw`$8$`, String.raw`$-72$`, String.raw`$-2$`],
        answer: 0,
        explain: String.raw`$(-4) \times (-6) = 24$ (deux négatifs donnent un positif), puis $24 \div (-3) = -8$.`,
      },
      {
        q: String.raw`Combien vaut $-5^2$ ?`,
        choices: [String.raw`$25$`, String.raw`$-10$`, String.raw`$10$`, String.raw`$-25$`],
        answer: 3,
        explain: String.raw`Sans parenthèses, seul le 5 est au carré : $-5^2 = -(5 \times 5) = -25$. C'est $(-5)^2$ qui vaut $25$.`,
      },
      {
        q: String.raw`Combien vaut $\dfrac{2}{3} + \dfrac{1}{4}$ ?`,
        choices: [String.raw`$\dfrac{3}{7}$`, String.raw`$\dfrac{11}{12}$`, String.raw`$\dfrac{3}{12}$`, String.raw`$\dfrac{2}{12}$`],
        answer: 1,
        explain: String.raw`On met au même dénominateur 12 : $\dfrac{8}{12} + \dfrac{3}{12} = \dfrac{11}{12}$.`,
      },
      {
        q: String.raw`Quelle est la forme irréductible de $\dfrac{45}{60}$ ?`,
        choices: [String.raw`$\dfrac{9}{12}$`, String.raw`$\dfrac{15}{20}$`, String.raw`$\dfrac{3}{4}$`, String.raw`$\dfrac{4}{5}$`],
        answer: 2,
        explain: String.raw`On divise le numérateur et le dénominateur par 15 : $\dfrac{45}{60} = \dfrac{3}{4}$. Les fractions $\dfrac{9}{12}$ et $\dfrac{15}{20}$ sont égales mais encore simplifiables.`,
      },
      {
        type: "input",
        q: String.raw`Calcule $20 - 3 \times (7 - 5)^2$.`,
        answer: 8,
        tolerance: 0,
        explain: String.raw`Parenthèse : $7 - 5 = 2$. Puissance : $2^2 = 4$. Multiplication : $3 \times 4 = 12$. Enfin $20 - 12 = 8$.`,
      },
      {
        q: String.raw`Combien vaut $\dfrac{3}{5} \div \dfrac{9}{10} - \dfrac{1}{6}$ ?`,
        choices: [String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{28}{75}$`, String.raw`$\dfrac{4}{3}$`, String.raw`$\dfrac{5}{6}$`],
        answer: 0,
        explain: String.raw`La division d'abord : $\dfrac{3}{5} \times \dfrac{10}{9} = \dfrac{30}{45} = \dfrac{2}{3}$. Puis $\dfrac{2}{3} - \dfrac{1}{6} = \dfrac{4}{6} - \dfrac{1}{6} = \dfrac{3}{6} = \dfrac{1}{2}$.`,
      },
    ],
    flashcards: [
      { q: "Dans quel ordre effectue-t-on les opérations ?", a: "Parenthèses, puis puissances, puis multiplications et divisions (de gauche à droite), puis additions et soustractions (de gauche à droite)." },
      { q: "Quelle est la règle des signes pour un produit ou un quotient ?", a: "Même signe : résultat positif. Signes contraires : résultat négatif." },
      { q: "Comment additionner deux fractions ?", a: "On les met au même dénominateur, puis on additionne les numérateurs en gardant le dénominateur commun." },
      { q: "Comment diviser par une fraction ?", a: String.raw`On multiplie par son inverse : $\dfrac{a}{b} \div \dfrac{c}{d} = \dfrac{a}{b} \times \dfrac{d}{c}$.` },
      { q: String.raw`Quelle différence entre $-3^2$ et $(-3)^2$ ?`, a: String.raw`$-3^2 = -9$ (seul 3 est au carré) et $(-3)^2 = 9$ (le nombre $-3$ est au carré).` },
      { q: "Que signifie « fraction irréductible » ?", a: "Le numérateur et le dénominateur n'ont plus aucun diviseur commun autre que 1 : on ne peut plus simplifier." },
    ],
    exercises: [
      {
        title: "Calculs avec priorités et fractions",
        statement: String.raw`Calcule chaque expression en détaillant les étapes. Donne les résultats sous forme d'un entier ou d'une fraction irréductible.

1. $A = \dfrac{7}{4} - \dfrac{3}{4} \times \dfrac{5}{9}$
2. $B = \left(\dfrac{2}{3} - \dfrac{1}{2}\right) \div \left(1 + \dfrac{1}{4}\right)$
3. $C = 5 - 3 \times (2 - 6)^2 \div 8$`,
        solution: String.raw`**1.** La multiplication est prioritaire.

$\dfrac{3}{4} \times \dfrac{5}{9} = \dfrac{15}{36} = \dfrac{5}{12}$

$A = \dfrac{7}{4} - \dfrac{5}{12} = \dfrac{21}{12} - \dfrac{5}{12} = \dfrac{16}{12} = \dfrac{4}{3}$

**2.** On calcule d'abord chaque parenthèse.

$\dfrac{2}{3} - \dfrac{1}{2} = \dfrac{4}{6} - \dfrac{3}{6} = \dfrac{1}{6}$ et $1 + \dfrac{1}{4} = \dfrac{4}{4} + \dfrac{1}{4} = \dfrac{5}{4}$

$B = \dfrac{1}{6} \div \dfrac{5}{4} = \dfrac{1}{6} \times \dfrac{4}{5} = \dfrac{4}{30} = \dfrac{2}{15}$

**3.** Parenthèse, puis puissance, puis multiplication et division, puis soustraction.

$C = 5 - 3 \times (-4)^2 \div 8 = 5 - 3 \times 16 \div 8 = 5 - 48 \div 8 = 5 - 6 = -1$

**Conclusion :** $A = \dfrac{4}{3}$, $B = \dfrac{2}{15}$ et $C = -1$.`,
      },
      {
        title: "Budget et fractions",
        statement: String.raw`Chaque mois, Karim consacre $\dfrac{1}{3}$ de son salaire au loyer, $\dfrac{1}{4}$ à l'alimentation et $\dfrac{1}{6}$ aux transports.

1. Quelle fraction de son salaire est dépensée pour ces trois postes ?
2. Quelle fraction du salaire lui reste-t-il ?
3. Son salaire est de 1 500 €. Quelle somme lui reste-t-il ?
4. Il épargne les $\dfrac{2}{5}$ de ce reste. Quelle fraction du salaire cela représente-t-il ? Quelle somme épargne-t-il ?`,
        solution: String.raw`**1.** On additionne les trois fractions avec le dénominateur commun 12 :

$\dfrac{1}{3} + \dfrac{1}{4} + \dfrac{1}{6} = \dfrac{4}{12} + \dfrac{3}{12} + \dfrac{2}{12} = \dfrac{9}{12} = \dfrac{3}{4}$

Karim dépense les $\dfrac{3}{4}$ de son salaire pour ces trois postes.

**2.** Le salaire entier correspond à $1 = \dfrac{4}{4}$. Il reste $\dfrac{4}{4} - \dfrac{3}{4} = \dfrac{1}{4}$ du salaire.

**3.** $\dfrac{1}{4} \times 1\,500 = 375$. Il lui reste 375 €.

**4.** Prendre une fraction d'une fraction, c'est multiplier : $\dfrac{2}{5} \times \dfrac{1}{4} = \dfrac{2}{20} = \dfrac{1}{10}$.

L'épargne représente $\dfrac{1}{10}$ du salaire, soit $1\,500 \div 10 = 150$ €.

Vérification : $\dfrac{2}{5} \times 375 = 150$. Le résultat est cohérent.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 2. Puissances et racines carrées
  // ---------------------------------------------------------------------------
  {
    id: "puissances-racines",
    part: PART,
    title: "Puissances et racines carrées",
    summary: "Calculer avec des puissances, écrire un nombre en notation scientifique et simplifier une racine carrée.",
    minutes: 30,
    objectives: [
      "Utiliser les règles de calcul sur les puissances, y compris les exposants négatifs",
      "Calculer avec les puissances de 10",
      "Écrire un nombre en écriture scientifique",
      "Appliquer les règles de calcul sur les racines carrées et simplifier une racine",
    ],
    lesson: String.raw`## 1. Les puissances

### Définition

Pour un nombre $a$ et un entier $n \geq 1$ :

$$a^n = \underbrace{a \times a \times \dots \times a}_{n \text{ facteurs}}$$

Le nombre $n$ est l'**exposant**. Exemple : $2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$.

Deux conventions à connaître, pour $a \neq 0$ :

- $a^0 = 1$ et $a^1 = a$ ;
- $a^{-n} = \dfrac{1}{a^n}$ : un exposant négatif désigne un **inverse**, pas un nombre négatif.

Exemple : $2^{-3} = \dfrac{1}{2^3} = \dfrac{1}{8} = 0{,}125$.

D'où viennent ces conventions ? Regarde la suite $2^3 = 8$ ; $2^2 = 4$ ; $2^1 = 2$. Chaque fois que l'exposant baisse de 1, le résultat est divisé par 2. En continuant, on obtient naturellement $2^0 = 1$, puis $2^{-1} = \dfrac{1}{2}$, puis $2^{-2} = \dfrac{1}{4}$.

Attention aussi au signe : $(-2)^4 = 16$ car il y a un nombre pair de facteurs négatifs, mais $(-2)^3 = -8$ car il y en a un nombre impair.

### Règles de calcul

| Règle | Exemple |
|---|---|
| $a^m \times a^n = a^{m+n}$ | $2^5 \times 2^{-3} = 2^2 = 4$ |
| $\dfrac{a^m}{a^n} = a^{m-n}$ | $\dfrac{5^7}{5^4} = 5^3 = 125$ |
| $(a^m)^n = a^{m \times n}$ | $(3^2)^3 = 3^6 = 729$ |
| $(a \times b)^n = a^n \times b^n$ | $(2x)^3 = 8x^3$ |
| $\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$ | $\left(\dfrac{2}{3}\right)^2 = \dfrac{4}{9}$ |

Ces règles ne concernent que les produits et les quotients. Il n'existe **aucune règle** pour une somme : $2^3 + 2^2 = 8 + 4 = 12$, ce n'est pas $2^5$.

## 2. Les puissances de 10

- $10^n$ s'écrit avec un 1 suivi de $n$ zéros : $10^3 = 1\,000$ ; $10^6 = 1\,000\,000$.
- $10^{-n}$ s'écrit avec $n$ chiffres après la virgule, le dernier étant 1 : $10^{-1} = 0{,}1$ ; $10^{-3} = 0{,}001$.

Multiplier par $10^n$ décale la virgule de $n$ rangs vers la droite. Multiplier par $10^{-n}$ la décale de $n$ rangs vers la gauche.

Exemples : $3{,}47 \times 10^2 = 347$ et $52 \times 10^{-3} = 0{,}052$.

### Écriture scientifique

L'écriture scientifique d'un nombre positif est la forme

$$a \times 10^n \quad \text{avec } 1 \leq a < 10 \text{ et } n \text{ entier relatif.}$$

Le nombre $a$ a donc **un seul chiffre non nul avant la virgule**.

- $45\,300 = 4{,}53 \times 10^4$ (la virgule a reculé de 4 rangs) ;
- $0{,}000\,72 = 7{,}2 \times 10^{-4}$ (la virgule a avancé de 4 rangs).

Un nombre plus grand que 10 a un exposant positif, un nombre plus petit que 1 a un exposant négatif. Cette écriture sert à manipuler les très grands et les très petits nombres des sciences, et à les comparer d'un coup d'oeil : on regarde d'abord l'exposant. Par exemple $3 \times 10^8$ est bien plus grand que $9 \times 10^5$, car $10^8$ est mille fois plus grand que $10^5$.

### Exemple résolu 1

Donne l'écriture scientifique de $A = \dfrac{3 \times 10^5 \times 4 \times 10^{-2}}{6 \times 10^{-4}}$.

- On regroupe les nombres d'un côté et les puissances de 10 de l'autre :
$A = \dfrac{3 \times 4}{6} \times \dfrac{10^5 \times 10^{-2}}{10^{-4}}$.
- Nombres : $\dfrac{12}{6} = 2$.
- Puissances : $10^{5 + (-2)} = 10^3$, puis $\dfrac{10^3}{10^{-4}} = 10^{3 - (-4)} = 10^7$.
- Résultat : $A = 2 \times 10^7$. C'est bien une écriture scientifique car $1 \leq 2 < 10$.

## 3. La racine carrée

### Définition

Pour un nombre $a \geq 0$, la racine carrée de $a$, notée $\sqrt{a}$, est le nombre **positif** dont le carré vaut $a$.

Exemples : $\sqrt{49} = 7$ car $7^2 = 49$ ; $\sqrt{0} = 0$ ; $\sqrt{2} \approx 1{,}414$.

La racine carrée d'un nombre strictement négatif n'existe pas.

Les carrés parfaits à connaître : 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.

### Règles de calcul

Pour $a \geq 0$ et $b > 0$ :

| Règle | Exemple |
|---|---|
| $(\sqrt{a})^2 = a$ et $\sqrt{a^2} = a$ | $(\sqrt{7})^2 = 7$ |
| $\sqrt{a \times b} = \sqrt{a} \times \sqrt{b}$ | $\sqrt{2} \times \sqrt{18} = \sqrt{36} = 6$ |
| $\sqrt{\dfrac{a}{b}} = \dfrac{\sqrt{a}}{\sqrt{b}}$ | $\sqrt{\dfrac{9}{25}} = \dfrac{3}{5}$ |

Comme pour les puissances, **rien pour la somme** : $\sqrt{9 + 16} = \sqrt{25} = 5$, alors que $\sqrt{9} + \sqrt{16} = 3 + 4 = 7$.

### Simplifier une racine carrée

Simplifier $\sqrt{n}$, c'est l'écrire sous la forme $a\sqrt{b}$ avec $b$ entier le plus petit possible.

**Méthode :**

1. Écris le nombre sous la racine comme un produit dont un facteur est le plus grand carré parfait possible.
2. Sépare les deux racines avec la règle du produit.
3. Calcule la racine du carré parfait.

Exemple : $\sqrt{72} = \sqrt{36 \times 2} = \sqrt{36} \times \sqrt{2} = 6\sqrt{2}$.

On peut ensuite additionner des racines **identiques**, comme on additionne des $x$ : $5\sqrt{2} + 3\sqrt{2} = 8\sqrt{2}$.

### Exemple résolu 2

Écris $B = 3\sqrt{12} - \sqrt{75} + 2\sqrt{27}$ sous la forme $a\sqrt{3}$.

- $\sqrt{12} = \sqrt{4 \times 3} = 2\sqrt{3}$, donc $3\sqrt{12} = 6\sqrt{3}$.
- $\sqrt{75} = \sqrt{25 \times 3} = 5\sqrt{3}$.
- $\sqrt{27} = \sqrt{9 \times 3} = 3\sqrt{3}$, donc $2\sqrt{27} = 6\sqrt{3}$.
- $B = 6\sqrt{3} - 5\sqrt{3} + 6\sqrt{3} = 7\sqrt{3}$.`,
    keyPoints: [
      String.raw`$a^m \times a^n = a^{m+n}$, $\dfrac{a^m}{a^n} = a^{m-n}$ et $(a^m)^n = a^{mn}$.`,
      String.raw`$a^0 = 1$ et $a^{-n} = \dfrac{1}{a^n}$ : un exposant négatif donne un inverse.`,
      String.raw`Écriture scientifique : $a \times 10^n$ avec $1 \leq a < 10$.`,
      String.raw`$\sqrt{a}$ est le nombre positif dont le carré est $a$ ; elle n'existe que pour $a \geq 0$.`,
      String.raw`$\sqrt{ab} = \sqrt{a} \times \sqrt{b}$ : on s'en sert pour simplifier, par exemple $\sqrt{72} = 6\sqrt{2}$.`,
    ],
    pitfalls: [
      String.raw`Croire qu'un exposant négatif donne un nombre négatif : $10^{-2} = 0{,}01$, pas $-100$.`,
      String.raw`Inventer une règle pour les sommes : $\sqrt{a + b} \neq \sqrt{a} + \sqrt{b}$ et $a^m + a^n \neq a^{m+n}$.`,
      String.raw`Confondre $2^3$ et $2 \times 3$ : $2^3 = 8$.`,
      String.raw`Oublier la condition $1 \leq a < 10$ : $56 \times 10^{-5}$ n'est pas une écriture scientifique.`,
    ],
    sources: [
      { label: "Puissances et racines carrées (cours PDF)", site: "maths-et-tiques.fr", url: MT + "19RacPuissM.pdf" },
      { label: "Calcul numérique et algébrique (cours de Seconde)", site: "xymaths.fr", url: XY2 + "Cours-2nde-Calcul-numerique-et-algebrique.php" },
      { label: "Vidéos et exercices de Seconde", site: "jaicompris.com", url: "https://www.jaicompris.com/lycee/math/seconde-math.php" },
    ],
    quiz: [
      {
        q: String.raw`Combien vaut $2^3$ ?`,
        choices: ["6", "8", "9", "5"],
        answer: 1,
        explain: String.raw`$2^3 = 2 \times 2 \times 2 = 8$. Ce n'est pas $2 \times 3$.`,
      },
      {
        q: String.raw`Combien vaut $10^{-3}$ ?`,
        choices: [String.raw`$0{,}000\,1$`, String.raw`$-1\,000$`, String.raw`$0{,}001$`, String.raw`$-30$`],
        answer: 2,
        explain: String.raw`$10^{-3} = \dfrac{1}{10^3} = \dfrac{1}{1\,000} = 0{,}001$. Un exposant négatif donne un inverse, pas un nombre négatif.`,
      },
      {
        q: String.raw`$3^4 \times 3^2$ est égal à :`,
        choices: [String.raw`$3^6$`, String.raw`$3^8$`, String.raw`$9^6$`, String.raw`$9^8$`],
        answer: 0,
        explain: String.raw`On garde la base et on additionne les exposants : $3^{4+2} = 3^6$.`,
      },
      {
        q: String.raw`$(5^3)^2$ est égal à :`,
        choices: [String.raw`$5^5$`, String.raw`$5^9$`, String.raw`$25^6$`, String.raw`$5^6$`],
        answer: 3,
        explain: String.raw`Pour une puissance de puissance, on multiplie les exposants : $5^{3 \times 2} = 5^6$.`,
      },
      {
        q: String.raw`Quelle est l'écriture scientifique de $0{,}000\,56$ ?`,
        choices: [String.raw`$56 \times 10^{-5}$`, String.raw`$5{,}6 \times 10^{-4}$`, String.raw`$5{,}6 \times 10^{4}$`, String.raw`$5{,}6 \times 10^{-3}$`],
        answer: 1,
        explain: String.raw`On place la virgule après le premier chiffre non nul : $5{,}6$. Elle a été décalée de 4 rangs et le nombre est plus petit que 1, donc l'exposant est $-4$.`,
      },
      {
        q: String.raw`Quelle est la forme simplifiée de $\sqrt{48}$ ?`,
        choices: [String.raw`$16\sqrt{3}$`, String.raw`$8\sqrt{6}$`, String.raw`$4\sqrt{3}$`, String.raw`$24$`],
        answer: 2,
        explain: String.raw`$48 = 16 \times 3$ et 16 est un carré parfait : $\sqrt{48} = \sqrt{16} \times \sqrt{3} = 4\sqrt{3}$.`,
      },
      {
        type: "input",
        q: String.raw`Calcule $\sqrt{9 + 16}$.`,
        answer: 5,
        tolerance: 0,
        explain: String.raw`On calcule d'abord la somme sous la racine : $\sqrt{25} = 5$. Attention, ce n'est pas $\sqrt{9} + \sqrt{16} = 7$.`,
      },
      {
        q: String.raw`Quelle est l'écriture scientifique de $\dfrac{6 \times 10^7 \times 2 \times 10^{-3}}{4 \times 10^2}$ ?`,
        choices: [String.raw`$3 \times 10^6$`, String.raw`$48 \times 10^6$`, String.raw`$3 \times 10^8$`, String.raw`$3 \times 10^2$`],
        answer: 3,
        explain: String.raw`Nombres : $\dfrac{6 \times 2}{4} = 3$. Puissances : $10^{7-3} = 10^4$, puis $\dfrac{10^4}{10^2} = 10^2$. Résultat : $3 \times 10^2$.`,
      },
    ],
    flashcards: [
      { q: String.raw`À quoi est égal $a^m \times a^n$ ?`, a: String.raw`$a^{m+n}$ : on garde la base et on additionne les exposants.` },
      { q: String.raw`Que vaut $a^{-n}$ (avec $a \neq 0$) ?`, a: String.raw`$a^{-n} = \dfrac{1}{a^n}$. Par exemple $10^{-2} = 0{,}01$.` },
      { q: "Qu'est-ce que l'écriture scientifique d'un nombre ?", a: String.raw`La forme $a \times 10^n$ avec $1 \leq a < 10$ et $n$ entier relatif. Exemple : $45\,300 = 4{,}53 \times 10^4$.` },
      { q: String.raw`À quoi est égal $\sqrt{a \times b}$ ?`, a: String.raw`$\sqrt{a} \times \sqrt{b}$ (pour $a$ et $b$ positifs). Aucune règle de ce type pour une somme.` },
      { q: String.raw`Comment simplifier $\sqrt{50}$ ?`, a: String.raw`On fait apparaître un carré parfait : $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}$.` },
      { q: String.raw`Que valent $a^0$ et $(\sqrt{a})^2$ ?`, a: String.raw`$a^0 = 1$ (pour $a \neq 0$) et $(\sqrt{a})^2 = a$ (pour $a \geq 0$).` },
    ],
    exercises: [
      {
        title: "Puissances et écriture scientifique",
        statement: String.raw`1. Écris $A = \dfrac{3^4 \times 3^{-6}}{3^{-5}}$ sous la forme d'une seule puissance de 3, puis donne sa valeur.
2. Donne l'écriture scientifique de $B = \dfrac{15 \times 10^{-3} \times 8 \times 10^9}{6 \times 10^2}$.
3. La lumière parcourt environ $3 \times 10^5$ km par seconde. La distance entre la Terre et le Soleil est d'environ $1{,}5 \times 10^8$ km. Combien de temps la lumière du Soleil met-elle pour nous parvenir ? Donne le résultat en secondes, puis en minutes et secondes.`,
        solution: String.raw`**1.** Au numérateur : $3^4 \times 3^{-6} = 3^{4 + (-6)} = 3^{-2}$.

Puis $A = \dfrac{3^{-2}}{3^{-5}} = 3^{-2 - (-5)} = 3^{3}$.

Donc $A = 3^3 = 27$.

**2.** On sépare les nombres et les puissances de 10 :

$B = \dfrac{15 \times 8}{6} \times \dfrac{10^{-3} \times 10^9}{10^2} = \dfrac{120}{6} \times \dfrac{10^6}{10^2} = 20 \times 10^4$

$20$ n'est pas compris entre 1 et 10 : on écrit $20 = 2 \times 10^1$.

$B = 2 \times 10^1 \times 10^4 = 2 \times 10^5$

**3.** Temps = distance $\div$ vitesse :

$t = \dfrac{1{,}5 \times 10^8}{3 \times 10^5} = \dfrac{1{,}5}{3} \times 10^{8-5} = 0{,}5 \times 10^3 = 500$

La lumière met environ 500 secondes. Comme $500 = 8 \times 60 + 20$, cela fait 8 minutes et 20 secondes.`,
      },
      {
        title: "Racines carrées et rectangle",
        statement: String.raw`1. Écris $C = 2\sqrt{45} - 3\sqrt{20} + \sqrt{5}$ sous la forme $a\sqrt{5}$.
2. Calcule $D = (2\sqrt{3})^2$ et $E = \sqrt{2} \times \sqrt{18}$.
3. Un rectangle a pour longueur $\sqrt{50}$ cm et pour largeur $\sqrt{8}$ cm.
   a. Montre que son aire est un nombre entier.
   b. Écris son périmètre sous la forme $a\sqrt{2}$, puis donne une valeur approchée au dixième.`,
        solution: String.raw`**1.** On simplifie chaque racine :

$\sqrt{45} = \sqrt{9 \times 5} = 3\sqrt{5}$ et $\sqrt{20} = \sqrt{4 \times 5} = 2\sqrt{5}$

$C = 2 \times 3\sqrt{5} - 3 \times 2\sqrt{5} + \sqrt{5} = 6\sqrt{5} - 6\sqrt{5} + \sqrt{5} = \sqrt{5}$

Donc $C = 1\sqrt{5} = \sqrt{5}$.

**2.** $D = (2\sqrt{3})^2 = 2^2 \times (\sqrt{3})^2 = 4 \times 3 = 12$

$E = \sqrt{2} \times \sqrt{18} = \sqrt{2 \times 18} = \sqrt{36} = 6$

**3. a.** Aire = longueur $\times$ largeur $= \sqrt{50} \times \sqrt{8} = \sqrt{400} = 20$.

L'aire du rectangle est 20 cm², c'est bien un nombre entier.

**b.** $\sqrt{50} = \sqrt{25 \times 2} = 5\sqrt{2}$ et $\sqrt{8} = \sqrt{4 \times 2} = 2\sqrt{2}$.

Périmètre $= 2 \times (5\sqrt{2} + 2\sqrt{2}) = 2 \times 7\sqrt{2} = 14\sqrt{2}$

Avec $\sqrt{2} \approx 1{,}414$, on obtient $14\sqrt{2} \approx 19{,}8$. Le périmètre mesure environ 19,8 cm.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 3. Développer et factoriser
  // ---------------------------------------------------------------------------
  {
    id: "developper-factoriser",
    part: PART,
    title: "Développer et factoriser",
    summary: "Transformer une expression littérale : passer d'un produit à une somme (développer) et d'une somme à un produit (factoriser).",
    minutes: 35,
    objectives: [
      "Réduire une expression littérale",
      "Développer avec la distributivité simple et la double distributivité",
      "Connaître et utiliser les trois identités remarquables dans les deux sens",
      "Factoriser avec un facteur commun ou une identité remarquable",
    ],
    lesson: String.raw`## 1. Le vocabulaire

- Une **somme** est le résultat d'une addition ou d'une soustraction : $3x + 5$ est une somme de deux **termes**.
- Un **produit** est le résultat d'une multiplication : $3(x + 5)$ est un produit de deux **facteurs**.
- **Développer**, c'est transformer un produit en somme.
- **Factoriser**, c'est transformer une somme en produit.

$$\underbrace{k(a + b)}_{\text{produit}} \;\underset{\text{factoriser}}{\overset{\text{développer}}{\rightleftarrows}}\; \underbrace{ka + kb}_{\text{somme}}$$

### Réduire

Réduire, c'est regrouper les termes de même nature : les $x^2$ ensemble, les $x$ ensemble, les nombres ensemble.

Exemple : $3x^2 + 5x - 2 - x^2 + 4x + 7 = 2x^2 + 9x + 5$.

On ne peut pas additionner des $x$ et des $x^2$ : $3x + 2x^2$ ne se réduit pas.

## 2. Développer

### Distributivité simple

$$k(a + b) = ka + kb \qquad k(a - b) = ka - kb$$

Exemples : $5(x + 3) = 5x + 15$ et $-2x(3x - 4) = -6x^2 + 8x$.

**Signe moins devant une parenthèse :** on change tous les signes à l'intérieur.

$-(2x - 7) = -2x + 7$

### Exemple résolu 1

Développe et réduis $A = 3(2x - 5) - (x - 4)$.

- $3(2x - 5) = 6x - 15$
- $-(x - 4) = -x + 4$
- $A = 6x - 15 - x + 4 = 5x - 11$

### Double distributivité

$$(a + b)(c + d) = ac + ad + bc + bd$$

Chaque terme de la première parenthèse multiplie chaque terme de la seconde : on obtient 4 produits. Attention à la règle des signes.

Exemple : $(2x + 3)(x - 4) = 2x^2 - 8x + 3x - 12 = 2x^2 - 5x - 12$.

### Les identités remarquables

Ce sont trois doubles distributivités à connaître par coeur.

| Forme factorisée | Forme développée |
|---|---|
| $(a + b)^2$ | $a^2 + 2ab + b^2$ |
| $(a - b)^2$ | $a^2 - 2ab + b^2$ |
| $(a - b)(a + b)$ | $a^2 - b^2$ |

Le terme $2ab$ s'appelle le **double produit**. C'est lui qu'on oublie le plus souvent.

Exemples :

- $(x + 5)^2 = x^2 + 2 \times x \times 5 + 5^2 = x^2 + 10x + 25$
- $(3x - 2)^2 = (3x)^2 - 2 \times 3x \times 2 + 2^2 = 9x^2 - 12x + 4$
- $(2x - 7)(2x + 7) = (2x)^2 - 7^2 = 4x^2 - 49$

Remarque : $(3x)^2 = 3^2 \times x^2 = 9x^2$. Le 3 aussi est au carré.

### Exemple résolu 2

Développe et réduis $B = (2x - 1)^2 - (x + 3)(x - 3)$.

- $(2x - 1)^2 = 4x^2 - 4x + 1$
- $(x + 3)(x - 3) = x^2 - 9$
- $B = 4x^2 - 4x + 1 - (x^2 - 9)$. On garde la parenthèse à cause du signe moins.
- $B = 4x^2 - 4x + 1 - x^2 + 9 = 3x^2 - 4x + 10$

## 3. Factoriser

### Avec un facteur commun

On cherche ce qui est présent dans **tous** les termes, puis on applique $ka + kb = k(a + b)$.

- $6x^2 - 9x = 3x \times 2x - 3x \times 3 = 3x(2x - 3)$
- $7x + 7 = 7 \times x + 7 \times 1 = 7(x + 1)$ (n'oublie pas le 1)

Le facteur commun peut être une parenthèse entière :

$(x + 1)(2x - 3) + (x + 1)(x + 5) = (x + 1)\big[(2x - 3) + (x + 5)\big] = (x + 1)(3x + 2)$

### Avec une identité remarquable

Quand il n'y a pas de facteur commun, on cherche à reconnaître une forme développée du tableau.

- **Deux termes, une différence de deux carrés** : $x^2 - 16 = x^2 - 4^2 = (x - 4)(x + 4)$ et $9x^2 - 25 = (3x)^2 - 5^2 = (3x - 5)(3x + 5)$.
- **Trois termes, deux carrés et un double produit** : $4x^2 + 12x + 9 = (2x)^2 + 2 \times 2x \times 3 + 3^2 = (2x + 3)^2$.

### Exemple résolu 3

Factorise $C = (3x + 1)^2 - 16$.

- On reconnaît $a^2 - b^2$ avec $a = 3x + 1$ et $b = 4$.
- $C = (3x + 1 - 4)(3x + 1 + 4) = (3x - 3)(3x + 5)$
- On peut encore sortir 3 du premier facteur : $C = 3(x - 1)(3x + 5)$.

## Méthode pour factoriser

1. Y a-t-il un facteur commun (un nombre, $x$, une parenthèse) ? Si oui, on le met en facteur.
2. Sinon, reconnaît-on une identité remarquable ?
3. On vérifie en redéveloppant mentalement : on doit retrouver l'expression de départ.

## 4. À quoi ça sert ?

Les deux formes d'une même expression sont égales, mais chacune a son usage. Tu choisiras la forme selon la question posée.

- La forme **développée** sert à réduire, à comparer deux expressions et à calculer rapidement une valeur.
- La forme **factorisée** sert à résoudre une équation (un produit est nul quand l'un de ses facteurs est nul) et à étudier un signe. Tu t'en serviras dans les chapitres suivants.

Les identités remarquables aident aussi en calcul mental :

- $103^2 = (100 + 3)^2 = 10\,000 + 600 + 9 = 10\,609$
- $98 \times 102 = (100 - 2)(100 + 2) = 10\,000 - 4 = 9\,996$

### Contrôler son résultat

Pour repérer une erreur, remplace $x$ par un nombre simple dans l'expression de départ et dans ton résultat : tu dois trouver la même valeur. Avec l'exemple 1 et $x = 1$ : $3(2 - 5) - (1 - 4) = -9 + 3 = -6$ et $5 \times 1 - 11 = -6$. Les deux valeurs sont égales, le résultat est plausible. Ce test ne prouve pas que tout est juste, mais il détecte la plupart des erreurs de signe.`,
    keyPoints: [
      "Développer transforme un produit en somme ; factoriser transforme une somme en produit.",
      String.raw`$k(a + b) = ka + kb$ et $(a + b)(c + d) = ac + ad + bc + bd$.`,
      String.raw`$(a + b)^2 = a^2 + 2ab + b^2$ ; $(a - b)^2 = a^2 - 2ab + b^2$ ; $(a - b)(a + b) = a^2 - b^2$.`,
      "Un signe moins devant une parenthèse change tous les signes à l'intérieur.",
      "Pour factoriser : chercher d'abord un facteur commun, sinon une identité remarquable.",
    ],
    pitfalls: [
      String.raw`Oublier le double produit : $(x + 3)^2$ ne vaut pas $x^2 + 9$ mais $x^2 + 6x + 9$.`,
      String.raw`Mal gérer le signe moins : $-(x - 4) = -x + 4$ et non $-x - 4$.`,
      String.raw`Oublier le carré du coefficient : $(3x)^2 = 9x^2$ et non $3x^2$.`,
      String.raw`Oublier le 1 en factorisant : $7x + 7 = 7(x + 1)$ et non $7(x)$.`,
    ],
    sources: [
      { label: "Calcul littéral : développer, factoriser (cours PDF)", site: "maths-et-tiques.fr", url: MT + "19Calc_algebriqueM.pdf" },
      { label: "Calcul numérique et algébrique (cours de Seconde)", site: "xymaths.fr", url: XY2 + "Cours-2nde-Calcul-numerique-et-algebrique.php" },
      { label: "Test de positionnement DAEU B, avec corrigé", site: "cned.fr", url: "https://www.cned.fr/sites/cned.fr/files/2022-08/test-daeu-b-maths2.pdf" },
    ],
    quiz: [
      {
        q: String.raw`Développe $5(x + 3)$.`,
        choices: [String.raw`$5x + 15$`, String.raw`$5x + 3$`, String.raw`$x + 15$`, String.raw`$8x$`],
        answer: 0,
        explain: String.raw`Le 5 multiplie les deux termes : $5 \times x + 5 \times 3 = 5x + 15$.`,
      },
      {
        q: String.raw`À quoi est égal $-(2x - 7)$ ?`,
        choices: [String.raw`$-2x - 7$`, String.raw`$-2x + 7$`, String.raw`$2x + 7$`, String.raw`$2x - 7$`],
        answer: 1,
        explain: String.raw`Le signe moins change tous les signes de la parenthèse : $-2x + 7$.`,
      },
      {
        q: String.raw`Développe et réduis $(x + 2)(x + 5)$.`,
        choices: [String.raw`$x^2 + 10$`, String.raw`$x^2 + 7x + 7$`, String.raw`$x^2 + 7x + 10$`, String.raw`$2x + 7$`],
        answer: 2,
        explain: String.raw`$x \times x + x \times 5 + 2 \times x + 2 \times 5 = x^2 + 5x + 2x + 10 = x^2 + 7x + 10$.`,
      },
      {
        q: String.raw`Développe $(x - 3)^2$.`,
        choices: [String.raw`$x^2 - 9$`, String.raw`$x^2 + 9$`, String.raw`$x^2 - 3x + 9$`, String.raw`$x^2 - 6x + 9$`],
        answer: 3,
        explain: String.raw`$(a - b)^2 = a^2 - 2ab + b^2$ avec $a = x$ et $b = 3$ : le double produit vaut $2 \times x \times 3 = 6x$.`,
      },
      {
        q: String.raw`Factorise $12x^2 - 8x$.`,
        choices: [String.raw`$4x(3x - 8)$`, String.raw`$4x(3x - 2)$`, String.raw`$4x^2(3 - 2x)$`, String.raw`$12x(x - 8)$`],
        answer: 1,
        explain: String.raw`Le facteur commun est $4x$ : $12x^2 = 4x \times 3x$ et $8x = 4x \times 2$, donc $12x^2 - 8x = 4x(3x - 2)$.`,
      },
      {
        q: String.raw`Factorise $x^2 - 49$.`,
        choices: [String.raw`$(x - 7)(x + 7)$`, String.raw`$(x - 7)^2$`, String.raw`$(x - 49)(x + 1)$`, String.raw`$(x + 7)^2$`],
        answer: 0,
        explain: String.raw`C'est une différence de deux carrés : $x^2 - 7^2 = (x - 7)(x + 7)$.`,
      },
      {
        type: "input",
        q: String.raw`On développe $(3x + 4)^2$ sous la forme $ax^2 + bx + c$. Combien vaut $b$ ?`,
        answer: 24,
        tolerance: 0,
        explain: String.raw`$(3x + 4)^2 = 9x^2 + 2 \times 3x \times 4 + 16 = 9x^2 + 24x + 16$. Le coefficient de $x$ est le double produit : 24.`,
      },
      {
        q: String.raw`Factorise $(x + 2)(3x - 1) - (x + 2)(x - 5)$.`,
        choices: [String.raw`$(x + 2)(2x - 6)$`, String.raw`$(x + 2)(4x - 6)$`, String.raw`$(x + 2)(2x + 4)$`, String.raw`$(2x + 4)(2x - 6)$`],
        answer: 2,
        explain: String.raw`Le facteur commun est $(x + 2)$ : $(x + 2)\big[(3x - 1) - (x - 5)\big] = (x + 2)(3x - 1 - x + 5) = (x + 2)(2x + 4)$. Attention au signe moins devant $(x - 5)$.`,
      },
    ],
    flashcards: [
      { q: "Que signifie développer ? Et factoriser ?", a: "Développer : transformer un produit en somme. Factoriser : transformer une somme en produit." },
      { q: String.raw`Développe $(a + b)^2$.`, a: String.raw`$a^2 + 2ab + b^2$` },
      { q: String.raw`Développe $(a - b)^2$.`, a: String.raw`$a^2 - 2ab + b^2$` },
      { q: String.raw`Factorise $a^2 - b^2$.`, a: String.raw`$(a - b)(a + b)$` },
      { q: String.raw`Comment développer $(a + b)(c + d)$ ?`, a: String.raw`Chaque terme de la première parenthèse multiplie chaque terme de la seconde : $ac + ad + bc + bd$.` },
      { q: "Quelles questions se poser pour factoriser ?", a: "1. Y a-t-il un facteur commun ? 2. Sinon, est-ce une identité remarquable ? Puis on vérifie en redéveloppant." },
    ],
    exercises: [
      {
        title: "Développer et réduire",
        statement: String.raw`1. Développe et réduis $A = (3x - 2)(x + 4) - 2(x - 5)$.
2. Développe et réduis $B = (2x + 5)^2 - (2x - 1)(2x + 1)$.
3. Calcule la valeur de $B$ pour $x = -\dfrac{1}{2}$.`,
        solution: String.raw`**1.** Double distributivité pour le premier produit, distributivité simple pour le second :

$(3x - 2)(x + 4) = 3x^2 + 12x - 2x - 8 = 3x^2 + 10x - 8$

$-2(x - 5) = -2x + 10$

$A = 3x^2 + 10x - 8 - 2x + 10 = 3x^2 + 8x + 2$

**2.** On utilise deux identités remarquables :

$(2x + 5)^2 = (2x)^2 + 2 \times 2x \times 5 + 5^2 = 4x^2 + 20x + 25$

$(2x - 1)(2x + 1) = (2x)^2 - 1^2 = 4x^2 - 1$

$B = 4x^2 + 20x + 25 - (4x^2 - 1) = 4x^2 + 20x + 25 - 4x^2 + 1 = 20x + 26$

**3.** Avec la forme réduite : $B = 20 \times \left(-\dfrac{1}{2}\right) + 26 = -10 + 26 = 16$.

Vérification avec la forme de départ : $2x = -1$, donc $B = (-1 + 5)^2 - (-1 - 1)(-1 + 1) = 4^2 - (-2) \times 0 = 16$. On retrouve bien 16.`,
      },
      {
        title: "Développer, factoriser, vérifier",
        statement: String.raw`On considère l'expression $E = (2x - 3)^2 - (2x - 3)(x + 1)$.

1. Développe et réduis $E$.
2. Factorise $E$.
3. Vérifie que les deux formes obtenues sont égales en développant la forme factorisée.
4. Factorise $F = 25x^2 - 36$ et $G = x^2 - 14x + 49$.`,
        solution: String.raw`**1.** $(2x - 3)^2 = 4x^2 - 12x + 9$

$(2x - 3)(x + 1) = 2x^2 + 2x - 3x - 3 = 2x^2 - x - 3$

$E = 4x^2 - 12x + 9 - (2x^2 - x - 3) = 4x^2 - 12x + 9 - 2x^2 + x + 3$

$E = 2x^2 - 11x + 12$

**2.** Le facteur commun est $(2x - 3)$, car $(2x - 3)^2 = (2x - 3)(2x - 3)$ :

$E = (2x - 3)\big[(2x - 3) - (x + 1)\big] = (2x - 3)(2x - 3 - x - 1)$

$E = (2x - 3)(x - 4)$

**3.** $(2x - 3)(x - 4) = 2x^2 - 8x - 3x + 12 = 2x^2 - 11x + 12$. On retrouve la forme développée de la question 1.

**4.** $F = 25x^2 - 36 = (5x)^2 - 6^2 = (5x - 6)(5x + 6)$ (différence de deux carrés).

$G = x^2 - 14x + 49 = x^2 - 2 \times x \times 7 + 7^2 = (x - 7)^2$ (carré d'une différence).`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 4. Équations du premier degré
  // ---------------------------------------------------------------------------
  {
    id: "equations-premier-degre",
    part: PART,
    title: "Équations du premier degré",
    summary: "Résoudre une équation du premier degré, une équation produit nul ou quotient, et mettre un problème en équation.",
    minutes: 35,
    objectives: [
      "Résoudre une équation du premier degré à une inconnue",
      "Résoudre une équation produit nul, après factorisation si besoin",
      "Résoudre une équation quotient simple en tenant compte de la valeur interdite",
      "Traduire un problème concret par une équation et le résoudre",
    ],
    lesson: String.raw`## 1. Qu'est-ce qu'une équation ?

Une **équation** est une égalité qui contient un nombre inconnu, souvent noté $x$. **Résoudre** l'équation, c'est trouver toutes les valeurs de $x$ qui rendent l'égalité vraie. Ces valeurs sont les **solutions**.

Exemple : 4 est solution de $5x - 3 = 2x + 9$, car $5 \times 4 - 3 = 17$ et $2 \times 4 + 9 = 17$.

## 2. Équations du premier degré

### Les deux règles

On ne change pas les solutions d'une équation quand :

- on **ajoute ou soustrait** un même nombre aux deux membres ;
- on **multiplie ou divise** les deux membres par un même nombre **non nul**.

### Méthode

1. Développe et réduis chaque membre si nécessaire.
2. Regroupe les termes en $x$ dans un membre et les nombres dans l'autre.
3. Divise par le coefficient de $x$.
4. Vérifie en remplaçant $x$ par la valeur trouvée.

### Exemple résolu 1

Résous $3(x - 2) = 5x + 4$.

$$\begin{aligned} 3x - 6 &= 5x + 4 && \text{(on développe)} \\ 3x - 5x &= 4 + 6 && \text{(on soustrait } 5x \text{ et on ajoute 6)} \\ -2x &= 10 \\ x &= \dfrac{10}{-2} = -5 \end{aligned}$$

Vérification : $3 \times (-5 - 2) = -21$ et $5 \times (-5) + 4 = -21$. La solution est $-5$. On note $S = \{-5\}$.

### Avec des fractions

On multiplie les deux membres par un dénominateur commun pour faire disparaître les fractions.

Résous $\dfrac{x}{3} + 1 = \dfrac{x}{2} - 2$. On multiplie tout par 6 :

$2x + 6 = 3x - 12$, donc $6 + 12 = 3x - 2x$, soit $x = 18$.

Vérification : $\dfrac{18}{3} + 1 = 7$ et $\dfrac{18}{2} - 2 = 7$.

### Deux cas particuliers

- Si on arrive à une égalité toujours fausse, comme $0x = 5$, l'équation n'a **aucune solution**.
- Si on arrive à une égalité toujours vraie, comme $0x = 0$, **tous les nombres** sont solutions.

## 3. Équations produit nul

**Propriété :** un produit est nul si, et seulement si, l'un au moins de ses facteurs est nul.

$$A \times B = 0 \quad \text{équivaut à} \quad A = 0 \text{ ou } B = 0$$

Exemple : $(2x - 6)(x + 5) = 0$.

- Soit $2x - 6 = 0$, donc $x = 3$.
- Soit $x + 5 = 0$, donc $x = -5$.

$S = \{-5 \,;\, 3\}$

Cette propriété ne marche que si le second membre est **zéro** et si le premier membre est un **produit**. Sinon, on ramène tout à gauche et on factorise.

### Exemple résolu 2

Résous $x^2 = 5x$.

- On ramène tout dans le même membre : $x^2 - 5x = 0$.
- On factorise : $x(x - 5) = 0$.
- Produit nul : $x = 0$ ou $x - 5 = 0$.
- $S = \{0 \,;\, 5\}$

Il ne faut surtout pas diviser par $x$ : on perdrait la solution 0.

De la même façon, $x^2 = 9$ s'écrit $x^2 - 9 = 0$, soit $(x - 3)(x + 3) = 0$ : les solutions sont $3$ et $-3$.

## 4. Équations quotient

Un quotient n'existe que si son dénominateur est différent de zéro. La valeur de $x$ qui annule le dénominateur est une **valeur interdite**.

**Propriété :** un quotient est nul si, et seulement si, son numérateur est nul et son dénominateur ne l'est pas.

Exemple : $\dfrac{2x - 4}{x + 1} = 0$.

- Valeur interdite : $x + 1 = 0$ pour $x = -1$.
- Numérateur nul : $2x - 4 = 0$ pour $x = 2$.
- 2 n'est pas la valeur interdite, donc $S = \{2\}$.

Quand le second membre n'est pas zéro, on utilise le **produit en croix** : pour $b \neq 0$ et $d \neq 0$, $\dfrac{a}{b} = \dfrac{c}{d}$ équivaut à $ad = bc$.

Exemple : $\dfrac{3x}{x - 2} = 5$. Valeur interdite : 2. Pour $x \neq 2$ :

$3x = 5(x - 2)$, donc $3x = 5x - 10$, donc $-2x = -10$, soit $x = 5$.

5 n'est pas la valeur interdite : $S = \{5\}$. Vérification : $\dfrac{15}{3} = 5$.

## 5. Mettre un problème en équation

| Étape | Ce qu'on fait |
|---|---|
| 1. Choix de l'inconnue | On dit clairement ce que représente $x$ |
| 2. Mise en équation | On traduit l'énoncé par une égalité |
| 3. Résolution | On résout l'équation |
| 4. Conclusion | On répond par une phrase et on vérifie avec l'énoncé |

### Exemple résolu 3

Un père a trois fois l'âge de son fils. Dans 12 ans, il aura le double de l'âge de son fils. Quels sont leurs âges ?

- **Inconnue :** $x$ est l'âge actuel du fils. Le père a $3x$ ans.
- **Équation :** dans 12 ans, le fils aura $x + 12$ ans et le père $3x + 12$ ans. Donc $3x + 12 = 2(x + 12)$.
- **Résolution :** $3x + 12 = 2x + 24$, donc $x = 12$.
- **Conclusion :** le fils a 12 ans et le père 36 ans. Dans 12 ans : 24 ans et 48 ans, et 48 est bien le double de 24.`,
    keyPoints: [
      "On peut ajouter ou soustraire un même nombre aux deux membres, et les multiplier ou diviser par un même nombre non nul.",
      "Un produit est nul si et seulement si l'un de ses facteurs est nul.",
      "Pour utiliser le produit nul, il faut zéro dans un membre et un produit dans l'autre : on factorise si besoin.",
      "Dans une équation quotient, on commence par chercher la valeur interdite.",
      "Un problème se résout en quatre étapes : inconnue, équation, résolution, conclusion vérifiée.",
    ],
    pitfalls: [
      String.raw`Se tromper de signe en changeant un terme de membre : de $3x - 6 = 5x + 4$ on passe à $3x - 5x = 4 + 6$.`,
      String.raw`Diviser par $x$ dans $x^2 = 5x$ : on perd la solution $x = 0$.`,
      String.raw`Utiliser le produit nul quand le second membre n'est pas zéro : $(x - 1)(x + 2) = 4$ ne donne pas $x - 1 = 4$ ou $x + 2 = 4$.`,
      "Oublier de vérifier que la solution trouvée n'est pas une valeur interdite.",
    ],
    sources: [
      { label: "Équations (cours PDF)", site: "maths-et-tiques.fr", url: MT + "19Equations_InequationsM.pdf" },
      { label: "Résolution d'équations (cours de Seconde)", site: "xymaths.fr", url: XY2 + "Cours-Resolution-Equations.php" },
      { label: "Équations et inéquations, rappels de Seconde (cours PDF)", site: "lyceedadultes.fr", url: "https://lyceedadultes.fr/sitepedagogique/documents/math/math1spe/00_rappels_seconde/00_cours_equation_inequation_seconde.pdf" },
    ],
    quiz: [
      {
        q: String.raw`Quelle est la solution de $2x + 5 = 11$ ?`,
        choices: ["8", "3", "6", "-3"],
        answer: 1,
        explain: String.raw`$2x = 11 - 5 = 6$, donc $x = 6 \div 2 = 3$.`,
      },
      {
        q: String.raw`Quelle est la solution de $-3x = 12$ ?`,
        choices: ["4", "15", "-4", "9"],
        answer: 2,
        explain: String.raw`On divise les deux membres par $-3$ : $x = \dfrac{12}{-3} = -4$.`,
      },
      {
        q: String.raw`Quelle est la solution de $4x - 7 = x + 8$ ?`,
        choices: [String.raw`$5$`, String.raw`$3$`, String.raw`$\dfrac{1}{3}$`, String.raw`$-5$`],
        answer: 0,
        explain: String.raw`$4x - x = 8 + 7$, donc $3x = 15$ et $x = 5$.`,
      },
      {
        q: String.raw`Quelles sont les solutions de $(x - 4)(2x + 3) = 0$ ?`,
        choices: [String.raw`$-4$ et $\dfrac{3}{2}$`, String.raw`$4$ et $\dfrac{3}{2}$`, String.raw`$4$ et $-3$`, String.raw`$4$ et $-\dfrac{3}{2}$`],
        answer: 3,
        explain: String.raw`Produit nul : $x - 4 = 0$ donne $x = 4$ ; $2x + 3 = 0$ donne $2x = -3$, soit $x = -\dfrac{3}{2}$.`,
      },
      {
        q: String.raw`Quelle est la solution de $2(x - 3) = 5x + 6$ ?`,
        choices: [String.raw`$-3$`, String.raw`$-4$`, String.raw`$4$`, String.raw`$0$`],
        answer: 1,
        explain: String.raw`On développe : $2x - 6 = 5x + 6$. Puis $2x - 5x = 6 + 6$, soit $-3x = 12$ et $x = -4$.`,
      },
      {
        q: String.raw`Quelles sont les solutions de $x^2 = 25$ ?`,
        choices: [String.raw`$5$ et $-5$`, String.raw`$5$ seulement`, String.raw`$12{,}5$`, String.raw`$625$`],
        answer: 0,
        explain: String.raw`$x^2 - 25 = 0$ se factorise en $(x - 5)(x + 5) = 0$ : il y a deux solutions, $5$ et $-5$.`,
      },
      {
        type: "input",
        q: String.raw`Résous $\dfrac{x}{2} - 1 = \dfrac{x}{5} + 2$. Donne la valeur de $x$.`,
        answer: 10,
        tolerance: 0,
        explain: String.raw`On multiplie tout par 10 : $5x - 10 = 2x + 20$, donc $3x = 30$ et $x = 10$. Vérification : $5 - 1 = 4$ et $2 + 2 = 4$.`,
      },
      {
        q: String.raw`Quelle est la solution de $\dfrac{x + 3}{x - 2} = 2$ ?`,
        choices: ["5", "-1", "7", "2"],
        answer: 2,
        explain: String.raw`Valeur interdite : 2. Pour $x \neq 2$ : $x + 3 = 2(x - 2) = 2x - 4$, donc $x = 7$. Vérification : $\dfrac{10}{5} = 2$.`,
      },
    ],
    flashcards: [
      { q: "Quelles opérations peut-on faire sur une équation sans changer ses solutions ?", a: "Ajouter ou soustraire un même nombre aux deux membres ; multiplier ou diviser les deux membres par un même nombre non nul." },
      { q: "Énonce la propriété du produit nul.", a: String.raw`$A \times B = 0$ équivaut à $A = 0$ ou $B = 0$.` },
      { q: String.raw`Comment résoudre $x^2 = 5x$ ?`, a: String.raw`On ramène à zéro et on factorise : $x(x - 5) = 0$, donc $x = 0$ ou $x = 5$. On ne divise pas par $x$.` },
      { q: "Qu'est-ce qu'une valeur interdite ?", a: "Une valeur de x qui annule un dénominateur. Elle ne peut pas être solution de l'équation." },
      { q: "Quelles sont les quatre étapes de la mise en équation d'un problème ?", a: "1. Choix de l'inconnue. 2. Mise en équation. 3. Résolution. 4. Conclusion par une phrase, avec vérification." },
      { q: String.raw`Quand un quotient $\dfrac{A}{B}$ est-il nul ?`, a: String.raw`Quand $A = 0$ et $B \neq 0$.` },
    ],
    exercises: [
      {
        title: "Quatre équations à résoudre",
        statement: String.raw`Résous chacune des équations suivantes.

1. $7x - 4 = 3x + 10$
2. $3(2x - 1) - (x + 5) = 2x + 4$
3. $(3x - 9)(4x + 2) = 0$
4. $\dfrac{2x + 1}{x - 3} = 3$`,
        solution: String.raw`**1.** $7x - 4 = 3x + 10$

$7x - 3x = 10 + 4$

$4x = 14$

$x = \dfrac{14}{4} = \dfrac{7}{2}$

$S = \left\{\dfrac{7}{2}\right\}$

**2.** On développe le premier membre : $6x - 3 - x - 5 = 2x + 4$, soit $5x - 8 = 2x + 4$.

$5x - 2x = 4 + 8$

$3x = 12$

$x = 4$

Vérification : $3 \times 7 - 9 = 12$ et $2 \times 4 + 4 = 12$. Donc $S = \{4\}$.

**3.** Un produit est nul si et seulement si l'un de ses facteurs est nul.

$3x - 9 = 0$ ou $4x + 2 = 0$

$x = 3$ ou $x = -\dfrac{2}{4} = -\dfrac{1}{2}$

$S = \left\{-\dfrac{1}{2} \,;\, 3\right\}$

**4.** Valeur interdite : $x - 3 = 0$ pour $x = 3$. On résout pour $x \neq 3$.

$2x + 1 = 3(x - 3)$

$2x + 1 = 3x - 9$

$1 + 9 = 3x - 2x$

$x = 10$

10 est différent de la valeur interdite. Vérification : $\dfrac{21}{7} = 3$. Donc $S = \{10\}$.`,
      },
      {
        title: "Deux formules pour une salle de sport",
        statement: String.raw`Une salle de sport propose deux formules.

- Formule A : 8 € la séance, sans abonnement.
- Formule B : un abonnement annuel de 60 €, puis 3 € la séance.

On note $x$ le nombre de séances effectuées dans l'année.

1. Exprime en fonction de $x$ le coût annuel de chaque formule.
2. Pour quel nombre de séances les deux formules reviennent-elles au même prix ? Quel est alors ce prix ?
3. Nadia dispose d'un budget de 150 € pour l'année. Combien de séances peut-elle faire au maximum avec chaque formule ?`,
        solution: String.raw`**1.** Formule A : le coût est $8x$ euros.

Formule B : le coût est $60 + 3x$ euros.

**2.** Les deux formules reviennent au même prix quand $8x = 60 + 3x$.

$8x - 3x = 60$

$5x = 60$

$x = 12$

Les deux formules coûtent le même prix pour 12 séances. Ce prix est $8 \times 12 = 96$ €. Vérification avec la formule B : $60 + 3 \times 12 = 96$ €.

**3.** Formule B : on résout $60 + 3x = 150$.

$3x = 90$, donc $x = 30$. Avec la formule B, Nadia peut faire 30 séances.

Formule A : on résout $8x = 150$, donc $x = \dfrac{150}{8} = 18{,}75$. Le nombre de séances est un entier : Nadia peut faire au maximum 18 séances (coût : $8 \times 18 = 144$ €).

Avec 150 €, la formule B est donc nettement plus intéressante : 30 séances contre 18.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 5. Inéquations et tableaux de signes
  // ---------------------------------------------------------------------------
  {
    id: "inequations-tableaux-signes",
    part: PART,
    title: "Inéquations et tableaux de signes",
    summary: "Résoudre une inéquation du premier degré, noter les solutions avec un intervalle et étudier le signe d'un produit ou d'un quotient.",
    minutes: 40,
    objectives: [
      "Écrire un ensemble de nombres sous forme d'intervalle",
      "Résoudre une inéquation du premier degré",
      "Donner le signe de ax + b selon les valeurs de x",
      "Dresser le tableau de signes d'un produit ou d'un quotient et en déduire les solutions d'une inéquation",
    ],
    lesson: String.raw`## 1. Les intervalles

Un intervalle est l'ensemble de tous les nombres compris entre deux bornes. Le sens du crochet indique si la borne est comprise ou non.

| Inégalité | Intervalle | Lecture |
|---|---|---|
| $2 \leq x \leq 5$ | $[2\,;\,5]$ | 2 et 5 compris |
| $2 < x < 5$ | $]2\,;\,5[$ | 2 et 5 exclus |
| $2 \leq x < 5$ | $[2\,;\,5[$ | 2 compris, 5 exclu |
| $x \geq 2$ | $[2\,;\,+\infty[$ | à partir de 2, 2 compris |
| $x < 5$ | $]-\infty\,;\,5[$ | strictement avant 5 |

- Crochet tourné **vers** le nombre : il est compris. Crochet tourné **vers l'extérieur** : il est exclu.
- Du côté de $-\infty$ et de $+\infty$, le crochet est toujours ouvert : l'infini n'est pas un nombre.
- Le symbole $\cup$ (union) réunit deux intervalles : $]-\infty\,;\,1[ \,\cup\, ]4\,;\,+\infty[$ contient les nombres plus petits que 1 **ou** plus grands que 4.

## 2. Inéquations du premier degré

Une inéquation ressemble à une équation, mais avec l'un des symboles $<$, $>$, $\leq$, $\geq$. Elle a en général une infinité de solutions, qu'on note avec un intervalle.

### Les règles

- On peut ajouter ou soustraire un même nombre aux deux membres : le sens ne change pas.
- On peut multiplier ou diviser par un nombre **strictement positif** : le sens ne change pas.
- Si on multiplie ou divise par un nombre **strictement négatif**, on **change le sens** de l'inégalité.

Pourquoi ? $2 < 5$, mais en multipliant par $-1$ on obtient $-2 > -5$.

### Exemple résolu 1

Résous $3x - 5 > 7$.

$3x > 12$, puis on divise par 3, qui est positif : $x > 4$.

$S = \,]4\,;\,+\infty[$

### Exemple résolu 2

Résous $-2x + 6 \geq 0$.

$-2x \geq -6$, puis on divise par $-2$, qui est négatif, donc on change le sens : $x \leq 3$.

$S = \,]-\infty\,;\,3]$

## 3. Signe de $ax + b$

Pour $a \neq 0$, l'expression $ax + b$ s'annule pour $x = -\dfrac{b}{a}$ et change de signe à cet endroit.

| | Avant $-\dfrac{b}{a}$ | En $-\dfrac{b}{a}$ | Après $-\dfrac{b}{a}$ |
|---|---|---|---|
| Si $a > 0$ | négatif | $0$ | positif |
| Si $a < 0$ | positif | $0$ | négatif |

Moyen de retenir : après le zéro, $ax + b$ a **le signe de $a$**.

Exemples : $2x - 4$ s'annule en 2 et $a = 2 > 0$, donc il est négatif avant 2 et positif après. $-x + 5$ s'annule en 5 et $a = -1 < 0$, donc il est positif avant 5 et négatif après.

## 4. Tableau de signes d'un produit

Pour résoudre une inéquation comme $(2x - 4)(-x + 5) \geq 0$, on ne développe pas. On étudie le signe de chaque facteur, puis on applique la règle des signes.

**Méthode :**

1. Cherche la valeur qui annule chaque facteur.
2. Place ces valeurs dans l'ordre croissant sur la première ligne.
3. Remplis une ligne de signes par facteur.
4. Remplis la dernière ligne avec la règle des signes, colonne par colonne.
5. Lis les solutions sur la dernière ligne.

### Exemple résolu 3

Résous $(2x - 4)(-x + 5) \geq 0$.

$2x - 4 = 0$ pour $x = 2$ et $-x + 5 = 0$ pour $x = 5$.

| $x$ | $-\infty$ | | $2$ | | $5$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $2x - 4$ | | $-$ | $0$ | $+$ | | $+$ | |
| $-x + 5$ | | $+$ | | $+$ | $0$ | $-$ | |
| Produit | | $-$ | $0$ | $+$ | $0$ | $-$ | |

On veut un produit positif ou nul : c'est le cas entre 2 et 5, bornes comprises puisque le produit y vaut 0.

$S = [2\,;\,5]$

## 5. Tableau de signes d'un quotient

La méthode est la même, avec une différence : la valeur qui annule le **dénominateur** est une valeur interdite. On la signale par une **double barre** dans la dernière ligne, et elle est toujours exclue des solutions.

### Exemple résolu 4

Résous $\dfrac{x + 3}{2x - 1} < 0$.

$x + 3 = 0$ pour $x = -3$. Le dénominateur $2x - 1$ s'annule pour $x = \dfrac{1}{2}$ : c'est la valeur interdite.

| $x$ | $-\infty$ | | $-3$ | | $\dfrac{1}{2}$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $x + 3$ | | $-$ | $0$ | $+$ | | $+$ | |
| $2x - 1$ | | $-$ | | $-$ | $0$ | $+$ | |
| Quotient | | $+$ | $0$ | $-$ | $\Vert$ | $+$ | |

On veut un quotient strictement négatif : c'est le cas entre $-3$ et $\dfrac{1}{2}$. La valeur $-3$ est exclue car le quotient y vaut 0 et l'inégalité est stricte. La valeur $\dfrac{1}{2}$ est exclue car elle est interdite.

$S = \left]-3\,;\,\dfrac{1}{2}\right[$

## À retenir pour les crochets

- Inégalité large ($\leq$ ou $\geq$) : les valeurs où l'expression vaut 0 sont comprises.
- Inégalité stricte ($<$ ou $>$) : elles sont exclues.
- Une valeur interdite est toujours exclue.`,
    keyPoints: [
      "Diviser ou multiplier une inéquation par un nombre négatif change le sens de l'inégalité.",
      "Crochet tourné vers le nombre : borne comprise. Crochet tourné vers l'extérieur : borne exclue. Toujours ouvert du côté de l'infini.",
      String.raw`$ax + b$ s'annule en $-\dfrac{b}{a}$ ; après cette valeur, il a le signe de $a$.`,
      "Pour un produit ou un quotient : une ligne par facteur, puis la règle des signes.",
      "Dans un quotient, la valeur qui annule le dénominateur est interdite : double barre, toujours exclue.",
    ],
    pitfalls: [
      String.raw`Oublier de changer le sens en divisant par un négatif : $-3x > 12$ donne $x < -4$.`,
      String.raw`Fermer le crochet sur une valeur interdite ou du côté de l'infini.`,
      String.raw`Résoudre $(x - 1)(x + 3) > 0$ en écrivant « $x - 1 > 0$ et $x + 3 > 0$ » : on oublie le cas où les deux facteurs sont négatifs. Il faut un tableau de signes.`,
      "Développer le produit au lieu de garder la forme factorisée, qui est celle dont on sait étudier le signe.",
    ],
    sources: [
      { label: "Inéquations (cours PDF)", site: "maths-et-tiques.fr", url: MT + "19Equations_InequationsM2.pdf" },
      { label: "Nombres réels et intervalles (cours PDF)", site: "maths-et-tiques.fr", url: MT + "19NombresReels1M.pdf" },
      { label: "Inéquations et tableaux de signes (cours de Seconde)", site: "xymaths.fr", url: XY2 + "Cours-Inequations.php" },
      { label: "Équations et inéquations, rappels de Seconde (cours PDF)", site: "lyceedadultes.fr", url: "https://lyceedadultes.fr/sitepedagogique/documents/math/math1spe/00_rappels_seconde/00_cours_equation_inequation_seconde.pdf" },
    ],
    quiz: [
      {
        q: String.raw`Quel intervalle correspond à $x \geq 2$ ?`,
        choices: [String.raw`$]2\,;\,+\infty[$`, String.raw`$[2\,;\,+\infty[$`, String.raw`$]-\infty\,;\,2]$`, String.raw`$[2\,;\,+\infty]$`],
        answer: 1,
        explain: String.raw`2 est compris, donc le crochet est fermé en 2. Du côté de $+\infty$, le crochet est toujours ouvert.`,
      },
      {
        q: String.raw`Quelles sont les solutions de $2x + 3 < 11$ ?`,
        choices: [String.raw`$x < 7$`, String.raw`$x > 4$`, String.raw`$x < 4$`, String.raw`$x < 8$`],
        answer: 2,
        explain: String.raw`$2x < 11 - 3 = 8$, puis on divise par 2 (positif, le sens ne change pas) : $x < 4$.`,
      },
      {
        q: String.raw`Quelles sont les solutions de $-3x > 12$ ?`,
        choices: [String.raw`$x < -4$`, String.raw`$x > -4$`, String.raw`$x < 4$`, String.raw`$x > 4$`],
        answer: 0,
        explain: String.raw`On divise par $-3$, qui est négatif : le sens de l'inégalité change. On obtient $x < -4$.`,
      },
      {
        q: String.raw`Quel est le signe de $-2x + 8$ ?`,
        choices: [String.raw`Positif pour $x > 4$`, String.raw`Positif pour $x < -4$, négatif ensuite`, String.raw`Toujours négatif`, String.raw`Positif pour $x < 4$, négatif pour $x > 4$`],
        answer: 3,
        explain: String.raw`$-2x + 8$ s'annule en $x = 4$. Comme $a = -2$ est négatif, l'expression est positive avant 4 et négative après.`,
      },
      {
        q: String.raw`Quel est l'ensemble des solutions de $5x - 2 \leq 3x + 6$ ?`,
        choices: [String.raw`$]-\infty\,;\,4[$`, String.raw`$[4\,;\,+\infty[$`, String.raw`$]-\infty\,;\,4]$`, String.raw`$]-\infty\,;\,2]$`],
        answer: 2,
        explain: String.raw`$5x - 3x \leq 6 + 2$, soit $2x \leq 8$ et $x \leq 4$. L'inégalité est large, donc 4 est compris : $]-\infty\,;\,4]$.`,
      },
      {
        q: String.raw`Quel est l'ensemble des solutions de $(x - 1)(x + 3) > 0$ ?`,
        choices: [String.raw`$]-3\,;\,1[$`, String.raw`$]-\infty\,;\,-3[ \,\cup\, ]1\,;\,+\infty[$`, String.raw`$]1\,;\,+\infty[$`, String.raw`$[-3\,;\,1]$`],
        answer: 1,
        explain: String.raw`Les facteurs s'annulent en $-3$ et en $1$. Le produit est positif quand les deux facteurs ont le même signe : avant $-3$ (deux négatifs) et après $1$ (deux positifs).`,
      },
      {
        type: "input",
        q: String.raw`Quel est le plus grand nombre entier solution de $4x - 3 < 2x + 10$ ?`,
        answer: 6,
        tolerance: 0,
        explain: String.raw`$4x - 2x < 10 + 3$, soit $2x < 13$ et $x < 6{,}5$. Le plus grand entier strictement inférieur à 6,5 est 6.`,
      },
      {
        q: String.raw`Quel est l'ensemble des solutions de $\dfrac{x - 2}{x + 1} \leq 0$ ?`,
        choices: [String.raw`$]-1\,;\,2]$`, String.raw`$[-1\,;\,2]$`, String.raw`$]-\infty\,;\,-1[ \,\cup\, [2\,;\,+\infty[$`, String.raw`$]-1\,;\,2[$`],
        answer: 0,
        explain: String.raw`Le quotient est négatif entre $-1$ et $2$. La valeur $-1$ est interdite (exclue) ; en $2$ le quotient vaut 0 et l'inégalité est large (2 compris).`,
      },
    ],
    flashcards: [
      { q: "Quand faut-il changer le sens d'une inégalité ?", a: "Quand on multiplie ou divise les deux membres par un nombre strictement négatif." },
      { q: String.raw`Quel est le signe de $ax + b$ ?`, a: String.raw`Il s'annule en $x = -\dfrac{b}{a}$. Après cette valeur il a le signe de $a$, avant il a le signe contraire.` },
      { q: String.raw`Que signifie l'intervalle $[-2\,;\,3[$ ?`, a: String.raw`L'ensemble des nombres $x$ tels que $-2 \leq x < 3$ : $-2$ est compris, 3 est exclu.` },
      { q: "Comment résoudre une inéquation produit ?", a: "On étudie le signe de chaque facteur dans un tableau, on applique la règle des signes sur la dernière ligne, puis on lit les solutions." },
      { q: "Que met-on dans un tableau de signes sous une valeur interdite ?", a: "Une double barre dans la ligne du quotient. Cette valeur est toujours exclue de l'ensemble des solutions." },
      { q: String.raw`Que signifie le symbole $\cup$ ?`, a: "« Union » : on réunit deux intervalles. Un nombre est dans l'union s'il est dans l'un ou dans l'autre." },
    ],
    exercises: [
      {
        title: "Inéquation du premier degré et inéquation produit",
        statement: String.raw`1. Résous l'inéquation $3(x - 2) \leq 5x + 4$ et donne l'ensemble des solutions sous forme d'intervalle.
2. a. Dresse le tableau de signes de $(3x - 6)(x + 4)$.
   b. Déduis-en les solutions de l'inéquation $(3x - 6)(x + 4) < 0$.`,
        solution: String.raw`**1.** $3(x - 2) \leq 5x + 4$

$3x - 6 \leq 5x + 4$

$3x - 5x \leq 4 + 6$

$-2x \leq 10$

On divise par $-2$, nombre négatif, donc on change le sens de l'inégalité :

$x \geq -5$

$S = [-5\,;\,+\infty[$

**2. a.** $3x - 6 = 0$ pour $x = 2$ ; le coefficient 3 est positif, donc $3x - 6$ est négatif avant 2 et positif après.

$x + 4 = 0$ pour $x = -4$ ; le coefficient 1 est positif, donc $x + 4$ est négatif avant $-4$ et positif après.

| $x$ | $-\infty$ | | $-4$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $3x - 6$ | | $-$ | | $-$ | $0$ | $+$ | |
| $x + 4$ | | $-$ | $0$ | $+$ | | $+$ | |
| $(3x - 6)(x + 4)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |

**b.** On cherche les valeurs de $x$ pour lesquelles le produit est strictement négatif. D'après la dernière ligne, c'est entre $-4$ et $2$. L'inégalité est stricte, donc les bornes (où le produit vaut 0) sont exclues.

$S = \,]-4\,;\,2[$`,
      },
      {
        title: "Inéquation quotient et comparaison de tarifs",
        statement: String.raw`**Partie A.** Résous l'inéquation $\dfrac{2x + 6}{4 - x} \geq 0$ à l'aide d'un tableau de signes.

**Partie B.** Deux agences louent des utilitaires à la journée.

- Agence A : 40 € de forfait, puis 0,25 € par kilomètre.
- Agence B : 70 € de forfait, puis 0,10 € par kilomètre.

On note $x$ le nombre de kilomètres parcourus. À partir de quelle distance l'agence B est-elle strictement moins chère que l'agence A ?`,
        solution: String.raw`**Partie A.**

Valeur interdite : $4 - x = 0$ pour $x = 4$.

$2x + 6 = 0$ pour $x = -3$ ; le coefficient 2 est positif : négatif avant $-3$, positif après.

$4 - x = -x + 4$ ; le coefficient $-1$ est négatif : positif avant 4, négatif après.

| $x$ | $-\infty$ | | $-3$ | | $4$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $2x + 6$ | | $-$ | $0$ | $+$ | | $+$ | |
| $4 - x$ | | $+$ | | $+$ | $0$ | $-$ | |
| Quotient | | $-$ | $0$ | $+$ | $\Vert$ | $-$ | |

Le quotient est positif ou nul entre $-3$ et $4$. La valeur $-3$ est comprise (le quotient vaut 0 et l'inégalité est large). La valeur 4 est exclue (valeur interdite).

$S = [-3\,;\,4[$

**Partie B.**

Coût de l'agence A : $40 + 0{,}25x$. Coût de l'agence B : $70 + 0{,}10x$.

L'agence B est strictement moins chère quand :

$70 + 0{,}10x < 40 + 0{,}25x$

$70 - 40 < 0{,}25x - 0{,}10x$

$30 < 0{,}15x$

On divise par $0{,}15$, nombre positif, le sens ne change pas :

$x > \dfrac{30}{0{,}15} = 200$

L'agence B est moins chère dès que l'on parcourt plus de 200 km. Vérification pour 200 km : A coûte $40 + 50 = 90$ € et B coûte $70 + 20 = 90$ €, les deux tarifs sont égaux, ce qui confirme le seuil.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 6. Systèmes
  // ---------------------------------------------------------------------------
  {
    id: "systemes",
    part: PART,
    title: "Systèmes de deux équations à deux inconnues",
    summary: "Résoudre un système linéaire par substitution ou par combinaison, l'interpréter graphiquement et l'utiliser pour résoudre un problème.",
    minutes: 35,
    objectives: [
      "Vérifier qu'un couple est solution d'un système",
      "Résoudre un système par substitution",
      "Résoudre un système par combinaison",
      "Interpréter graphiquement un système avec deux droites",
      "Mettre un problème en système et le résoudre",
    ],
    lesson: String.raw`## 1. Qu'est-ce qu'un système ?

Un **système linéaire de deux équations à deux inconnues** est formé de deux équations qui doivent être vraies **en même temps**, avec deux nombres inconnus $x$ et $y$ :

$$\begin{cases} 2x + 3y = 12 \\ 5x - 2y = 11 \end{cases}$$

Une **solution** est un **couple** $(x\,;\,y)$ qui vérifie les deux équations. L'ordre compte : on écrit toujours $x$ en premier.

Exemple : le couple $(3\,;\,2)$ est solution du système ci-dessus, car $2 \times 3 + 3 \times 2 = 12$ et $5 \times 3 - 2 \times 2 = 11$.

Pour vérifier un couple, il faut tester les **deux** équations. Le couple $(6\,;\,0)$ vérifie la première ($12 + 0 = 12$) mais pas la seconde ($30 - 0 = 30$) : il n'est pas solution.

## 2. Méthode par substitution

On l'utilise quand une inconnue est facile à isoler (coefficient 1 ou $-1$).

1. Exprime une inconnue en fonction de l'autre à partir d'une équation.
2. Remplace-la dans l'autre équation : on obtient une équation à une seule inconnue.
3. Résous cette équation.
4. Calcule la seconde inconnue.
5. Vérifie et conclus.

### Exemple résolu 1

$$\begin{cases} y = 2x - 1 \\ 3x + 2y = 12 \end{cases}$$

- $y$ est déjà isolé dans la première équation.
- On remplace $y$ par $2x - 1$ dans la seconde : $3x + 2(2x - 1) = 12$.
- $3x + 4x - 2 = 12$, donc $7x = 14$ et $x = 2$.
- $y = 2 \times 2 - 1 = 3$.
- Vérification dans la seconde équation : $3 \times 2 + 2 \times 3 = 12$.

La solution du système est le couple $(2\,;\,3)$.

## 3. Méthode par combinaison

On multiplie les équations par des nombres bien choisis pour que les coefficients d'une inconnue soient **opposés** (ou égaux). En additionnant (ou en soustrayant) les deux équations membre à membre, cette inconnue disparaît.

### Exemple résolu 2

$$\begin{cases} 2x + 3y = 12 \\ 5x - 2y = 11 \end{cases}$$

On veut éliminer $y$. On multiplie la première équation par 2 et la seconde par 3 :

$$\begin{cases} 4x + 6y = 24 \\ 15x - 6y = 33 \end{cases}$$

On additionne membre à membre : $4x + 15x + 6y - 6y = 24 + 33$, soit $19x = 57$ et $x = 3$.

On remplace $x$ par 3 dans la première équation de départ : $6 + 3y = 12$, donc $3y = 6$ et $y = 2$.

Vérification dans la seconde : $15 - 4 = 11$. La solution est le couple $(3\,;\,2)$.

### Quelle méthode choisir ?

| Situation | Méthode conseillée |
|---|---|
| Une inconnue a pour coefficient 1 ou $-1$ | Substitution |
| Les coefficients d'une inconnue sont déjà opposés ou égaux | Combinaison directe |
| Aucun coefficient simple | Combinaison après multiplication |

Les deux méthodes donnent toujours le même résultat.

## 4. Interprétation graphique

Chaque équation du type $ax + by = c$ est l'équation d'une **droite**. Par exemple, $2x + y = 7$ s'écrit aussi $y = -2x + 7$.

Résoudre le système, c'est chercher les points communs aux deux droites.

| Position des deux droites | Nombre de solutions |
|---|---|
| Sécantes (elles se coupent) | Une seule : les coordonnées du point d'intersection |
| Strictement parallèles | Aucune |
| Confondues | Une infinité |

Exemple sans solution :

$$\begin{cases} x + y = 3 \\ 2x + 2y = 10 \end{cases}$$

La seconde équation, divisée par 2, donne $x + y = 5$. Or $x + y$ ne peut pas valoir à la fois 3 et 5 : le système n'a aucune solution. Les deux droites sont strictement parallèles.

Une lecture graphique donne une valeur approchée de la solution. Seul le calcul donne la valeur exacte.

## 5. Résoudre un problème avec un système

Quand un problème comporte deux quantités inconnues et deux informations, on le traduit par un système.

### Exemple résolu 3

Dans un café, 3 cafés et 2 croissants coûtent 7,10 €. Un café et 3 croissants coûtent 5,40 €. Quel est le prix d'un café ? D'un croissant ?

- **Inconnues :** $x$ est le prix d'un café et $y$ le prix d'un croissant, en euros.
- **Système :**
$$\begin{cases} 3x + 2y = 7{,}10 \\ x + 3y = 5{,}40 \end{cases}$$
- **Résolution par substitution :** la seconde équation donne $x = 5{,}40 - 3y$. Dans la première : $3(5{,}40 - 3y) + 2y = 7{,}10$, soit $16{,}20 - 9y + 2y = 7{,}10$, donc $-7y = -9{,}10$ et $y = 1{,}30$. Puis $x = 5{,}40 - 3 \times 1{,}30 = 1{,}50$.
- **Vérification :** $3 \times 1{,}50 + 2 \times 1{,}30 = 4{,}50 + 2{,}60 = 7{,}10$.
- **Conclusion :** un café coûte 1,50 € et un croissant 1,30 €.`,
    keyPoints: [
      "Une solution d'un système est un couple (x ; y) qui vérifie les deux équations à la fois.",
      "Substitution : on isole une inconnue dans une équation et on la remplace dans l'autre.",
      "Combinaison : on multiplie les équations pour éliminer une inconnue par addition ou soustraction.",
      "Graphiquement, chaque équation est une droite ; la solution est le point d'intersection.",
      "Droites sécantes : une solution. Strictement parallèles : aucune. Confondues : une infinité.",
    ],
    pitfalls: [
      "Ne vérifier le couple que dans une seule équation : il doit vérifier les deux.",
      String.raw`Oublier de multiplier le second membre quand on multiplie une équation : $2x + 3y = 12$ multipliée par 2 donne $4x + 6y = 24$.`,
      String.raw`Oublier les parenthèses en substituant : $3x + 2(2x - 1)$ et non $3x + 2 \times 2x - 1$.`,
      "S'arrêter après avoir trouvé une seule inconnue : la solution est un couple.",
    ],
    sources: [
      { label: "Cours et vidéos de Seconde (index, chapitre systèmes d'équations)", site: "maths-et-tiques.fr", url: "https://www.maths-et-tiques.fr/index.php/cours-maths/niveau-seconde" },
      { label: "Vidéos et exercices de Seconde", site: "jaicompris.com", url: "https://www.jaicompris.com/lycee/math/seconde-math.php" },
      { label: "Test de positionnement DAEU B, avec corrigé", site: "cned.fr", url: "https://www.cned.fr/sites/cned.fr/files/2022-08/test-daeu-b-maths2.pdf" },
    ],
    quiz: [
      {
        q: String.raw`Quel couple $(x\,;\,y)$ est solution du système $\begin{cases} x + y = 3 \\ x - y = 1 \end{cases}$ ?`,
        choices: [String.raw`$(1\,;\,2)$`, String.raw`$(2\,;\,1)$`, String.raw`$(3\,;\,0)$`, String.raw`$(2\,;\,-1)$`],
        answer: 1,
        explain: String.raw`$2 + 1 = 3$ et $2 - 1 = 1$ : le couple $(2\,;\,1)$ vérifie les deux équations. Le couple $(1\,;\,2)$ ne vérifie pas la seconde ($1 - 2 = -1$).`,
      },
      {
        q: String.raw`Quelle est la solution du système $\begin{cases} y = 3x \\ x + y = 8 \end{cases}$ ?`,
        choices: [String.raw`$(6\,;\,2)$`, String.raw`$(4\,;\,4)$`, String.raw`$(2\,;\,6)$`, String.raw`$(2\,;\,3)$`],
        answer: 2,
        explain: String.raw`On remplace $y$ par $3x$ : $x + 3x = 8$, donc $x = 2$, puis $y = 3 \times 2 = 6$.`,
      },
      {
        q: "Graphiquement, un système qui a une seule solution correspond à :",
        choices: ["deux droites sécantes", "deux droites strictement parallèles", "deux droites confondues", "une droite et un point isolé"],
        answer: 0,
        explain: "Deux droites sécantes ont un seul point commun : ses coordonnées forment l'unique solution du système.",
      },
      {
        q: String.raw`Quelle est la solution du système $\begin{cases} x + y = 10 \\ x - y = 4 \end{cases}$ ?`,
        choices: [String.raw`$(3\,;\,7)$`, String.raw`$(6\,;\,4)$`, String.raw`$(7\,;\,-3)$`, String.raw`$(7\,;\,3)$`],
        answer: 3,
        explain: String.raw`En additionnant les deux équations : $2x = 14$, donc $x = 7$. Puis $y = 10 - 7 = 3$.`,
      },
      {
        q: String.raw`Quelle est la solution du système $\begin{cases} 2x + y = 7 \\ x - y = 2 \end{cases}$ ?`,
        choices: [String.raw`$(2\,;\,3)$`, String.raw`$(4\,;\,-1)$`, String.raw`$(3\,;\,1)$`, String.raw`$(3\,;\,-1)$`],
        answer: 2,
        explain: String.raw`En additionnant : $3x = 9$, donc $x = 3$. Puis $y = x - 2 = 1$. Vérification : $2 \times 3 + 1 = 7$.`,
      },
      {
        q: String.raw`Combien de solutions possède le système $\begin{cases} x + 2y = 4 \\ 2x + 4y = 5 \end{cases}$ ?`,
        choices: ["Une seule solution", "Aucune solution", "Une infinité de solutions", "Exactement deux solutions"],
        answer: 1,
        explain: String.raw`En multipliant la première équation par 2, on obtient $2x + 4y = 8$, ce qui contredit $2x + 4y = 5$. Les droites sont strictement parallèles : aucune solution.`,
      },
      {
        type: "input",
        q: String.raw`On résout le système $\begin{cases} 3x + 2y = 18 \\ 5x - 2y = 14 \end{cases}$. Combien vaut $x$ ?`,
        answer: 4,
        tolerance: 0,
        explain: String.raw`En additionnant les deux équations, les $y$ s'éliminent : $8x = 32$, donc $x = 4$ (et ensuite $y = 3$).`,
      },
      {
        q: "Au cinéma, 2 places adultes et 3 places enfants coûtent 34 €. Une place adulte et 2 places enfants coûtent 20 €. Quel est le prix d'une place adulte ?",
        choices: ["8 €", "6 €", "10 €", "7 €"],
        answer: 0,
        explain: String.raw`Avec $a$ et $e$ les deux prix : $2a + 3e = 34$ et $a + 2e = 20$. Donc $a = 20 - 2e$, puis $40 - 4e + 3e = 34$, soit $e = 6$ et $a = 20 - 12 = 8$.`,
      },
    ],
    flashcards: [
      { q: "Qu'est-ce qu'une solution d'un système de deux équations à deux inconnues ?", a: "Un couple (x ; y) qui vérifie les deux équations en même temps." },
      { q: "En quoi consiste la méthode par substitution ?", a: "Isoler une inconnue dans une équation, puis la remplacer par son expression dans l'autre équation." },
      { q: "En quoi consiste la méthode par combinaison ?", a: "Multiplier les équations pour obtenir des coefficients opposés devant une inconnue, puis additionner membre à membre pour l'éliminer." },
      { q: "Combien de solutions a un système selon la position des deux droites ?", a: "Sécantes : une seule. Strictement parallèles : aucune. Confondues : une infinité." },
      { q: "Quand préférer la substitution ?", a: "Quand une inconnue a pour coefficient 1 ou -1 : elle s'isole sans fraction." },
    ],
    exercises: [
      {
        title: "Deux systèmes, deux méthodes",
        statement: String.raw`1. Résous par substitution le système $\begin{cases} x - 2y = 1 \\ 3x + y = 17 \end{cases}$
2. Résous par combinaison le système $\begin{cases} 4x + 3y = 5 \\ 6x - 5y = 17 \end{cases}$`,
        solution: String.raw`**1.** La première équation donne $x = 1 + 2y$.

On remplace $x$ dans la seconde équation :

$3(1 + 2y) + y = 17$

$3 + 6y + y = 17$

$7y = 14$

$y = 2$

Puis $x = 1 + 2 \times 2 = 5$.

Vérification : $5 - 2 \times 2 = 1$ et $3 \times 5 + 2 = 17$.

La solution du système est le couple $(5\,;\,2)$.

**2.** On élimine $x$ : on multiplie la première équation par 3 et la seconde par 2.

$$\begin{cases} 12x + 9y = 15 \\ 12x - 10y = 34 \end{cases}$$

On soustrait la seconde équation à la première, membre à membre :

$9y - (-10y) = 15 - 34$

$19y = -19$

$y = -1$

On remplace dans $4x + 3y = 5$ : $4x - 3 = 5$, donc $4x = 8$ et $x = 2$.

Vérification dans la seconde équation : $6 \times 2 - 5 \times (-1) = 12 + 5 = 17$.

La solution du système est le couple $(2\,;\,-1)$.`,
      },
      {
        title: "Recette d'un spectacle",
        statement: String.raw`Pour un spectacle, 250 billets ont été vendus. Le billet plein tarif coûte 18 € et le billet tarif réduit coûte 11 €. La recette totale est de 3 730 €.

1. On note $x$ le nombre de billets plein tarif et $y$ le nombre de billets tarif réduit. Traduis l'énoncé par un système de deux équations.
2. Résous ce système.
3. Conclus par une phrase et vérifie ta réponse.`,
        solution: String.raw`**1.** Le nombre total de billets est 250 : $x + y = 250$.

La recette est 3 730 € : $18x + 11y = 3\,730$.

$$\begin{cases} x + y = 250 \\ 18x + 11y = 3\,730 \end{cases}$$

**2.** Par substitution : la première équation donne $y = 250 - x$.

On remplace dans la seconde :

$18x + 11(250 - x) = 3\,730$

$18x + 2\,750 - 11x = 3\,730$

$7x = 3\,730 - 2\,750 = 980$

$x = \dfrac{980}{7} = 140$

Puis $y = 250 - 140 = 110$.

**3.** Il a été vendu 140 billets plein tarif et 110 billets tarif réduit.

Vérification : $140 + 110 = 250$ billets, et $18 \times 140 + 11 \times 110 = 2\,520 + 1\,210 = 3\,730$ €. Les deux conditions de l'énoncé sont respectées.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 7. Proportions, pourcentages, évolutions
  // ---------------------------------------------------------------------------
  {
    id: "evolutions-pourcentages",
    part: PART,
    title: "Proportions, pourcentages et évolutions",
    summary: "Calculer une proportion, un taux d'évolution et un coefficient multiplicateur, puis enchaîner ou inverser des évolutions.",
    minutes: 30,
    objectives: [
      "Calculer une proportion et l'exprimer en pourcentage",
      "Calculer un taux d'évolution entre deux valeurs",
      "Passer d'un taux d'évolution au coefficient multiplicateur et inversement",
      "Calculer le taux global de plusieurs évolutions successives",
      "Trouver le taux de l'évolution réciproque et retrouver une valeur initiale",
    ],
    lesson: String.raw`## 1. Proportion et pourcentage

### Proportion

Dans un ensemble de $N$ éléments, si une partie en contient $n$, la **proportion** de cette partie est :

$$p = \dfrac{n}{N}$$

C'est un nombre compris entre 0 et 1. On l'écrit souvent en pourcentage : $0{,}35 = \dfrac{35}{100} = 35\,\%$.

Exemple : dans un groupe de 40 stagiaires, 14 ont plus de 30 ans. La proportion est $\dfrac{14}{40} = 0{,}35$, soit 35 %.

### Prendre un pourcentage d'une quantité

Prendre $t\,\%$ d'une quantité, c'est la multiplier par $\dfrac{t}{100}$.

Exemple : 15 % de 240 € valent $0{,}15 \times 240 = 36$ €.

### Proportion d'une proportion

Si une partie A représente une proportion $p_1$ de l'ensemble, et si B représente une proportion $p_2$ de A, alors B représente $p_1 \times p_2$ de l'ensemble.

Exemple : 40 % des adhérents d'un club sont des femmes et 30 % de ces femmes ont moins de 25 ans. Les femmes de moins de 25 ans représentent $0{,}40 \times 0{,}30 = 0{,}12$, soit 12 % des adhérents.

## 2. Taux d'évolution

Une quantité passe d'une valeur de départ $V_D$ à une valeur d'arrivée $V_A$. Le **taux d'évolution** est :

$$t = \dfrac{V_A - V_D}{V_D}$$

- Si $t > 0$, c'est une hausse. Si $t < 0$, c'est une baisse.
- On divise toujours par la valeur **de départ**.

### Exemple résolu 1

Un prix passe de 80 € à 92 €.

$t = \dfrac{92 - 80}{80} = \dfrac{12}{80} = 0{,}15$. Le prix a augmenté de 15 %.

## 3. Coefficient multiplicateur

Faire évoluer une quantité d'un taux $t$, c'est la **multiplier** par le coefficient multiplicateur :

$$CM = 1 + t \qquad \text{et} \qquad V_A = V_D \times CM$$

| Évolution | Taux $t$ | Coefficient multiplicateur |
|---|---|---|
| Hausse de 20 % | $0{,}20$ | $1{,}20$ |
| Hausse de 3 % | $0{,}03$ | $1{,}03$ |
| Hausse de 100 % | $1$ | $2$ |
| Baisse de 15 % | $-0{,}15$ | $0{,}85$ |
| Baisse de 50 % | $-0{,}50$ | $0{,}5$ |

- Hausse : $CM > 1$. Baisse : $0 < CM < 1$.
- Dans l'autre sens : $t = CM - 1$. Un coefficient de $0{,}93$ correspond à $t = -0{,}07$, soit une baisse de 7 %.
- On a aussi $CM = \dfrac{V_A}{V_D}$.

Exemple : un loyer de 600 € augmente de 3 %. Nouveau loyer : $600 \times 1{,}03 = 618$ €.

### Retrouver la valeur de départ

Puisque $V_A = V_D \times CM$, on a $V_D = \dfrac{V_A}{CM}$.

### Exemple résolu 2

Après une remise de 30 %, un article coûte 56 €. Quel était son prix avant la remise ?

Le coefficient multiplicateur est $1 - 0{,}30 = 0{,}70$. Donc $V_D = \dfrac{56}{0{,}70} = 80$. L'article coûtait 80 €.

Vérification : $80 \times 0{,}70 = 56$. Il ne fallait surtout pas ajouter 30 % à 56 € : les 30 % de remise ont été calculés sur le prix de départ (80 €), pas sur le prix soldé. Un pourcentage n'a de sens que si l'on sait de quelle quantité il est le pourcentage.

## 4. Évolutions successives

Quand plusieurs évolutions s'enchaînent, **les taux ne s'additionnent pas**. Ce sont les coefficients multiplicateurs qui se **multiplient** :

$$CM_{\text{global}} = CM_1 \times CM_2$$

**Méthode :**

1. Transforme chaque taux en coefficient multiplicateur.
2. Multiplie les coefficients.
3. Reviens au taux global : $t = CM_{\text{global}} - 1$.

### Exemple résolu 3

Un prix augmente de 20 %, puis baisse de 5 %.

$CM_{\text{global}} = 1{,}20 \times 0{,}95 = 1{,}14$, donc $t = 0{,}14$. Au total, le prix a augmenté de 14 % (et non de 15 %).

### Un classique

Une hausse de 10 % suivie d'une baisse de 10 % ne ramène pas au prix de départ :

$1{,}10 \times 0{,}90 = 0{,}99$. Le prix a baissé de 1 %.

## 5. Évolution réciproque

L'évolution réciproque est celle qui ramène à la valeur de départ. Son coefficient multiplicateur est **l'inverse** du premier :

$$CM_{\text{réciproque}} = \dfrac{1}{CM}$$

### Exemple résolu 4

Un prix a augmenté de 25 %. Quelle baisse le ramène à sa valeur initiale ?

$CM = 1{,}25$, donc $CM_{\text{réciproque}} = \dfrac{1}{1{,}25} = 0{,}8$ et $t = 0{,}8 - 1 = -0{,}20$.

Il faut une baisse de 20 % (et non de 25 %).

## Résumé

| Je cherche | Je calcule |
|---|---|
| La valeur d'arrivée | $V_D \times CM$ |
| La valeur de départ | $V_A \div CM$ |
| Le taux d'évolution | $\dfrac{V_A - V_D}{V_D}$ ou $CM - 1$ |
| Le taux global | produit des $CM$, puis on retire 1 |
| Le taux réciproque | $\dfrac{1}{CM} - 1$ |`,
    keyPoints: [
      String.raw`Proportion : $p = \dfrac{n}{N}$ ; prendre $t\,\%$ d'une quantité, c'est multiplier par $\dfrac{t}{100}$.`,
      String.raw`Taux d'évolution : $t = \dfrac{V_A - V_D}{V_D}$, on divise par la valeur de départ.`,
      String.raw`Coefficient multiplicateur : $CM = 1 + t$. Hausse de 20 % : $\times 1{,}20$. Baisse de 20 % : $\times 0{,}80$.`,
      "Évolutions successives : on multiplie les coefficients multiplicateurs, on n'additionne pas les taux.",
      String.raw`Évolution réciproque : coefficient $\dfrac{1}{CM}$. Valeur de départ : $V_D = \dfrac{V_A}{CM}$.`,
    ],
    pitfalls: [
      "Additionner les pourcentages de deux évolutions successives : +10 % puis +20 % ne font pas +30 % mais +32 %.",
      "Croire qu'une baisse de 20 % est annulée par une hausse de 20 % : il faut une hausse de 25 %.",
      "Pour retrouver un prix avant une hausse de 20 %, retirer 20 % du prix final au lieu de diviser par 1,20.",
      "Diviser par la valeur d'arrivée au lieu de la valeur de départ dans le calcul du taux d'évolution.",
    ],
    sources: [
      { label: "Information chiffrée : proportions et évolutions (cours PDF)", site: "maths-et-tiques.fr", url: MT + "19InformationChiffreeM.pdf" },
      { label: "Vidéos et exercices de Seconde", site: "jaicompris.com", url: "https://www.jaicompris.com/lycee/math/seconde-math.php" },
      { label: "Test de niveau DAEU B (Université de Strasbourg)", site: "sfc.unistra.fr", url: "https://sfc.unistra.fr/wp-content/uploads/2026/03/Test-de-niveau_DAEUB_Septembre-2025.pdf" },
    ],
    quiz: [
      {
        q: "Combien valent 15 % de 240 € ?",
        choices: ["16 €", "36 €", "225 €", "3,60 €"],
        answer: 1,
        explain: String.raw`$0{,}15 \times 240 = 36$. On multiplie par $\dfrac{15}{100}$, on ne divise pas par 15.`,
      },
      {
        q: "Quel est le coefficient multiplicateur associé à une hausse de 8 % ?",
        choices: ["1,8", "0,08", "1,08", "8"],
        answer: 2,
        explain: String.raw`$CM = 1 + t = 1 + 0{,}08 = 1{,}08$. Le coefficient $1{,}8$ correspondrait à une hausse de 80 %.`,
      },
      {
        q: "Par quel nombre multiplie-t-on un prix quand il baisse de 20 % ?",
        choices: ["0,8", "0,2", "1,2", "-0,2"],
        answer: 0,
        explain: String.raw`$CM = 1 - 0{,}20 = 0{,}80$. Multiplier par $0{,}2$ donnerait le montant de la baisse, pas le nouveau prix.`,
      },
      {
        q: "Un prix passe de 50 € à 60 €. Quel est le taux d'évolution ?",
        choices: ["+10 %", "+16,7 %", "+1,2 %", "+20 %"],
        answer: 3,
        explain: String.raw`$t = \dfrac{60 - 50}{50} = \dfrac{10}{50} = 0{,}20$, soit +20 %. On divise par la valeur de départ (50), pas par la valeur d'arrivée.`,
      },
      {
        q: "Un coefficient multiplicateur vaut 0,93. À quelle évolution correspond-il ?",
        choices: ["Une hausse de 93 %", "Une baisse de 7 %", "Une baisse de 93 %", "Une baisse de 0,07 %"],
        answer: 1,
        explain: String.raw`$t = CM - 1 = 0{,}93 - 1 = -0{,}07$, soit une baisse de 7 %.`,
      },
      {
        q: "Un prix augmente de 10 %, puis encore de 20 %. Quelle est l'évolution globale ?",
        choices: ["+30 %", "+22 %", "+32 %", "+200 %"],
        answer: 2,
        explain: String.raw`On multiplie les coefficients : $1{,}10 \times 1{,}20 = 1{,}32$, soit une hausse globale de 32 %. Les taux ne s'additionnent pas.`,
      },
      {
        type: "input",
        q: "Après une hausse de 20 %, un article coûte 120 €. Quel était son prix avant la hausse, en euros ?",
        answer: 100,
        tolerance: 0.01,
        unit: "€",
        explain: String.raw`$V_D = \dfrac{V_A}{CM} = \dfrac{120}{1{,}20} = 100$. Retirer 20 % de 120 € donnerait 96 €, ce qui est faux.`,
      },
      {
        q: "Un prix a baissé de 20 %. Quelle hausse le ramène à sa valeur initiale ?",
        choices: ["+25 %", "+20 %", "+80 %", "+125 %"],
        answer: 0,
        explain: String.raw`Le coefficient réciproque est $\dfrac{1}{0{,}8} = 1{,}25$, soit une hausse de 25 %.`,
      },
    ],
    flashcards: [
      { q: "Quelle est la formule du taux d'évolution ?", a: String.raw`$t = \dfrac{V_A - V_D}{V_D}$ (valeur d'arrivée moins valeur de départ, divisé par la valeur de départ).` },
      { q: "Quel lien entre taux d'évolution et coefficient multiplicateur ?", a: String.raw`$CM = 1 + t$ et $t = CM - 1$. Exemple : baisse de 15 % donne $CM = 0{,}85$.` },
      { q: "Comment calculer le taux global de deux évolutions successives ?", a: "On multiplie les deux coefficients multiplicateurs, puis on retire 1." },
      { q: "Comment trouver l'évolution réciproque ?", a: String.raw`Son coefficient multiplicateur est $\dfrac{1}{CM}$. Exemple : après +25 %, il faut $\dfrac{1}{1{,}25} = 0{,}8$, soit une baisse de 20 %.` },
      { q: "Comment retrouver une valeur de départ quand on connaît la valeur d'arrivée et le taux ?", a: String.raw`On divise par le coefficient multiplicateur : $V_D = \dfrac{V_A}{CM}$.` },
      { q: "Comment calculer la proportion d'une proportion ?", a: "On multiplie les deux proportions. Exemple : 30 % de 40 % représentent 0,30 × 0,40 = 0,12, soit 12 % du total." },
    ],
    exercises: [
      {
        title: "Évolution du nombre d'adhérents",
        statement: String.raw`Une association comptait 400 adhérents en 2023. Ce nombre a augmenté de 15 % en 2024, puis a baissé de 10 % en 2025.

1. Calcule le nombre d'adhérents en 2024.
2. Calcule le nombre d'adhérents en 2025.
3. Détermine le taux d'évolution global entre 2023 et 2025.
4. Quel taux d'évolution faudrait-il en 2026 pour revenir à 400 adhérents ? Arrondis à 0,1 % près.`,
        solution: String.raw`**1.** Une hausse de 15 % correspond au coefficient multiplicateur $1 + 0{,}15 = 1{,}15$.

$400 \times 1{,}15 = 460$. Il y avait 460 adhérents en 2024.

**2.** Une baisse de 10 % correspond au coefficient multiplicateur $1 - 0{,}10 = 0{,}90$.

$460 \times 0{,}90 = 414$. Il y avait 414 adhérents en 2025.

**3.** Le coefficient multiplicateur global est le produit des deux coefficients :

$CM_{\text{global}} = 1{,}15 \times 0{,}90 = 1{,}035$

$t = 1{,}035 - 1 = 0{,}035$

Entre 2023 et 2025, le nombre d'adhérents a augmenté de 3,5 % (et non de $15 - 10 = 5$ %).

Vérification : $400 \times 1{,}035 = 414$.

**4.** On cherche l'évolution réciproque de l'évolution globale. Son coefficient multiplicateur est :

$\dfrac{1}{1{,}035} \approx 0{,}966$ (ou directement $\dfrac{400}{414} \approx 0{,}966$)

$t \approx 0{,}966 - 1 = -0{,}034$

Il faudrait une baisse d'environ 3,4 % en 2026 pour revenir à 400 adhérents.`,
      },
      {
        title: "Soldes et proportions",
        statement: String.raw`**Partie A.** Pendant les soldes, une veste est affichée 84 € après une remise de 30 %.

1. Quel était le prix de la veste avant les soldes ?
2. En deuxième démarque, le magasin accorde 20 % de remise supplémentaire sur le prix soldé. Quel est le nouveau prix ?
3. Quel est le pourcentage de remise global par rapport au prix de départ ?

**Partie B.** Le magasin a vendu 250 articles pendant les soldes. Les vestes représentent 40 % des articles vendus, et 30 % des vestes vendues sont de taille M.

4. Combien de vestes de taille M ont été vendues ?
5. Quelle proportion des articles vendus cela représente-t-il ?`,
        solution: String.raw`**Partie A.**

**1.** Une remise de 30 % correspond au coefficient multiplicateur $1 - 0{,}30 = 0{,}70$.

Prix initial $= \dfrac{84}{0{,}70} = 120$. La veste coûtait 120 € avant les soldes.

Vérification : $120 \times 0{,}70 = 84$.

**2.** Une remise de 20 % correspond au coefficient $0{,}80$.

$84 \times 0{,}80 = 67{,}20$. Le nouveau prix est 67,20 €.

**3.** Coefficient multiplicateur global : $0{,}70 \times 0{,}80 = 0{,}56$.

$t = 0{,}56 - 1 = -0{,}44$

La remise globale est de 44 % (et non de 50 %). Vérification : $120 \times 0{,}56 = 67{,}20$.

**Partie B.**

**4.** Nombre de vestes vendues : $0{,}40 \times 250 = 100$.

Nombre de vestes de taille M : $0{,}30 \times 100 = 30$.

Le magasin a vendu 30 vestes de taille M.

**5.** Proportion : $\dfrac{30}{250} = 0{,}12$, soit 12 % des articles vendus.

On retrouve ce résultat en multipliant les proportions : $0{,}40 \times 0{,}30 = 0{,}12$.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // 8. Statistiques (1)
  // ---------------------------------------------------------------------------
  {
    id: "statistiques-1",
    part: PART,
    title: "Statistiques : effectifs, moyenne, médiane",
    summary: "Lire un tableau ou un diagramme statistique et résumer une série par sa moyenne, sa médiane et son étendue.",
    minutes: 30,
    objectives: [
      "Calculer des effectifs, des effectifs cumulés et des fréquences",
      "Calculer une moyenne simple et une moyenne pondérée",
      "Déterminer la médiane d'une série, donnée en liste ou en tableau",
      "Calculer l'étendue d'une série",
      "Lire un diagramme en bâtons et un diagramme circulaire",
    ],
    lesson: String.raw`## 1. Le vocabulaire

Une étude statistique porte sur une **population** (des personnes, des objets...) dont on observe un **caractère** (une note, un âge, un nombre d'enfants...). Les résultats observés forment une **série statistique**.

- L'**effectif** d'une valeur est le nombre de fois où elle apparaît.
- L'**effectif total**, noté $N$, est le nombre total de données.
- La **fréquence** d'une valeur est la proportion qu'elle représente :

$$f = \dfrac{\text{effectif de la valeur}}{\text{effectif total}}$$

Une fréquence est un nombre entre 0 et 1, souvent écrit en pourcentage. La somme de toutes les fréquences vaut 1 (ou 100 %).

## 2. La moyenne

### Moyenne simple

On additionne toutes les valeurs et on divise par leur nombre :

$$\bar{x} = \dfrac{\text{somme des valeurs}}{N}$$

### Moyenne pondérée

Quand les valeurs $x_1, x_2, \dots$ ont des effectifs (ou des coefficients) $n_1, n_2, \dots$ :

$$\bar{x} = \dfrac{n_1 x_1 + n_2 x_2 + \dots + n_p x_p}{n_1 + n_2 + \dots + n_p}$$

On multiplie chaque valeur par son effectif, on additionne, et on divise par l'effectif **total** (pas par le nombre de valeurs différentes).

Exemple avec des coefficients : 12 (coefficient 2), 9 (coefficient 3) et 15 (coefficient 1).

$\bar{x} = \dfrac{2 \times 12 + 3 \times 9 + 1 \times 15}{2 + 3 + 1} = \dfrac{66}{6} = 11$

## 3. La médiane

La **médiane** est une valeur qui partage la série, **rangée dans l'ordre croissant**, en deux groupes de même effectif : au moins la moitié des valeurs lui sont inférieures ou égales, au moins la moitié lui sont supérieures ou égales.

**Méthode :**

1. Range les valeurs dans l'ordre croissant.
2. Compte l'effectif total $N$.
3. Si $N$ est **impair**, la médiane est la valeur du milieu, de rang $\dfrac{N + 1}{2}$.
4. Si $N$ est **pair**, la médiane est la demi-somme des deux valeurs du milieu, de rangs $\dfrac{N}{2}$ et $\dfrac{N}{2} + 1$.

Exemple avec $N = 6$ : pour la série 3 ; 5 ; 8 ; 10 ; 11 ; 20, les valeurs du milieu sont la 3e et la 4e. La médiane est $\dfrac{8 + 10}{2} = 9$.

La médiane ne tient pas compte des valeurs extrêmes, alors que la moyenne y est sensible. Si on remplace 20 par 200 dans la série précédente, la médiane reste 9, mais la moyenne passe de 9,5 à 39,5.

## 4. L'étendue

L'**étendue** est la différence entre la plus grande et la plus petite valeur :

$$e = \text{valeur maximale} - \text{valeur minimale}$$

Elle mesure la dispersion de la série : plus elle est grande, plus les valeurs sont étalées.

### Exemple résolu 1 : une liste

Notes d'un stagiaire : 8 ; 12 ; 15 ; 9 ; 11 ; 14 ; 8.

- **Moyenne :** $\dfrac{8 + 12 + 15 + 9 + 11 + 14 + 8}{7} = \dfrac{77}{7} = 11$.
- **Médiane :** série ordonnée : 8 ; 8 ; 9 ; **11** ; 12 ; 14 ; 15. $N = 7$ est impair, la médiane est la 4e valeur : 11.
- **Étendue :** $15 - 8 = 7$.

### Exemple résolu 2 : un tableau d'effectifs

On a relevé le nombre d'enfants de 25 familles. Les **effectifs cumulés croissants** (ECC) s'obtiennent en additionnant les effectifs au fur et à mesure.

| Nombre d'enfants | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Effectif | 4 | 7 | 9 | 3 | 2 |
| ECC | 4 | 11 | 20 | 23 | 25 |
| Fréquence | 16 % | 28 % | 36 % | 12 % | 8 % |

- **Fréquence** de la valeur 2 : $\dfrac{9}{25} = 0{,}36$, soit 36 %.
- **Moyenne :** $\bar{x} = \dfrac{4 \times 0 + 7 \times 1 + 9 \times 2 + 3 \times 3 + 2 \times 4}{25} = \dfrac{42}{25} = 1{,}68$ enfant par famille.
- **Médiane :** $N = 25$ est impair, on cherche la valeur de rang $\dfrac{25 + 1}{2} = 13$. D'après les ECC, les valeurs de rang 12 à 20 sont égales à 2. La médiane est 2.
- **Étendue :** $4 - 0 = 4$.
- **Lecture de l'ECC :** 20 familles ont 2 enfants ou moins.

## 5. Lire un diagramme

| Diagramme | Comment le lire |
|---|---|
| En bâtons | La hauteur de chaque bâton donne l'effectif (ou la fréquence) de la valeur écrite en dessous |
| Circulaire | L'angle de chaque secteur est proportionnel à l'effectif : angle $=$ fréquence $\times\ 360°$ |
| Tableau | On repère la ligne des valeurs et la ligne des effectifs, puis on calcule $N$ |

Exemple : dans le tableau précédent, les familles de 2 enfants seraient représentées par un secteur de $0{,}36 \times 360 = 129{,}6°$.

Avant tout calcul, lis le titre, la légende et les unités des axes : c'est là que se trouvent la population étudiée et le caractère observé.`,
    keyPoints: [
      "Fréquence = effectif de la valeur divisé par l'effectif total ; la somme des fréquences vaut 1.",
      "Moyenne pondérée : somme des produits (valeur × effectif) divisée par l'effectif total.",
      "Médiane : valeur centrale de la série rangée dans l'ordre croissant ; demi-somme des deux valeurs centrales si l'effectif est pair.",
      "Étendue = valeur maximale moins valeur minimale.",
      "Dans un diagramme circulaire, l'angle d'un secteur vaut la fréquence multipliée par 360°.",
    ],
    pitfalls: [
      "Chercher la médiane sans avoir rangé les valeurs dans l'ordre croissant.",
      "Dans une moyenne pondérée, diviser par le nombre de valeurs différentes au lieu de l'effectif total.",
      "Confondre la médiane (une valeur de la série ou entre deux valeurs) avec son rang dans la série.",
      "Oublier les effectifs en calculant l'étendue ou la médiane à partir d'un tableau.",
    ],
    sources: [
      { label: "Statistiques (cours PDF)", site: "maths-et-tiques.fr", url: MT + "19StatistiquesM.pdf" },
      { label: "Statistiques (cours de Seconde)", site: "xymaths.fr", url: XY2 + "Cours-Statistiques.php" },
      { label: "Vidéos et exercices de Seconde", site: "jaicompris.com", url: "https://www.jaicompris.com/lycee/math/seconde-math.php" },
    ],
    quiz: [
      {
        q: "Quelle est la moyenne de la série 3 ; 7 ; 8 ?",
        choices: ["7", "6", "18", "5"],
        answer: 1,
        explain: String.raw`$\dfrac{3 + 7 + 8}{3} = \dfrac{18}{3} = 6$. La valeur 7 est la médiane, pas la moyenne.`,
      },
      {
        q: "Dans un groupe de 48 personnes, 12 portent des lunettes. Quelle est la fréquence des porteurs de lunettes ?",
        choices: ["4", "0,12", "0,25", "0,36"],
        answer: 2,
        explain: String.raw`$f = \dfrac{12}{48} = 0{,}25$, soit 25 %. Une fréquence est toujours comprise entre 0 et 1.`,
      },
      {
        q: "Quelle est la médiane de la série 3 ; 9 ; 5 ; 12 ; 7 ?",
        choices: ["7", "5", "7,2", "9"],
        answer: 0,
        explain: "On range d'abord : 3 ; 5 ; 7 ; 9 ; 12. Il y a 5 valeurs, la médiane est la 3e : 7. La valeur 5 est au milieu de la liste non rangée et 7,2 est la moyenne.",
      },
      {
        q: "Quelle est l'étendue de la série 12 ; 5 ; 19 ; 8 ?",
        choices: ["4", "11", "19", "14"],
        answer: 3,
        explain: String.raw`Étendue = maximum $-$ minimum $= 19 - 5 = 14$. On ne prend pas la première et la dernière valeur de la liste.`,
      },
      {
        q: "Quelle est la médiane de la série 4 ; 6 ; 10 ; 14 ?",
        choices: ["6", "8", "10", "8,5"],
        answer: 1,
        explain: String.raw`L'effectif est pair (4 valeurs) : la médiane est la demi-somme des deux valeurs centrales, $\dfrac{6 + 10}{2} = 8$. La moyenne, elle, vaut 8,5.`,
      },
      {
        q: "Un candidat obtient 10 à une épreuve de coefficient 1 et 14 à une épreuve de coefficient 3. Quelle est sa moyenne ?",
        choices: ["12", "6", "13", "52"],
        answer: 2,
        explain: String.raw`$\dfrac{1 \times 10 + 3 \times 14}{1 + 3} = \dfrac{52}{4} = 13$. La moyenne simple (12) ne tient pas compte des coefficients.`,
      },
      {
        type: "input",
        q: "Dans une série, la valeur 1 a pour effectif 5, la valeur 2 a pour effectif 3 et la valeur 3 a pour effectif 2. Quelle est la moyenne de cette série ?",
        answer: 1.7,
        tolerance: 0.01,
        explain: String.raw`$\bar{x} = \dfrac{5 \times 1 + 3 \times 2 + 2 \times 3}{5 + 3 + 2} = \dfrac{17}{10} = 1{,}7$. On divise par l'effectif total 10, pas par 3.`,
      },
      {
        q: "Une série de 5 notes a pour moyenne 11. On ajoute une sixième note égale à 17. Quelle est la nouvelle moyenne ?",
        choices: ["12", "14", "11,5", "13,4"],
        answer: 0,
        explain: String.raw`La somme des 5 notes est $5 \times 11 = 55$. Avec la sixième : $55 + 17 = 72$, et $\dfrac{72}{6} = 12$. Faire la moyenne de 11 et 17 (14) est faux, car 11 compte pour 5 notes.`,
      },
    ],
    flashcards: [
      { q: "Comment calcule-t-on une fréquence ?", a: "Effectif de la valeur divisé par l'effectif total. Le résultat est entre 0 et 1 (ou en pourcentage)." },
      { q: "Comment calcule-t-on une moyenne pondérée ?", a: "On multiplie chaque valeur par son effectif (ou coefficient), on additionne ces produits, puis on divise par la somme des effectifs (ou coefficients)." },
      { q: "Comment trouver la médiane d'une série ?", a: "On range les valeurs dans l'ordre croissant. Effectif impair : valeur du milieu. Effectif pair : demi-somme des deux valeurs du milieu." },
      { q: "Qu'est-ce que l'étendue ?", a: "La différence entre la plus grande et la plus petite valeur de la série." },
      { q: "À quoi servent les effectifs cumulés croissants ?", a: "À repérer le rang des valeurs dans un tableau, donc à trouver la médiane, et à répondre aux questions du type « combien ont au plus... »." },
      { q: "Dans un diagramme circulaire, quel angle pour une fréquence de 20 % ?", a: String.raw`$0{,}20 \times 360 = 72°$. L'angle est proportionnel à la fréquence.` },
    ],
    exercises: [
      {
        title: "Notes d'un groupe de stagiaires",
        statement: String.raw`Voici les notes obtenues à un devoir par un groupe de stagiaires.

| Note | 6 | 8 | 10 | 12 | 14 | 16 |
|---|---|---|---|---|---|---|
| Effectif | 2 | 3 | 5 | 6 | 3 | 1 |

1. Quel est l'effectif total ?
2. Calcule la moyenne du groupe.
3. Complète le tableau avec les effectifs cumulés croissants, puis détermine la médiane.
4. Calcule l'étendue de la série.
5. Quelle est la fréquence, en pourcentage, des stagiaires ayant obtenu au moins 12 ?`,
        solution: String.raw`**1.** $N = 2 + 3 + 5 + 6 + 3 + 1 = 20$. Le groupe compte 20 stagiaires.

**2.** $\bar{x} = \dfrac{2 \times 6 + 3 \times 8 + 5 \times 10 + 6 \times 12 + 3 \times 14 + 1 \times 16}{20}$

$\bar{x} = \dfrac{12 + 24 + 50 + 72 + 42 + 16}{20} = \dfrac{216}{20} = 10{,}8$

La moyenne du groupe est 10,8.

**3.**

| Note | 6 | 8 | 10 | 12 | 14 | 16 |
|---|---|---|---|---|---|---|
| Effectif | 2 | 3 | 5 | 6 | 3 | 1 |
| ECC | 2 | 5 | 10 | 16 | 19 | 20 |

L'effectif total 20 est pair : la médiane est la demi-somme des valeurs de rang 10 et de rang 11.

D'après les ECC, la 10e note est 10 (les notes de rang 6 à 10 valent 10) et la 11e note est 12 (les notes de rang 11 à 16 valent 12).

Médiane $= \dfrac{10 + 12}{2} = 11$.

Au moins la moitié des stagiaires ont 11 ou moins, au moins la moitié ont 11 ou plus.

**4.** Étendue $= 16 - 6 = 10$.

**5.** Nombre de stagiaires ayant au moins 12 : $6 + 3 + 1 = 10$.

$f = \dfrac{10}{20} = 0{,}5$, soit 50 % des stagiaires.`,
      },
      {
        title: "Moyenne à coefficients et diagramme circulaire",
        statement: String.raw`**Partie A.** Un candidat a obtenu les notes suivantes.

| Matière | Mathématiques | Physique | Français |
|---|---|---|---|
| Note sur 20 | 9 | 11 | 13 |
| Coefficient | 4 | 3 | 2 |

1. Calcule sa moyenne pondérée, arrondie au centième.
2. Il lui reste l'épreuve d'anglais, de coefficient 1. Quelle note minimale doit-il obtenir pour que sa moyenne générale soit au moins égale à 10,5 ?

**Partie B.** On a interrogé 180 personnes sur leur mode de transport principal : 90 utilisent la voiture, 54 le bus et 36 le vélo.

3. Calcule la fréquence de chaque mode de transport, en pourcentage.
4. On veut représenter ces résultats par un diagramme circulaire. Calcule l'angle de chaque secteur.`,
        solution: String.raw`**Partie A.**

**1.** $\bar{x} = \dfrac{4 \times 9 + 3 \times 11 + 2 \times 13}{4 + 3 + 2} = \dfrac{36 + 33 + 26}{9} = \dfrac{95}{9} \approx 10{,}56$

Sa moyenne pondérée est environ 10,56.

**2.** On note $x$ la note d'anglais. Le total des coefficients devient $9 + 1 = 10$ et le total des points devient $95 + x$.

On veut : $\dfrac{95 + x}{10} \geq 10{,}5$

$95 + x \geq 105$

$x \geq 10$

Il doit obtenir au moins 10 en anglais. Vérification : $\dfrac{95 + 10}{10} = 10{,}5$.

**Partie B.**

**3.** Effectif total : $90 + 54 + 36 = 180$.

- Voiture : $\dfrac{90}{180} = 0{,}50$, soit 50 %.
- Bus : $\dfrac{54}{180} = 0{,}30$, soit 30 %.
- Vélo : $\dfrac{36}{180} = 0{,}20$, soit 20 %.

Vérification : $50 + 30 + 20 = 100$ %.

**4.** L'angle d'un secteur est égal à la fréquence multipliée par 360°.

- Voiture : $0{,}50 \times 360 = 180°$
- Bus : $0{,}30 \times 360 = 108°$
- Vélo : $0{,}20 \times 360 = 72°$

Vérification : $180 + 108 + 72 = 360°$.`,
      },
    ],
  },
];
