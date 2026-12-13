// Chimie DAEU B : deux examens blancs originaux bâtis sur le programme de chimie de l'Artois.
const BASED_ON =
  "Sujet d'entraînement original, bâti sur le programme de chimie du DAEU B de l'Université d'Artois. À l'Artois, la chimie est évaluée en contrôle continu en présentiel et par un contrôle terminal à distance, et l'université ne publie pas d'annales : ce sujet n'est donc pas une annale.";

export default [
  {
    id: "chimie-blanc-1",
    subject: "chimie",
    title: "Chimie · sujet blanc n° 1 (niveau 1)",
    subtitle: "Atome et ions, mole et solutions, tableau d'avancement, chimie organique",
    duration: 120,
    calculator: "Autorisée (à confirmer sur ta convocation)",
    intro:
      "Durée : 2 heures. Le sujet comporte quatre parties indépendantes, notées sur 20 points au total, faites de questions courtes que tu peux traiter dans l'ordre de ton choix. Numérote tes réponses comme dans l'énoncé. Toute réponse doit être justifiée : écris la formule littérale avant le calcul et donne chaque résultat avec son unité. Les données utiles sont fournies au début de chaque partie. Le soin et la clarté de la rédaction sont pris en compte.",
    basedOn:
      BASED_ON +
      " Le format (nombreuses questions courtes et indépendantes couvrant tout le programme) s'inspire de l'examen final de chimie du DAEU B de l'Université d'Orléans de juin 2018. Les énoncés sont originaux.",
    sections: [
      {
        title: "Partie 1 · Atome, ions et solide ionique",
        points: 5,
        rows: 14,
        statement: String.raw`**Données :** masse d'un nucléon $m_n = 1{,}67 \times 10^{-27}\ \mathrm{kg}$ ; numéros atomiques : magnésium $Z = 12$, chlore $Z = 17$.

On s'intéresse à l'atome de magnésium $^{24}_{12}\mathrm{Mg}$ et à l'atome de chlore $^{35}_{17}\mathrm{Cl}$.

1. Donne la composition (protons, neutrons, électrons) de l'atome de magnésium. *(0,75 pt)*
2. Calcule la masse approchée de cet atome. *(0,5 pt)*
3. Écris la structure électronique en couches K, L, M de l'atome de magnésium et celle de l'atome de chlore. Indique pour chacun le nombre d'électrons de valence. *(1 pt)*
4. Énonce la règle de l'octet. Déduis-en la formule de l'ion formé par le magnésium et celle de l'ion formé par le chlore. *(1 pt)*
5. Donne la composition de l'ion chlorure obtenu à partir de l'atome $^{35}_{17}\mathrm{Cl}$. *(0,5 pt)*
6. Il existe aussi un atome de chlore noté $^{37}_{17}\mathrm{Cl}$. Comment appelle-t-on ces deux atomes de chlore ? En quoi diffèrent-ils ? *(0,5 pt)*
7. Le chlorure de magnésium est un solide ionique. Donne sa formule statistique en justifiant, puis écris l'équation de sa dissolution dans l'eau. *(0,75 pt)*`,
        solution: String.raw`**1.** $Z = 12$ : 12 protons. $A = 24$ : 24 nucléons, donc $24 - 12 = 12$ neutrons. L'atome est électriquement neutre : 12 électrons.

**2.** La masse des électrons est négligeable devant celle du noyau :

$$m \approx A \times m_n = 24 \times 1{,}67 \times 10^{-27} = 4{,}01 \times 10^{-26}\ \mathrm{kg}$$

**3.** Magnésium (12 électrons) : $(K)^2(L)^8(M)^2$, soit 2 électrons de valence.

Chlore (17 électrons) : $(K)^2(L)^8(M)^7$, soit 7 électrons de valence.

**4.** Règle de l'octet : un atome tend à acquérir 8 électrons sur sa couche externe, comme le gaz noble le plus proche, en gagnant, en perdant ou en partageant des électrons.

- Le magnésium perd ses 2 électrons de valence ; sa couche externe devient la couche L, saturée à 8 électrons. Il forme l'ion $\mathrm{Mg^{2+}}$.
- Le chlore gagne 1 électron pour compléter sa couche M à 8 électrons. Il forme l'ion chlorure $\mathrm{Cl^-}$.

**5.** L'ion $\mathrm{Cl^-}$ a le même noyau que l'atome : 17 protons et $35 - 17 = 18$ neutrons. Il possède un électron de plus que l'atome : $17 + 1 = 18$ électrons.

**6.** Ce sont des **isotopes** : ils ont le même nombre de protons (17, c'est le même élément) mais pas le même nombre de neutrons (18 pour l'un, $37 - 17 = 20$ pour l'autre).

**7.** Un solide ionique est électriquement neutre. L'ion $\mathrm{Mg^{2+}}$ porte 2 charges positives et l'ion $\mathrm{Cl^-}$ 1 charge négative : il faut 2 ions chlorure pour 1 ion magnésium. Formule statistique : $\mathrm{MgCl_2}$.

Dissolution : $\mathrm{MgCl_2(s) \rightarrow Mg^{2+}(aq) + 2\,Cl^-(aq)}$`,
      },
      {
        title: "Partie 2 · Mole, solutions et dilution",
        points: 6,
        rows: 16,
        statement: String.raw`**Données :** $M(\mathrm{H}) = 1{,}0$ ; $M(\mathrm{C}) = 12{,}0$ ; $M(\mathrm{O}) = 16{,}0$ g/mol ; $M(\mathrm{CaCl_2}) = 111{,}1$ g/mol ; constante d'Avogadro $N_A = 6{,}02 \times 10^{23}\ \mathrm{mol^{-1}}$ ; volume molaire des gaz $V_m = 24{,}0$ L/mol.

**A. Une solution de glucose**

Le glucose a pour formule brute $\mathrm{C_6H_{12}O_6}$. On veut préparer $V = 250{,}0$ mL d'une solution aqueuse $S_0$ de glucose de concentration $c_0 = 0{,}100$ mol/L.

1. Calcule la masse molaire du glucose. *(0,5 pt)*
2. Calcule la masse de glucose à peser. *(0,75 pt)*
3. Nomme la verrerie utilisée pour préparer cette solution et décris le protocole en quelques lignes. *(1 pt)*
4. Calcule la concentration en masse de la solution $S_0$. *(0,5 pt)*
5. Combien de molécules de glucose la solution $S_0$ contient-elle ? *(0,5 pt)*
6. On veut préparer 100,0 mL d'une solution $S_1$ dix fois moins concentrée que $S_0$. Donne le facteur de dilution, le volume de $S_0$ à prélever et la verrerie à utiliser. *(1 pt)*

**B. Une solution ionique**

On dissout 1,11 g de chlorure de calcium $\mathrm{CaCl_2}$ dans de l'eau pour obtenir 100,0 mL de solution.

7. Écris l'équation de dissolution et calcule la concentration $c$ en soluté apporté. *(0,75 pt)*
8. Déduis-en les concentrations $[\mathrm{Ca^{2+}}]$ et $[\mathrm{Cl^-}]$. *(0,5 pt)*

**C. Un gaz**

9. Quel volume occupent 0,150 mol de dioxyde de carbone gazeux dans les conditions où $V_m = 24{,}0$ L/mol ? Quelle est la masse de ce gaz ? *(0,5 pt)*`,
        solution: String.raw`**A.**

**1.** $M = 6 \times 12{,}0 + 12 \times 1{,}0 + 6 \times 16{,}0 = 72{,}0 + 12{,}0 + 96{,}0 = 180{,}0$ g/mol.

**2.** $n = c_0 \times V = 0{,}100 \times 0{,}2500 = 2{,}50 \times 10^{-2}$ mol.

$m = n \times M = 2{,}50 \times 10^{-2} \times 180{,}0 = 4{,}50$ g.

**3.** Verrerie : balance et coupelle de pesée, entonnoir, fiole jaugée de 250,0 mL avec bouchon, pissette d'eau distillée.

On pèse 4,50 g de glucose. On l'introduit dans la fiole jaugée avec l'entonnoir, en rinçant la coupelle et l'entonnoir à l'eau distillée. On remplit la fiole aux trois quarts, on bouche et on agite jusqu'à dissolution complète. On complète avec de l'eau distillée jusqu'au trait de jauge, puis on bouche et on homogénéise.

**4.** $c_m = c_0 \times M = 0{,}100 \times 180{,}0 = 18{,}0$ g/L (ou $c_m = \dfrac{m}{V} = \dfrac{4{,}50}{0{,}2500} = 18{,}0$ g/L).

**5.** $N = n \times N_A = 2{,}50 \times 10^{-2} \times 6{,}02 \times 10^{23} = 1{,}51 \times 10^{22}$ molécules.

**6.** Facteur de dilution : $F = 10$.

Volume à prélever : $V_0 = \dfrac{V_1}{F} = \dfrac{100{,}0}{10} = 10{,}0$ mL.

On prélève 10,0 mL de $S_0$ avec une pipette jaugée de 10,0 mL (munie d'une propipette), on les verse dans une fiole jaugée de 100,0 mL, on complète à l'eau distillée jusqu'au trait de jauge et on homogénéise. La solution $S_1$ a pour concentration $c_1 = 1{,}00 \times 10^{-2}$ mol/L.

**B.**

**7.** $\mathrm{CaCl_2(s) \rightarrow Ca^{2+}(aq) + 2\,Cl^-(aq)}$

$n = \dfrac{m}{M} = \dfrac{1{,}11}{111{,}1} = 1{,}00 \times 10^{-2}$ mol, donc $c = \dfrac{n}{V} = \dfrac{1{,}00 \times 10^{-2}}{0{,}1000} = 0{,}100$ mol/L.

**8.** D'après l'équation de dissolution : $[\mathrm{Ca^{2+}}] = c = 0{,}100$ mol/L et $[\mathrm{Cl^-}] = 2c = 0{,}200$ mol/L.

**C.**

**9.** $V = n \times V_m = 0{,}150 \times 24{,}0 = 3{,}60$ L.

$M(\mathrm{CO_2}) = 12{,}0 + 2 \times 16{,}0 = 44{,}0$ g/mol, donc $m = n \times M = 0{,}150 \times 44{,}0 = 6{,}60$ g.`,
      },
      {
        title: "Partie 3 · Réaction du zinc avec un acide : tableau d'avancement",
        points: 5,
        rows: 16,
        statement: String.raw`**Données :** $M(\mathrm{Zn}) = 65{,}4$ g/mol ; volume molaire des gaz $V_m = 24{,}0$ L/mol ; couples oxydant/réducteur : $\mathrm{Zn^{2+}/Zn}$ et $\mathrm{H^+/H_2}$.

On introduit $m = 1{,}31$ g de zinc en poudre dans $V = 50{,}0$ mL d'acide chlorhydrique contenant des ions $\mathrm{H^+}$ à la concentration $c = 1{,}00$ mol/L. Un gaz se dégage : le dihydrogène. La transformation est totale et le volume de la solution reste égal à 50,0 mL.

1. Écris la demi-équation de chaque couple, puis montre que l'équation de la réaction est $\mathrm{Zn + 2\,H^+ \rightarrow Zn^{2+} + H_2}$. *(1 pt)*
2. Dans cette réaction, quel est l'oxydant ? Quel est le réducteur ? *(0,5 pt)*
3. Calcule les quantités de matière initiales de zinc et d'ions $\mathrm{H^+}$. *(0,75 pt)*
4. Dresse le tableau d'avancement de la transformation. *(1 pt)*
5. Détermine l'avancement maximal et le réactif limitant. *(0,75 pt)*
6. Calcule le volume de dihydrogène dégagé. *(0,5 pt)*
7. Calcule les concentrations finales des ions $\mathrm{Zn^{2+}}$ et $\mathrm{H^+}$ dans la solution. *(0,5 pt)*`,
        solution: String.raw`**1.** Couple $\mathrm{Zn^{2+}/Zn}$ : $\mathrm{Zn^{2+} + 2\,e^- = Zn}$. Le zinc métallique est le réactif : il est oxydé, $\mathrm{Zn = Zn^{2+} + 2\,e^-}$.

Couple $\mathrm{H^+/H_2}$ : $\mathrm{2\,H^+ + 2\,e^- = H_2}$.

Les deux demi-équations font intervenir 2 électrons. On les additionne :

$$\mathrm{Zn + 2\,H^+ \rightarrow Zn^{2+} + H_2}$$

Vérification : charge $+2$ de chaque côté ; 1 Zn et 2 H de chaque côté.

**2.** L'ion $\mathrm{H^+}$ capte des électrons : c'est l'**oxydant**. Le zinc cède des électrons : c'est le **réducteur**.

**3.** $n_0(\mathrm{Zn}) = \dfrac{m}{M} = \dfrac{1{,}31}{65{,}4} = 2{,}00 \times 10^{-2}$ mol.

$n_0(\mathrm{H^+}) = c \times V = 1{,}00 \times 50{,}0 \times 10^{-3} = 5{,}00 \times 10^{-2}$ mol.

**4.** Quantités en mol :

| État | Avancement | $\mathrm{Zn}$ | $+\ 2\,\mathrm{H^+}$ | $\rightarrow\ \mathrm{Zn^{2+}}$ | $+\ \mathrm{H_2}$ |
|---|---|---|---|---|---|
| Initial | $0$ | $2{,}00 \times 10^{-2}$ | $5{,}00 \times 10^{-2}$ | $0$ | $0$ |
| En cours | $x$ | $2{,}00 \times 10^{-2} - x$ | $5{,}00 \times 10^{-2} - 2x$ | $x$ | $x$ |
| Final | $x_{max}$ | $2{,}00 \times 10^{-2} - x_{max}$ | $5{,}00 \times 10^{-2} - 2x_{max}$ | $x_{max}$ | $x_{max}$ |

**5.** Si le zinc est limitant : $2{,}00 \times 10^{-2} - x_{max} = 0$, soit $x_{max} = 2{,}00 \times 10^{-2}$ mol.

Si l'ion $\mathrm{H^+}$ est limitant : $5{,}00 \times 10^{-2} - 2x_{max} = 0$, soit $x_{max} = 2{,}50 \times 10^{-2}$ mol.

On retient la plus petite valeur : $x_{max} = 2{,}00 \times 10^{-2}$ mol. **Le zinc est le réactif limitant** ; l'acide est en excès.

**6.** $n(\mathrm{H_2}) = x_{max} = 2{,}00 \times 10^{-2}$ mol.

$V(\mathrm{H_2}) = n \times V_m = 2{,}00 \times 10^{-2} \times 24{,}0 = 0{,}480$ L, soit 480 mL.

**7.** $n(\mathrm{Zn^{2+}}) = x_{max} = 2{,}00 \times 10^{-2}$ mol, donc $[\mathrm{Zn^{2+}}] = \dfrac{2{,}00 \times 10^{-2}}{50{,}0 \times 10^{-3}} = 0{,}400$ mol/L.

$n(\mathrm{H^+}) = 5{,}00 \times 10^{-2} - 2 \times 2{,}00 \times 10^{-2} = 1{,}00 \times 10^{-2}$ mol, donc $[\mathrm{H^+}] = \dfrac{1{,}00 \times 10^{-2}}{50{,}0 \times 10^{-3}} = 0{,}200$ mol/L.`,
      },
      {
        title: "Partie 4 · Chimie organique",
        points: 4,
        rows: 14,
        statement: String.raw`On considère les cinq molécules suivantes :

- A : $\mathrm{CH_3{-}CH_2{-}CH_2{-}OH}$
- B : $\mathrm{CH_3{-}CO{-}CH_3}$
- C : $\mathrm{CH_3{-}CH{=}CH{-}CH_3}$
- D : $\mathrm{CH_3{-}CH(CH_3){-}CH_3}$
- E : $\mathrm{CH_3{-}CH_2{-}COOH}$

1. Pour chaque molécule, donne son nom et la famille à laquelle elle appartient. *(1,25 pt)*
2. Donne la formule brute de D. Écris la formule semi-développée et le nom de son isomère de chaîne. *(0,5 pt)*
3. La molécule C présente-t-elle une stéréoisomérie Z/E ? Justifie et décris les deux stéréoisomères. *(0,5 pt)*
4. L'alcool A est-il primaire, secondaire ou tertiaire ? Quels produits organiques successifs obtient-on par oxydation ménagée de A ? Donne leurs noms et leurs formules semi-développées. *(0,75 pt)*
5. Donne la formule semi-développée et le nom de l'alcool dont l'oxydation ménagée conduit à B. Quelle relation d'isomérie a-t-il avec A ? *(0,5 pt)*
6. Écris et ajuste l'équation de la combustion complète de A dans le dioxygène. *(0,5 pt)*`,
        solution: String.raw`**1.**

| Molécule | Nom | Famille |
|---|---|---|
| A | propan-1-ol | alcool |
| B | propanone | cétone |
| C | but-2-ène | alcène |
| D | 2-méthylpropane | alcane |
| E | acide propanoïque | acide carboxylique |

**2.** D contient 4 C et 10 H : $\mathrm{C_4H_{10}}$. Son isomère de chaîne est l'alcane linéaire à 4 carbones, le **butane** : $\mathrm{CH_3{-}CH_2{-}CH_2{-}CH_3}$.

**3.** Oui. Chacun des deux carbones de la double liaison porte deux groupes différents : un atome H et un groupe $\mathrm{CH_3}$. Dans l'isomère **Z**, les deux atomes d'hydrogène sont du même côté de la double liaison ; dans l'isomère **E**, ils sont de part et d'autre.

**4.** Le carbone qui porte le groupe hydroxyle n'est lié qu'à un seul atome de carbone : A est un alcool **primaire**.

Son oxydation ménagée donne d'abord un aldéhyde, le **propanal** $\mathrm{CH_3{-}CH_2{-}CHO}$, puis, si l'oxydant est en excès, un acide carboxylique, l'**acide propanoïque** $\mathrm{CH_3{-}CH_2{-}COOH}$ (la molécule E).

**5.** Une cétone provient de l'oxydation d'un alcool secondaire de même chaîne carbonée : le **propan-2-ol** $\mathrm{CH_3{-}CH(OH){-}CH_3}$. Il a la même formule brute que A ($\mathrm{C_3H_8O}$) et la même chaîne, mais le groupe hydroxyle n'est pas à la même place : ce sont des isomères de **position**.

**6.** A a pour formule brute $\mathrm{C_3H_8O}$. La combustion complète produit du dioxyde de carbone et de l'eau. On ajuste C (3 $\mathrm{CO_2}$), puis H (4 $\mathrm{H_2O}$) : il faut $3 \times 2 + 4 = 10$ atomes O à droite, dont 1 est apporté par l'alcool, soit $\dfrac{9}{2}\ \mathrm{O_2}$. En multipliant par 2 :

$$\mathrm{2\,C_3H_8O + 9\,O_2 \rightarrow 6\,CO_2 + 8\,H_2O}$$

Vérification : C : 6 et 6 ; H : 16 et 16 ; O : $2 + 18 = 20$ et $12 + 8 = 20$.`,
      },
    ],
  },

  {
    id: "chimie-blanc-2",
    subject: "chimie",
    title: "Chimie · sujet blanc n° 2 (niveau 2)",
    subtitle: "Titrage, acide faible et Ka, pile, estérification et rendement",
    duration: 120,
    calculator: "Autorisée (à confirmer sur ta convocation)",
    intro:
      "Durée : 2 heures. Le sujet comporte quatre exercices indépendants, notés chacun sur 5 points. Tu peux les traiter dans l'ordre de ton choix en numérotant clairement les questions. Toute réponse doit être justifiée : écris la formule littérale avant le calcul et donne chaque résultat avec son unité et un nombre raisonnable de chiffres significatifs. Les données utiles figurent au début de chaque exercice. Le soin et la clarté de la rédaction sont pris en compte.",
    basedOn: BASED_ON + " Il reprend les quatre grands thèmes du module de chimie niveau 2. Les énoncés sont originaux.",
    sections: [
      {
        title: "Exercice 1 · Titrage d'une eau oxygénée",
        points: 5,
        rows: 16,
        statement: String.raw`L'eau oxygénée est une solution aqueuse de peroxyde d'hydrogène $\mathrm{H_2O_2}$, utilisée comme désinfectant. On souhaite vérifier la concentration d'une solution commerciale $S_0$.

**Données :** couples oxydant/réducteur $\mathrm{MnO_4^-/Mn^{2+}}$ et $\mathrm{O_2/H_2O_2}$ ; $M(\mathrm{H_2O_2}) = 34{,}0$ g/mol. L'ion permanganate $\mathrm{MnO_4^-}$ est violet ; toutes les autres espèces sont incolores.

**Protocole.** On dilue 10 fois la solution $S_0$ : on obtient la solution $S_1$. On prélève $V_1 = 10{,}0$ mL de $S_1$, que l'on acidifie, et on titre par une solution de permanganate de potassium de concentration $c_2 = 2{,}00 \times 10^{-2}$ mol/L. L'équivalence est obtenue pour un volume versé $V_E = 17{,}6$ mL.

1. Quelle verrerie utilise-t-on pour prélever les 10,0 mL de $S_1$ ? Dans quel instrument place-t-on la solution de permanganate ? *(0,5 pt)*
2. Écris les demi-équations des deux couples. *(1 pt)*
3. Montre que l'équation de la réaction support du titrage est : *(0,5 pt)*

$$\mathrm{2\,MnO_4^- + 5\,H_2O_2 + 6\,H^+ \rightarrow 2\,Mn^{2+} + 5\,O_2 + 8\,H_2O}$$

4. Définis l'équivalence. Comment la repère-t-on ici ? *(1 pt)*
5. Écris la relation entre les quantités de matière à l'équivalence, puis calcule la concentration $c_1$ en peroxyde d'hydrogène de la solution $S_1$. *(1,25 pt)*
6. Déduis-en la concentration $c_0$ de la solution commerciale, puis sa concentration en masse. *(0,75 pt)*`,
        solution: String.raw`**1.** On prélève les 10,0 mL de $S_1$ avec une **pipette jaugée** de 10,0 mL et on les verse dans un bécher ou un erlenmeyer. La solution titrante de permanganate est placée dans la **burette graduée**.

**2.** Couple $\mathrm{MnO_4^-/Mn^{2+}}$ : $\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- = Mn^{2+} + 4\,H_2O}$

Couple $\mathrm{O_2/H_2O_2}$ : $\mathrm{O_2 + 2\,H^+ + 2\,e^- = H_2O_2}$

**3.** L'ion permanganate est réduit (5 électrons captés) et le peroxyde d'hydrogène est oxydé : $\mathrm{H_2O_2 = O_2 + 2\,H^+ + 2\,e^-}$ (2 électrons cédés). Pour échanger 10 électrons, on multiplie la première demi-équation par 2 et la seconde par 5 :

$$\mathrm{2\,MnO_4^- + 16\,H^+ + 5\,H_2O_2 \rightarrow 2\,Mn^{2+} + 8\,H_2O + 5\,O_2 + 10\,H^+}$$

Après simplification des ions $\mathrm{H^+}$ ($16 - 10 = 6$) :

$$\mathrm{2\,MnO_4^- + 5\,H_2O_2 + 6\,H^+ \rightarrow 2\,Mn^{2+} + 5\,O_2 + 8\,H_2O}$$

Vérification des charges : $-2 + 6 = +4$ à gauche, $2 \times 2 = +4$ à droite.

**4.** L'équivalence est l'état du système pour lequel le réactif titrant et le réactif titré ont été introduits dans les proportions stœchiométriques de la réaction support : ils sont alors tous deux entièrement consommés.

Avant l'équivalence, les ions permanganate versés sont consommés et la solution reste incolore. À l'équivalence, la première goutte de permanganate en excès n'est plus consommée : on repère l'équivalence par la **persistance d'une teinte rose violacé** dans le bécher.

**5.** D'après l'équation, 2 mol d'ions permanganate réagissent avec 5 mol de peroxyde d'hydrogène :

$$\frac{n(\mathrm{H_2O_2})}{5} = \frac{n(\mathrm{MnO_4^-})_E}{2} \quad \text{soit} \quad c_1 V_1 = \frac{5}{2}\, c_2 V_E$$

$n(\mathrm{MnO_4^-})_E = c_2 V_E = 2{,}00 \times 10^{-2} \times 17{,}6 \times 10^{-3} = 3{,}52 \times 10^{-4}$ mol.

$n(\mathrm{H_2O_2}) = \dfrac{5}{2} \times 3{,}52 \times 10^{-4} = 8{,}80 \times 10^{-4}$ mol.

$$c_1 = \frac{8{,}80 \times 10^{-4}}{10{,}0 \times 10^{-3}} = 8{,}80 \times 10^{-2}\ \mathrm{mol/L}$$

**6.** La solution commerciale est 10 fois plus concentrée : $c_0 = 10 \times c_1 = 0{,}880$ mol/L.

Concentration en masse : $c_m = c_0 \times M = 0{,}880 \times 34{,}0 = 29{,}9$ g/L.`,
      },
      {
        title: "Exercice 2 · L'acide méthanoïque, un acide faible",
        points: 5,
        rows: 16,
        statement: String.raw`L'acide méthanoïque $\mathrm{HCOOH}$ (acide formique) est présent dans le venin des fourmis. On étudie une solution aqueuse $S$ d'acide méthanoïque de concentration apportée $c = 1{,}0 \times 10^{-2}$ mol/L. À 25 °C, son pH vaut 2,9.

**Donnée :** produit ionique de l'eau à 25 °C : $K_e = 1{,}0 \times 10^{-14}$.

1. Donne la définition d'un acide selon Brönsted. Écris le couple acide/base de l'acide méthanoïque et l'équation de sa réaction avec l'eau. *(0,75 pt)*
2. Calcule la concentration en ions oxonium $\mathrm{H_3O^+}$ dans la solution $S$, puis la concentration en ions hydroxyde $\mathrm{HO^-}$. *(0,75 pt)*
3. Dresse le tableau d'avancement de la réaction pour un volume $V$ de solution. *(0,75 pt)*
4. Calcule le taux d'avancement final $\tau$. L'acide méthanoïque est-il un acide fort ou un acide faible ? *(0,75 pt)*
5. Quel serait le pH d'une solution d'acide chlorhydrique (acide fort) de même concentration $c$ ? *(0,25 pt)*
6. Donne l'expression de la constante d'acidité $K_a$ du couple. Calcule $K_a$, puis le $\mathrm{p}K_a$. *(1 pt)*
7. Trace le diagramme de prédominance du couple. Quelle espèce prédomine dans la solution $S$ ? Et dans une solution de pH égal à 5,0 ? *(0,75 pt)*`,
        solution: String.raw`**1.** Un acide selon Brönsted est une espèce chimique capable de céder un ion hydrogène $\mathrm{H^+}$.

Couple : $\mathrm{HCOOH/HCOO^-}$ (acide méthanoïque / ion méthanoate).

$$\mathrm{HCOOH + H_2O \rightleftharpoons HCOO^- + H_3O^+}$$

**2.** $[\mathrm{H_3O^+}] = 10^{-\mathrm{pH}} = 10^{-2{,}9} = 1{,}3 \times 10^{-3}$ mol/L.

$[\mathrm{HO^-}] = \dfrac{K_e}{[\mathrm{H_3O^+}]} = \dfrac{1{,}0 \times 10^{-14}}{1{,}26 \times 10^{-3}} = 7{,}9 \times 10^{-12}$ mol/L.

**3.**

| État | Avancement | $\mathrm{HCOOH}$ | $+\ \mathrm{H_2O}$ | $\rightleftharpoons\ \mathrm{HCOO^-}$ | $+\ \mathrm{H_3O^+}$ |
|---|---|---|---|---|---|
| Initial | $0$ | $cV$ | excès | $0$ | $0$ |
| Final | $x_f$ | $cV - x_f$ | excès | $x_f$ | $x_f$ |

**4.** Si la réaction était totale : $x_{max} = cV$. En réalité : $x_f = [\mathrm{H_3O^+}]_f \times V$.

$$\tau = \frac{x_f}{x_{max}} = \frac{[\mathrm{H_3O^+}]_f}{c} = \frac{1{,}3 \times 10^{-3}}{1{,}0 \times 10^{-2}} = 0{,}13$$

Seulement 13 % des molécules d'acide ont réagi avec l'eau : $\tau < 1$, la transformation est limitée. L'acide méthanoïque est un **acide faible**.

**5.** Pour un acide fort, $[\mathrm{H_3O^+}] = c$, donc $\mathrm{pH} = -\log c = -\log(1{,}0 \times 10^{-2}) = 2{,}0$. La solution d'acide méthanoïque (pH 2,9) est moins acide.

**6.**

$$K_a = \frac{[\mathrm{HCOO^-}]_{\text{éq}} \times [\mathrm{H_3O^+}]_{\text{éq}}}{[\mathrm{HCOOH}]_{\text{éq}}}$$

D'après le tableau : $[\mathrm{HCOO^-}]_{\text{éq}} = [\mathrm{H_3O^+}]_{\text{éq}} = 1{,}26 \times 10^{-3}$ mol/L et $[\mathrm{HCOOH}]_{\text{éq}} = c - [\mathrm{H_3O^+}]_{\text{éq}} = 1{,}0 \times 10^{-2} - 1{,}26 \times 10^{-3} = 8{,}7 \times 10^{-3}$ mol/L.

$$K_a = \frac{(1{,}26 \times 10^{-3})^2}{8{,}7 \times 10^{-3}} = 1{,}8 \times 10^{-4}$$

$\mathrm{p}K_a = -\log K_a = -\log(1{,}8 \times 10^{-4}) = 3{,}7$.

**7.** Sur un axe gradué en pH, on place $\mathrm{p}K_a = 3{,}7$ : à gauche (pH inférieur à 3,7) prédomine l'acide $\mathrm{HCOOH}$ ; à droite (pH supérieur à 3,7) prédomine la base $\mathrm{HCOO^-}$.

- Dans la solution $S$ : $\mathrm{pH} = 2{,}9 < 3{,}7$, l'acide méthanoïque $\mathrm{HCOOH}$ prédomine (ce qui est cohérent avec $\tau = 0{,}13$).
- À $\mathrm{pH} = 5{,}0 > 3{,}7$ : l'ion méthanoate $\mathrm{HCOO^-}$ prédomine.`,
      },
      {
        title: "Exercice 3 · Une pile cuivre-argent",
        points: 5,
        rows: 16,
        statement: String.raw`On réalise une pile avec :

- une lame de cuivre plongeant dans 100 mL d'une solution contenant des ions $\mathrm{Cu^{2+}}$ à la concentration 0,10 mol/L ;
- un fil d'argent plongeant dans 100 mL d'une solution contenant des ions $\mathrm{Ag^+}$ à la concentration 0,10 mol/L ;
- un pont salin reliant les deux solutions.

**Données :** couples $\mathrm{Cu^{2+}/Cu}$ et $\mathrm{Ag^+/Ag}$ ; constante de Faraday $F = 96\,500$ C/mol ; $M(\mathrm{Cu}) = 63{,}5$ g/mol ; $M(\mathrm{Ag}) = 107{,}9$ g/mol. La réaction $\mathrm{Cu(s) + 2\,Ag^+(aq) \rightleftharpoons Cu^{2+}(aq) + 2\,Ag(s)}$ a pour constante d'équilibre $K = 2{,}1 \times 10^{15}$ à 25 °C.

1. Écris l'expression du quotient de réaction, calcule sa valeur initiale et déduis-en le sens d'évolution spontanée du système. *(1 pt)*
2. Écris la demi-équation de la réaction qui a lieu à chaque électrode. Identifie l'anode et la cathode. *(1 pt)*
3. Donne la polarité de la pile, le sens de circulation des électrons dans le circuit extérieur et le schéma conventionnel de la pile. *(0,75 pt)*
4. Quel est le rôle du pont salin ? *(0,5 pt)*
5. La pile débite un courant d'intensité constante $I = 50$ mA pendant 2,0 h. Calcule la quantité d'électricité débitée, puis la quantité d'électrons échangée. *(0,75 pt)*
6. Calcule la masse d'argent déposée sur le fil d'argent et la masse de cuivre consommée. *(1 pt)*`,
        solution: String.raw`**1.** Les métaux solides n'apparaissent pas dans le quotient :

$$Q_r = \frac{[\mathrm{Cu^{2+}}]}{[\mathrm{Ag^+}]^2}$$

$$Q_{r,i} = \frac{0{,}10}{(0{,}10)^2} = 10$$

$Q_{r,i} = 10 < K = 2{,}1 \times 10^{15}$ : le système évolue dans le **sens direct**. Le cuivre est consommé et il se forme de l'argent.

**2.** Électrode de cuivre : $\mathrm{Cu = Cu^{2+} + 2\,e^-}$. C'est une oxydation : la lame de cuivre est l'**anode**.

Électrode d'argent : $\mathrm{Ag^+ + e^- = Ag}$. C'est une réduction : le fil d'argent est la **cathode**.

**3.** L'oxydation du cuivre libère des électrons : l'électrode de cuivre est le pôle **négatif**, l'électrode d'argent le pôle **positif**. Dans le circuit extérieur, les électrons circulent du cuivre vers l'argent (le courant va de l'argent vers le cuivre).

$$\ominus\ \ \mathrm{Cu(s)} \ \vert\ \mathrm{Cu^{2+}(aq)} \ \Vert\ \mathrm{Ag^+(aq)} \ \vert\ \mathrm{Ag(s)}\ \ \oplus$$

**4.** Le pont salin ferme le circuit électrique grâce au déplacement de ses ions et assure la neutralité électrique des deux solutions : ses anions migrent vers la demi-pile du cuivre (où apparaissent des ions $\mathrm{Cu^{2+}}$), ses cations vers la demi-pile de l'argent (où disparaissent des ions $\mathrm{Ag^+}$).

**5.** $I = 50\ \mathrm{mA} = 0{,}050$ A et $\Delta t = 2{,}0 \times 3600 = 7{,}2 \times 10^{3}$ s.

$Q = I \times \Delta t = 0{,}050 \times 7{,}2 \times 10^{3} = 3{,}6 \times 10^{2}$ C.

$n(\mathrm{e^-}) = \dfrac{Q}{F} = \dfrac{3{,}6 \times 10^{2}}{96\,500} = 3{,}7 \times 10^{-3}$ mol.

**6.** Argent : 1 électron par atome déposé, donc $n(\mathrm{Ag}) = n(\mathrm{e^-}) = 3{,}73 \times 10^{-3}$ mol.

$m(\mathrm{Ag}) = 3{,}73 \times 10^{-3} \times 107{,}9 = 0{,}40$ g d'argent déposé.

Cuivre : 2 électrons par atome oxydé, donc $n(\mathrm{Cu}) = \dfrac{n(\mathrm{e^-})}{2} = 1{,}87 \times 10^{-3}$ mol.

$m(\mathrm{Cu}) = 1{,}87 \times 10^{-3} \times 63{,}5 = 0{,}12$ g de cuivre consommé.`,
      },
      {
        title: "Exercice 4 · Synthèse d'un ester et rendement",
        points: 5,
        rows: 16,
        statement: String.raw`L'éthanoate de butyle est un ester à odeur fruitée, utilisé comme arôme et comme solvant. On le prépare à partir d'acide éthanoïque et de butan-1-ol.

**Données :** $M(\text{acide éthanoïque}) = 60{,}0$ g/mol ; $M(\text{butan-1-ol}) = 74{,}0$ g/mol ; $M(\text{éthanoate de butyle}) = 116{,}0$ g/mol.

**Protocole.** Dans un ballon, on introduit 12,0 g d'acide éthanoïque, 14,8 g de butan-1-ol et quelques gouttes d'acide sulfurique concentré. On chauffe à reflux pendant une heure. Après refroidissement, séparation et purification, on recueille 15,5 g d'ester.

1. Donne les formules semi-développées de l'acide éthanoïque et du butan-1-ol. Entoure ou nomme le groupe caractéristique de chacun. *(0,75 pt)*
2. Écris l'équation de la réaction d'estérification avec les formules semi-développées. *(0,75 pt)*
3. Donne deux caractéristiques de cette transformation. Quel est le rôle de l'acide sulfurique ? Celui du chauffage à reflux ? *(1 pt)*
4. Calcule les quantités de matière initiales des deux réactifs. Que peut-on dire du mélange initial ? *(0,75 pt)*
5. Calcule la quantité de matière d'ester obtenue, puis le rendement de la synthèse. *(1 pt)*
6. Propose deux méthodes pour augmenter ce rendement, en justifiant à l'aide du quotient de réaction. *(0,5 pt)*
7. Comment s'appelle la réaction inverse de l'estérification ? *(0,25 pt)*`,
        solution: String.raw`**1.** Acide éthanoïque : $\mathrm{CH_3{-}COOH}$, groupe **carboxyle** $\mathrm{{-}COOH}$ (famille des acides carboxyliques).

Butan-1-ol : $\mathrm{CH_3{-}CH_2{-}CH_2{-}CH_2{-}OH}$, groupe **hydroxyle** $\mathrm{{-}OH}$ (famille des alcools).

**2.**

$$\mathrm{CH_3{-}COOH + CH_3{-}CH_2{-}CH_2{-}CH_2{-}OH \rightleftharpoons CH_3{-}COO{-}CH_2{-}CH_2{-}CH_2{-}CH_3 + H_2O}$$

**3.** L'estérification est une transformation **lente** et **limitée** (elle conduit à un état d'équilibre, car la réaction inverse se produit en même temps).

L'acide sulfurique est un **catalyseur** : il accélère la réaction sans modifier l'état final et sans apparaître dans l'équation.

Le chauffage augmente la vitesse de la réaction ; le montage **à reflux** évite les pertes de matière : les vapeurs se condensent dans le réfrigérant et retombent dans le ballon.

**4.** $n(\text{acide}) = \dfrac{12{,}0}{60{,}0} = 0{,}200$ mol.

$n(\text{alcool}) = \dfrac{14{,}8}{74{,}0} = 0{,}200$ mol.

Les deux réactifs sont introduits en quantités égales et les nombres stœchiométriques valent 1 : le mélange est **équimolaire**, donc stœchiométrique. Si la transformation était totale, on obtiendrait $n_{\text{max}} = 0{,}200$ mol d'ester.

**5.** $n_{\text{obtenu}} = \dfrac{m}{M} = \dfrac{15{,}5}{116{,}0} = 0{,}134$ mol.

$$\eta = \frac{n_{\text{obtenu}}}{n_{\text{max}}} = \frac{0{,}134}{0{,}200} = 0{,}67 = 67\ \%$$

On retrouve le rendement habituel d'une estérification entre un acide carboxylique et un alcool primaire en mélange équimolaire.

**6.** Le quotient de réaction s'écrit $Q_r = \dfrac{n(\text{ester}) \times n(\text{eau})}{n(\text{acide}) \times n(\text{alcool})}$ et vaut $K$ à l'équilibre.

- **Mettre un réactif en excès** (par exemple l'acide éthanoïque ou l'alcool) : le dénominateur augmente, $Q_r$ devient inférieur à $K$ et le système évolue dans le sens direct.
- **Éliminer un produit** au fur et à mesure (l'eau, ou l'ester par distillation) : le numérateur diminue, $Q_r$ reste inférieur à $K$ et la réaction se poursuit dans le sens direct.

Dans les deux cas, une plus grande part du réactif limitant est transformée en ester.

**7.** La réaction inverse est l'**hydrolyse** de l'ester : ester + eau $\rightleftharpoons$ acide carboxylique + alcool.`,
      },
    ],
  },
];
