// Physique · examens blancs · DAEU B · Université d'Artois

const BASED_ON =
  "Sujet d'entraînement original, bâti sur le programme de physique du DAEU B de l'Université d'Artois. À l'Artois, la physique est évaluée en contrôle continu en présentiel et par un contrôle terminal à distance, et l'université ne publie pas d'annales : ce sujet n'imite donc pas une épreuve officielle, il en couvre le programme.";

const INTRO =
  "Le sujet comporte des exercices indépendants, à traiter dans l'ordre de ton choix. Pour chaque question, donne d'abord l'expression littérale, puis fais l'application numérique. Tout résultat doit être accompagné de son unité et d'un nombre de chiffres significatifs cohérent avec les données. Les données utiles sont fournies dans chaque énoncé. Rédige et justifie tes réponses : une valeur seule ne rapporte pas tous les points.";

export default [
  {
    id: "physique-blanc-1",
    subject: "physique",
    title: "Physique · sujet blanc n° 1 (niveau 1)",
    subtitle: "Mécanique et énergie, circuit en courant continu, électromagnétisme",
    duration: 120,
    calculator: "Autorisée (à confirmer sur ta convocation)",
    intro: INTRO,
    basedOn: BASED_ON,
    sections: [
      {
        title: "Exercice 1 · Un chariot sur une piste (mécanique et énergie)",
        points: 8,
        rows: 22,
        statement: String.raw`Un chariot de masse $m = 50\ \text{kg}$ est étudié dans le référentiel terrestre, supposé galiléen. Il se déplace sur une piste composée de deux parties :

- une partie courbe $AB$, sur laquelle les frottements sont négligeables. Le point $A$ est situé à la hauteur $h = 5{,}0\ \text{m}$ au-dessus du point $B$ ;
- une partie rectiligne et horizontale $BC$, de longueur $BC = 10\ \text{m}$, sur laquelle le chariot est soumis à une force de frottement $\vec{f}$ constante, opposée au mouvement.

Le chariot est lâché en $A$ sans vitesse initiale. Il s'arrête exactement en $C$.

Données : $g = 9{,}81\ \text{N/kg}$. L'origine des altitudes est prise au niveau de $B$.

**Partie A : la descente**

1. Fais le bilan des forces qui s'exercent sur le chariot entre $A$ et $B$. Laquelle de ces forces ne travaille pas ? Justifie.
2. Calcule l'énergie potentielle de pesanteur du chariot en $A$.
3. Justifie que l'énergie mécanique du chariot se conserve entre $A$ et $B$, puis établis l'expression de sa vitesse $v_B$ en $B$.
4. Calcule $v_B$ en m/s puis en km/h.

**Partie B : le freinage**

5. Exprime le travail de la force de frottement entre $B$ et $C$.
6. En appliquant le théorème de l'énergie cinétique entre $B$ et $C$, calcule la valeur $f$ de la force de frottement.

**Partie C : la remontée**

7. Un treuil ramène ensuite le chariot de $B$ jusqu'en $A$, à vitesse constante, en 20 s. Calcule le travail du poids au cours de cette remontée, puis la puissance moyenne minimale que doit fournir le treuil (on néglige les frottements sur $AB$).
8. Lors d'une pause, le chariot est maintenu immobile sur une portion de piste inclinée de $30°$ par rapport à l'horizontale, grâce à un câble parallèle à la piste. Calcule la tension du câble et la valeur de la réaction de la piste.`,
        solution: String.raw`**Partie A**

**1.** Système : le chariot. Entre $A$ et $B$, il est soumis à :

- son poids $\vec{P}$, vertical, vers le bas, de valeur $P = mg$ ;
- la réaction $\vec{R}$ de la piste, perpendiculaire à la piste puisque les frottements sont négligeables.

La réaction est à chaque instant perpendiculaire au déplacement : son travail est nul ($\cos 90° = 0$). Seul le poids travaille.

**2.** $E_{pp}(A) = m\,g\,h = 50 \times 9{,}81 \times 5{,}0 = 2{,}5 \times 10^{3}\ \text{J}$ (valeur non arrondie : 2 453 J).

**3.** La seule force qui travaille est le poids : il n'y a ni frottement ni force motrice, donc l'énergie mécanique se conserve.

$$E_m(A) = E_m(B) \quad \Rightarrow \quad 0 + m\,g\,h = \frac{1}{2}\,m\,v_B^2 + 0$$

$$v_B = \sqrt{2\,g\,h}$$

**4.** $v_B = \sqrt{2 \times 9{,}81 \times 5{,}0} = 9{,}9\ \text{m/s}$.

En km/h : $9{,}90 \times 3{,}6 = 36\ \text{km/h}$.

**Partie B**

**5.** La force de frottement est constante et opposée au déplacement ($\alpha = 180°$) :

$$W_{BC}(\vec{f}) = f \times BC \times \cos 180° = -f \times BC$$

**6.** Entre $B$ et $C$, le poids et la réaction normale de la piste sont perpendiculaires au déplacement : leur travail est nul. Le chariot s'arrête en $C$, donc $v_C = 0$. Théorème de l'énergie cinétique :

$$\frac{1}{2}\,m\,v_C^2 - \frac{1}{2}\,m\,v_B^2 = -f \times BC \quad \Rightarrow \quad f = \frac{m\,v_B^2}{2\,BC}$$

Comme $\frac{1}{2}mv_B^2 = mgh = 2\,453\ \text{J}$ :

$$f = \frac{2\,453}{10} = 2{,}5 \times 10^{2}\ \text{N}$$

**Partie C**

**7.** Le chariot monte de $h = 5{,}0\ \text{m}$ :

$$W_{BA}(\vec{P}) = m\,g\,(z_B - z_A) = -m\,g\,h = -2{,}5 \times 10^{3}\ \text{J}$$

Ce travail est résistant. À vitesse constante, l'énergie cinétique ne varie pas : le treuil doit fournir un travail qui compense celui du poids, soit $W = +2{,}5 \times 10^{3}\ \text{J}$.

$$P = \frac{W}{\Delta t} = \frac{2\,453}{20} = 1{,}2 \times 10^{2}\ \text{W}$$

**8.** Le chariot est immobile : d'après le principe de l'inertie, $\vec{P} + \vec{T} + \vec{R} = \vec{0}$.

Poids : $P = mg = 50 \times 9{,}81 = 490\ \text{N}$.

- Projection sur un axe parallèle à la piste : $T - P\sin 30° = 0$, donc $T = 490 \times 0{,}500 = 2{,}5 \times 10^{2}\ \text{N}$.
- Projection sur un axe perpendiculaire à la piste : $R - P\cos 30° = 0$, donc $R = 490 \times 0{,}866 = 4{,}2 \times 10^{2}\ \text{N}$.

**Barème indicatif :** questions 1 à 4 : 1 + 0,5 + 1 + 1 ; questions 5 et 6 : 0,5 + 1,5 ; questions 7 et 8 : 1 + 1,5.`,
      },
      {
        title: "Exercice 2 · Circuit en courant continu",
        points: 7,
        rows: 20,
        statement: String.raw`Un générateur idéal de tension continue $E = 12{,}0\ \text{V}$ alimente un circuit comportant trois conducteurs ohmiques :

- $R_1 = 47\ \Omega$, placé en série avec le générateur ;
- $R_2 = 100\ \Omega$ et $R_3 = 150\ \Omega$, branchés en dérivation l'un avec l'autre ; ce groupement est en série avec $R_1$.

On note $I$ l'intensité du courant qui traverse le générateur et $R_1$, $I_2$ et $I_3$ les intensités dans $R_2$ et $R_3$, $U_1$ la tension aux bornes de $R_1$ et $U_p$ la tension aux bornes du groupement en dérivation.

Donnée : $1\ \text{kWh} = 3{,}6 \times 10^{6}\ \text{J}$.

1. On veut mesurer $I$ et $U_p$. Indique quel appareil utiliser dans chaque cas et comment le brancher.
2. Calcule la résistance équivalente $R_p$ du groupement en dérivation, puis la résistance équivalente $R_{eq}$ de tout le circuit.
3. Calcule l'intensité $I$.
4. Calcule les tensions $U_1$ et $U_p$. Quelle loi permet de vérifier ces résultats ?
5. Calcule les intensités $I_2$ et $I_3$. Vérifie la loi des nœuds.
6. Calcule la puissance fournie par le générateur, puis la puissance dissipée par effet Joule dans $R_1$.
7. Le circuit fonctionne pendant 10 min. Calcule l'énergie fournie par le générateur, en joules, et la quantité d'électricité qui l'a traversé.`,
        solution: String.raw`**1.** Pour mesurer $I$, on utilise un ampèremètre branché **en série** dans la branche principale (entre le générateur et $R_1$ par exemple). Pour mesurer $U_p$, on utilise un voltmètre branché **en dérivation** aux bornes de $R_2$ (ou de $R_3$, c'est la même tension).

**2.**

$$R_p = \frac{R_2\,R_3}{R_2 + R_3} = \frac{100 \times 150}{100 + 150} = 60\ \Omega$$

$R_1$ est en série avec ce groupement : $R_{eq} = R_1 + R_p = 47 + 60 = 107\ \Omega$.

**3.** Loi d'Ohm appliquée à l'ensemble du circuit :

$$I = \frac{E}{R_{eq}} = \frac{12{,}0}{107} = 0{,}112\ \text{A} = 112\ \text{mA}$$

**4.** $U_1 = R_1\,I = 47 \times 0{,}112 = 5{,}3\ \text{V}$ (5,27 V).

$U_p = R_p\,I = 60 \times 0{,}112 = 6{,}7\ \text{V}$ (6,73 V).

Vérification par la loi des mailles (additivité des tensions) : $U_1 + U_p = 5{,}27 + 6{,}73 = 12{,}0\ \text{V} = E$.

**5.** $R_2$ et $R_3$ sont soumis à la même tension $U_p$ :

$$I_2 = \frac{U_p}{R_2} = \frac{6{,}73}{100} = 0{,}067\ \text{A} = 67\ \text{mA} \qquad I_3 = \frac{U_p}{R_3} = \frac{6{,}73}{150} = 0{,}045\ \text{A} = 45\ \text{mA}$$

Loi des nœuds : $I_2 + I_3 = 67 + 45 = 112\ \text{mA} = I$. C'est vérifié. On remarque que le courant le plus intense passe dans la résistance la plus faible.

**6.** Puissance fournie par le générateur :

$$P_G = E \times I = 12{,}0 \times 0{,}112 = 1{,}3\ \text{W}$$

Puissance dissipée dans $R_1$ :

$$P_1 = R_1\,I^2 = 47 \times 0{,}112^2 = 0{,}59\ \text{W}$$

**7.** Durée : $\Delta t = 10\ \text{min} = 600\ \text{s}$.

$$E_{\text{él}} = P_G \times \Delta t = 1{,}35 \times 600 = 8{,}1 \times 10^{2}\ \text{J}$$

$$Q = I \times \Delta t = 0{,}112 \times 600 = 67\ \text{C}$$

**Barème indicatif :** 1 + 1 + 1 + 1 + 1 + 1 + 1.`,
      },
      {
        title: "Exercice 3 · Bobine, force de Laplace et induction",
        points: 5,
        rows: 16,
        statement: String.raw`Un solénoïde de longueur $L = 20\ \text{cm}$ comporte $N = 400$ spires. Il est parcouru par un courant continu d'intensité $I = 1{,}5\ \text{A}$.

Données : $\mu_0 = 4\pi \times 10^{-7}\ \text{T·m/A}$ ; champ magnétique à l'intérieur d'un solénoïde : $B = \mu_0\,\dfrac{N}{L}\,I$.

1. Décris le champ magnétique à l'intérieur du solénoïde (direction, uniformité) et calcule sa valeur $B$.
2. Comment évolue ce champ si on double l'intensité ? Si on inverse le sens du courant ?
3. On place à l'intérieur du solénoïde un fil rectiligne de longueur $\ell = 5{,}0\ \text{cm}$, perpendiculaire à l'axe du solénoïde et parcouru par un courant d'intensité $I' = 2{,}0\ \text{A}$. Calcule la valeur de la force de Laplace qui s'exerce sur ce fil. Que vaudrait-elle si le fil était parallèle à l'axe ?
4. On retire le fil et on place au centre du solénoïde une petite bobine de $N' = 50$ spires, d'aire $S = 4{,}0\ \text{cm}^2$ chacune, de même axe que le solénoïde. Calcule le flux magnétique à travers cette bobine.
5. On ouvre le circuit du solénoïde : le courant, donc le champ magnétique, s'annule en $\Delta t = 10\ \text{ms}$. Calcule la valeur de la f.é.m. induite dans la petite bobine. Énonce la loi qui donne le sens du courant induit si la bobine est fermée, et applique-la ici.`,
        solution: String.raw`**1.** À l'intérieur d'un solénoïde, le champ magnétique est **uniforme** : il a partout la même direction, parallèle à l'axe du solénoïde, le même sens et la même valeur.

Avec $L = 0{,}20\ \text{m}$ :

$$B = \mu_0\,\frac{N}{L}\,I = 4\pi \times 10^{-7} \times \frac{400}{0{,}20} \times 1{,}5 = 3{,}8 \times 10^{-3}\ \text{T}$$

soit 3,8 mT (valeur non arrondie : 3,77 mT).

**2.** Le champ est proportionnel à l'intensité : si $I$ double, $B$ double (7,5 mT). Si on inverse le sens du courant, le champ garde la même direction et la même valeur, mais son sens s'inverse.

**3.** Le fil est perpendiculaire à l'axe, donc au champ : $\alpha = 90°$ et $\sin\alpha = 1$.

$$F = I'\,\ell\,B = 2{,}0 \times 0{,}050 \times 3{,}77 \times 10^{-3} = 3{,}8 \times 10^{-4}\ \text{N}$$

Si le fil était parallèle à l'axe, il serait parallèle au champ : $\sin\alpha = 0$ et la force de Laplace serait nulle.

**4.** Aire d'une spire : $S = 4{,}0\ \text{cm}^2 = 4{,}0 \times 10^{-4}\ \text{m}^2$. La bobine a le même axe que le solénoïde : le champ est parallèle à la normale aux spires, $\theta = 0$.

$$\Phi = N'\,B\,S = 50 \times 3{,}77 \times 10^{-3} \times 4{,}0 \times 10^{-4} = 7{,}5 \times 10^{-5}\ \text{Wb}$$

**5.** Le flux passe de $7{,}5 \times 10^{-5}\ \text{Wb}$ à 0 en $10\ \text{ms} = 0{,}010\ \text{s}$. Loi de Faraday :

$$\lvert e \rvert = \frac{\lvert\Delta\Phi\rvert}{\Delta t} = \frac{7{,}54 \times 10^{-5}}{0{,}010} = 7{,}5 \times 10^{-3}\ \text{V}$$

soit 7,5 mV.

Loi de Lenz : le courant induit s'oppose, par ses effets, à la cause qui lui donne naissance. Ici la cause est la **diminution** du flux : le courant induit dans la petite bobine crée un champ magnétique de même sens que celui du solénoïde, pour s'opposer à sa disparition. Ce courant ne circule que pendant les 10 ms de la coupure.

**Barème indicatif :** 1 + 0,5 + 1 + 1 + 1,5.`,
      },
    ],
  },

  {
    id: "physique-blanc-2",
    subject: "physique",
    title: "Physique · sujet blanc n° 2 (niveau 2)",
    subtitle: "Circuit RC, mouvement d'un projectile, radioactivité, lentille convergente",
    duration: 120,
    calculator: "Autorisée (à confirmer sur ta convocation)",
    intro: INTRO,
    basedOn: BASED_ON,
    sections: [
      {
        title: "Exercice 1 · Charge d'un condensateur (circuit RC)",
        points: 5,
        rows: 16,
        statement: String.raw`Un condensateur de capacité $C = 47\ \text{µF}$, initialement déchargé, est branché en série avec un conducteur ohmique de résistance $R = 10\ \text{k}\Omega$ et un générateur idéal de tension $E = 5{,}0\ \text{V}$. À la date $t = 0$, on ferme l'interrupteur. Un oscilloscope à mémoire enregistre la tension $u_C$ aux bornes du condensateur.

1. Rappelle la relation entre l'intensité $i$ du courant et la tension $u_C$. En appliquant la loi des mailles, établis l'équation différentielle vérifiée par $u_C$.
2. Vérifie que $u_C(t) = E\left(1 - e^{-t/\tau}\right)$ est solution de cette équation à condition de poser $\tau = RC$.
3. Calcule la constante de temps $\tau$. Explique comment la retrouver sur l'enregistrement de l'oscilloscope.
4. Calcule $u_C$ à la date $t = 1{,}0\ \text{s}$.
5. Au bout de quelle durée peut-on considérer que le condensateur est chargé ? Calcule alors l'énergie qu'il a emmagasinée.
6. Calcule l'intensité du courant à l'instant $t = 0$. Que vaut-elle en fin de charge ?`,
        solution: String.raw`**1.** Pour un condensateur : $q = C\,u_C$ et $i = \dfrac{dq}{dt}$, donc $i = C\,\dfrac{du_C}{dt}$.

Loi des mailles : $E = u_R + u_C$ avec $u_R = R\,i$ (loi d'Ohm). D'où :

$$R\,C\,\frac{du_C}{dt} + u_C = E$$

**2.** On dérive la solution proposée : $\dfrac{du_C}{dt} = \dfrac{E}{\tau}\,e^{-t/\tau}$.

On remplace dans le membre de gauche de l'équation :

$$R\,C \times \frac{E}{\tau}\,e^{-t/\tau} + E - E\,e^{-t/\tau} = E + E\,e^{-t/\tau}\left(\frac{RC}{\tau} - 1\right)$$

Cette expression est égale à $E$ à tout instant si $\dfrac{RC}{\tau} - 1 = 0$, c'est-à-dire si $\tau = RC$. De plus $u_C(0) = E(1 - 1) = 0$ : la condition initiale est respectée.

**3.** $\tau = R\,C = 10 \times 10^{3} \times 47 \times 10^{-6} = 0{,}47\ \text{s}$.

Sur l'enregistrement, $\tau$ est l'abscisse du point de la courbe d'ordonnée $0{,}63\,E = 3{,}2\ \text{V}$. On peut aussi tracer la tangente à l'origine : elle coupe l'asymptote horizontale $u_C = 5{,}0\ \text{V}$ à la date $t = \tau$.

**4.**

$$u_C(1{,}0) = 5{,}0 \times \left(1 - e^{-1{,}0/0{,}47}\right) = 5{,}0 \times (1 - 0{,}119) = 4{,}4\ \text{V}$$

**5.** Le condensateur est chargé à 99 % au bout de $5\tau = 5 \times 0{,}47 = 2{,}4\ \text{s}$ (2,35 s). Alors $u_C \approx E$ et :

$$E_C = \frac{1}{2}\,C\,E^2 = 0{,}5 \times 47 \times 10^{-6} \times 5{,}0^2 = 5{,}9 \times 10^{-4}\ \text{J}$$

**6.** À $t = 0$, $u_C = 0$ donc $u_R = E$ :

$$i(0) = \frac{E}{R} = \frac{5{,}0}{10 \times 10^{3}} = 5{,}0 \times 10^{-4}\ \text{A} = 0{,}50\ \text{mA}$$

En fin de charge, $u_C = E$ donc $u_R = 0$ : l'intensité est nulle. Le condensateur chargé se comporte comme un interrupteur ouvert.

**Barème indicatif :** 1 + 1 + 0,75 + 0,75 + 0,75 + 0,75.`,
      },
      {
        title: "Exercice 2 · Coup franc (mouvement d'un projectile)",
        points: 5,
        rows: 18,
        statement: String.raw`Lors d'un coup franc, un joueur frappe un ballon posé au sol au point $O$. Le ballon part avec une vitesse $v_0 = 20\ \text{m/s}$ faisant un angle $\alpha = 20°$ avec l'horizontale. Le ballon est assimilé à un point matériel de masse $m$ et on néglige l'action de l'air.

Le mur des défenseurs est situé à $9{,}15\ \text{m}$ du ballon ; en sautant, les défenseurs atteignent une hauteur de $2{,}0\ \text{m}$. La ligne de but est à $20\ \text{m}$ du ballon et la barre transversale est à $2{,}44\ \text{m}$ du sol.

Repère : origine $O$, axe $(Ox)$ horizontal dirigé vers le but, axe $(Oz)$ vertical vers le haut. Donnée : $g = 9{,}81\ \text{m/s}^2$.

1. En appliquant la deuxième loi de Newton, détermine les coordonnées du vecteur accélération du ballon.
2. Établis les équations horaires $v_x(t)$, $v_z(t)$, $x(t)$ et $z(t)$.
3. Calcule les valeurs numériques des coordonnées $v_{0x}$ et $v_{0z}$ de la vitesse initiale.
4. À quelle date le ballon passe-t-il à la verticale du mur ? Franchit-il le mur ?
5. Calcule la hauteur maximale atteinte par le ballon.
6. À quelle hauteur le ballon franchit-il la ligne de but ? Le but peut-il être marqué ?`,
        solution: String.raw`**1.** Système : le ballon. Référentiel terrestre, supposé galiléen. La seule force est le poids $\vec{P} = m\vec{g}$ (action de l'air négligée).

Deuxième loi de Newton : $m\,\vec{a} = m\,\vec{g}$, donc $\vec{a} = \vec{g}$. Dans le repère choisi :

$$a_x = 0 \qquad a_z = -g$$

**2.** On cherche les primitives. À $t = 0$, la vitesse a pour coordonnées $v_0\cos\alpha$ et $v_0\sin\alpha$, et le ballon est en $O$ :

$$v_x(t) = v_0\cos\alpha \qquad v_z(t) = -g\,t + v_0\sin\alpha$$

$$x(t) = (v_0\cos\alpha)\,t \qquad z(t) = -\frac{1}{2}\,g\,t^2 + (v_0\sin\alpha)\,t$$

**3.** $v_{0x} = 20 \times \cos 20° = 18{,}8\ \text{m/s}$ et $v_{0z} = 20 \times \sin 20° = 6{,}84\ \text{m/s}$.

**4.** Le ballon est à la verticale du mur quand $x = 9{,}15\ \text{m}$ :

$$t_1 = \frac{x}{v_0\cos\alpha} = \frac{9{,}15}{18{,}8} = 0{,}487\ \text{s}$$

Sa hauteur est alors :

$$z(t_1) = -\frac{1}{2} \times 9{,}81 \times 0{,}487^2 + 6{,}84 \times 0{,}487 = -1{,}16 + 3{,}33 = 2{,}2\ \text{m}$$

$2{,}2\ \text{m} > 2{,}0\ \text{m}$ : le ballon passe au-dessus du mur, avec une marge d'une quinzaine de centimètres seulement.

**5.** Au sommet de la trajectoire, $v_z = 0$ :

$$t_S = \frac{v_0\sin\alpha}{g} = \frac{6{,}84}{9{,}81} = 0{,}697\ \text{s}$$

$$z_S = -\frac{1}{2} \times 9{,}81 \times 0{,}697^2 + 6{,}84 \times 0{,}697 = 2{,}4\ \text{m}$$

**6.** Le ballon franchit la ligne de but quand $x = 20\ \text{m}$ :

$$t_2 = \frac{20}{18{,}8} = 1{,}06\ \text{s}$$

$$z(t_2) = -\frac{1}{2} \times 9{,}81 \times 1{,}064^2 + 6{,}84 \times 1{,}064 = -5{,}55 + 7{,}28 = 1{,}7\ \text{m}$$

On a $0 < 1{,}7\ \text{m} < 2{,}44\ \text{m}$ : le ballon est encore en l'air et passe sous la barre transversale. Le but peut être marqué, si le gardien n'intervient pas.

**Barème indicatif :** 0,75 + 1,25 + 0,5 + 1 + 0,75 + 0,75.`,
      },
      {
        title: "Exercice 3 · Une source de césium 137 (radioactivité)",
        points: 5,
        rows: 16,
        statement: String.raw`Le césium 137, $^{137}_{55}\text{Cs}$, est un noyau radioactif $\beta^-$ utilisé dans des sources d'étalonnage. Sa demi-vie est $t_{1/2} = 30{,}1$ ans. Une source neuve a une activité $A_0 = 3{,}7 \times 10^{5}\ \text{Bq}$.

Données : extrait du tableau périodique : Xe ($Z = 54$), Cs ($Z = 55$), Ba ($Z = 56$), La ($Z = 57$) ; $1\ \text{an} = 3{,}156 \times 10^{7}\ \text{s}$.

1. Donne la composition du noyau de césium 137. Qu'appelle-t-on des isotopes ?
2. Écris l'équation de la désintégration du césium 137 en énonçant les lois de conservation utilisées.
3. Définis la demi-vie. Calcule la constante radioactive $\lambda$ du césium 137 en $\text{an}^{-1}$ puis en $\text{s}^{-1}$.
4. Calcule le nombre de noyaux de césium 137 présents dans la source neuve.
5. Calcule l'activité de la source au bout de 10 ans.
6. Au bout de combien de temps l'activité de la source sera-t-elle égale à $A_0/8$ ? Et à 10 % de $A_0$ ?`,
        solution: String.raw`**1.** $Z = 55$ : le noyau contient 55 protons. $A - Z = 137 - 55 = 82$ : il contient 82 neutrons.

Des isotopes sont des noyaux qui ont le même nombre de protons (même $Z$, donc même élément chimique) mais des nombres de neutrons différents (donc des $A$ différents).

**2.** Lors d'une désintégration $\beta^-$, un électron $^{0}_{-1}\text{e}$ est émis. Il y a conservation du nombre de masse et conservation du nombre de charge :

- $137 = A + 0$ donc $A = 137$ ;
- $55 = Z - 1$ donc $Z = 56$ : le noyau fils est un noyau de baryum.

$$^{137}_{55}\text{Cs} \rightarrow\ ^{137}_{56}\text{Ba} +\ ^{0}_{-1}\text{e}$$

**3.** La demi-vie est la durée au bout de laquelle la moitié des noyaux radioactifs initialement présents dans un échantillon se sont désintégrés.

$$\lambda = \frac{\ln 2}{t_{1/2}} = \frac{0{,}693}{30{,}1} = 2{,}30 \times 10^{-2}\ \text{an}^{-1}$$

En secondes : $t_{1/2} = 30{,}1 \times 3{,}156 \times 10^{7} = 9{,}50 \times 10^{8}\ \text{s}$, donc

$$\lambda = \frac{0{,}693}{9{,}50 \times 10^{8}} = 7{,}30 \times 10^{-10}\ \text{s}^{-1}$$

**4.** $A_0 = \lambda\,N_0$ avec $\lambda$ en $\text{s}^{-1}$ (le becquerel est une désintégration par seconde) :

$$N_0 = \frac{A_0}{\lambda} = \frac{3{,}7 \times 10^{5}}{7{,}30 \times 10^{-10}} = 5{,}1 \times 10^{14}\ \text{noyaux}$$

**5.** Loi de décroissance, avec $\lambda$ en $\text{an}^{-1}$ et $t$ en années :

$$A(10) = A_0\,e^{-\lambda t} = 3{,}7 \times 10^{5} \times e^{-0{,}0230 \times 10} = 3{,}7 \times 10^{5} \times 0{,}794 = 2{,}9 \times 10^{5}\ \text{Bq}$$

**6.** $\dfrac{A_0}{8} = \dfrac{A_0}{2^3}$ : il faut 3 demi-vies, soit $t = 3 \times 30{,}1 = 90{,}3$ ans.

Pour 10 % : $e^{-\lambda t} = 0{,}10$ donc $\lambda t = \ln 10$ et

$$t = \frac{\ln 10}{\lambda} = \frac{2{,}303}{2{,}30 \times 10^{-2}} = 1{,}0 \times 10^{2}\ \text{ans}$$

Il faut environ un siècle. C'est cohérent : 10 % est un peu inférieur à $1/8 = 12{,}5\ \%$, et 100 ans est un peu supérieur à 90,3 ans.

**Barème indicatif :** 0,75 + 1 + 1 + 0,75 + 0,75 + 0,75.`,
      },
      {
        title: "Exercice 4 · Image donnée par une lentille convergente",
        points: 5,
        rows: 16,
        statement: String.raw`On utilise une lentille mince convergente de vergence $C = 8{,}0\ \text{δ}$, de centre optique $O$. Un objet lumineux $AB$ de hauteur $2{,}0\ \text{cm}$ est placé perpendiculairement à l'axe optique, le point $A$ étant sur l'axe. L'axe est orienté dans le sens de propagation de la lumière.

Rappels : $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$ et $\gamma = \dfrac{\overline{A'B'}}{\overline{AB}} = \dfrac{\overline{OA'}}{\overline{OA}}$.

1. Calcule la distance focale $f'$ de la lentille, en centimètres.

**Première situation : l'objet est à 50 cm devant la lentille.**

2. Calcule la position $\overline{OA'}$ de l'image.
3. Calcule le grandissement et la taille de l'image. Donne les caractéristiques de l'image (nature, sens, taille).
4. Décris les tracés à effectuer pour construire cette image sur un schéma à l'échelle.

**Seconde situation : l'objet est à 7,5 cm devant la lentille.**

5. Calcule la position de l'image et le grandissement.
6. Donne les caractéristiques de l'image. Peut-on la recueillir sur un écran ? À quel instrument d'optique correspond cette utilisation de la lentille ?`,
        solution: String.raw`**1.** $f' = \dfrac{1}{C} = \dfrac{1}{8{,}0} = 0{,}125\ \text{m} = 12{,}5\ \text{cm}$.

**Première situation**

**2.** L'objet est réel, placé avant la lentille : $\overline{OA} = -50\ \text{cm}$.

$$\frac{1}{\overline{OA'}} = \frac{1}{f'} + \frac{1}{\overline{OA}} = \frac{1}{12{,}5} - \frac{1}{50} = 0{,}080 - 0{,}020 = 0{,}060\ \text{cm}^{-1}$$

$$\overline{OA'} = \frac{1}{0{,}060} = 17\ \text{cm} \quad (16{,}7\ \text{cm})$$

**3.**

$$\gamma = \frac{\overline{OA'}}{\overline{OA}} = \frac{16{,}7}{-50} = -0{,}33 \qquad \overline{A'B'} = \gamma \times \overline{AB} = -0{,}33 \times 2{,}0 = -0{,}67\ \text{cm}$$

L'image est **réelle** ($\overline{OA'} > 0$ : elle se forme après la lentille), **renversée** ($\gamma < 0$) et **trois fois plus petite** que l'objet (0,67 cm).

**4.** On trace l'axe optique et la lentille en $O$, puis on place les foyers $F$ et $F'$ à 12,5 cm de part et d'autre de $O$, et l'objet $AB$ à 50 cm à gauche de $O$. Depuis le point $B$, on trace :

- le rayon qui passe par $O$ : il n'est pas dévié ;
- le rayon parallèle à l'axe optique : il ressort de la lentille en passant par $F'$ ;
- le rayon qui passe par $F$ : il ressort parallèle à l'axe (rayon de vérification).

Ces rayons se coupent en $B'$, sous l'axe. On obtient $A'$ en abaissant la perpendiculaire à l'axe depuis $B'$. On doit mesurer $OA' \approx 16{,}7\ \text{cm}$.

**Seconde situation**

**5.** $\overline{OA} = -7{,}5\ \text{cm}$.

$$\frac{1}{\overline{OA'}} = \frac{1}{12{,}5} - \frac{1}{7{,}5} = 0{,}080 - 0{,}133 = -0{,}053\ \text{cm}^{-1} \quad \Rightarrow \quad \overline{OA'} = -19\ \text{cm} \quad (-18{,}8\ \text{cm})$$

$$\gamma = \frac{-18{,}8}{-7{,}5} = 2{,}5$$

**6.** $\overline{OA'} < 0$ : l'image se trouve du même côté de la lentille que l'objet, elle est **virtuelle**. Comme $\gamma > 0$, elle est **droite**, et elle est **2,5 fois plus grande** que l'objet : $\overline{A'B'} = 2{,}5 \times 2{,}0 = 5{,}0\ \text{cm}$.

Une image virtuelle ne peut pas être recueillie sur un écran : on l'observe en plaçant l'œil derrière la lentille. L'objet étant placé entre le foyer objet et la lentille ($7{,}5\ \text{cm} < 12{,}5\ \text{cm}$), la lentille est utilisée comme une **loupe**.

**Barème indicatif :** 0,5 + 1 + 1 + 0,75 + 1 + 0,75.`,
      },
    ],
  },
];
