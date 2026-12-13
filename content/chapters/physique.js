// Physique · DAEU B · Université d'Artois
// Dix chapitres qui suivent les modules Physique niveau 1 et niveau 2 du livret Programme.

const CP = "https://coursphychi.github.io";
const PJ = "https://profjahier.github.io/docs/";
const LL = "https://www.labolycee.org/cours/";
const LIVRET = {
  label: "Livret Programme du DAEU (modules de physique)",
  site: "univ-artois.fr",
  url: "https://www.univ-artois.fr/sites/default/files/2026-07/programme_DAEU_juillet_2026_BD.pdf",
};
const ANNALES = {
  label: "Annales de bac corrigées, classées par thème",
  site: "labolycee.org",
  url: "https://www.labolycee.org/exercices",
};

export default [
  // ---------------------------------------------------------------------------
  // NIVEAU 1
  // ---------------------------------------------------------------------------
  {
    id: "mouvement-vitesse",
    part: "Niveau 1",
    title: "Mouvement et vitesse",
    summary:
      "Décrire le mouvement d'un objet dans un référentiel et calculer une vitesse moyenne, instantanée ou angulaire.",
    minutes: 30,
    objectives: [
      "Choisir un référentiel et décrire une trajectoire",
      "Calculer une vitesse moyenne et convertir entre km/h et m/s",
      "Estimer une vitesse instantanée à partir de positions successives et tracer le vecteur vitesse",
      "Relier vitesse angulaire, période, fréquence et vitesse d'un point en mouvement circulaire",
    ],
    lesson: String.raw`## 1. Le mouvement dépend de celui qui regarde

Tu es assis dans un train qui roule. Pour ton voisin, tu es immobile. Pour une personne restée sur le quai, tu avances à la vitesse du train. Les deux ont raison : **le mouvement est relatif**. Avant toute étude, il faut donc préciser le **système** (l'objet étudié, souvent réduit à un point) et le **référentiel** (l'objet de référence par rapport auquel on décrit le mouvement).

| Référentiel | Objet de référence | Utilisé pour |
|---|---|---|
| Terrestre | le sol, la salle, la route | les mouvements de la vie courante |
| Géocentrique | le centre de la Terre | la Lune, les satellites |
| Héliocentrique | le centre du Soleil | les planètes |

## 2. Repérer la position et le temps

### Position et coordonnées

On attache au référentiel un **repère** : une origine $O$ et des axes gradués. La position du point $M$ est donnée par ses **coordonnées**, par exemple $(x \,;\, y)$ dans un plan, exprimées en mètres.

### Date et durée

Une **date** $t$ repère un instant sur une horloge (par exemple $t = 3{,}0\ \text{s}$ après le départ). Une **durée** est l'écart entre deux dates : $\Delta t = t_2 - t_1$. L'unité légale est la seconde.

### Trajectoire

La **trajectoire** est l'ensemble des positions occupées par le point au cours du temps. Elle peut être **rectiligne** (une droite), **circulaire** (un cercle) ou **curviligne** (une courbe quelconque). Elle dépend du référentiel : la valve d'une roue de vélo décrit un cercle par rapport au cadre du vélo, mais une courbe en arches par rapport à la route.

## 3. La vitesse

### Vitesse moyenne

$$v_{\text{moy}} = \frac{d}{\Delta t}$$

avec $d$ la distance parcourue (m), $\Delta t$ la durée (s) et $v$ en mètres par seconde (m/s).

Conversion à connaître : $1\ \text{m/s} = 3{,}6\ \text{km/h}$. Pour passer des km/h aux m/s, on **divise** par 3,6. Pour passer des m/s aux km/h, on **multiplie** par 3,6.

**Exemple 1.** Un cycliste parcourt 27 km en 1 h 30 min.

- Durée : $\Delta t = 1{,}5\ \text{h}$.
- $v = \dfrac{27}{1{,}5} = 18\ \text{km/h}$.
- En m/s : $v = \dfrac{18}{3{,}6} = 5{,}0\ \text{m/s}$.

### Vitesse instantanée et vecteur vitesse

La vitesse moyenne ne dit rien de ce qui se passe à un instant précis. La **vitesse instantanée** est la vitesse à une date donnée : c'est ce qu'indique le compteur d'une voiture. On l'obtient en calculant une vitesse moyenne sur une durée très courte.

Sur un enregistrement où les positions $M_0, M_1, M_2, \dots$ sont relevées à intervalles de temps égaux $\tau$, on estime la vitesse au point $M_i$ par :

$$v_i = \frac{M_{i-1}M_{i+1}}{2\tau}$$

Le **vecteur vitesse** $\vec{v}$ rassemble toutes les informations :

- **direction** : la tangente à la trajectoire au point considéré ;
- **sens** : celui du mouvement ;
- **norme** : la valeur de la vitesse en m/s.

Pour le tracer, on choisit une échelle (par exemple 1 cm pour 0,5 m/s).

**Exemple 2.** Sur une chronophotographie, l'intervalle entre deux images est $\tau = 40\ \text{ms}$. La distance réelle entre $M_3$ et $M_5$ vaut 4,8 cm.

$$v_4 = \frac{M_3M_5}{2\tau} = \frac{0{,}048}{2 \times 0{,}040} = 0{,}60\ \text{m/s}$$

Avec l'échelle 1 cm pour 0,2 m/s, le vecteur $\vec{v}_4$ mesure 3,0 cm. On le trace à partir de $M_4$, parallèlement à la droite $(M_3M_5)$.

### Nature du mouvement

| Ce qu'on observe | Nom du mouvement |
|---|---|
| La valeur de la vitesse reste constante | uniforme |
| La valeur de la vitesse augmente | accéléré |
| La valeur de la vitesse diminue | ralenti (ou décéléré) |

On combine avec la trajectoire : « rectiligne uniforme », « circulaire uniforme », etc. Sur un enregistrement à intervalles de temps égaux, des points régulièrement espacés indiquent un mouvement uniforme ; des points de plus en plus écartés indiquent un mouvement accéléré.

## 4. Le mouvement circulaire

### Vitesse angulaire

Un point qui tourne sur un cercle de rayon $R$ balaie un angle $\theta$ (en radians) pendant la durée $\Delta t$. Sa **vitesse angulaire** est :

$$\omega = \frac{\theta}{\Delta t} \qquad \text{en rad/s}$$

Un tour complet correspond à $2\pi$ radians. La vitesse du point sur le cercle (vitesse linéaire) est liée à la vitesse angulaire par :

$$v = R\,\omega$$

Tous les points d'un disque en rotation ont la même vitesse angulaire, mais plus un point est loin de l'axe, plus il va vite.

### Période et fréquence

Si le mouvement circulaire est uniforme, il se répète identique à lui-même.

- La **période** $T$ est la durée d'un tour, en secondes.
- La **fréquence** $f$ est le nombre de tours par seconde, en hertz (Hz).

$$f = \frac{1}{T} \qquad \omega = \frac{2\pi}{T} = 2\pi f \qquad v = \frac{2\pi R}{T}$$

**Exemple 3.** Un enfant est assis sur un manège à $R = 4{,}0\ \text{m}$ de l'axe. Le manège fait un tour en 8,0 s.

1. Période : $T = 8{,}0\ \text{s}$.
2. Fréquence : $f = \dfrac{1}{8{,}0} = 0{,}125\ \text{Hz}$, soit environ $0{,}13\ \text{Hz}$.
3. Vitesse angulaire : $\omega = \dfrac{2\pi}{8{,}0} = 0{,}79\ \text{rad/s}$.
4. Vitesse de l'enfant : $v = R\omega = 4{,}0 \times 0{,}785 = 3{,}1\ \text{m/s}$, soit environ 11 km/h.

## 5. Méthode : décrire un mouvement

1. Nomme le système et le référentiel.
2. Décris la trajectoire (rectiligne, circulaire, curviligne).
3. Calcule ou compare les vitesses en mettant toutes les grandeurs en unités légales (m, s).
4. Conclus avec deux adjectifs : un pour la trajectoire, un pour l'évolution de la vitesse.`,
    keyPoints: [
      "Un mouvement se décrit toujours dans un référentiel précisé.",
      String.raw`Vitesse moyenne : $v = d/\Delta t$ ; pour passer des km/h aux m/s on divise par 3,6.`,
      "Le vecteur vitesse est tangent à la trajectoire, dans le sens du mouvement.",
      String.raw`Vitesse instantanée approchée : $v_i = M_{i-1}M_{i+1}/(2\tau)$.`,
      String.raw`Mouvement circulaire uniforme : $f = 1/T$, $\omega = 2\pi/T$, $v = R\omega$.`,
    ],
    pitfalls: [
      "Multiplier par 3,6 au lieu de diviser pour passer des km/h aux m/s.",
      "Oublier de convertir les minutes en secondes ou les centimètres en mètres avant de calculer.",
      "Confondre vitesse angulaire (rad/s) et fréquence (tours par seconde) : il y a un facteur 2π entre les deux.",
      "Parler de trajectoire sans préciser le référentiel.",
    ],
    sources: [
      { label: "Décrire un mouvement (cours de Seconde)", site: "coursphychi.github.io", url: CP + "/2nde/mouvement/" },
      { label: "Mouvement d'un système (cours de Première, PDF)", site: "profjahier.github.io", url: PJ + "P2-3-mouvement_systeme.pdf" },
      { label: "Décrire un mouvement (cours de Terminale)", site: "labolycee.org", url: LL + "decrire-un-mouvement" },
    ],
    quiz: [
      {
        q: "Un passager est assis dans un train qui roule à vitesse constante. Dans quel référentiel est-il immobile ?",
        choices: ["Le référentiel terrestre (le quai)", "Le référentiel du wagon", "Le référentiel géocentrique", "Dans aucun référentiel"],
        answer: 1,
        explain: "Le passager ne change pas de position par rapport au wagon. Par rapport au quai, il se déplace à la vitesse du train.",
      },
      {
        q: "Une voiture roule à 90 km/h. Quelle est sa vitesse en m/s ?",
        choices: ["324 m/s", "9,0 m/s", "25 m/s", "1,5 m/s"],
        answer: 2,
        explain: "On divise par 3,6 : 90 / 3,6 = 25 m/s. Multiplier par 3,6 donnerait 324, une vitesse supersonique.",
      },
      {
        type: "input",
        q: "Un coureur parcourt 400 m en 50 s. Quelle est sa vitesse moyenne ?",
        answer: 8,
        tolerance: 0.05,
        unit: "m/s",
        explain: "v = d / Δt = 400 / 50 = 8,0 m/s.",
      },
      {
        q: "Dans le référentiel lié au cadre d'un vélo, quelle est la trajectoire de la valve d'une roue ?",
        choices: ["Un cercle", "Une droite", "Une courbe en arches (cycloïde)", "Un point : elle est immobile"],
        answer: 0,
        explain: "Par rapport au cadre, la roue ne fait que tourner autour de son axe : la valve décrit un cercle. La courbe en arches s'observe depuis la route.",
      },
      {
        q: "En un point d'une trajectoire courbe, quelle est la direction du vecteur vitesse ?",
        choices: [
          "Perpendiculaire à la trajectoire",
          "Dirigée vers le centre de la courbe",
          "Toujours horizontale",
          "Tangente à la trajectoire",
        ],
        answer: 3,
        explain: "Le vecteur vitesse est tangent à la trajectoire et orienté dans le sens du mouvement.",
      },
      {
        q: "Un mouvement circulaire uniforme a une période T = 0,020 s. Quelle est sa fréquence ?",
        choices: ["0,020 Hz", "50 Hz", "20 Hz", "314 Hz"],
        answer: 1,
        explain: "f = 1 / T = 1 / 0,020 = 50 Hz. La valeur 314 correspond à la vitesse angulaire en rad/s, pas à la fréquence.",
      },
      {
        q: "Une roue tourne à 120 tours par minute. Quelle est sa vitesse angulaire ?",
        choices: ["2,0 rad/s", "120 rad/s", "754 rad/s", "12,6 rad/s"],
        answer: 3,
        explain: "120 tours par minute font 2,0 tours par seconde. Chaque tour vaut 2π rad : ω = 2π × 2,0 ≈ 12,6 rad/s. 754 est obtenu en oubliant de diviser par 60.",
      },
      {
        type: "input",
        q: "Un point situé à 0,30 m de l'axe d'un disque tourne à la vitesse angulaire de 20 rad/s. Quelle est sa vitesse ?",
        answer: 6,
        tolerance: 0.05,
        unit: "m/s",
        explain: "v = R × ω = 0,30 × 20 = 6,0 m/s.",
      },
    ],
    flashcards: [
      { q: "Qu'est-ce qu'un référentiel ?", a: "Un objet de référence par rapport auquel on décrit le mouvement, muni d'un repère d'espace et d'une horloge." },
      { q: "Comment convertir des km/h en m/s ?", a: "On divise par 3,6 (et on multiplie par 3,6 dans l'autre sens)." },
      { q: "Quelles sont les trois caractéristiques du vecteur vitesse ?", a: "Direction : tangente à la trajectoire. Sens : celui du mouvement. Norme : la valeur de la vitesse en m/s." },
      { q: "Relation entre période et fréquence ?", a: "$f = 1/T$, avec $T$ en secondes et $f$ en hertz." },
      { q: "Relation entre vitesse et vitesse angulaire sur un cercle de rayon $R$ ?", a: String.raw`$v = R\omega$, avec $\omega$ en rad/s et $\omega = 2\pi/T$.` },
      { q: "Comment reconnaître un mouvement uniforme sur une chronophotographie ?", a: "Les positions successives, relevées à intervalles de temps égaux, sont régulièrement espacées." },
    ],
    exercises: [
      {
        title: "Trajet en deux étapes",
        statement: String.raw`Une automobiliste parcourt d'abord 60 km sur route à la vitesse constante de 90 km/h, puis 30 km en agglomération à la vitesse moyenne de 60 km/h.

1. Calcule la durée de chaque étape, en minutes.
2. Calcule la vitesse moyenne sur l'ensemble du trajet, en km/h puis en m/s.
3. Un camarade propose de faire la moyenne des deux vitesses : $(90 + 60)/2 = 75\ \text{km/h}$. Explique pourquoi ce raisonnement est faux.`,
        solution: String.raw`**1.** On utilise $\Delta t = \dfrac{d}{v}$.

- Étape 1 : $\Delta t_1 = \dfrac{60}{90} = 0{,}667\ \text{h}$, soit $0{,}667 \times 60 = 40\ \text{min}$.
- Étape 2 : $\Delta t_2 = \dfrac{30}{60} = 0{,}50\ \text{h}$, soit $30\ \text{min}$.

**2.** Distance totale : $d = 60 + 30 = 90\ \text{km}$. Durée totale : $\Delta t = 40 + 30 = 70\ \text{min} = 1{,}167\ \text{h}$.

$$v_{\text{moy}} = \frac{90}{1{,}167} = 77\ \text{km/h}$$

En m/s : $v_{\text{moy}} = \dfrac{77{,}1}{3{,}6} = 21\ \text{m/s}$.

**3.** La vitesse moyenne est le quotient de la distance totale par la durée totale. La moyenne des deux vitesses ne serait correcte que si les deux étapes duraient le même temps. Ici l'automobiliste roule plus longtemps à 90 km/h (40 min) qu'à 60 km/h (30 min), donc la vitesse moyenne est un peu supérieure à 75 km/h.`,
      },
      {
        title: "Essorage d'un lave-linge",
        statement: String.raw`Pendant l'essorage, le tambour d'un lave-linge tourne à 1 200 tours par minute. Son rayon est $R = 25\ \text{cm}$.

1. Calcule la fréquence de rotation en hertz, puis la période.
2. Calcule la vitesse angulaire du tambour.
3. Calcule la vitesse d'un vêtement plaqué contre la paroi, en m/s puis en km/h.
4. Quelle distance ce vêtement parcourt-il en 1 minute d'essorage ?`,
        solution: String.raw`**1.** Le tambour fait 1 200 tours en 60 s :

$$f = \frac{1\,200}{60} = 20\ \text{Hz} \qquad T = \frac{1}{f} = \frac{1}{20} = 0{,}050\ \text{s}$$

**2.** $\omega = 2\pi f = 2\pi \times 20 = 126\ \text{rad/s}$, soit $1{,}3 \times 10^{2}\ \text{rad/s}$ avec deux chiffres significatifs.

**3.** On convertit le rayon : $R = 0{,}25\ \text{m}$.

$$v = R\,\omega = 0{,}25 \times 126 = 31\ \text{m/s}$$

En km/h : $v = 31{,}4 \times 3{,}6 = 1{,}1 \times 10^{2}\ \text{km/h}$ (environ 113 km/h).

**4.** $d = v \times \Delta t = 31{,}4 \times 60 = 1{,}9 \times 10^{3}\ \text{m}$, soit près de 1,9 km.

Vérification : 1 200 tours de périmètre $2\pi R = 1{,}57\ \text{m}$ donnent bien $1\,200 \times 1{,}57 = 1{,}9 \times 10^{3}\ \text{m}$.`,
      },
    ],
  },

  {
    id: "forces-inertie-equilibre",
    part: "Niveau 1",
    title: "Forces, principe de l'inertie et équilibre",
    summary:
      "Faire le bilan des forces qui s'exercent sur un solide et exploiter le principe de l'inertie pour étudier un équilibre.",
    minutes: 35,
    objectives: [
      "Énoncer et utiliser le principe de l'inertie dans un référentiel galiléen",
      "Caractériser le poids, la tension d'un ressort et la réaction d'un support",
      "Appliquer le principe des interactions (actions réciproques)",
      "Écrire et exploiter la condition d'équilibre d'un solide soumis à deux ou trois forces",
    ],
    lesson: String.raw`## 1. Centre d'inertie

Lance un marteau en le faisant tournoyer : la plupart de ses points décrivent des courbes compliquées. Un point particulier a pourtant un mouvement simple : le **centre d'inertie** $G$. Pour un solide homogène, c'est son centre géométrique. Étudier le mouvement d'un solide, c'est d'abord étudier celui de $G$.

## 2. Les forces

Une **force** modélise une action mécanique exercée par un objet sur un autre. Elle se représente par un vecteur et possède quatre caractéristiques : **point d'application**, **direction**, **sens**, **valeur** en newtons (N). La valeur se mesure avec un dynamomètre.

### Trois forces à connaître

| Force | Direction et sens | Valeur |
|---|---|---|
| Poids $\vec{P}$ (action de la Terre) | verticale, vers le bas, appliquée en $G$ | $P = m\,g$ |
| Tension $\vec{T}$ d'un ressort | selon l'axe du ressort, tend à le ramener à sa longueur à vide | $T = k\,\lvert \ell - \ell_0 \rvert$ |
| Réaction $\vec{R}$ d'un support | sans frottement : perpendiculaire au support, vers l'objet | déterminée par l'équilibre |

- $m$ est la masse en kg et $g$ l'intensité de la pesanteur ($g \approx 9{,}81\ \text{N/kg}$ sur Terre).
- $k$ est la **constante de raideur** du ressort en N/m, $\ell$ sa longueur et $\ell_0$ sa longueur à vide, en mètres.
- S'il y a des frottements, la réaction du support est inclinée : elle possède en plus une composante parallèle au support, opposée au glissement.

Attention : la masse (en kg) ne change pas d'un lieu à l'autre, le poids (en N) si.

## 3. Principe de l'inertie

> Dans un référentiel galiléen, si les forces qui s'exercent sur un solide se compensent (ou s'il n'est soumis à aucune force), alors son centre d'inertie est immobile ou en mouvement rectiligne uniforme. Réciproquement, si le centre d'inertie est immobile ou en mouvement rectiligne uniforme, alors les forces se compensent.

En langage vectoriel : $\sum \vec{F} = \vec{0}$ équivaut à $\vec{v}_G$ constant.

Un **référentiel galiléen** est un référentiel dans lequel ce principe est vérifié. Le référentiel terrestre peut être considéré comme galiléen pour les expériences courantes de courte durée. Un bus qui freine n'en est pas un : les passagers sont projetés vers l'avant sans qu'aucune force ne les pousse.

Conséquence importante : **une force n'est pas nécessaire pour entretenir un mouvement**. Elle sert à le modifier. Si la vitesse change de valeur ou de direction, c'est que les forces ne se compensent pas.

## 4. Principe des interactions

> Si un objet A exerce une force sur un objet B, alors B exerce sur A une force de même direction, de même valeur et de sens opposé : $\vec{F}_{A/B} = -\vec{F}_{B/A}$.

Ces deux forces s'exercent sur **deux objets différents** : elles ne se compensent donc jamais l'une l'autre. Ce principe est vrai que les objets soient immobiles ou en mouvement.

Exemple : la Terre attire une pomme avec une force de 2 N ; la pomme attire la Terre avec une force de 2 N.

## 5. Équilibre d'un solide

Un solide est en **équilibre** dans un référentiel s'il y reste immobile. D'après le principe de l'inertie :

$$\vec{F}_1 + \vec{F}_2 + \dots + \vec{F}_n = \vec{0}$$

- **Deux forces** : elles ont la même droite d'action, des sens opposés et la même valeur.
- **Trois forces non parallèles** : elles sont dans un même plan, leurs droites d'action se coupent en un même point, et mises bout à bout elles forment un triangle fermé.

### Méthode

1. Définis le système et le référentiel (terrestre, supposé galiléen).
2. Fais le **bilan des forces** extérieures et décris la situation par un schéma.
3. Écris la condition d'équilibre $\sum \vec{F} = \vec{0}$.
4. Choisis deux axes et **projette** la relation sur chacun.
5. Résous les équations obtenues.

Pour projeter le poids sur un plan incliné d'un angle $\alpha$ par rapport à l'horizontale : la composante parallèle à la pente vaut $P\sin\alpha$ et la composante perpendiculaire à la pente vaut $P\cos\alpha$.

## 6. Exemples résolus

**Exemple 1 : masse suspendue à un ressort.** Une masse $m = 200\ \text{g}$ est accrochée à un ressort vertical de raideur $k = 25\ \text{N/m}$. Quel est l'allongement du ressort à l'équilibre ?

- Système : la masse. Forces : le poids $\vec{P}$ (vers le bas) et la tension $\vec{T}$ (vers le haut).
- Équilibre avec deux forces : $T = P$.
- $P = m\,g = 0{,}200 \times 9{,}81 = 1{,}96\ \text{N}$.
- $k\,(\ell - \ell_0) = P$ donc $\ell - \ell_0 = \dfrac{1{,}96}{25} = 0{,}078\ \text{m}$.

Le ressort s'allonge de 7,8 cm.

**Exemple 2 : solide retenu sur un plan incliné.** Un solide de masse $m = 2{,}0\ \text{kg}$ est maintenu immobile sur un plan incliné de $\alpha = 30°$ par un fil parallèle à la pente. Les frottements sont négligés.

- Forces : le poids $\vec{P}$ (vertical), la tension du fil $\vec{T}$ (parallèle à la pente, vers le haut), la réaction $\vec{R}$ (perpendiculaire à la pente).
- Axe parallèle à la pente : $T - P\sin\alpha = 0$.
- Axe perpendiculaire à la pente : $R - P\cos\alpha = 0$.
- $P = 2{,}0 \times 9{,}81 = 19{,}6\ \text{N}$.
- $T = 19{,}6 \times \sin 30° = 9{,}8\ \text{N}$ et $R = 19{,}6 \times \cos 30° = 17\ \text{N}$.

On vérifie la cohérence : $T$ et $R$ sont toutes deux inférieures au poids, et $\sqrt{9{,}8^2 + 17^2} \approx 19{,}6\ \text{N}$.`,
    keyPoints: [
      "Principe de l'inertie : forces qui se compensent si et seulement si le centre d'inertie est immobile ou en mouvement rectiligne uniforme (référentiel galiléen).",
      "Poids : vertical, vers le bas, $P = mg$ avec $m$ en kg et $P$ en N.",
      String.raw`Tension d'un ressort : $T = k\,\lvert \ell - \ell_0 \rvert$, avec $k$ en N/m et les longueurs en mètres.`,
      String.raw`Principe des interactions : $\vec{F}_{A/B} = -\vec{F}_{B/A}$, deux forces appliquées à deux objets différents.`,
      String.raw`Équilibre : la somme vectorielle des forces est nulle ; sur un plan incliné, le poids se décompose en $P\sin\alpha$ (le long de la pente) et $P\cos\alpha$ (perpendiculairement).`,
    ],
    pitfalls: [
      "Croire qu'il faut une force pour qu'un objet continue d'avancer : à vitesse constante en ligne droite, les forces se compensent.",
      "Confondre masse (kg) et poids (N), ou oublier de convertir les grammes en kilogrammes.",
      "Dire que le poids et la réaction du support forment une paire action-réaction : elles s'appliquent au même objet, ce n'est donc pas le principe des interactions.",
      "Inverser sinus et cosinus en projetant le poids sur un plan incliné.",
    ],
    sources: [
      { label: "Principe d'inertie (cours de Seconde)", site: "coursphychi.github.io", url: CP + "/2nde/inertie/" },
      { label: "Forces et variation de la vitesse (cours de Première)", site: "coursphychi.github.io", url: CP + "/1spe/variationvitesse/" },
      { label: "Mécanique (cours en ligne, début de licence)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/physique/meca/meca/index.html" },
    ],
    quiz: [
      {
        q: "Quel est le poids d'un objet de masse 5,0 kg sur Terre (g = 9,8 N/kg) ?",
        choices: ["5,0 N", "49 N", "0,51 N", "49 kg"],
        answer: 1,
        explain: "P = m × g = 5,0 × 9,8 = 49 N. Le poids est une force : il s'exprime en newtons.",
      },
      {
        q: "Un palet glisse sans frottement sur une patinoire horizontale. Une fois lancé, son mouvement est :",
        choices: [
          "rectiligne ralenti, car plus rien ne le pousse",
          "rectiligne accéléré",
          "rectiligne uniforme",
          "circulaire uniforme",
        ],
        answer: 2,
        explain: "Le poids et la réaction de la glace se compensent. D'après le principe de l'inertie, le mouvement est rectiligne uniforme.",
      },
      {
        q: "Un livre est posé, immobile, sur une table. Quelle force compense son poids ?",
        choices: [
          "La force exercée par le livre sur la table",
          "La force exercée par le livre sur la Terre",
          "Aucune : un objet immobile ne subit pas de force",
          "La réaction de la table sur le livre",
        ],
        answer: 3,
        explain: "Les forces qui se compensent s'exercent sur le même objet, ici le livre : son poids et la réaction de la table.",
      },
      {
        q: "La Terre attire une pomme avec une force de 2 N. La pomme attire la Terre avec une force :",
        choices: ["de 2 N", "nulle", "beaucoup plus petite que 2 N", "beaucoup plus grande que 2 N"],
        answer: 0,
        explain: "Principe des interactions : les deux forces ont la même valeur, quelles que soient les masses des deux objets.",
      },
      {
        type: "input",
        q: "Un ressort de raideur k = 40 N/m est allongé de 5,0 cm. Quelle est la valeur de sa tension ?",
        answer: 2,
        tolerance: 0.05,
        unit: "N",
        explain: "T = k × allongement = 40 × 0,050 = 2,0 N. Il faut convertir les centimètres en mètres.",
      },
      {
        q: "Un parachutiste descend verticalement à vitesse constante. Que peut-on dire des forces qu'il subit ?",
        choices: [
          "Le poids est plus grand que la résistance de l'air",
          "Le poids et la résistance de l'air se compensent",
          "La résistance de l'air est plus grande que le poids",
          "Il ne subit que son poids",
        ],
        answer: 1,
        explain: "Mouvement rectiligne uniforme dans le référentiel terrestre : d'après le principe de l'inertie, les forces se compensent.",
      },
      {
        q: "Un colis de 10 kg est posé sur une pente inclinée de 30° par rapport à l'horizontale (g = 10 N/kg). Que vaut la composante de son poids parallèle à la pente ?",
        choices: ["87 N", "100 N", "58 N", "50 N"],
        answer: 3,
        explain: "P = 100 N et la composante le long de la pente vaut P sin 30° = 50 N. 87 N est la composante perpendiculaire (P cos 30°).",
      },
      {
        q: "Une lampe de 3,0 kg est suspendue par deux fils symétriques qui font chacun un angle de 30° avec la verticale (g = 9,8 N/kg). Quelle est la tension de chaque fil ?",
        choices: ["15 N", "29 N", "17 N", "34 N"],
        answer: 2,
        explain: "En projetant sur la verticale : 2 T cos 30° = m g, donc T = 29,4 / (2 × 0,866) ≈ 17 N. La valeur 15 N oublie l'inclinaison des fils.",
      },
    ],
    flashcards: [
      { q: "Énonce le principe de l'inertie.", a: "Dans un référentiel galiléen, les forces exercées sur un solide se compensent si et seulement si son centre d'inertie est immobile ou en mouvement rectiligne uniforme." },
      { q: "Quelles sont les caractéristiques du poids ?", a: "Appliqué au centre d'inertie, vertical, vers le bas, de valeur $P = mg$ (en N, avec $m$ en kg)." },
      { q: "Expression de la tension d'un ressort ?", a: String.raw`$T = k\,\lvert \ell - \ell_0 \rvert$ : raideur $k$ en N/m multipliée par l'allongement en mètres.` },
      { q: "Que dit le principe des interactions ?", a: String.raw`Si A agit sur B, B agit sur A avec une force opposée de même valeur : $\vec{F}_{A/B} = -\vec{F}_{B/A}$.` },
      { q: "Condition d'équilibre d'un solide soumis à trois forces ?", a: "La somme vectorielle des trois forces est nulle : elles sont coplanaires, concourantes, et forment un triangle fermé." },
      { q: "Composantes du poids sur un plan incliné d'angle α ?", a: String.raw`Le long de la pente : $P\sin\alpha$. Perpendiculairement à la pente : $P\cos\alpha$.` },
    ],
    exercises: [
      {
        title: "Étalonnage d'un ressort",
        statement: String.raw`Un ressort vertical a une longueur à vide $\ell_0 = 12{,}0\ \text{cm}$. On y suspend une masse $m_1 = 150\ \text{g}$ : à l'équilibre, sa longueur est $\ell_1 = 17{,}9\ \text{cm}$.

Donnée : $g = 9{,}81\ \text{N/kg}$.

1. Fais le bilan des forces qui s'exercent sur la masse et écris la condition d'équilibre.
2. Calcule la constante de raideur $k$ du ressort.
3. On remplace la masse par un objet inconnu. La longueur du ressort devient $\ell_2 = 20{,}0\ \text{cm}$. Calcule la masse $m_2$ de cet objet.`,
        solution: String.raw`**1.** Système : la masse. Référentiel : terrestre, supposé galiléen.

Forces : le poids $\vec{P}$, vertical vers le bas, de valeur $m_1 g$ ; la tension du ressort $\vec{T}$, verticale vers le haut, de valeur $k(\ell_1 - \ell_0)$.

La masse est immobile, donc d'après le principe de l'inertie $\vec{P} + \vec{T} = \vec{0}$, soit $T = P$.

**2.** $k(\ell_1 - \ell_0) = m_1 g$ donc

$$k = \frac{m_1 g}{\ell_1 - \ell_0} = \frac{0{,}150 \times 9{,}81}{0{,}179 - 0{,}120} = \frac{1{,}47}{0{,}059} = 25\ \text{N/m}$$

**3.** Avec le même raisonnement : $m_2 g = k(\ell_2 - \ell_0)$.

$$m_2 = \frac{k(\ell_2 - \ell_0)}{g} = \frac{24{,}9 \times 0{,}080}{9{,}81} = 0{,}20\ \text{kg}$$

L'objet a une masse d'environ 200 g. C'est cohérent : l'allongement (8,0 cm) est plus grand qu'avec 150 g (5,9 cm), et il est proportionnel à la masse.`,
      },
      {
        title: "Luge retenue sur une pente",
        statement: String.raw`Une luge chargée, de masse totale $m = 30\ \text{kg}$, est maintenue immobile sur une pente enneigée inclinée de $\alpha = 20°$ par rapport à l'horizontale, grâce à une corde parallèle à la pente. On néglige les frottements.

Donnée : $g = 9{,}81\ \text{N/kg}$.

1. Fais le bilan des forces exercées sur la luge.
2. Écris la condition d'équilibre et projette-la sur un axe parallèle à la pente et sur un axe perpendiculaire à la pente.
3. Calcule la tension $T$ de la corde et la réaction $R$ de la piste.
4. On lâche la corde. Sur une neige plus collante, la luge descend à vitesse constante. Quelle est alors la valeur de la force de frottement ?`,
        solution: String.raw`**1.** Système : la luge. Référentiel terrestre supposé galiléen. Forces :

- le poids $\vec{P}$, vertical vers le bas, $P = mg = 30 \times 9{,}81 = 294\ \text{N}$ ;
- la tension de la corde $\vec{T}$, parallèle à la pente, vers le haut de la pente ;
- la réaction de la piste $\vec{R}$, perpendiculaire à la pente (pas de frottement).

**2.** La luge est immobile : $\vec{P} + \vec{T} + \vec{R} = \vec{0}$.

- Axe parallèle à la pente, orienté vers le haut : $T - P\sin\alpha = 0$.
- Axe perpendiculaire à la pente, orienté vers le haut : $R - P\cos\alpha = 0$.

**3.**

$$T = P\sin\alpha = 294 \times \sin 20° = 1{,}0 \times 10^{2}\ \text{N}$$

$$R = P\cos\alpha = 294 \times \cos 20° = 2{,}8 \times 10^{2}\ \text{N}$$

**4.** La luge a un mouvement rectiligne uniforme : d'après le principe de l'inertie, les forces se compensent encore. La force de frottement $\vec{f}$, parallèle à la pente et opposée au mouvement, joue le rôle que jouait la corde :

$$f = P\sin\alpha = 1{,}0 \times 10^{2}\ \text{N}$$`,
      },
    ],
  },

  {
    id: "travail-energie",
    part: "Niveau 1",
    title: "Travail et énergie mécanique",
    summary:
      "Calculer le travail et la puissance d'une force, puis utiliser l'énergie cinétique, l'énergie potentielle et leur bilan pour trouver une vitesse ou une hauteur.",
    minutes: 40,
    objectives: [
      "Calculer le travail d'une force constante et dire s'il est moteur ou résistant",
      "Calculer une puissance moyenne",
      "Exprimer l'énergie cinétique, l'énergie potentielle de pesanteur et l'énergie mécanique",
      "Appliquer la conservation de l'énergie mécanique ou le théorème de l'énergie cinétique",
    ],
    lesson: String.raw`## 1. Travail d'une force

Quand une force s'exerce sur un objet qui se déplace, elle lui transfère de l'énergie : on dit qu'elle **travaille**. Pour une force constante $\vec{F}$ dont le point d'application va de $A$ à $B$ :

$$W_{AB}(\vec{F}) = F \times AB \times \cos\alpha$$

- $F$ en newtons (N), $AB$ en mètres (m), $W$ en **joules** (J) ;
- $\alpha$ est l'angle entre la force et le déplacement.

| Angle | Signe du travail | Nom | Effet |
|---|---|---|---|
| $0° \le \alpha < 90°$ | positif | travail moteur | la force aide le mouvement |
| $\alpha = 90°$ | nul | travail nul | la force n'a pas d'effet sur la valeur de la vitesse |
| $90° < \alpha \le 180°$ | négatif | travail résistant | la force s'oppose au mouvement |

### Deux cas particuliers

**Travail du poids.** Il ne dépend que de la différence d'altitude entre le départ et l'arrivée, pas du chemin suivi :

$$W_{AB}(\vec{P}) = m\,g\,(z_A - z_B)$$

Il est positif quand l'objet descend, négatif quand il monte.

**Travail d'une force de frottement** de valeur constante $f$, toujours opposée au déplacement : $W_{AB}(\vec{f}) = -f \times AB$.

La réaction d'un support sans frottement est perpendiculaire au déplacement : son travail est nul.

### Puissance

La **puissance** mesure la rapidité du transfert d'énergie :

$$P = \frac{W}{\Delta t}$$

avec $W$ en joules, $\Delta t$ en secondes et $P$ en **watts** (W).

**Exemple 1.** Tu tires une valise sur 20 m avec une force de 50 N inclinée de 60° par rapport au sol, en 25 s.

- $W = 50 \times 20 \times \cos 60° = 5{,}0 \times 10^{2}\ \text{J}$ (travail moteur).
- $P = \dfrac{500}{25} = 20\ \text{W}$.

## 2. Les énergies

### Énergie cinétique

C'est l'énergie liée au mouvement :

$$E_c = \frac{1}{2}\,m\,v^2$$

avec $m$ en kg, $v$ en m/s et $E_c$ en joules. Comme la vitesse est au carré, doubler la vitesse multiplie l'énergie cinétique par 4.

### Énergie potentielle de pesanteur

C'est l'énergie liée à l'altitude :

$$E_{pp} = m\,g\,z$$

avec $z$ l'altitude en mètres, mesurée sur un axe vertical orienté vers le haut à partir d'une origine que tu choisis (souvent le sol ou le point le plus bas).

### Énergie mécanique

$$E_m = E_c + E_{pp}$$

## 3. Deux outils pour résoudre

### Conservation de l'énergie mécanique

Si l'objet n'est soumis qu'à son poids, ou si les autres forces ne travaillent pas (réaction sans frottement), alors **l'énergie mécanique se conserve** :

$$E_m(A) = E_m(B) \quad \text{soit} \quad \frac{1}{2}mv_A^2 + mgz_A = \frac{1}{2}mv_B^2 + mgz_B$$

L'énergie potentielle se transforme en énergie cinétique à la descente, et inversement à la montée.

S'il y a des frottements, l'énergie mécanique diminue. La variation est égale au travail des frottements : $E_m(B) - E_m(A) = W_{AB}(\vec{f}) < 0$. L'énergie perdue est dissipée sous forme de chaleur.

### Théorème de l'énergie cinétique

> Dans un référentiel galiléen, la variation de l'énergie cinétique d'un solide entre deux points est égale à la somme des travaux de toutes les forces qui s'exercent sur lui.

$$\frac{1}{2}mv_B^2 - \frac{1}{2}mv_A^2 = \sum W_{AB}(\vec{F})$$

Ce théorème marche toujours, avec ou sans frottement.

### Méthode

1. Précise le système, le référentiel, les points de départ $A$ et d'arrivée $B$.
2. Fais le bilan des forces et repère celles qui travaillent.
3. Choisis l'outil : conservation de $E_m$ s'il n'y a pas de frottement, théorème de l'énergie cinétique sinon.
4. Écris la relation littérale, isole la grandeur cherchée, puis fais l'application numérique en unités légales.

## 4. Exemples résolus

**Exemple 2 : chute sans frottement.** Une bille est lâchée sans vitesse d'une hauteur $h = 5{,}0\ \text{m}$. Quelle est sa vitesse en arrivant au sol ? ($g = 9{,}81\ \text{N/kg}$)

On choisit $z = 0$ au sol. Seul le poids agit : $E_m$ se conserve.

- Au départ : $E_m(A) = 0 + mgh$.
- Au sol : $E_m(B) = \frac{1}{2}mv_B^2 + 0$.
- $mgh = \frac{1}{2}mv_B^2$ donc $v_B = \sqrt{2gh}$.

$$v_B = \sqrt{2 \times 9{,}81 \times 5{,}0} = 9{,}9\ \text{m/s}$$

La masse se simplifie : la vitesse d'arrivée ne dépend pas de la masse de la bille.

**Exemple 3 : distance de freinage.** Une voiture de masse $m = 1\,000\ \text{kg}$ roule à $20\ \text{m/s}$ sur route horizontale. Le conducteur freine : la force de freinage, constante, vaut $f = 5\,000\ \text{N}$. Quelle distance $d$ faut-il pour s'arrêter ?

- Forces : le poids et la réaction normale de la route (perpendiculaires au déplacement, travail nul), la force de freinage (travail $-f\,d$).
- Théorème de l'énergie cinétique : $0 - \frac{1}{2}mv^2 = -f\,d$.
- $d = \dfrac{mv^2}{2f} = \dfrac{1\,000 \times 20^2}{2 \times 5\,000} = 40\ \text{m}$.

À 40 m/s (vitesse double), il faudrait 160 m : la distance de freinage est multipliée par 4.`,
    keyPoints: [
      String.raw`Travail d'une force constante : $W = F \times AB \times \cos\alpha$, en joules.`,
      "Travail du poids : $W = mg(z_A - z_B)$, indépendant du chemin suivi.",
      String.raw`Puissance : $P = W/\Delta t$, en watts.`,
      String.raw`$E_c = \frac{1}{2}mv^2$, $E_{pp} = mgz$, $E_m = E_c + E_{pp}$.`,
      "Sans frottement, l'énergie mécanique se conserve ; avec frottements, elle diminue du travail des frottements.",
      "Théorème de l'énergie cinétique : la variation de $E_c$ est égale à la somme des travaux des forces.",
    ],
    pitfalls: [
      "Oublier le carré de la vitesse, ou le facteur 1/2, dans l'énergie cinétique.",
      "Laisser la vitesse en km/h ou la masse en grammes dans les formules.",
      "Appliquer la conservation de l'énergie mécanique alors qu'il y a des frottements.",
      "Se tromper de signe pour le travail du poids : il est négatif quand l'objet monte.",
    ],
    sources: [
      { label: "Énergie mécanique (cours de Première)", site: "coursphychi.github.io", url: CP + "/1spe/egiemeca/" },
      { label: "Aspects énergétiques des phénomènes mécaniques (cours de Première, PDF)", site: "profjahier.github.io", url: PJ + "P3-2-phenomenes_mecaniques.pdf" },
      { label: "Mécanique (cours en ligne, début de licence)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/physique/meca/meca/index.html" },
    ],
    quiz: [
      {
        q: "Quelle est l'unité du travail d'une force ?",
        choices: ["Le newton (N)", "Le watt (W)", "Le joule (J)", "Le newton par mètre (N/m)"],
        answer: 2,
        explain: "Le travail est un transfert d'énergie : il s'exprime en joules. Le watt est l'unité de la puissance.",
      },
      {
        q: String.raw`Quelle est l'énergie cinétique d'une voiture de 1 200 kg roulant à 20 m/s ?`,
        choices: [
          String.raw`$1{,}2 \times 10^{4}\ \text{J}$`,
          String.raw`$2{,}4 \times 10^{5}\ \text{J}$`,
          String.raw`$4{,}8 \times 10^{5}\ \text{J}$`,
          String.raw`$2{,}4 \times 10^{4}\ \text{J}$`,
        ],
        answer: 1,
        explain: String.raw`$E_c = \frac{1}{2} \times 1\,200 \times 20^2 = 2{,}4 \times 10^{5}\ \text{J}$. Les autres valeurs oublient le carré ou le facteur 1/2.`,
      },
      {
        q: "Une force est perpendiculaire au déplacement de l'objet sur lequel elle s'exerce. Son travail est :",
        choices: ["nul", "moteur", "résistant", "égal à F × AB"],
        answer: 0,
        explain: "L'angle vaut 90° et cos 90° = 0 : le travail est nul. C'est le cas de la réaction d'un support sans frottement.",
      },
      {
        type: "input",
        q: "Un objet de 2,0 kg se trouve à 5,0 m au-dessus du sol, pris comme origine des altitudes (g = 9,8 N/kg). Quelle est son énergie potentielle de pesanteur ?",
        answer: 98,
        tolerance: 0.5,
        unit: "J",
        explain: "Epp = m × g × z = 2,0 × 9,8 × 5,0 = 98 J.",
      },
      {
        q: "La vitesse d'un véhicule double. Son énergie cinétique est :",
        choices: ["inchangée", "multipliée par 2", "multipliée par 8", "multipliée par 4"],
        answer: 3,
        explain: "L'énergie cinétique est proportionnelle au carré de la vitesse : 2² = 4.",
      },
      {
        q: "Un carton de 10 kg est monté de 3,0 m (g = 9,8 N/kg). Quel est le travail de son poids pendant la montée ?",
        choices: ["+294 J", "−30 J", "−294 J", "0 J"],
        answer: 2,
        explain: "W = m g (zA − zB) = 10 × 9,8 × (0 − 3,0) = −294 J. Le poids s'oppose à la montée : son travail est résistant.",
      },
      {
        q: "Une bille est lâchée sans vitesse d'une hauteur de 20 m, sans frottement (g = 9,8 N/kg). Quelle est sa vitesse en arrivant au sol ?",
        choices: ["14 m/s", "20 m/s", "196 m/s", "392 m/s"],
        answer: 1,
        explain: "Conservation de l'énergie mécanique : v = √(2 g h) = √392 ≈ 20 m/s (19,8). La valeur 14 m/s oublie le facteur 2, et 392 oublie la racine carrée.",
      },
      {
        q: "Un moteur soulève une charge de 200 kg de 10 m en 20 s, à vitesse constante (g = 9,8 N/kg). Quelle puissance fournit-il ?",
        choices: ["19 600 W", "100 W", "392 kW", "980 W"],
        answer: 3,
        explain: "Le travail à fournir vaut m g h = 200 × 9,8 × 10 = 19 600 J. La puissance est P = W / Δt = 19 600 / 20 = 980 W.",
      },
    ],
    flashcards: [
      { q: "Formule du travail d'une force constante ?", a: String.raw`$W_{AB}(\vec{F}) = F \times AB \times \cos\alpha$, en joules, avec $\alpha$ l'angle entre la force et le déplacement.` },
      { q: "Travail du poids entre A et B ?", a: "$W = mg(z_A - z_B)$ : positif à la descente, négatif à la montée, indépendant du chemin." },
      { q: "Énergie cinétique ?", a: String.raw`$E_c = \frac{1}{2}mv^2$ avec $m$ en kg et $v$ en m/s.` },
      { q: "Quand l'énergie mécanique se conserve-t-elle ?", a: "Quand seules des forces comme le poids travaillent : pas de frottement, pas de force motrice." },
      { q: "Énonce le théorème de l'énergie cinétique.", a: "Dans un référentiel galiléen, la variation d'énergie cinétique entre deux points est égale à la somme des travaux des forces appliquées." },
      { q: "Définition de la puissance ?", a: String.raw`$P = W/\Delta t$ : énergie transférée par seconde, en watts (1 W = 1 J/s).` },
    ],
    exercises: [
      {
        title: "Descente d'un skieur",
        statement: String.raw`Un skieur de masse $m = 80\ \text{kg}$ (équipement compris) s'élance sans vitesse initiale du sommet $A$ d'une piste. Le bas de la piste $B$ se trouve $h = 45\ \text{m}$ plus bas. La piste mesure $L = 150\ \text{m}$ de long.

Donnée : $g = 9{,}81\ \text{N/kg}$.

1. On néglige d'abord tous les frottements. Calcule la vitesse du skieur en $B$, en m/s puis en km/h.
2. En réalité, le skieur arrive en $B$ à la vitesse $v_B = 20\ \text{m/s}$. Calcule la variation de son énergie mécanique entre $A$ et $B$.
3. Déduis-en la valeur $f$ de la force de frottement, supposée constante et parallèle à la piste.`,
        solution: String.raw`On étudie le skieur dans le référentiel terrestre supposé galiléen. On prend l'origine des altitudes en $B$ : $z_B = 0$ et $z_A = h$.

**1.** Sans frottement, le skieur est soumis à son poids et à la réaction de la piste, perpendiculaire au déplacement (travail nul). L'énergie mécanique se conserve :

$$mgh + 0 = 0 + \frac{1}{2}mv_B^2 \quad \Rightarrow \quad v_B = \sqrt{2gh}$$

$$v_B = \sqrt{2 \times 9{,}81 \times 45} = 30\ \text{m/s}$$

En km/h : $29{,}7 \times 3{,}6 = 1{,}1 \times 10^{2}\ \text{km/h}$.

**2.**

- $E_m(A) = mgh = 80 \times 9{,}81 \times 45 = 3{,}53 \times 10^{4}\ \text{J}$.
- $E_m(B) = \frac{1}{2}mv_B^2 = 0{,}5 \times 80 \times 20^2 = 1{,}60 \times 10^{4}\ \text{J}$.

$$\Delta E_m = E_m(B) - E_m(A) = 1{,}60 \times 10^{4} - 3{,}53 \times 10^{4} = -1{,}9 \times 10^{4}\ \text{J}$$

L'énergie mécanique diminue : elle est dissipée par les frottements.

**3.** La variation d'énergie mécanique est égale au travail des frottements : $\Delta E_m = -f \times L$.

$$f = \frac{-\Delta E_m}{L} = \frac{1{,}93 \times 10^{4}}{150} = 1{,}3 \times 10^{2}\ \text{N}$$`,
      },
      {
        title: "Balle lancée vers le haut",
        statement: String.raw`On lance verticalement vers le haut une balle de masse $m = 0{,}20\ \text{kg}$. Elle quitte la main à l'altitude $z_0 = 1{,}5\ \text{m}$ au-dessus du sol avec une vitesse $v_0 = 12\ \text{m/s}$. On néglige les frottements de l'air.

Donnée : $g = 9{,}81\ \text{N/kg}$. L'origine des altitudes est prise au sol.

1. Calcule l'énergie cinétique, l'énergie potentielle de pesanteur et l'énergie mécanique de la balle au moment du lancer.
2. Calcule l'altitude maximale atteinte.
3. Calcule la vitesse de la balle lorsqu'elle touche le sol.`,
        solution: String.raw`**1.** Au lancer :

- $E_c = \frac{1}{2}mv_0^2 = 0{,}5 \times 0{,}20 \times 12^2 = 14{,}4\ \text{J}$, soit $14\ \text{J}$ ;
- $E_{pp} = mgz_0 = 0{,}20 \times 9{,}81 \times 1{,}5 = 2{,}9\ \text{J}$ ;
- $E_m = 14{,}4 + 2{,}9 = 17{,}3\ \text{J}$, soit $17\ \text{J}$.

**2.** Seul le poids agit : l'énergie mécanique se conserve. Au sommet, la vitesse est nulle, donc toute l'énergie est potentielle :

$$mgz_{\max} = E_m \quad \Rightarrow \quad z_{\max} = \frac{E_m}{mg} = \frac{17{,}3}{0{,}20 \times 9{,}81} = 8{,}8\ \text{m}$$

**3.** Au sol, $z = 0$ : toute l'énergie est cinétique.

$$\frac{1}{2}mv_{\text{sol}}^2 = E_m \quad \Rightarrow \quad v_{\text{sol}} = \sqrt{\frac{2E_m}{m}} = \sqrt{\frac{2 \times 17{,}3}{0{,}20}} = 13\ \text{m/s}$$

La balle arrive au sol plus vite qu'elle n'est partie (13 m/s contre 12 m/s), car elle est descendue 1,5 m plus bas que son point de départ.`,
      },
    ],
  },

  {
    id: "circuits-courant-continu",
    part: "Niveau 1",
    title: "Circuits en courant continu",
    summary:
      "Analyser un circuit en courant continu : intensités, tensions, loi d'Ohm, résistances équivalentes, puissance et énergie.",
    minutes: 40,
    objectives: [
      "Indiquer le sens du courant et relier intensité, durée et quantité d'électricité",
      "Appliquer la loi des nœuds et la loi des mailles",
      "Utiliser la loi d'Ohm et calculer une résistance équivalente (série, parallèle, mixte)",
      "Calculer une puissance et une énergie électriques",
    ],
    lesson: String.raw`## 1. Le courant électrique

### Nature et sens

Dans un métal, le courant électrique est un déplacement d'ensemble d'**électrons libres**. Dans une solution, ce sont des **ions** qui se déplacent. Le courant ne circule que si le circuit est fermé et contient un générateur.

Par convention, à l'extérieur du générateur, le courant va de la **borne + vers la borne −**. Les électrons, chargés négativement, se déplacent dans le sens inverse.

### Quantité d'électricité et intensité

La **quantité d'électricité** $Q$ qui traverse une section du circuit se mesure en coulombs (C). Un électron porte la charge $-e$ avec $e = 1{,}6 \times 10^{-19}\ \text{C}$, donc $Q = N \times e$ pour $N$ électrons.

L'**intensité** $I$ est le débit de charges :

$$I = \frac{Q}{\Delta t} \qquad \text{soit} \qquad Q = I \times \Delta t$$

avec $I$ en ampères (A), $Q$ en coulombs et $\Delta t$ en secondes.

### Tension

La **tension** $U_{AB}$ entre deux points $A$ et $B$ est la différence de leurs potentiels : $U_{AB} = V_A - V_B$, en volts (V). On a $U_{BA} = -U_{AB}$. On la représente par une flèche qui pointe vers $A$.

### Mesures

| Grandeur | Appareil | Branchement |
|---|---|---|
| Intensité $I$ (A) | ampèremètre | en **série** : il faut ouvrir le circuit pour l'insérer |
| Tension $U$ (V) | voltmètre | en **dérivation** aux bornes du dipôle |

## 2. Les lois du circuit

### Circuit en série

- **Unicité de l'intensité** : l'intensité est la même en tout point d'une branche.
- **Additivité des tensions** : la tension aux bornes de l'ensemble est la somme des tensions aux bornes de chaque dipôle.

### Circuit en dérivation

- **Unicité de la tension** : des dipôles branchés entre les deux mêmes nœuds ont la même tension.
- **Loi des nœuds** (additivité des intensités) : la somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en repartent.

$$I = I_1 + I_2$$

### Loi des mailles

Une maille est un chemin fermé dans le circuit. Dans une maille comportant un générateur de tension $U_G$ et des récepteurs :

$$U_G = U_1 + U_2 + \dots$$

## 3. Les dipôles

- Un dipôle **actif** (pile, générateur) fournit de l'énergie électrique au circuit. Une tension existe entre ses bornes même quand il ne débite aucun courant.
- Un dipôle **passif** (conducteur ohmique, lampe) reçoit de l'énergie électrique. Sans courant, la tension à ses bornes est nulle.

### Conducteur ohmique et loi d'Ohm

Pour un conducteur ohmique de résistance $R$, en ohms ($\Omega$) :

$$U = R \times I$$

avec $U$ en volts et $I$ en ampères (attention aux mA). Sa caractéristique, le graphique de $U$ en fonction de $I$, est une droite passant par l'origine, de pente $R$.

### Associations de conducteurs ohmiques

| Association | Résistance équivalente | À retenir |
|---|---|---|
| Série | $R_{eq} = R_1 + R_2$ | plus grande que chacune |
| Parallèle (dérivation) | $\dfrac{1}{R_{eq}} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$, soit $R_{eq} = \dfrac{R_1 R_2}{R_1 + R_2}$ | plus petite que la plus petite |
| Mixte | on réduit le circuit étape par étape | on commence par le groupement le plus « intérieur » |

## 4. Puissance et énergie

$$P = U \times I \qquad\qquad E = P \times \Delta t$$

- $P$ en watts (W), $E$ en joules (J) si $\Delta t$ est en secondes.
- Sur une facture, l'énergie est en kilowattheures : $1\ \text{kWh} = 3{,}6 \times 10^{6}\ \text{J}$.

Dans un conducteur ohmique, toute l'énergie reçue est convertie en chaleur : c'est l'**effet Joule**. Avec la loi d'Ohm :

$$P = R\,I^2 = \frac{U^2}{R}$$

Dans un circuit, la puissance fournie par le générateur est égale à la somme des puissances reçues par les récepteurs.

## 5. Méthode pour étudier un circuit

1. Repère les nœuds, les branches, et indique le sens du courant.
2. Remplace les associations de résistances par leur résistance équivalente jusqu'à obtenir un circuit simple.
3. Calcule l'intensité principale : $I = U_G / R_{eq}$.
4. Reviens en arrière : loi d'Ohm pour chaque tension, loi des nœuds ou des mailles pour les grandeurs manquantes.
5. Vérifie : somme des tensions dans la maille, somme des intensités au nœud.

## 6. Exemples résolus

**Exemple 1 : circuit série.** Un générateur de tension $U_G = 12\ \text{V}$ alimente deux conducteurs ohmiques en série, $R_1 = 100\ \Omega$ et $R_2 = 140\ \Omega$.

- $R_{eq} = 100 + 140 = 240\ \Omega$.
- $I = \dfrac{12}{240} = 0{,}050\ \text{A} = 50\ \text{mA}$.
- $U_1 = R_1 I = 100 \times 0{,}050 = 5{,}0\ \text{V}$ et $U_2 = 140 \times 0{,}050 = 7{,}0\ \text{V}$.
- Vérification : $5{,}0 + 7{,}0 = 12\ \text{V}$.

**Exemple 2 : circuit mixte.** Un générateur de $12\ \text{V}$ alimente $R_1 = 20\ \Omega$ en série avec un groupement de $R_2 = 30\ \Omega$ et $R_3 = 60\ \Omega$ en parallèle.

1. Groupement parallèle : $R_p = \dfrac{30 \times 60}{30 + 60} = 20\ \Omega$.
2. Résistance totale : $R_{eq} = 20 + 20 = 40\ \Omega$.
3. Intensité principale : $I = \dfrac{12}{40} = 0{,}30\ \text{A}$.
4. Tensions : $U_1 = 20 \times 0{,}30 = 6{,}0\ \text{V}$, donc aux bornes du groupement $U_p = 12 - 6{,}0 = 6{,}0\ \text{V}$.
5. Intensités dans les branches : $I_2 = \dfrac{6{,}0}{30} = 0{,}20\ \text{A}$ et $I_3 = \dfrac{6{,}0}{60} = 0{,}10\ \text{A}$.
6. Vérification par la loi des nœuds : $0{,}20 + 0{,}10 = 0{,}30\ \text{A}$.
7. Puissance fournie par le générateur : $P = 12 \times 0{,}30 = 3{,}6\ \text{W}$.

**Exemple 3 : énergie.** Un radiateur de 1 500 W fonctionne 2 h. Il consomme $E = 1{,}5\ \text{kW} \times 2\ \text{h} = 3{,}0\ \text{kWh}$, soit $3{,}0 \times 3{,}6 \times 10^{6} = 1{,}1 \times 10^{7}\ \text{J}$.`,
    keyPoints: [
      "Le courant va du + vers le − à l'extérieur du générateur ; les électrons vont en sens inverse.",
      String.raw`$Q = I \times \Delta t$ (coulombs, ampères, secondes).`,
      "Série : même intensité, les tensions s'ajoutent. Dérivation : même tension, les intensités s'ajoutent (loi des nœuds).",
      String.raw`Loi d'Ohm : $U = RI$. Série : $R_{eq} = R_1 + R_2$. Parallèle : $1/R_{eq} = 1/R_1 + 1/R_2$.`,
      String.raw`$P = UI = RI^2 = U^2/R$ et $E = P\,\Delta t$ ; $1\ \text{kWh} = 3{,}6 \times 10^{6}\ \text{J}$.`,
    ],
    pitfalls: [
      "Laisser l'intensité en milliampères dans la loi d'Ohm ou dans le calcul de puissance.",
      "Additionner les résistances en parallèle comme si elles étaient en série, ou oublier d'inverser à la fin du calcul de 1/Req.",
      "Brancher (ou dessiner) l'ampèremètre en dérivation et le voltmètre en série.",
      "Croire que l'intensité « s'use » le long d'un circuit série : elle est la même partout.",
    ],
    sources: [
      { label: "Circuits électriques (cours de Seconde)", site: "coursphychi.github.io", url: CP + "/2nde/elec/" },
      { label: "Aspects énergétiques des phénomènes électriques (cours de Première)", site: "coursphychi.github.io", url: CP + "/1spe/elec/" },
      { label: "Phénomènes électriques (cours de Première, PDF)", site: "profjahier.github.io", url: PJ + "P3-1-phenomenes_electriques.pdf" },
      { label: "Courant continu (cours en ligne, début de licence)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/physique/continu/continu/index.html" },
    ],
    quiz: [
      {
        q: "Comment branche-t-on un ampèremètre pour mesurer l'intensité qui traverse une lampe ?",
        choices: [
          "En dérivation aux bornes de la lampe",
          "En dérivation aux bornes du générateur",
          "En série avec la lampe",
          "Peu importe, la mesure est la même",
        ],
        answer: 2,
        explain: "L'ampèremètre doit être traversé par le courant à mesurer : il se place en série. C'est le voltmètre qui se branche en dérivation.",
      },
      {
        q: "Quel est le sens conventionnel du courant dans un circuit ?",
        choices: [
          "De la borne + vers la borne − à l'extérieur du générateur",
          "De la borne − vers la borne + à l'extérieur du générateur",
          "Le sens de déplacement des électrons",
          "Il change selon le dipôle traversé",
        ],
        answer: 0,
        explain: "Par convention, le courant sort par la borne + du générateur. Les électrons se déplacent en sens inverse.",
      },
      {
        q: "Un conducteur ohmique de résistance 220 Ω est traversé par un courant de 50 mA. Quelle est la tension à ses bornes ?",
        choices: ["4 400 V", "11 V", "0,23 mV", "11 000 V"],
        answer: 1,
        explain: "U = R × I = 220 × 0,050 = 11 V. Il faut convertir 50 mA en 0,050 A ; sinon on trouve 11 000.",
      },
      {
        q: "Un courant de 0,50 A arrive à un nœud d'où partent deux branches. La première est parcourue par 0,20 A. Quelle intensité parcourt la seconde ?",
        choices: ["0,70 A", "0,50 A", "0,25 A", "0,30 A"],
        answer: 3,
        explain: "Loi des nœuds : 0,50 = 0,20 + I2, donc I2 = 0,30 A.",
      },
      {
        type: "input",
        q: "Un courant d'intensité 2,0 A circule pendant 5,0 min. Quelle quantité d'électricité a traversé le circuit ?",
        answer: 600,
        tolerance: 5,
        unit: "C",
        explain: "Q = I × Δt = 2,0 × 300 = 600 C. La durée doit être en secondes : 5,0 min = 300 s.",
      },
      {
        q: "Deux conducteurs ohmiques de 60 Ω et 30 Ω sont branchés en parallèle. Quelle est la résistance équivalente ?",
        choices: ["90 Ω", "45 Ω", "20 Ω", "0,050 Ω"],
        answer: 2,
        explain: "1/Req = 1/60 + 1/30 = 3/60, donc Req = 20 Ω. La valeur 0,050 est 1/Req : il ne faut pas oublier d'inverser.",
      },
      {
        q: "Un générateur de 9,0 V alimente deux dipôles en série. La tension aux bornes du premier vaut 3,5 V. Quelle est la tension aux bornes du second ?",
        choices: ["5,5 V", "9,0 V", "12,5 V", "3,5 V"],
        answer: 0,
        explain: "Loi des mailles (additivité des tensions) : 9,0 = 3,5 + U2, donc U2 = 5,5 V.",
      },
      {
        q: "Un conducteur ohmique de 50 Ω est soumis à une tension de 10 V. Quelle puissance dissipe-t-il par effet Joule ?",
        choices: ["500 W", "0,20 W", "5,0 W", "2,0 W"],
        answer: 3,
        explain: "P = U² / R = 100 / 50 = 2,0 W. On peut aussi calculer I = 0,20 A puis P = U × I.",
      },
    ],
    flashcards: [
      { q: "Relation entre quantité d'électricité, intensité et durée ?", a: String.raw`$Q = I \times \Delta t$, avec $Q$ en coulombs, $I$ en ampères, $\Delta t$ en secondes.` },
      { q: "Énonce la loi des nœuds.", a: "La somme des intensités des courants qui arrivent à un nœud est égale à la somme des intensités des courants qui en repartent." },
      { q: "Énonce la loi d'Ohm.", a: "Aux bornes d'un conducteur ohmique, $U = RI$ ($U$ en V, $R$ en Ω, $I$ en A)." },
      { q: "Résistance équivalente en série et en parallèle ?", a: "Série : $R_{eq} = R_1 + R_2$. Parallèle : $1/R_{eq} = 1/R_1 + 1/R_2$." },
      { q: "Trois expressions de la puissance reçue par un conducteur ohmique ?", a: "$P = UI = RI^2 = U^2/R$, en watts." },
      { q: "Différence entre dipôle actif et dipôle passif ?", a: "L'actif (générateur) fournit de l'énergie électrique et présente une tension même sans courant. Le passif en reçoit ; sans courant, sa tension est nulle." },
    ],
    exercises: [
      {
        title: "Étude d'un circuit mixte",
        statement: String.raw`Un générateur idéal de tension $E = 24\ \text{V}$ alimente un conducteur ohmique $R_1 = 8{,}0\ \Omega$ placé en série avec un groupement de deux conducteurs ohmiques en parallèle : $R_2 = 12\ \Omega$ et $R_3 = 24\ \Omega$.

1. Calcule la résistance $R_p$ du groupement parallèle, puis la résistance équivalente $R_{eq}$ de l'ensemble.
2. Calcule l'intensité $I$ débitée par le générateur.
3. Calcule la tension $U_1$ aux bornes de $R_1$ et la tension $U_p$ aux bornes du groupement.
4. Calcule les intensités $I_2$ et $I_3$ dans $R_2$ et $R_3$. Vérifie la loi des nœuds.
5. Calcule la puissance fournie par le générateur et vérifie qu'elle est égale à la somme des puissances reçues par les trois conducteurs ohmiques.`,
        solution: String.raw`**1.** Groupement parallèle :

$$R_p = \frac{R_2 R_3}{R_2 + R_3} = \frac{12 \times 24}{12 + 24} = 8{,}0\ \Omega$$

$R_1$ et $R_p$ sont en série : $R_{eq} = 8{,}0 + 8{,}0 = 16\ \Omega$.

**2.** Loi d'Ohm pour l'ensemble : $I = \dfrac{E}{R_{eq}} = \dfrac{24}{16} = 1{,}5\ \text{A}$.

**3.** $U_1 = R_1 I = 8{,}0 \times 1{,}5 = 12\ \text{V}$.

Loi des mailles : $U_p = E - U_1 = 24 - 12 = 12\ \text{V}$.

**4.** $R_2$ et $R_3$ sont soumis à la même tension $U_p$ :

$$I_2 = \frac{U_p}{R_2} = \frac{12}{12} = 1{,}0\ \text{A} \qquad I_3 = \frac{U_p}{R_3} = \frac{12}{24} = 0{,}50\ \text{A}$$

Loi des nœuds : $I_2 + I_3 = 1{,}0 + 0{,}50 = 1{,}5\ \text{A} = I$. C'est vérifié.

**5.** Puissance fournie : $P_G = E \times I = 24 \times 1{,}5 = 36\ \text{W}$.

Puissances reçues :

- $P_1 = U_1 I = 12 \times 1{,}5 = 18\ \text{W}$ ;
- $P_2 = U_p I_2 = 12 \times 1{,}0 = 12\ \text{W}$ ;
- $P_3 = U_p I_3 = 12 \times 0{,}50 = 6{,}0\ \text{W}$.

Somme : $18 + 12 + 6{,}0 = 36\ \text{W}$. La puissance fournie est bien égale à la puissance reçue.`,
      },
      {
        title: "Résistance chauffante sur batterie",
        statement: String.raw`Une résistance chauffante de dégivrage est alimentée par une batterie qui maintient à ses bornes une tension continue $U = 12\ \text{V}$. Sa puissance est $P = 60\ \text{W}$. Elle fonctionne pendant 10 min.

Donnée : charge élémentaire $e = 1{,}6 \times 10^{-19}\ \text{C}$.

1. Calcule l'intensité du courant qui la traverse.
2. Calcule sa résistance.
3. Calcule l'énergie consommée, en joules puis en kilowattheures.
4. Calcule la quantité d'électricité qui a traversé la résistance, puis le nombre d'électrons correspondant.`,
        solution: String.raw`**1.** $P = U I$ donc $I = \dfrac{P}{U} = \dfrac{60}{12} = 5{,}0\ \text{A}$.

**2.** Loi d'Ohm : $R = \dfrac{U}{I} = \dfrac{12}{5{,}0} = 2{,}4\ \Omega$.

**3.** Durée : $\Delta t = 10\ \text{min} = 600\ \text{s}$.

$$E = P \times \Delta t = 60 \times 600 = 3{,}6 \times 10^{4}\ \text{J}$$

Comme $1\ \text{kWh} = 3{,}6 \times 10^{6}\ \text{J}$ : $E = \dfrac{3{,}6 \times 10^{4}}{3{,}6 \times 10^{6}} = 0{,}010\ \text{kWh}$.

**4.** $Q = I \times \Delta t = 5{,}0 \times 600 = 3{,}0 \times 10^{3}\ \text{C}$.

Nombre d'électrons :

$$N = \frac{Q}{e} = \frac{3{,}0 \times 10^{3}}{1{,}6 \times 10^{-19}} = 1{,}9 \times 10^{22}$$

Environ $1{,}9 \times 10^{22}$ électrons ont traversé la résistance.`,
      },
    ],
  },

  {
    id: "electromagnetisme",
    part: "Niveau 1",
    title: "Électromagnétisme",
    summary:
      "Décrire un champ magnétique, calculer une force de Laplace et un flux, et expliquer l'induction avec la loi de Faraday-Lenz.",
    minutes: 40,
    objectives: [
      "Décrire le champ magnétique créé par un aimant, un fil ou une bobine",
      "Déterminer la direction, le sens et la valeur de la force de Laplace",
      "Calculer un flux magnétique à travers une spire ou une bobine",
      "Prévoir l'apparition d'un courant induit et calculer une force électromotrice induite simple",
    ],
    lesson: String.raw`## 1. Le champ magnétique

### Détection et représentation

Une aiguille aimantée (une boussole) s'oriente dès qu'elle est placée près d'un aimant ou d'un fil parcouru par un courant : il règne dans cette région un **champ magnétique**. En chaque point, on le représente par un vecteur $\vec{B}$ :

- **direction** : celle de l'aiguille aimantée placée en ce point ;
- **sens** : du pôle sud vers le pôle nord de l'aiguille ;
- **valeur** : en **teslas** (T), mesurée avec un teslamètre.

Une **ligne de champ** est une courbe tangente à $\vec{B}$ en chacun de ses points. Là où les lignes sont serrées, le champ est intense. Si les lignes sont parallèles et régulièrement espacées, le champ est **uniforme**.

| Source | Ordre de grandeur de $B$ |
|---|---|
| Champ magnétique terrestre (composante horizontale en France) | $2 \times 10^{-5}\ \text{T}$ |
| Aimant de tableau | $10^{-2}\ \text{T}$ |
| Aimant puissant, électroaimant | $0{,}1$ à $1\ \text{T}$ |

### Aimants

Un aimant possède un **pôle nord** et un **pôle sud**. Deux pôles de même nom se repoussent, deux pôles de noms différents s'attirent. À l'extérieur de l'aimant, les lignes de champ **sortent par le pôle nord et rentrent par le pôle sud**. Entre les branches d'un aimant en U, le champ est pratiquement uniforme.

### Courants

Un courant électrique crée un champ magnétique (expérience d'Oersted).

- **Fil rectiligne** : les lignes de champ sont des cercles centrés sur le fil. Règle de la main droite : le pouce dans le sens du courant, les autres doigts s'enroulent dans le sens du champ.
- **Bobine longue (solénoïde)** : à l'intérieur, le champ est uniforme et parallèle à l'axe. La bobine se comporte comme un aimant droit, avec une face nord et une face sud. Si on inverse le courant, le champ change de sens.

$$B = \mu_0\,\frac{N}{L}\,I$$

avec $\mu_0 = 4\pi \times 10^{-7}\ \text{T·m/A}$, $N$ le nombre de spires, $L$ la longueur de la bobine (m) et $I$ l'intensité (A). Le champ est proportionnel à l'intensité.

**Exemple 1.** Un solénoïde de 500 spires et de longueur 25 cm est parcouru par un courant de 2,0 A.

$$B = 4\pi \times 10^{-7} \times \frac{500}{0{,}25} \times 2{,}0 = 5{,}0 \times 10^{-3}\ \text{T}$$

soit 5,0 mT, environ 250 fois le champ terrestre.

## 2. La force de Laplace

Un conducteur parcouru par un courant et placé dans un champ magnétique subit une force : la **force de Laplace**. Pour une portion rectiligne de longueur $L$ :

$$F = I \times L \times B \times \sin\alpha$$

où $\alpha$ est l'angle entre le fil et le champ. La force est en newtons.

- **Direction** : perpendiculaire à la fois au fil et à $\vec{B}$.
- **Sens** : règle des trois doigts de la main droite. Le pouce indique le sens du courant, l'index celui du champ, le majeur donne alors le sens de la force.
- Si le fil est perpendiculaire au champ, $F = I\,L\,B$ (valeur maximale). S'il est parallèle au champ, la force est nulle.

Inverser le sens du courant **ou** celui du champ inverse le sens de la force. C'est le principe des moteurs électriques et des haut-parleurs.

**Exemple 2.** Une tige de 10 cm, parcourue par un courant de 5,0 A, est perpendiculaire à un champ de 0,20 T.

$$F = I\,L\,B = 5{,}0 \times 0{,}10 \times 0{,}20 = 0{,}10\ \text{N}$$

## 3. Le flux magnétique

Le **flux** mesure la quantité de champ magnétique qui traverse une surface. Pour une spire d'aire $S$ dans un champ uniforme :

$$\Phi = B \times S \times \cos\theta$$

- $\Phi$ en **webers** (Wb), $B$ en teslas, $S$ en m² ;
- $\theta$ est l'angle entre $\vec{B}$ et la **normale** à la spire (la perpendiculaire à son plan).

Le flux est maximal quand le champ est perpendiculaire au plan de la spire ($\theta = 0$), et nul quand le champ est parallèle à ce plan ($\theta = 90°$). Pour une bobine de $N$ spires : $\Phi = N\,B\,S\cos\theta$.

## 4. L'induction électromagnétique

### Le phénomène

Approche un aimant d'une bobine reliée à un ampèremètre sensible : un courant apparaît pendant le déplacement, alors qu'il n'y a aucun générateur. Il s'annule dès que l'aimant s'immobilise, et change de sens quand on éloigne l'aimant.

> Toute **variation** du flux magnétique à travers un circuit y fait apparaître une force électromotrice (f.é.m.) induite. Si le circuit est fermé, un courant induit circule.

On peut faire varier le flux en déplaçant l'aimant ou la bobine, en faisant tourner la bobine, ou en faisant varier l'intensité du courant qui crée le champ.

### Loi de Faraday

$$e = -\frac{\Delta\Phi}{\Delta t}$$

avec $e$ en volts, $\Delta\Phi$ en webers et $\Delta t$ en secondes. Plus le flux varie vite, plus la tension induite est grande.

### Loi de Lenz

Le signe moins traduit la **loi de Lenz** : le courant induit s'oppose, par ses effets, à la cause qui lui a donné naissance. Si tu approches le pôle nord d'un aimant, la bobine présente une face nord qui le repousse. Si le flux diminue, le courant induit crée un champ qui tend à le maintenir.

Applications : alternateur, dynamo de vélo, transformateur, plaque à induction.

**Exemple 3.** Une bobine de 100 spires, d'aire $S = 20\ \text{cm}^2$, a son axe parallèle à un champ magnétique qui passe de 0 à 0,50 T en 0,10 s.

1. Aire en unité légale : $S = 20 \times 10^{-4} = 2{,}0 \times 10^{-3}\ \text{m}^2$.
2. Flux final : $\Phi = N\,B\,S = 100 \times 0{,}50 \times 2{,}0 \times 10^{-3} = 0{,}10\ \text{Wb}$. Flux initial : 0.
3. Valeur de la f.é.m. : $\lvert e \rvert = \dfrac{\Delta\Phi}{\Delta t} = \dfrac{0{,}10}{0{,}10} = 1{,}0\ \text{V}$.

## 5. Méthode

1. Repère la source du champ et son sens (du nord vers le sud à l'extérieur d'un aimant).
2. Pour une force de Laplace : vérifie l'angle entre le fil et le champ, calcule $F$, puis trouve le sens avec la main droite.
3. Pour l'induction : calcule le flux avant et après, puis $\lvert e \rvert = \lvert \Delta\Phi \rvert / \Delta t$, et utilise la loi de Lenz pour le sens du courant.`,
    keyPoints: [
      "Le champ magnétique est un vecteur, en teslas ; à l'extérieur d'un aimant, les lignes de champ vont du pôle nord vers le pôle sud.",
      String.raw`Dans un solénoïde : champ uniforme, $B = \mu_0 (N/L) I$, proportionnel à l'intensité.`,
      String.raw`Force de Laplace : $F = I L B \sin\alpha$, perpendiculaire au fil et au champ.`,
      String.raw`Flux : $\Phi = N B S \cos\theta$, en webers, avec $\theta$ l'angle entre le champ et la normale à la spire.`,
      String.raw`Faraday-Lenz : $e = -\Delta\Phi/\Delta t$ ; le courant induit s'oppose à la variation de flux qui le crée.`,
    ],
    pitfalls: [
      "Croire qu'un champ magnétique constant suffit à créer un courant induit : il faut une variation du flux.",
      "Prendre l'angle entre le champ et le plan de la spire au lieu de l'angle avec la normale pour calculer le flux.",
      "Oublier de convertir les cm² en m² (1 cm² = 10⁻⁴ m²) ou les centimètres en mètres.",
      "Utiliser la main gauche pour la règle des trois doigts.",
    ],
    sources: [
      LIVRET,
      ANNALES,
    ],
    quiz: [
      {
        q: "Quelle est l'unité de la valeur du champ magnétique ?",
        choices: ["Le weber (Wb)", "Le tesla (T)", "Le newton (N)", "L'ampère (A)"],
        answer: 1,
        explain: "Le champ magnétique se mesure en teslas avec un teslamètre. Le weber est l'unité du flux.",
      },
      {
        q: "À l'extérieur d'un aimant droit, les lignes de champ sont orientées :",
        choices: [
          "du pôle sud vers le pôle nord",
          "perpendiculairement à l'axe de l'aimant",
          "du pôle nord vers le pôle sud",
          "en cercles centrés sur l'aimant",
        ],
        answer: 2,
        explain: "Les lignes de champ sortent par le pôle nord et rentrent par le pôle sud.",
      },
      {
        q: "Un fil parcouru par un courant est placé parallèlement aux lignes d'un champ magnétique uniforme. La force de Laplace est :",
        choices: ["nulle", "maximale", "parallèle au fil", "égale à I × L × B"],
        answer: 0,
        explain: "F = I L B sin α. Si le fil est parallèle au champ, α = 0 et sin α = 0 : la force est nulle.",
      },
      {
        type: "input",
        q: "Une tige de 0,20 m, parcourue par un courant de 3,0 A, est perpendiculaire à un champ magnétique de 0,050 T. Quelle est la valeur de la force de Laplace ?",
        answer: 0.03,
        tolerance: 0.001,
        unit: "N",
        explain: "F = I × L × B = 3,0 × 0,20 × 0,050 = 0,030 N.",
      },
      {
        q: "On double l'intensité du courant dans un solénoïde. Le champ magnétique à l'intérieur :",
        choices: ["ne change pas", "est divisé par 2", "est multiplié par 4", "est multiplié par 2"],
        answer: 3,
        explain: "B = μ0 (N/L) I : le champ est proportionnel à l'intensité.",
      },
      {
        q: String.raw`Une spire d'aire $0{,}010\ \text{m}^2$ est placée dans un champ uniforme de 0,20 T perpendiculaire au plan de la spire. Quel est le flux à travers la spire ?`,
        choices: [
          "0 Wb",
          String.raw`$2{,}0 \times 10^{-3}\ \text{Wb}$`,
          "20 Wb",
          String.raw`$2{,}0 \times 10^{-5}\ \text{Wb}$`,
        ],
        answer: 1,
        explain: String.raw`Le champ est perpendiculaire au plan, donc parallèle à la normale : $\theta = 0$ et $\Phi = BS = 0{,}20 \times 0{,}010 = 2{,}0 \times 10^{-3}\ \text{Wb}$.`,
      },
      {
        q: "Un aimant est posé, immobile, à l'intérieur d'une bobine reliée à un ampèremètre. Qu'observe-t-on ?",
        choices: [
          "Un courant constant, car l'aimant est puissant",
          "Un courant qui augmente peu à peu",
          "Aucun courant, car le flux ne varie pas",
          "Un courant alternatif",
        ],
        answer: 2,
        explain: "Il n'y a courant induit que pendant une variation du flux. Aimant immobile : flux constant, pas de courant.",
      },
      {
        q: "Le flux à travers un circuit passe de 0,060 Wb à 0,020 Wb en 0,20 s. Quelle est la valeur de la f.é.m. induite ?",
        choices: ["0,40 V", "0,0080 V", "0,30 V", "0,20 V"],
        answer: 3,
        explain: "|e| = |ΔΦ| / Δt = 0,040 / 0,20 = 0,20 V. On divise la variation du flux par la durée, pas le flux initial ou la somme.",
      },
    ],
    flashcards: [
      { q: "Comment sont orientées les lignes de champ à l'extérieur d'un aimant ?", a: "Elles sortent par le pôle nord et rentrent par le pôle sud." },
      { q: "Champ magnétique à l'intérieur d'un solénoïde ?", a: String.raw`Uniforme, parallèle à l'axe, de valeur $B = \mu_0 (N/L) I$ avec $\mu_0 = 4\pi \times 10^{-7}\ \text{T·m/A}$.` },
      { q: "Expression de la force de Laplace ?", a: String.raw`$F = I L B \sin\alpha$ ; elle est perpendiculaire au fil et au champ, sens donné par la main droite.` },
      { q: "Définition du flux magnétique ?", a: String.raw`$\Phi = N B S \cos\theta$ en webers, où $\theta$ est l'angle entre $\vec{B}$ et la normale à la spire.` },
      { q: "Loi de Faraday ?", a: String.raw`$e = -\Delta\Phi/\Delta t$ : une variation de flux crée une f.é.m. induite, d'autant plus grande que la variation est rapide.` },
      { q: "Loi de Lenz ?", a: "Le courant induit s'oppose, par ses effets, à la cause qui lui donne naissance." },
    ],
    exercises: [
      {
        title: "Tige sur des rails (rails de Laplace)",
        statement: String.raw`Une tige de cuivre de masse $m = 10\ \text{g}$ peut rouler sur deux rails horizontaux parallèles distants de $L = 8{,}0\ \text{cm}$. L'ensemble est placé dans l'entrefer d'un aimant en U qui crée un champ magnétique uniforme vertical de valeur $B = 0{,}15\ \text{T}$. Un générateur relié aux rails fait circuler dans la tige un courant d'intensité $I = 4{,}0\ \text{A}$.

Donnée : $g = 9{,}81\ \text{N/kg}$.

1. Quel angle le courant dans la tige fait-il avec le champ magnétique ? Donne la direction de la force de Laplace.
2. Calcule la valeur de la force de Laplace.
3. Compare cette force au poids de la tige.
4. Que se passe-t-il si on inverse les branchements du générateur ?
5. Quelle intensité faudrait-il pour obtenir une force de 0,12 N ?`,
        solution: String.raw`**1.** La tige est horizontale et le champ est vertical : l'angle vaut $\alpha = 90°$. La force de Laplace est perpendiculaire à la tige et au champ : elle est donc horizontale et parallèle aux rails. La tige se met à rouler le long des rails.

**2.** Avec $\sin 90° = 1$ et $L = 0{,}080\ \text{m}$ :

$$F = I\,L\,B = 4{,}0 \times 0{,}080 \times 0{,}15 = 4{,}8 \times 10^{-2}\ \text{N}$$

**3.** Poids de la tige : $P = mg = 0{,}010 \times 9{,}81 = 9{,}8 \times 10^{-2}\ \text{N}$.

La force de Laplace vaut environ la moitié du poids ($F/P \approx 0{,}49$). Elle suffit à déplacer la tige, car elle est horizontale et la tige roule presque sans frottement.

**4.** Si on inverse le sens du courant, le sens de la force de Laplace s'inverse : la tige part dans l'autre sens.

**5.** $I = \dfrac{F}{L\,B} = \dfrac{0{,}12}{0{,}080 \times 0{,}15} = 10\ \text{A}$.`,
      },
      {
        title: "Courant induit dans une bobine",
        statement: String.raw`Une bobine plate comporte $N = 200$ spires circulaires de rayon $r = 3{,}0\ \text{cm}$. Elle est placée dans un champ magnétique uniforme parallèle à son axe, de valeur $B = 0{,}40\ \text{T}$. La bobine est fermée sur elle-même et sa résistance totale est $R = 15\ \Omega$.

On coupe le champ magnétique : il s'annule en $\Delta t = 50\ \text{ms}$.

1. Calcule l'aire d'une spire en m².
2. Calcule le flux magnétique initial à travers la bobine.
3. Calcule la valeur de la f.é.m. induite pendant la coupure.
4. Calcule l'intensité du courant induit.
5. D'après la loi de Lenz, quel est le sens du champ magnétique créé par le courant induit ?`,
        solution: String.raw`**1.** $S = \pi r^2 = \pi \times (0{,}030)^2 = 2{,}8 \times 10^{-3}\ \text{m}^2$.

**2.** Le champ est parallèle à l'axe, donc à la normale aux spires : $\theta = 0$ et $\cos\theta = 1$.

$$\Phi_i = N\,B\,S = 200 \times 0{,}40 \times 2{,}83 \times 10^{-3} = 0{,}23\ \text{Wb}$$

**3.** Le flux final est nul. La variation de flux vaut $\Delta\Phi = 0 - 0{,}226 = -0{,}226\ \text{Wb}$.

$$e = -\frac{\Delta\Phi}{\Delta t} = \frac{0{,}226}{0{,}050} = 4{,}5\ \text{V}$$

**4.** Loi d'Ohm dans le circuit fermé : $i = \dfrac{e}{R} = \dfrac{4{,}5}{15} = 0{,}30\ \text{A}$.

**5.** La cause du courant induit est la diminution du flux. D'après la loi de Lenz, le courant induit s'oppose à cette diminution : il crée un champ magnétique **de même sens que le champ initial**, comme pour le maintenir. Ce courant ne dure que pendant les 50 ms de la coupure.`,
      },
    ],
  },

  // ---------------------------------------------------------------------------
  // NIVEAU 2
  // ---------------------------------------------------------------------------
  {
    id: "dipoles-rc-rl-rlc",
    part: "Niveau 2",
    title: "Dipôles RC, RL et RLC",
    summary:
      "Étudier la charge d'un condensateur, l'établissement du courant dans une bobine, puis les oscillations et la résonance d'un circuit RLC.",
    minutes: 45,
    objectives: [
      "Lire une tension, une durée et une période sur un écran d'oscilloscope",
      "Utiliser les relations du condensateur et de la bobine",
      "Calculer et exploiter la constante de temps d'un dipôle RC ou RL",
      "Calculer la période propre d'un circuit RLC et décrire la résonance d'intensité",
    ],
    lesson: String.raw`## 1. L'oscilloscope

L'oscilloscope trace une **tension en fonction du temps**. Deux réglages suffisent pour lire l'écran :

- la **sensibilité verticale**, en volts par division (V/div) : tension = nombre de divisions verticales × sensibilité ;
- la **base de temps** (balayage), en secondes par division (s/div) : durée = nombre de divisions horizontales × base de temps.

Un oscilloscope ne mesure que des tensions. Pour observer une intensité, on visualise la tension aux bornes d'un conducteur ohmique : comme $u_R = R\,i$, cette tension a la même forme que $i$.

## 2. Condensateur et bobine

| | Condensateur | Bobine |
|---|---|---|
| Grandeur caractéristique | capacité $C$ en farads (F) | inductance $L$ en henrys (H), résistance interne $r$ |
| Relation | $q = C\,u_C$ et $i = \dfrac{dq}{dt} = C\,\dfrac{du_C}{dt}$ | $u_L = L\,\dfrac{di}{dt} + r\,i$ |
| Énergie stockée | $E_C = \frac{1}{2}\,C\,u_C^2$ | $E_L = \frac{1}{2}\,L\,i^2$ |
| Grandeur qui ne peut pas varier brutalement | la tension $u_C$ | l'intensité $i$ |
| En régime permanent continu | se comporte comme un interrupteur ouvert ($i = 0$) | se comporte comme un conducteur ohmique $r$ |

Les capacités usuelles sont petites : $1\ \mu\text{F} = 10^{-6}\ \text{F}$ et $1\ \text{nF} = 10^{-9}\ \text{F}$.

## 3. Le dipôle RC

### Charge

Un condensateur déchargé est branché en série avec un conducteur ohmique $R$ et un générateur de tension constante $E$. La loi des mailles donne $E = R\,i + u_C$, soit l'équation différentielle :

$$R\,C\,\frac{du_C}{dt} + u_C = E$$

Sa solution est :

$$u_C(t) = E\left(1 - e^{-t/\tau}\right) \qquad \text{avec} \qquad \tau = R\,C$$

$\tau$ est la **constante de temps**, en secondes ($R$ en ohms, $C$ en farads). La tension augmente vite au début, puis de plus en plus lentement jusqu'à $E$ : c'est un **régime transitoire** suivi d'un régime permanent.

### Décharge

Le condensateur chargé sous la tension $E$ se décharge dans le conducteur ohmique : $u_C(t) = E\,e^{-t/\tau}$.

### Repères à connaître

| Date | Charge : $u_C / E$ | Décharge : $u_C / E$ |
|---|---|---|
| $t = 0$ | 0 | 1 |
| $t = \tau$ | 0,63 | 0,37 |
| $t = 5\tau$ | 0,99 (condensateur chargé) | 0,01 (condensateur déchargé) |

Pour déterminer $\tau$ sur une courbe de charge : on lit l'abscisse du point d'ordonnée $0{,}63\,E$, ou on trace la tangente à l'origine, qui coupe l'asymptote $u_C = E$ à la date $t = \tau$.

**Exemple 1.** $R = 10\ \text{k}\Omega$, $C = 100\ \mu\text{F}$, $E = 5{,}0\ \text{V}$.

- $\tau = R\,C = 10 \times 10^{3} \times 100 \times 10^{-6} = 1{,}0\ \text{s}$.
- À $t = \tau$ : $u_C = 0{,}63 \times 5{,}0 = 3{,}2\ \text{V}$.
- Le condensateur est chargé au bout de $5\tau = 5{,}0\ \text{s}$.
- Énergie stockée à la fin : $E_C = \frac{1}{2} \times 100 \times 10^{-6} \times 5{,}0^2 = 1{,}3 \times 10^{-3}\ \text{J}$.

## 4. Le dipôle RL

Une bobine $(L, r)$ est branchée en série avec un conducteur ohmique $R$ et un générateur de tension $E$. À la fermeture de l'interrupteur, le courant ne s'établit pas instantanément : la bobine **s'oppose aux variations de l'intensité**.

$$i(t) = I_0\left(1 - e^{-t/\tau}\right) \qquad \text{avec} \qquad \tau = \frac{L}{R_{\text{tot}}} \quad \text{et} \quad I_0 = \frac{E}{R_{\text{tot}}}$$

où $R_{\text{tot}} = R + r$ est la résistance totale du circuit. Les repères sont les mêmes : 63 % de $I_0$ à $t = \tau$, régime permanent après $5\tau$. À l'ouverture du circuit, la bobine tend à prolonger le courant, ce qui peut provoquer une étincelle.

**Exemple 2.** $L = 0{,}10\ \text{H}$, $R_{\text{tot}} = 50\ \Omega$, $E = 6{,}0\ \text{V}$.

- $\tau = \dfrac{0{,}10}{50} = 2{,}0 \times 10^{-3}\ \text{s} = 2{,}0\ \text{ms}$.
- $I_0 = \dfrac{6{,}0}{50} = 0{,}12\ \text{A}$.
- À $t = 2{,}0\ \text{ms}$, $i = 0{,}63 \times 0{,}12 = 0{,}076\ \text{A}$.

## 5. Le circuit RLC

### Oscillations libres

On décharge un condensateur chargé dans une bobine. L'énergie passe du condensateur à la bobine, puis revient, et ainsi de suite : la tension $u_C$ **oscille**. La résistance du circuit dissipe de l'énergie par effet Joule, donc l'amplitude diminue.

| Résistance du circuit | Régime | Allure de $u_C$ |
|---|---|---|
| nulle (cas idéal) | périodique | sinusoïde d'amplitude constante |
| faible | pseudo-périodique | oscillations amorties |
| grande | apériodique | retour à zéro sans oscillation |

La **période propre** du circuit est :

$$T_0 = 2\pi\sqrt{L\,C} \qquad f_0 = \frac{1}{T_0} = \frac{1}{2\pi\sqrt{L\,C}}$$

Quand l'amortissement est faible, la pseudo-période est pratiquement égale à $T_0$.

**Exemple 3.** $L = 0{,}10\ \text{H}$ et $C = 1{,}0\ \mu\text{F}$.

$$T_0 = 2\pi\sqrt{0{,}10 \times 1{,}0 \times 10^{-6}} = 2{,}0 \times 10^{-3}\ \text{s} \qquad f_0 = \frac{1}{T_0} = 5{,}0 \times 10^{2}\ \text{Hz}$$

### Régime forcé et résonance d'intensité

Un générateur de basses fréquences (GBF) impose au circuit RLC série une tension sinusoïdale de fréquence $f$ réglable et de valeur efficace $U$ constante. Le circuit oscille à la fréquence $f$ imposée, pas à sa fréquence propre : ce sont des **oscillations forcées**.

Quand on fait varier $f$, l'intensité efficace $I$ passe par un maximum : c'est la **résonance d'intensité**.

- Elle se produit pour $f = f_0$, la fréquence propre du circuit.
- L'**impédance** $Z = U/I$ (en ohms) est alors minimale et égale à la résistance totale : $I_{\max} = \dfrac{U}{R_{\text{tot}}}$.
- À la résonance, la tension du GBF et l'intensité sont en phase.
- Plus la résistance est faible, plus la résonance est **aiguë** (pic haut et étroit). Avec une grande résistance, la résonance est **floue**.

La **bande passante** est l'intervalle de fréquences, de largeur $\Delta f$, pour lequel $I \ge I_{\max}/\sqrt{2}$. Le facteur de qualité $Q = f_0/\Delta f$ est d'autant plus grand que la résonance est aiguë. C'est ainsi qu'un récepteur radio sélectionne une station.

## 6. Méthode

1. Convertis toutes les grandeurs : $\text{k}\Omega$ en $\Omega$, $\mu\text{F}$ en F, mH en H.
2. RC ou RL : calcule $\tau$, puis utilise les repères 63 %, 37 % et $5\tau$ ou la formule exponentielle.
3. RLC : calcule $T_0$ ou $f_0$ ; à la résonance, $I_{\max} = U/R_{\text{tot}}$.`,
    keyPoints: [
      String.raw`Condensateur : $q = Cu_C$, $i = C\,du_C/dt$, énergie $\frac{1}{2}Cu_C^2$. Bobine : $u_L = L\,di/dt + ri$, énergie $\frac{1}{2}Li^2$.`,
      String.raw`RC : $\tau = RC$ ; charge $u_C = E(1 - e^{-t/\tau})$, décharge $u_C = Ee^{-t/\tau}$.`,
      String.raw`RL : $\tau = L/R_{\text{tot}}$ ; l'intensité s'établit progressivement jusqu'à $E/R_{\text{tot}}$.`,
      String.raw`À $t = \tau$ : 63 % de la valeur finale (37 % restants en décharge) ; régime permanent atteint vers $5\tau$.`,
      String.raw`RLC : période propre $T_0 = 2\pi\sqrt{LC}$ ; régime pseudo-périodique si la résistance est faible, apériodique si elle est grande.`,
      String.raw`Résonance d'intensité : pour $f = f_0$, l'intensité est maximale, $I_{\max} = U/R_{\text{tot}}$.`,
    ],
    pitfalls: [
      "Oublier les conversions : 1 µF = 10⁻⁶ F, 1 kΩ = 10³ Ω, 1 mH = 10⁻³ H.",
      "Écrire τ = R/L ou τ = RL pour le dipôle RL : la bonne expression est τ = L/R.",
      "Croire que le condensateur est chargé au bout de τ : il n'est qu'à 63 %, il faut environ 5τ.",
      "Oublier la racine carrée ou le facteur 2π dans la période propre.",
    ],
    sources: [
      { label: "Dynamique d'un système électrique : circuit RC (cours de Terminale)", site: "labolycee.org", url: LL + "dynamique-d-un-systeme-electrique-circuit-rc" },
      ANNALES,
      LIVRET,
    ],
    quiz: [
      {
        q: "Quelle est l'expression de la constante de temps d'un dipôle RC ?",
        choices: ["τ = R / C", "τ = C / R", "τ = R × C", "τ = 1 / (R × C)"],
        answer: 2,
        explain: "τ = RC, en secondes si R est en ohms et C en farads.",
      },
      {
        type: "input",
        q: "Calcule la constante de temps d'un dipôle RC avec R = 2,0 kΩ et C = 470 µF.",
        answer: 0.94,
        tolerance: 0.01,
        unit: "s",
        explain: "τ = R × C = 2,0 × 10³ × 470 × 10⁻⁶ = 0,94 s. Attention aux conversions.",
      },
      {
        q: "Lors de la charge d'un condensateur sous une tension E, que vaut la tension à ses bornes à la date t = τ ?",
        choices: ["63 % de E", "37 % de E", "50 % de E", "100 % de E"],
        answer: 0,
        explain: "u(τ) = E (1 − e⁻¹) ≈ 0,63 E. La valeur 37 % correspond à la décharge.",
      },
      {
        q: "Quelle est l'unité de l'inductance d'une bobine ?",
        choices: ["Le farad (F)", "L'ohm (Ω)", "Le tesla (T)", "Le henry (H)"],
        answer: 3,
        explain: "L'inductance L s'exprime en henrys. Le farad est l'unité de la capacité d'un condensateur.",
      },
      {
        q: "Sur l'écran d'un oscilloscope réglé sur 2 V/div, le sommet d'une tension sinusoïdale se trouve 3 divisions au-dessus de l'axe central. Quelle est la valeur maximale de la tension ?",
        choices: ["1,5 V", "6 V", "0,67 V", "5 V"],
        answer: 1,
        explain: "Tension = nombre de divisions × sensibilité = 3 × 2 = 6 V.",
      },
      {
        q: "Une bobine d'inductance 0,20 H est en série avec une résistance totale de 100 Ω. Quelle est la constante de temps du circuit ?",
        choices: ["20 s", "500 s", "2,0 ms", "0,50 ms"],
        answer: 2,
        explain: "τ = L / R = 0,20 / 100 = 2,0 × 10⁻³ s. Multiplier L par R (20) ou calculer R / L (500) sont les erreurs classiques.",
      },
      {
        q: "Quelle est la période propre d'un circuit comportant une bobine de 40 mH et un condensateur de 10 µF ?",
        choices: ["0,63 ms", "2,5 µs", "250 ms", "4,0 ms"],
        answer: 3,
        explain: "T0 = 2π √(LC) = 2π × √(0,040 × 10 × 10⁻⁶) = 2π × 6,3 × 10⁻⁴ ≈ 4,0 × 10⁻³ s. La valeur 0,63 ms oublie le facteur 2π.",
      },
      {
        q: "On alimente un circuit RLC série avec un GBF de tension efficace constante et on fait varier la fréquence. À la résonance d'intensité :",
        choices: [
          "l'intensité efficace est minimale",
          "l'intensité efficace est maximale et la fréquence est égale à la fréquence propre",
          "la fréquence du GBF vaut le double de la fréquence propre",
          "l'intensité ne dépend plus de la résistance du circuit",
        ],
        answer: 1,
        explain: "À la résonance, f = f0 et l'impédance est minimale, égale à la résistance totale : l'intensité vaut U / R, sa valeur maximale.",
      },
    ],
    flashcards: [
      { q: "Constante de temps d'un dipôle RC ? d'un dipôle RL ?", a: String.raw`RC : $\tau = RC$. RL : $\tau = L/R_{\text{tot}}$. Dans les deux cas en secondes.` },
      { q: "Tension aux bornes d'un condensateur pendant sa charge ?", a: String.raw`$u_C(t) = E(1 - e^{-t/\tau})$ : 63 % de $E$ à $t = \tau$, chargé vers $5\tau$.` },
      { q: "Relation entre intensité et tension pour un condensateur ?", a: String.raw`$i = C\,\dfrac{du_C}{dt}$, avec $q = Cu_C$.` },
      { q: "Tension aux bornes d'une bobine ?", a: String.raw`$u_L = L\,\dfrac{di}{dt} + ri$. La bobine s'oppose aux variations de l'intensité.` },
      { q: "Période propre d'un circuit LC ?", a: String.raw`$T_0 = 2\pi\sqrt{LC}$, avec $L$ en henrys et $C$ en farads.` },
      { q: "Que se passe-t-il à la résonance d'intensité d'un circuit RLC série ?", a: String.raw`Pour $f = f_0$, l'intensité efficace est maximale : $I_{\max} = U/R_{\text{tot}}$. La résonance est d'autant plus aiguë que la résistance est faible.` },
    ],
    exercises: [
      {
        title: "Charge d'un condensateur",
        statement: String.raw`Un condensateur de capacité $C = 220\ \mu\text{F}$, initialement déchargé, est placé en série avec un conducteur ohmique de résistance $R = 4{,}7\ \text{k}\Omega$ et un générateur de tension constante $E = 6{,}0\ \text{V}$. On ferme l'interrupteur à $t = 0$.

On rappelle que $u_C(t) = E\left(1 - e^{-t/\tau}\right)$.

1. Établis l'équation différentielle vérifiée par $u_C$.
2. Calcule la constante de temps $\tau$.
3. Calcule l'intensité du courant à l'instant $t = 0$.
4. Calcule $u_C$ à la date $t = 2{,}0\ \text{s}$.
5. À quelle date la tension atteint-elle $3{,}0\ \text{V}$ ?
6. Calcule l'énergie stockée dans le condensateur en fin de charge.`,
        solution: String.raw`**1.** Loi des mailles : $E = u_R + u_C$. Avec la loi d'Ohm $u_R = R\,i$ et $i = C\,\dfrac{du_C}{dt}$ :

$$R\,C\,\frac{du_C}{dt} + u_C = E$$

**2.** $\tau = R\,C = 4{,}7 \times 10^{3} \times 220 \times 10^{-6} = 1{,}0\ \text{s}$ (valeur non arrondie : 1,03 s).

**3.** À $t = 0$, le condensateur est déchargé : $u_C = 0$, donc $u_R = E$.

$$i(0) = \frac{E}{R} = \frac{6{,}0}{4{,}7 \times 10^{3}} = 1{,}3 \times 10^{-3}\ \text{A} = 1{,}3\ \text{mA}$$

**4.**

$$u_C(2{,}0) = 6{,}0 \times \left(1 - e^{-2{,}0/1{,}03}\right) = 6{,}0 \times (1 - 0{,}145) = 5{,}1\ \text{V}$$

**5.** On cherche $t$ tel que $u_C = E/2$ :

$$1 - e^{-t/\tau} = 0{,}50 \quad \Rightarrow \quad e^{-t/\tau} = 0{,}50 \quad \Rightarrow \quad t = \tau \ln 2 = 1{,}03 \times 0{,}693 = 0{,}72\ \text{s}$$

**6.** En fin de charge, $u_C = E$ :

$$E_C = \frac{1}{2}\,C\,E^2 = 0{,}5 \times 220 \times 10^{-6} \times 6{,}0^2 = 4{,}0 \times 10^{-3}\ \text{J}$$`,
      },
      {
        title: "Fréquence propre et résonance d'un circuit RLC",
        statement: String.raw`Un circuit série comporte une bobine d'inductance $L = 50\ \text{mH}$, un condensateur de capacité $C = 2{,}2\ \mu\text{F}$ et un conducteur ohmique. La résistance totale du circuit est $R_{\text{tot}} = 20\ \Omega$.

1. Calcule la période propre $T_0$ et la fréquence propre $f_0$ du circuit.
2. On charge le condensateur puis on le laisse se décharger dans le circuit. La résistance étant faible, décris l'allure de la tension $u_C$ observée à l'oscilloscope et explique pourquoi l'amplitude diminue.
3. On alimente maintenant le circuit avec un GBF de tension efficace $U = 3{,}0\ \text{V}$. Pour quelle fréquence l'intensité efficace est-elle maximale ? Calcule cette intensité maximale.
4. On remplace le conducteur ohmique de sorte que $R_{\text{tot}} = 200\ \Omega$. Que deviennent la fréquence de résonance, l'intensité maximale et l'allure de la courbe de résonance ?`,
        solution: String.raw`**1.** Avec $L = 50 \times 10^{-3}\ \text{H}$ et $C = 2{,}2 \times 10^{-6}\ \text{F}$ :

$$T_0 = 2\pi\sqrt{L\,C} = 2\pi\sqrt{50 \times 10^{-3} \times 2{,}2 \times 10^{-6}} = 2\pi \times 3{,}32 \times 10^{-4} = 2{,}1 \times 10^{-3}\ \text{s}$$

$$f_0 = \frac{1}{T_0} = \frac{1}{2{,}08 \times 10^{-3}} = 4{,}8 \times 10^{2}\ \text{Hz}$$

**2.** On observe des oscillations amorties : c'est le régime pseudo-périodique. La tension oscille autour de zéro avec une pseudo-période voisine de $T_0 = 2{,}1\ \text{ms}$, et son amplitude diminue à chaque oscillation. À chaque échange d'énergie entre le condensateur et la bobine, une partie de l'énergie est dissipée par effet Joule dans la résistance.

**3.** L'intensité efficace est maximale à la résonance, pour $f = f_0 = 4{,}8 \times 10^{2}\ \text{Hz}$. L'impédance du circuit est alors égale à la résistance totale :

$$I_{\max} = \frac{U}{R_{\text{tot}}} = \frac{3{,}0}{20} = 0{,}15\ \text{A}$$

**4.** La fréquence de résonance ne dépend que de $L$ et $C$ : elle reste égale à $4{,}8 \times 10^{2}\ \text{Hz}$.

L'intensité maximale devient $I_{\max} = \dfrac{3{,}0}{200} = 1{,}5 \times 10^{-2}\ \text{A}$, soit 15 mA : elle est dix fois plus petite.

La courbe de résonance est plus aplatie et plus large : la résonance est floue, la bande passante est plus grande.`,
      },
    ],
  },

  {
    id: "cinematique-lois-de-newton",
    part: "Niveau 2",
    title: "Cinématique et lois de Newton",
    summary:
      "Relier forces et accélération avec les lois de Newton et établir les équations horaires d'un projectile dans le champ de pesanteur.",
    minutes: 45,
    objectives: [
      "Définir les vecteurs vitesse et accélération et les exprimer dans un repère cartésien ou dans le repère de Frenet",
      "Énoncer et appliquer les trois lois de Newton",
      "Établir les équations horaires d'un mouvement dans le champ de pesanteur uniforme",
      "Déterminer la flèche, la durée de vol et la portée d'un tir parabolique",
    ],
    lesson: String.raw`## 1. Décrire le mouvement

On étudie le centre d'inertie $G$ d'un système, repéré par son **vecteur position** $\overrightarrow{OG}$ dans un repère lié au référentiel.

### Vecteur vitesse

$$\vec{v} = \frac{d\overrightarrow{OG}}{dt}$$

Il est tangent à la trajectoire, dans le sens du mouvement. Ses coordonnées sont les dérivées des coordonnées de position : $v_x = \dfrac{dx}{dt}$, $v_z = \dfrac{dz}{dt}$. Sa norme est $v = \sqrt{v_x^2 + v_z^2}$, en m/s.

### Vecteur accélération

$$\vec{a} = \frac{d\vec{v}}{dt}$$

Il mesure la variation du vecteur vitesse, en valeur **ou en direction**. Ses coordonnées sont $a_x = \dfrac{dv_x}{dt}$, $a_z = \dfrac{dv_z}{dt}$. L'unité est le m/s².

| Mouvement | Vecteur vitesse | Vecteur accélération |
|---|---|---|
| rectiligne uniforme | constant | nul |
| rectiligne uniformément accéléré | direction fixe, valeur qui augmente régulièrement | constant, de même sens que $\vec{v}$ |
| circulaire uniforme | valeur constante, direction qui change | non nul, dirigé vers le centre |

### Repère de Frenet

Pour un mouvement circulaire ou curviligne, on utilise un repère mobile lié au point : le vecteur unitaire $\vec{u}_t$ est tangent à la trajectoire dans le sens du mouvement, et $\vec{u}_n$ lui est perpendiculaire, dirigé vers l'intérieur de la courbe.

$$\vec{v} = v\,\vec{u}_t \qquad\qquad \vec{a} = \frac{dv}{dt}\,\vec{u}_t + \frac{v^2}{R}\,\vec{u}_n$$

où $R$ est le rayon de la trajectoire. Si le mouvement est circulaire **uniforme**, $\dfrac{dv}{dt} = 0$ : l'accélération est **centripète**, de valeur $a = \dfrac{v^2}{R}$.

**Exemple 1.** Une voiture prend à $20\ \text{m/s}$ un virage circulaire de rayon $50\ \text{m}$, à vitesse constante. Son accélération vaut $a = \dfrac{20^2}{50} = 8{,}0\ \text{m/s}^2$ : elle n'est pas nulle, bien que la valeur de la vitesse ne change pas.

## 2. Les trois lois de Newton

**Première loi (principe de l'inertie).** Dans un référentiel galiléen, si la somme des forces extérieures appliquées à un système est nulle, alors son centre d'inertie est immobile ou en mouvement rectiligne uniforme, et réciproquement.

**Deuxième loi (principe fondamental de la dynamique).** Dans un référentiel galiléen, pour un système de masse $m$ constante :

$$\sum \vec{F}_{\text{ext}} = m\,\vec{a}$$

avec les forces en newtons, $m$ en kg et $a$ en m/s². L'accélération a la direction et le sens de la somme des forces.

**Troisième loi (principe des interactions).** Si A exerce une force sur B, alors B exerce sur A une force opposée : $\vec{F}_{A/B} = -\vec{F}_{B/A}$.

**Exemple 2.** Une voiture de masse $1\,200\ \text{kg}$ passe de 0 à $25\ \text{m/s}$ en 10 s sur une route horizontale, avec une accélération constante.

- $a = \dfrac{\Delta v}{\Delta t} = \dfrac{25}{10} = 2{,}5\ \text{m/s}^2$.
- La somme des forces est horizontale, vers l'avant, de valeur $F = m\,a = 1\,200 \times 2{,}5 = 3{,}0 \times 10^{3}\ \text{N}$.

## 3. Mouvement dans le champ de pesanteur uniforme

### Mise en équation

Un projectile de masse $m$ est lancé à $t = 0$ depuis le point de coordonnées $(0 \,;\, z_0)$ avec une vitesse $\vec{v}_0$ faisant un angle $\alpha$ avec l'horizontale. L'axe $(Ox)$ est horizontal, l'axe $(Oz)$ vertical vers le haut. On néglige l'action de l'air : c'est une **chute libre**, la seule force est le poids.

Deuxième loi de Newton : $m\,\vec{a} = m\,\vec{g}$ donc $\vec{a} = \vec{g}$. **L'accélération ne dépend pas de la masse.**

On obtient les équations horaires par deux primitives successives, en utilisant les conditions initiales :

| | Selon $x$ (horizontal) | Selon $z$ (vertical) |
|---|---|---|
| Accélération | $a_x = 0$ | $a_z = -g$ |
| Vitesse | $v_x = v_0\cos\alpha$ | $v_z = -g\,t + v_0\sin\alpha$ |
| Position | $x = (v_0\cos\alpha)\,t$ | $z = -\frac{1}{2}\,g\,t^2 + (v_0\sin\alpha)\,t + z_0$ |

Le mouvement horizontal est **uniforme**, le mouvement vertical est **uniformément varié**.

### Trajectoire

On élimine le temps avec $t = \dfrac{x}{v_0\cos\alpha}$ :

$$z = -\frac{g}{2\,v_0^2\cos^2\alpha}\,x^2 + (\tan\alpha)\,x + z_0$$

C'est l'équation d'une **parabole**.

### Grandeurs utiles

- **Sommet (flèche)** : la vitesse verticale s'annule, $v_z = 0$, soit $t_S = \dfrac{v_0\sin\alpha}{g}$. On reporte dans $z(t)$.
- **Retour au sol** : on résout $z(t) = 0$ et on garde la solution positive.
- **Portée** : c'est la valeur de $x$ à la date du retour au sol.

### Méthode

1. Système, référentiel galiléen, bilan des forces.
2. Deuxième loi de Newton, d'où $\vec{a}$.
3. Coordonnées de $\vec{a}$, puis primitives pour $\vec{v}$ (constantes données par $\vec{v}_0$), puis pour la position (constantes données par la position initiale).
4. Exploite les équations selon la question posée.

**Exemple 3.** Un ballon est tiré depuis le sol ($z_0 = 0$) avec $v_0 = 20\ \text{m/s}$ et $\alpha = 30°$. On prend $g = 9{,}81\ \text{m/s}^2$.

1. Vitesse initiale : $v_{0x} = 20\cos 30° = 17{,}3\ \text{m/s}$ et $v_{0z} = 20\sin 30° = 10{,}0\ \text{m/s}$.
2. Date du sommet : $t_S = \dfrac{10{,}0}{9{,}81} = 1{,}02\ \text{s}$.
3. Hauteur maximale : $z_S = -\frac{1}{2} \times 9{,}81 \times 1{,}02^2 + 10{,}0 \times 1{,}02 = 5{,}1\ \text{m}$.
4. Retour au sol : $z = 0$ donne $t\left(-\frac{1}{2}g\,t + v_{0z}\right) = 0$, soit $t_{\text{vol}} = \dfrac{2\,v_{0z}}{g} = 2{,}04\ \text{s}$.
5. Portée : $x = 17{,}3 \times 2{,}04 = 35\ \text{m}$.`,
    keyPoints: [
      String.raw`$\vec{v} = d\overrightarrow{OG}/dt$ et $\vec{a} = d\vec{v}/dt$ : on dérive coordonnée par coordonnée.`,
      String.raw`Repère de Frenet : $\vec{a} = \dfrac{dv}{dt}\vec{u}_t + \dfrac{v^2}{R}\vec{u}_n$ ; en mouvement circulaire uniforme, $a = v^2/R$ vers le centre.`,
      String.raw`Deuxième loi de Newton : $\sum \vec{F}_{\text{ext}} = m\vec{a}$ dans un référentiel galiléen.`,
      String.raw`Chute libre : $\vec{a} = \vec{g}$, indépendante de la masse.`,
      String.raw`Projectile : $x = (v_0\cos\alpha)t$ et $z = -\frac{1}{2}gt^2 + (v_0\sin\alpha)t + z_0$ ; la trajectoire est une parabole.`,
    ],
    pitfalls: [
      "Croire que l'accélération est nulle dès que la valeur de la vitesse est constante : en mouvement circulaire uniforme elle vaut v²/R.",
      "Oublier les constantes d'intégration (vitesse initiale, position initiale) en cherchant les primitives.",
      "Inverser cos α et sin α pour les coordonnées de la vitesse initiale, ou laisser la calculatrice en radians.",
      "Se tromper de signe pour l'accélération verticale : avec un axe vers le haut, elle vaut −g.",
    ],
    sources: [
      { label: "Mouvement et deuxième loi de Newton (cours de Terminale)", site: "coursphychi.github.io", url: CP + "/tspe/newton/" },
      { label: "Décrire un mouvement (cours de Terminale)", site: "labolycee.org", url: LL + "decrire-un-mouvement" },
      { label: "Deuxième loi de Newton (cours de Terminale)", site: "labolycee.org", url: LL + "deuxieme-loi-de-newton" },
    ],
    quiz: [
      {
        q: "Comment obtient-on le vecteur accélération à partir du vecteur vitesse ?",
        choices: [
          "En le dérivant par rapport au temps",
          "En le divisant par la masse",
          "En cherchant sa primitive",
          "En le multipliant par la durée",
        ],
        answer: 0,
        explain: "Par définition, l'accélération est la dérivée du vecteur vitesse par rapport au temps.",
      },
      {
        q: "Que dit la deuxième loi de Newton dans un référentiel galiléen ?",
        choices: [
          "La somme des forces extérieures est égale à m × v",
          "La somme des forces extérieures est toujours nulle",
          "La somme des forces extérieures est égale à m × a",
          "Chaque force est égale à m × g",
        ],
        answer: 2,
        explain: "La somme vectorielle des forces extérieures est égale au produit de la masse par le vecteur accélération du centre d'inertie.",
      },
      {
        type: "input",
        q: "Un chariot de masse 150 kg est soumis à des forces dont la somme vaut 600 N. Quelle est la valeur de son accélération ?",
        answer: 4,
        tolerance: 0.05,
        unit: "m/s²",
        explain: "a = F / m = 600 / 150 = 4,0 m/s².",
      },
      {
        q: "On lâche en même temps, dans le vide, une bille de plomb et une plume. Laquelle a la plus grande accélération ?",
        choices: [
          "La bille, car elle est plus lourde",
          "Les deux ont la même accélération g",
          "La plume, car elle est plus légère",
          "Aucune : dans le vide, il n'y a pas de pesanteur",
        ],
        answer: 1,
        explain: "En chute libre, m a = m g donc a = g : l'accélération ne dépend pas de la masse.",
      },
      {
        q: "Un point décrit un cercle de rayon R à vitesse v constante. Son accélération est :",
        choices: [
          "nulle, car la vitesse est constante",
          "tangente au cercle, de valeur v² / R",
          "dirigée vers l'extérieur du cercle",
          "dirigée vers le centre du cercle, de valeur v² / R",
        ],
        answer: 3,
        explain: "La direction du vecteur vitesse change : l'accélération est centripète, de valeur v² / R (repère de Frenet).",
      },
      {
        q: "Pour un projectile en chute libre lancé en biais, le mouvement selon l'axe horizontal est :",
        choices: ["uniformément accéléré", "uniformément ralenti", "uniforme", "nul"],
        answer: 2,
        explain: "Le poids est vertical : aucune force n'agit selon l'horizontale, donc ax = 0 et vx reste égale à v0 cos α.",
      },
      {
        q: "Une bille quitte une table horizontalement, à 1,25 m au-dessus du sol (g = 10 m/s²). Combien de temps met-elle pour atteindre le sol ?",
        choices: ["0,25 s", "0,50 s", "0,125 s", "1,6 s"],
        answer: 1,
        explain: "La vitesse verticale initiale est nulle : 1,25 = ½ × 10 × t², donc t² = 0,25 et t = 0,50 s. La vitesse horizontale n'intervient pas.",
      },
      {
        q: "Un ballon est lancé à 10 m/s avec un angle de 60° au-dessus de l'horizontale. Quelle est la composante horizontale de sa vitesse initiale ?",
        choices: ["5,0 m/s", "8,7 m/s", "10 m/s", "17 m/s"],
        answer: 0,
        explain: "v0x = v0 cos α = 10 × cos 60° = 5,0 m/s. La valeur 8,7 m/s est la composante verticale v0 sin α.",
      },
    ],
    flashcards: [
      { q: "Énonce la deuxième loi de Newton.", a: String.raw`Dans un référentiel galiléen, $\sum \vec{F}_{\text{ext}} = m\vec{a}$ pour un système de masse constante.` },
      { q: "Accélération dans le repère de Frenet ?", a: String.raw`$\vec{a} = \dfrac{dv}{dt}\vec{u}_t + \dfrac{v^2}{R}\vec{u}_n$ : une composante tangentielle et une composante normale dirigée vers l'intérieur de la courbe.` },
      { q: "Accélération d'un objet en chute libre ?", a: String.raw`$\vec{a} = \vec{g}$ : verticale, vers le bas, de valeur $g \approx 9{,}81\ \text{m/s}^2$, indépendante de la masse.` },
      { q: String.raw`Équations horaires d'un projectile lancé de $(0\,;\,z_0)$ avec $v_0$ et l'angle α ?`, a: String.raw`$x = (v_0\cos\alpha)t$ et $z = -\frac{1}{2}gt^2 + (v_0\sin\alpha)t + z_0$.` },
      { q: "Comment trouver le sommet de la trajectoire d'un projectile ?", a: String.raw`On écrit $v_z = 0$, ce qui donne $t_S = v_0\sin\alpha / g$, puis on calcule $z(t_S)$.` },
      { q: "Méthode pour passer de l'accélération à la position ?", a: "On cherche les primitives deux fois de suite, en fixant les constantes avec la vitesse initiale puis avec la position initiale." },
    ],
    exercises: [
      {
        title: "Lancer du poids",
        statement: String.raw`Une athlète lance un poids. À $t = 0$, le poids quitte sa main à la hauteur $z_0 = 2{,}0\ \text{m}$ avec une vitesse $v_0 = 13\ \text{m/s}$ faisant un angle $\alpha = 40°$ avec l'horizontale. On néglige l'action de l'air.

Repère : origine $O$ au sol, à la verticale de la main ; axe $(Ox)$ horizontal dans le sens du lancer ; axe $(Oz)$ vertical vers le haut. Donnée : $g = 9{,}81\ \text{m/s}^2$.

1. Montre que l'accélération du poids est $\vec{a} = \vec{g}$.
2. Établis les équations horaires $x(t)$ et $z(t)$.
3. Calcule la hauteur maximale atteinte.
4. Calcule la date à laquelle le poids touche le sol.
5. Calcule la longueur du lancer (la portée).`,
        solution: String.raw`**1.** Système : le poids, de masse $m$. Référentiel terrestre supposé galiléen. Seule force : le poids $\vec{P} = m\vec{g}$. Deuxième loi de Newton : $m\vec{a} = m\vec{g}$, donc $\vec{a} = \vec{g}$.

**2.** Coordonnées de l'accélération : $a_x = 0$ et $a_z = -g$.

Vitesse initiale : $v_{0x} = v_0\cos\alpha = 13 \times \cos 40° = 9{,}96\ \text{m/s}$ et $v_{0z} = v_0\sin\alpha = 13 \times \sin 40° = 8{,}36\ \text{m/s}$.

Par primitives successives, avec $x(0) = 0$ et $z(0) = z_0$ :

$$v_x = v_0\cos\alpha \qquad v_z = -g\,t + v_0\sin\alpha$$

$$x(t) = (v_0\cos\alpha)\,t = 9{,}96\,t \qquad z(t) = -\frac{1}{2}g\,t^2 + (v_0\sin\alpha)\,t + z_0 = -4{,}905\,t^2 + 8{,}36\,t + 2{,}0$$

**3.** Au sommet, $v_z = 0$ : $t_S = \dfrac{v_0\sin\alpha}{g} = \dfrac{8{,}36}{9{,}81} = 0{,}852\ \text{s}$.

$$z_S = -4{,}905 \times 0{,}852^2 + 8{,}36 \times 0{,}852 + 2{,}0 = 5{,}6\ \text{m}$$

**4.** Le poids touche le sol quand $z(t) = 0$ :

$$-4{,}905\,t^2 + 8{,}36\,t + 2{,}0 = 0$$

Discriminant : $\Delta = 8{,}36^2 + 4 \times 4{,}905 \times 2{,}0 = 109{,}1$, et $\sqrt{\Delta} = 10{,}44$.

La solution positive est $t = \dfrac{-8{,}36 - 10{,}44}{2 \times (-4{,}905)} = 1{,}92\ \text{s}$.

**5.** Portée : $x = 9{,}96 \times 1{,}92 = 19\ \text{m}$.`,
      },
      {
        title: "Colis sur un plan incliné",
        statement: String.raw`Un colis de masse $m = 5{,}0\ \text{kg}$ est lâché sans vitesse initiale en haut d'une rampe inclinée de $\alpha = 25°$ par rapport à l'horizontale. Il glisse sans frottement.

Donnée : $g = 9{,}81\ \text{m/s}^2$.

1. Fais le bilan des forces et applique la deuxième loi de Newton. En projetant sur un axe parallèle à la rampe orienté vers le bas, montre que $a = g\sin\alpha$.
2. Calcule l'accélération du colis et la valeur de la réaction de la rampe.
3. Établis l'expression de la vitesse $v(t)$ et de la distance parcourue $d(t)$.
4. Calcule la durée nécessaire pour parcourir $2{,}0\ \text{m}$, puis la vitesse atteinte à cet instant.`,
        solution: String.raw`**1.** Système : le colis. Référentiel terrestre supposé galiléen. Forces : le poids $\vec{P}$ (vertical, vers le bas) et la réaction $\vec{R}$ de la rampe (perpendiculaire à la rampe, car il n'y a pas de frottement).

Deuxième loi de Newton : $\vec{P} + \vec{R} = m\vec{a}$.

Sur l'axe parallèle à la rampe, orienté vers le bas : la réaction n'a pas de composante, le poids a pour composante $mg\sin\alpha$.

$$mg\sin\alpha = m\,a \quad \Rightarrow \quad a = g\sin\alpha$$

**2.** $a = 9{,}81 \times \sin 25° = 4{,}1\ \text{m/s}^2$.

Sur l'axe perpendiculaire à la rampe, il n'y a pas de mouvement : $R - mg\cos\alpha = 0$.

$$R = mg\cos\alpha = 5{,}0 \times 9{,}81 \times \cos 25° = 44\ \text{N}$$

**3.** L'accélération est constante et le colis part sans vitesse de l'origine :

$$v(t) = a\,t \qquad d(t) = \frac{1}{2}\,a\,t^2$$

**4.** $d = \frac{1}{2}a\,t^2$ donne $t = \sqrt{\dfrac{2d}{a}} = \sqrt{\dfrac{2 \times 2{,}0}{4{,}15}} = 0{,}98\ \text{s}$.

Vitesse : $v = a\,t = 4{,}15 \times 0{,}98 = 4{,}1\ \text{m/s}$.

Vérification par l'énergie : le colis descend d'une hauteur $h = 2{,}0 \times \sin 25° = 0{,}845\ \text{m}$ et $\sqrt{2gh} = 4{,}1\ \text{m/s}$. Les deux méthodes concordent.`,
      },
    ],
  },

  {
    id: "satellites-planetes",
    part: "Niveau 2",
    title: "Satellites et planètes",
    summary:
      "Appliquer la loi de la gravitation et la deuxième loi de Newton au mouvement circulaire d'un satellite, et utiliser les lois de Kepler.",
    minutes: 40,
    objectives: [
      "Calculer une force d'interaction gravitationnelle",
      "Montrer que le mouvement circulaire d'un satellite est uniforme",
      "Établir et utiliser les expressions de la vitesse et de la période d'un satellite",
      "Énoncer les trois lois de Kepler et exploiter la troisième",
    ],
    lesson: String.raw`## 1. L'interaction gravitationnelle

Deux corps à répartition sphérique de masse, de masses $m_A$ et $m_B$, dont les centres sont séparés par la distance $d$, s'attirent mutuellement. Les deux forces sont portées par la droite qui joint les centres, opposées, et de même valeur :

$$F = G\,\frac{m_A\,m_B}{d^2}$$

- $G = 6{,}67 \times 10^{-11}\ \text{N·m}^2\text{/kg}^2$ est la constante de gravitation universelle ;
- les masses sont en kg, la distance $d$ **entre les centres** en mètres, la force en newtons.

La force est divisée par 4 quand la distance double, par 9 quand elle triple.

Pour un satellite à l'altitude $h$ au-dessus d'un astre de rayon $R$, la distance au centre est $r = R + h$.

**Exemple 1 : force Terre-Lune.** Avec $M_T = 5{,}97 \times 10^{24}\ \text{kg}$, $M_L = 7{,}35 \times 10^{22}\ \text{kg}$ et $d = 3{,}84 \times 10^{8}\ \text{m}$ :

$$F = 6{,}67 \times 10^{-11} \times \frac{5{,}97 \times 10^{24} \times 7{,}35 \times 10^{22}}{(3{,}84 \times 10^{8})^2} = 1{,}98 \times 10^{20}\ \text{N}$$

## 2. Mouvement circulaire d'un satellite

### Cadre de l'étude

| Objet étudié | Référentiel adapté |
|---|---|
| satellite de la Terre, Lune | géocentrique |
| planète, comète | héliocentrique |

Ces référentiels sont considérés comme galiléens. Le satellite, de masse $m$, décrit un cercle de rayon $r$ autour du centre de l'astre de masse $M$. Il n'est soumis qu'à la force de gravitation, dirigée vers le centre de l'astre.

### Le mouvement est uniforme

Deuxième loi de Newton :

$$m\,\vec{a} = G\,\frac{M\,m}{r^2}\,\vec{u}_n \qquad \text{donc} \qquad \vec{a} = \frac{G\,M}{r^2}\,\vec{u}_n$$

Dans le repère de Frenet, $\vec{a} = \dfrac{dv}{dt}\,\vec{u}_t + \dfrac{v^2}{r}\,\vec{u}_n$. En comparant :

- selon $\vec{u}_t$ : $\dfrac{dv}{dt} = 0$, la valeur de la vitesse est constante, le mouvement est **uniforme** ;
- selon $\vec{u}_n$ : $\dfrac{v^2}{r} = \dfrac{G\,M}{r^2}$.

### Vitesse et période

$$v = \sqrt{\frac{G\,M}{r}}$$

La vitesse ne dépend pas de la masse du satellite. Plus l'orbite est haute, plus le satellite est lent.

La période de révolution $T$ est la durée d'un tour, de longueur $2\pi r$ :

$$T = \frac{2\pi r}{v} = 2\pi\sqrt{\frac{r^3}{G\,M}}$$

**Exemple 2 : la Station spatiale internationale.** Elle tourne à $h = 400\ \text{km}$ d'altitude. On donne $R_T = 6{,}37 \times 10^{6}\ \text{m}$.

1. Rayon de l'orbite : $r = R_T + h = 6{,}37 \times 10^{6} + 0{,}40 \times 10^{6} = 6{,}77 \times 10^{6}\ \text{m}$.
2. Vitesse : $v = \sqrt{\dfrac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24}}{6{,}77 \times 10^{6}}} = 7{,}67 \times 10^{3}\ \text{m/s}$, soit 7,67 km/s.
3. Période : $T = \dfrac{2\pi \times 6{,}77 \times 10^{6}}{7{,}67 \times 10^{3}} = 5{,}55 \times 10^{3}\ \text{s}$, soit environ 92 min.

La station fait donc près de 16 tours de la Terre par jour.

### Satellite géostationnaire

Il reste à la verticale d'un même point de l'équateur. Pour cela, il tourne dans le plan de l'équateur, dans le même sens que la Terre, avec une période égale à la période de rotation de la Terre (environ 23 h 56 min). Cela impose une altitude unique, voisine de 36 000 km.

## 3. Les lois de Kepler

Elles décrivent le mouvement des planètes autour du Soleil, et s'appliquent aussi aux satellites d'un même astre.

**Première loi (loi des orbites).** Dans le référentiel héliocentrique, la trajectoire d'une planète est une **ellipse** dont le Soleil occupe l'un des **foyers**. Le cercle est un cas particulier d'ellipse.

**Deuxième loi (loi des aires).** Le segment qui relie le Soleil à la planète balaie des aires égales pendant des durées égales. Conséquence : la planète va **plus vite quand elle est près du Soleil** (périhélie) et plus lentement quand elle en est loin (aphélie). Sur une orbite circulaire, la vitesse est constante.

**Troisième loi (loi des périodes).** Pour toutes les planètes qui tournent autour du Soleil, le rapport du carré de la période au cube du demi-grand axe $a$ de l'ellipse est le même :

$$\frac{T^2}{a^3} = \text{constante}$$

Pour une orbite circulaire, $a = r$, et l'expression de $T$ donne la valeur de cette constante :

$$\frac{T^2}{r^3} = \frac{4\pi^2}{G\,M}$$

Elle ne dépend que de la masse $M$ de l'astre attracteur. On peut ainsi « peser » un astre en observant un de ses satellites.

**Exemple 3 : période de Mars.** Mars tourne à $a = 1{,}52$ unité astronomique du Soleil ; pour la Terre, $a = 1$ unité astronomique et $T = 1$ an. D'après la troisième loi :

$$\frac{T_{\text{Mars}}^2}{1{,}52^3} = \frac{1^2}{1^3} \quad \Rightarrow \quad T_{\text{Mars}} = \sqrt{1{,}52^3} = 1{,}87\ \text{an}$$

## 4. Méthode

1. Précise le système, le référentiel (géocentrique ou héliocentrique) et la seule force : la gravitation.
2. Applique la deuxième loi de Newton et projette dans le repère de Frenet.
3. Déduis-en $v$, puis $T = 2\pi r / v$.
4. Dans les calculs, utilise $r = R + h$ en mètres et les périodes en secondes.`,
    keyPoints: [
      String.raw`Force de gravitation : $F = G\,m_A m_B / d^2$, avec $d$ la distance entre les centres.`,
      "Un satellite en orbite circulaire, soumis à la seule gravitation, a un mouvement uniforme (démonstration avec le repère de Frenet).",
      String.raw`Vitesse $v = \sqrt{GM/r}$ et période $T = 2\pi\sqrt{r^3/(GM)}$ : indépendantes de la masse du satellite.`,
      "Lois de Kepler : orbites elliptiques avec le Soleil à un foyer ; aires égales en des durées égales ; $T^2/a^3$ constant.",
      String.raw`Pour une orbite circulaire : $T^2/r^3 = 4\pi^2/(GM)$.`,
    ],
    pitfalls: [
      "Utiliser l'altitude h à la place du rayon de l'orbite r = R + h.",
      "Laisser les distances en kilomètres ou les périodes en heures ou en jours dans les formules.",
      "Oublier le carré de la distance dans la force de gravitation.",
      "Croire qu'un satellite plus lourd tourne plus lentement : la masse du satellite se simplifie.",
    ],
    sources: [
      { label: "Mouvement dans un champ de gravitation (cours de Terminale)", site: "labolycee.org", url: LL + "mouvement-dans-un-champ-de-gravitation" },
      { label: "Mouvement et deuxième loi de Newton (cours de Terminale)", site: "coursphychi.github.io", url: CP + "/tspe/newton/" },
      { label: "Mécanique (cours en ligne, début de licence)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/physique/meca/meca/index.html" },
    ],
    quiz: [
      {
        q: "La distance entre les centres de deux astres double. La force de gravitation entre eux est :",
        choices: ["divisée par 2", "multipliée par 2", "divisée par 4", "inchangée"],
        answer: 2,
        explain: "La force est inversement proportionnelle au carré de la distance : 2² = 4.",
      },
      {
        q: "Quel référentiel choisit-on pour étudier le mouvement d'un satellite artificiel de la Terre ?",
        choices: ["Le référentiel géocentrique", "Le référentiel héliocentrique", "Le référentiel terrestre", "Le référentiel du satellite"],
        answer: 0,
        explain: "Le référentiel géocentrique, centré sur la Terre et d'axes dirigés vers des étoiles lointaines, est adapté aux satellites terrestres.",
      },
      {
        q: "De quoi dépend la vitesse d'un satellite sur une orbite circulaire ?",
        choices: [
          "De sa masse uniquement",
          "De sa masse et du rayon de l'orbite",
          "Du rayon de l'orbite uniquement",
          "De la masse de l'astre attracteur et du rayon de l'orbite",
        ],
        answer: 3,
        explain: "v = √(GM / r) : la masse du satellite se simplifie dans la deuxième loi de Newton.",
      },
      {
        q: "D'après la première loi de Kepler, la trajectoire d'une planète est :",
        choices: [
          "un cercle dont le Soleil est le centre",
          "une ellipse dont le Soleil occupe un foyer",
          "une ellipse dont le Soleil occupe le centre",
          "une parabole",
        ],
        answer: 1,
        explain: "L'orbite est une ellipse et le Soleil se trouve à l'un de ses deux foyers, pas en son centre.",
      },
      {
        q: "D'après la loi des aires, une planète sur une orbite elliptique se déplace :",
        choices: [
          "à vitesse constante",
          "plus vite quand elle est loin du Soleil",
          "plus vite quand elle est près du Soleil",
          "plus vite quand elle s'éloigne du Soleil que quand elle s'en approche",
        ],
        answer: 2,
        explain: "Pour balayer des aires égales en des durées égales, la planète doit aller plus vite lorsque le rayon Soleil-planète est court.",
      },
      {
        type: "input",
        q: String.raw`Calcule l'intensité de la pesanteur à la surface de la Lune, $g_L = G M_L / R_L^2$, avec $G = 6{,}67 \times 10^{-11}$ SI, $M_L = 7{,}35 \times 10^{22}\ \text{kg}$ et $R_L = 1{,}74 \times 10^{6}\ \text{m}$.`,
        answer: 1.62,
        tolerance: 0.03,
        unit: "N/kg",
        explain: String.raw`$g_L = \dfrac{6{,}67 \times 10^{-11} \times 7{,}35 \times 10^{22}}{(1{,}74 \times 10^{6})^2} = 1{,}62\ \text{N/kg}$, soit environ six fois moins que sur Terre.`,
      },
      {
        q: "Une planète tourne autour du Soleil sur une orbite de rayon 4 unités astronomiques. La Terre est à 1 unité astronomique et sa période est 1 an. Quelle est la période de cette planète ?",
        choices: ["4 ans", "8 ans", "16 ans", "64 ans"],
        answer: 1,
        explain: "Troisième loi de Kepler : T² = a³ = 4³ = 64 (en années et unités astronomiques), donc T = 8 ans.",
      },
      {
        q: "Un satellite passe sur une orbite circulaire de rayon quatre fois plus grand. Sa vitesse est :",
        choices: ["divisée par 2", "divisée par 4", "multipliée par 2", "divisée par 16"],
        answer: 0,
        explain: "v = √(GM / r) : si r est multiplié par 4, v est divisée par √4 = 2.",
      },
    ],
    flashcards: [
      { q: "Loi de la gravitation universelle ?", a: String.raw`$F = G\,\dfrac{m_A m_B}{d^2}$ avec $G = 6{,}67 \times 10^{-11}$ SI et $d$ la distance entre les centres.` },
      { q: "Vitesse d'un satellite en orbite circulaire de rayon $r$ ?", a: String.raw`$v = \sqrt{GM/r}$, où $M$ est la masse de l'astre attracteur.` },
      { q: "Période de révolution d'un satellite en orbite circulaire ?", a: String.raw`$T = 2\pi r / v = 2\pi\sqrt{r^3/(GM)}$.` },
      { q: "Première et deuxième lois de Kepler ?", a: "1 : l'orbite est une ellipse dont le Soleil occupe un foyer. 2 : le rayon Soleil-planète balaie des aires égales pendant des durées égales." },
      { q: "Troisième loi de Kepler ?", a: String.raw`$T^2/a^3$ est constant pour tous les corps en orbite autour d'un même astre ; pour un cercle, il vaut $4\pi^2/(GM)$.` },
      { q: "Qu'est-ce qu'un satellite géostationnaire ?", a: "Un satellite immobile par rapport au sol : orbite circulaire dans le plan de l'équateur, même sens et même période que la rotation de la Terre, à environ 36 000 km d'altitude." },
    ],
    exercises: [
      {
        title: "Altitude d'un satellite géostationnaire",
        statement: String.raw`Un satellite géostationnaire de masse $m$ décrit une orbite circulaire de rayon $r$ dans le plan de l'équateur. Sa période de révolution est égale à la période de rotation de la Terre : $T = 86\,164\ \text{s}$.

Données : $G = 6{,}67 \times 10^{-11}\ \text{N·m}^2\text{/kg}^2$ ; $M_T = 5{,}97 \times 10^{24}\ \text{kg}$ ; $R_T = 6{,}37 \times 10^{6}\ \text{m}$.

1. Dans quel référentiel étudie-t-on ce mouvement ? Quelle force s'exerce sur le satellite ?
2. En appliquant la deuxième loi de Newton, établis l'expression de la vitesse $v$ du satellite en fonction de $G$, $M_T$ et $r$.
3. Montre que $r^3 = \dfrac{G\,M_T\,T^2}{4\pi^2}$.
4. Calcule $r$, puis l'altitude $h$ du satellite.
5. Calcule sa vitesse.`,
        solution: String.raw`**1.** On se place dans le référentiel géocentrique, supposé galiléen. Le satellite n'est soumis qu'à la force de gravitation exercée par la Terre, dirigée vers le centre de la Terre, de valeur $F = \dfrac{G\,M_T\,m}{r^2}$.

**2.** Deuxième loi de Newton : $m\vec{a} = \dfrac{G\,M_T\,m}{r^2}\,\vec{u}_n$, donc $\vec{a} = \dfrac{G\,M_T}{r^2}\,\vec{u}_n$.

Dans le repère de Frenet, $\vec{a} = \dfrac{dv}{dt}\vec{u}_t + \dfrac{v^2}{r}\vec{u}_n$. Par identification : $\dfrac{dv}{dt} = 0$ (mouvement uniforme) et

$$\frac{v^2}{r} = \frac{G\,M_T}{r^2} \quad \Rightarrow \quad v = \sqrt{\frac{G\,M_T}{r}}$$

**3.** Le satellite parcourt la circonférence $2\pi r$ pendant la durée $T$ : $T = \dfrac{2\pi r}{v}$. En élevant au carré :

$$T^2 = \frac{4\pi^2 r^2}{v^2} = \frac{4\pi^2 r^3}{G\,M_T} \quad \Rightarrow \quad r^3 = \frac{G\,M_T\,T^2}{4\pi^2}$$

**4.**

$$r^3 = \frac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24} \times (86\,164)^2}{4\pi^2} = 7{,}49 \times 10^{22}\ \text{m}^3$$

$$r = \sqrt[3]{7{,}49 \times 10^{22}} = 4{,}21 \times 10^{7}\ \text{m}$$

Altitude : $h = r - R_T = 4{,}21 \times 10^{7} - 0{,}637 \times 10^{7} = 3{,}58 \times 10^{7}\ \text{m}$, soit environ 35 800 km.

**5.** $v = \dfrac{2\pi r}{T} = \dfrac{2\pi \times 4{,}21 \times 10^{7}}{86\,164} = 3{,}07 \times 10^{3}\ \text{m/s}$, soit 3,07 km/s.`,
      },
      {
        title: "Peser Jupiter grâce à ses lunes",
        statement: String.raw`Io est un satellite naturel de Jupiter. Son orbite est pratiquement circulaire, de rayon $r_{\text{Io}} = 4{,}22 \times 10^{8}\ \text{m}$, et sa période de révolution est $T_{\text{Io}} = 1{,}769$ jour.

Données : $G = 6{,}67 \times 10^{-11}\ \text{N·m}^2\text{/kg}^2$ ; 1 jour = 86 400 s.

1. Énonce la troisième loi de Kepler pour les satellites de Jupiter.
2. Pour une orbite circulaire, on a $\dfrac{T^2}{r^3} = \dfrac{4\pi^2}{G\,M_J}$. Exprime la masse $M_J$ de Jupiter, puis calcule-la.
3. Europe, un autre satellite de Jupiter, a une orbite de rayon $r_{\text{Eu}} = 6{,}71 \times 10^{8}\ \text{m}$. Calcule sa période de révolution, en jours.`,
        solution: String.raw`**1.** Pour tous les satellites de Jupiter, le rapport du carré de la période de révolution au cube du demi-grand axe de l'orbite (le rayon pour une orbite circulaire) a la même valeur : $\dfrac{T^2}{r^3} = \text{constante}$.

**2.** On isole la masse :

$$M_J = \frac{4\pi^2\,r_{\text{Io}}^3}{G\,T_{\text{Io}}^2}$$

Période en secondes : $T_{\text{Io}} = 1{,}769 \times 86\,400 = 1{,}528 \times 10^{5}\ \text{s}$.

$$M_J = \frac{4\pi^2 \times (4{,}22 \times 10^{8})^3}{6{,}67 \times 10^{-11} \times (1{,}528 \times 10^{5})^2} = \frac{2{,}97 \times 10^{27}}{1{,}558} = 1{,}90 \times 10^{27}\ \text{kg}$$

Jupiter est environ 320 fois plus massive que la Terre.

**3.** D'après la troisième loi de Kepler appliquée à Io et à Europe :

$$\frac{T_{\text{Eu}}^2}{r_{\text{Eu}}^3} = \frac{T_{\text{Io}}^2}{r_{\text{Io}}^3} \quad \Rightarrow \quad T_{\text{Eu}} = T_{\text{Io}} \times \sqrt{\left(\frac{r_{\text{Eu}}}{r_{\text{Io}}}\right)^3}$$

Le rapport des rayons vaut $\dfrac{6{,}71}{4{,}22} = 1{,}590$ ; ici on peut garder les périodes en jours, car on fait un rapport.

$$T_{\text{Eu}} = 1{,}769 \times \sqrt{1{,}590^3} = 1{,}769 \times 2{,}005 = 3{,}55\ \text{jours}$$`,
      },
    ],
  },

  {
    id: "physique-nucleaire",
    part: "Niveau 2",
    title: "Physique nucléaire",
    summary:
      "Décrire un noyau, écrire une équation de désintégration alpha ou bêta et utiliser la loi de décroissance radioactive.",
    minutes: 35,
    objectives: [
      "Donner la composition d'un noyau à partir de son écriture symbolique et reconnaître des isotopes",
      "Écrire l'équation d'une désintégration alpha ou bêta en appliquant les lois de conservation",
      "Définir l'activité et la demi-vie d'un échantillon radioactif",
      "Utiliser la loi de décroissance pour calculer un nombre de noyaux, une activité ou une durée",
    ],
    lesson: String.raw`## 1. Le noyau atomique

### Composition

Le noyau d'un atome est formé de **nucléons** : des **protons**, chargés positivement, et des **neutrons**, sans charge. On le note :

$$^{A}_{Z}\text{X}$$

- $Z$ est le **numéro atomique** : le nombre de protons. Il détermine l'élément chimique X.
- $A$ est le **nombre de masse** : le nombre total de nucléons.
- Le nombre de neutrons est $N = A - Z$.

Exemple : le noyau $^{14}_{6}\text{C}$ contient 6 protons et $14 - 6 = 8$ neutrons.

### Isotopes

Des **isotopes** sont des noyaux qui ont le même nombre de protons $Z$ (même élément chimique) mais des nombres de neutrons différents, donc des $A$ différents. Exemple : $^{12}_{6}\text{C}$, $^{13}_{6}\text{C}$ et $^{14}_{6}\text{C}$. Seul le carbone 14 est radioactif.

## 2. La radioactivité

Certains noyaux sont **instables**. Ils se transforment spontanément en un autre noyau en émettant une particule : c'est une **désintégration radioactive**. Elle est **spontanée**, **aléatoire** (on ne peut pas prévoir quand un noyau donné se désintégrera) et **inévitable**. Elle ne dépend ni de la température, ni de la pression, ni de l'état chimique.

Le noyau de départ est le **noyau père**, le noyau obtenu est le **noyau fils**.

### Lois de conservation (lois de Soddy)

Dans toute équation de réaction nucléaire, il y a :

- conservation du **nombre de masse** : la somme des $A$ est la même à gauche et à droite ;
- conservation du **nombre de charge** : la somme des $Z$ est la même à gauche et à droite.

### Les types de radioactivité

| Type | Particule émise | Équation générale | Effet sur le noyau |
|---|---|---|---|
| alpha ($\alpha$) | noyau d'hélium $^{4}_{2}\text{He}$ | $^{A}_{Z}\text{X} \rightarrow\ ^{A-4}_{Z-2}\text{Y} +\ ^{4}_{2}\text{He}$ | $A$ diminue de 4, $Z$ de 2 |
| bêta moins ($\beta^-$) | électron $^{0}_{-1}\text{e}$ | $^{A}_{Z}\text{X} \rightarrow\ ^{A}_{Z+1}\text{Y} +\ ^{0}_{-1}\text{e}$ | $A$ inchangé, $Z$ augmente de 1 |
| bêta plus ($\beta^+$) | positon $^{0}_{1}\text{e}$ | $^{A}_{Z}\text{X} \rightarrow\ ^{A}_{Z-1}\text{Y} +\ ^{0}_{1}\text{e}$ | $A$ inchangé, $Z$ diminue de 1 |

Lors d'une désintégration $\beta^-$, un neutron du noyau se transforme en proton : l'électron émis vient du noyau, pas du cortège électronique. Le noyau fils est souvent produit dans un état excité ; il libère son excès d'énergie en émettant un rayonnement **gamma** ($\gamma$), très pénétrant, qui ne change ni $A$ ni $Z$.

### Méthode pour écrire une équation

1. Écris le noyau père à gauche, la particule émise à droite.
2. Applique la conservation de $A$, puis celle de $Z$, pour trouver le noyau fils.
3. Identifie l'élément grâce à son numéro atomique $Z$ (tableau périodique ou données de l'énoncé).

**Exemple 1.** L'uranium 238 ($Z = 92$) est radioactif $\alpha$.

- Conservation de $A$ : $238 = A + 4$ donc $A = 234$.
- Conservation de $Z$ : $92 = Z + 2$ donc $Z = 90$, c'est le thorium.

$$^{238}_{92}\text{U} \rightarrow\ ^{234}_{90}\text{Th} +\ ^{4}_{2}\text{He}$$

**Exemple 2.** Le carbone 14 est radioactif $\beta^-$ : $14 = A + 0$ et $6 = Z - 1$ donc $Z = 7$, c'est l'azote.

$$^{14}_{6}\text{C} \rightarrow\ ^{14}_{7}\text{N} +\ ^{0}_{-1}\text{e}$$

## 3. La décroissance radioactive

### Activité

L'**activité** $A$ d'un échantillon est le nombre de désintégrations qu'il produit par seconde. Elle s'exprime en **becquerels** (Bq) : 1 Bq = 1 désintégration par seconde. Elle se mesure avec un compteur.

Elle est proportionnelle au nombre $N$ de noyaux radioactifs encore présents :

$$A = \lambda\,N$$

où $\lambda$ est la **constante radioactive** du noyau, en $\text{s}^{-1}$.

### Loi de décroissance

Le nombre de noyaux radioactifs diminue de façon exponentielle :

$$N(t) = N_0\,e^{-\lambda t} \qquad \text{et de même} \qquad A(t) = A_0\,e^{-\lambda t}$$

avec $N_0$ et $A_0$ les valeurs à $t = 0$.

### Demi-vie

La **demi-vie** $t_{1/2}$ est la durée au bout de laquelle la moitié des noyaux radioactifs initialement présents se sont désintégrés. L'activité est alors divisée par 2 elle aussi.

$$t_{1/2} = \frac{\ln 2}{\lambda}$$

La demi-vie est caractéristique du noyau : 8,0 jours pour l'iode 131, 5 730 ans pour le carbone 14, 4,5 milliards d'années pour l'uranium 238.

| Durée écoulée | 0 | $t_{1/2}$ | $2\,t_{1/2}$ | $3\,t_{1/2}$ | $n\,t_{1/2}$ |
|---|---|---|---|---|---|
| Noyaux restants | $N_0$ | $N_0/2$ | $N_0/4$ | $N_0/8$ | $N_0/2^n$ |

Sur une courbe de décroissance, on lit $t_{1/2}$ comme l'abscisse du point d'ordonnée $N_0/2$.

**Exemple 3 : avec des demi-vies entières.** Une source de cobalt 60 ($t_{1/2} = 5{,}27$ ans) a une activité initiale $A_0 = 8{,}0 \times 10^{4}\ \text{Bq}$. Quelle est son activité au bout de 15,8 ans ?

- $\dfrac{15{,}8}{5{,}27} = 3{,}0$ : il s'est écoulé 3 demi-vies.
- $A = \dfrac{A_0}{2^3} = \dfrac{8{,}0 \times 10^{4}}{8} = 1{,}0 \times 10^{4}\ \text{Bq}$.

**Exemple 4 : datation au carbone 14.** Un morceau de bois ancien a une activité égale à 60 % de celle d'un bois vivant de même masse. Quel est son âge ?

1. $\lambda = \dfrac{\ln 2}{t_{1/2}} = \dfrac{0{,}693}{5\,730} = 1{,}21 \times 10^{-4}\ \text{an}^{-1}$.
2. $\dfrac{A}{A_0} = e^{-\lambda t} = 0{,}60$ donc $-\lambda t = \ln(0{,}60)$.
3. $t = -\dfrac{\ln(0{,}60)}{\lambda} = \dfrac{0{,}511}{1{,}21 \times 10^{-4}} = 4{,}2 \times 10^{3}\ \text{ans}$.

Ici $\lambda$ est en $\text{an}^{-1}$, donc $t$ est en années. Pour utiliser $A = \lambda N$, il faut au contraire $\lambda$ en $\text{s}^{-1}$, car le becquerel est défini par seconde.`,
    keyPoints: [
      String.raw`Noyau $^{A}_{Z}\text{X}$ : $Z$ protons, $A - Z$ neutrons ; des isotopes ont le même $Z$ et des $A$ différents.`,
      "Lois de conservation : la somme des nombres de masse et la somme des nombres de charge se conservent.",
      String.raw`Alpha : émission de $^{4}_{2}\text{He}$. Bêta moins : émission d'un électron, $Z$ augmente de 1. Bêta plus : émission d'un positon, $Z$ diminue de 1.`,
      String.raw`Activité $A = \lambda N$, en becquerels (désintégrations par seconde).`,
      String.raw`Décroissance : $N(t) = N_0 e^{-\lambda t}$ ; demi-vie $t_{1/2} = \ln 2/\lambda$ ; après $n$ demi-vies il reste $N_0/2^n$.`,
    ],
    pitfalls: [
      "Croire qu'au bout de deux demi-vies tous les noyaux ont disparu : il en reste un quart.",
      "Confondre le nombre de masse A (nucléons) avec le nombre de neutrons.",
      "Faire diminuer Z lors d'une désintégration bêta moins : il augmente de 1, car un neutron devient un proton.",
      "Mélanger les unités de temps : λ en s⁻¹ avec t en jours, ou utiliser λ en an⁻¹ dans A = λN.",
    ],
    sources: [
      LIVRET,
      ANNALES,
    ],
    quiz: [
      {
        q: String.raw`Combien de neutrons le noyau $^{14}_{6}\text{C}$ contient-il ?`,
        choices: ["6", "14", "8", "20"],
        answer: 2,
        explain: "Le nombre de neutrons est A − Z = 14 − 6 = 8.",
      },
      {
        q: "Deux noyaux isotopes ont :",
        choices: [
          "le même nombre de protons et des nombres de neutrons différents",
          "le même nombre de neutrons et des nombres de protons différents",
          "le même nombre de nucléons",
          "la même masse",
        ],
        answer: 0,
        explain: "Les isotopes appartiennent au même élément (même Z) mais n'ont pas le même nombre de neutrons, donc pas le même A.",
      },
      {
        q: "Quelle particule est émise lors d'une désintégration alpha ?",
        choices: ["Un électron", "Un positon", "Un neutron", "Un noyau d'hélium 4"],
        answer: 3,
        explain: "La particule alpha est un noyau d'hélium 4, formé de 2 protons et 2 neutrons.",
      },
      {
        q: String.raw`Le polonium 210, $^{210}_{84}\text{Po}$, est radioactif alpha. Quel est le noyau fils ?`,
        choices: [
          String.raw`$^{210}_{82}\text{Pb}$`,
          String.raw`$^{206}_{82}\text{Pb}$`,
          String.raw`$^{214}_{86}\text{Rn}$`,
          String.raw`$^{210}_{85}\text{At}$`,
        ],
        answer: 1,
        explain: "Conservation de A : 210 = 206 + 4. Conservation de Z : 84 = 82 + 2. Le noyau fils est le plomb 206.",
      },
      {
        q: String.raw`Le cobalt 60, $^{60}_{27}\text{Co}$, est radioactif bêta moins. Quel est le noyau fils ?`,
        choices: [
          String.raw`$^{60}_{26}\text{Fe}$`,
          String.raw`$^{56}_{25}\text{Mn}$`,
          String.raw`$^{60}_{28}\text{Ni}$`,
          String.raw`$^{59}_{27}\text{Co}$`,
        ],
        answer: 2,
        explain: "L'électron émis a A = 0 et Z = −1 : A reste égal à 60 et Z passe de 27 à 28. C'est le nickel 60.",
      },
      {
        type: "input",
        q: "Un échantillon a une activité de 800 Bq. Quelle est son activité au bout de 3 demi-vies ?",
        answer: 100,
        tolerance: 1,
        unit: "Bq",
        explain: "L'activité est divisée par 2 à chaque demi-vie : 800 / 2³ = 800 / 8 = 100 Bq.",
      },
      {
        q: "Le césium 137 a une demi-vie de 30 ans. Quelle est sa constante radioactive ?",
        choices: ["0,033 an⁻¹", "0,023 an⁻¹", "21 an⁻¹", "43 an⁻¹"],
        answer: 1,
        explain: "λ = ln 2 / t½ = 0,693 / 30 = 0,023 an⁻¹. La valeur 0,033 correspond à 1/30 : on a oublié ln 2.",
      },
      {
        q: "L'activité d'un échantillon passe de 1 200 Bq à 150 Bq en 24 heures. Quelle est la demi-vie du noyau radioactif ?",
        choices: ["3 h", "12 h", "6 h", "8 h"],
        answer: 3,
        explain: "1 200 / 150 = 8 = 2³ : il s'est écoulé 3 demi-vies en 24 h, donc la demi-vie vaut 8 h. La valeur 3 h vient d'une division de 24 par 8 au lieu de 3.",
      },
    ],
    flashcards: [
      { q: String.raw`Que représentent $A$ et $Z$ dans $^{A}_{Z}\text{X}$ ?`, a: "$Z$ : nombre de protons (numéro atomique). $A$ : nombre de nucléons. Neutrons : $A - Z$." },
      { q: "Quelles sont les deux lois de conservation d'une réaction nucléaire ?", a: "Conservation du nombre de masse (somme des A) et du nombre de charge (somme des Z)." },
      { q: "Équation générale d'une désintégration alpha ?", a: String.raw`$^{A}_{Z}\text{X} \rightarrow\ ^{A-4}_{Z-2}\text{Y} +\ ^{4}_{2}\text{He}$` },
      { q: "Équation générale d'une désintégration bêta moins ?", a: String.raw`$^{A}_{Z}\text{X} \rightarrow\ ^{A}_{Z+1}\text{Y} +\ ^{0}_{-1}\text{e}$ : un neutron devient un proton.` },
      { q: "Loi de décroissance radioactive ?", a: String.raw`$N(t) = N_0 e^{-\lambda t}$ et $A(t) = A_0 e^{-\lambda t}$, avec $A = \lambda N$.` },
      { q: "Définition et expression de la demi-vie ?", a: String.raw`Durée au bout de laquelle la moitié des noyaux se sont désintégrés : $t_{1/2} = \ln 2/\lambda$.` },
    ],
    exercises: [
      {
        title: "Iode 131 en médecine",
        statement: String.raw`L'iode 131, $^{131}_{53}\text{I}$, est utilisé pour traiter certaines maladies de la thyroïde. Il est radioactif $\beta^-$ et sa demi-vie est $t_{1/2} = 8{,}0$ jours. Un patient reçoit une dose d'activité initiale $A_0 = 3{,}2 \times 10^{6}\ \text{Bq}$.

Données : extrait du tableau périodique : Te ($Z = 52$), I ($Z = 53$), Xe ($Z = 54$) ; 1 jour = 86 400 s.

1. Donne la composition du noyau d'iode 131.
2. Écris l'équation de sa désintégration en justifiant.
3. Calcule la constante radioactive $\lambda$ en $\text{s}^{-1}$.
4. Calcule le nombre de noyaux d'iode 131 contenus dans la dose à l'instant initial.
5. Quelle est l'activité de la dose au bout de 32 jours ?
6. Au bout de combien de jours l'activité est-elle inférieure à 1 % de sa valeur initiale ?`,
        solution: String.raw`**1.** $Z = 53$ : 53 protons. $A - Z = 131 - 53 = 78$ neutrons.

**2.** Une désintégration $\beta^-$ émet un électron $^{0}_{-1}\text{e}$. Conservation du nombre de masse : $131 = A + 0$, donc $A = 131$. Conservation du nombre de charge : $53 = Z - 1$, donc $Z = 54$ : le noyau fils est le xénon.

$$^{131}_{53}\text{I} \rightarrow\ ^{131}_{54}\text{Xe} +\ ^{0}_{-1}\text{e}$$

**3.** $t_{1/2} = 8{,}0 \times 86\,400 = 6{,}9 \times 10^{5}\ \text{s}$.

$$\lambda = \frac{\ln 2}{t_{1/2}} = \frac{0{,}693}{6{,}91 \times 10^{5}} = 1{,}0 \times 10^{-6}\ \text{s}^{-1}$$

**4.** $A_0 = \lambda N_0$ donc

$$N_0 = \frac{A_0}{\lambda} = \frac{3{,}2 \times 10^{6}}{1{,}0 \times 10^{-6}} = 3{,}2 \times 10^{12}\ \text{noyaux}$$

**5.** 32 jours représentent $\dfrac{32}{8{,}0} = 4$ demi-vies :

$$A = \frac{A_0}{2^4} = \frac{3{,}2 \times 10^{6}}{16} = 2{,}0 \times 10^{5}\ \text{Bq}$$

**6.** On cherche $t$ tel que $\dfrac{A}{A_0} = e^{-\lambda t} = 0{,}01$, soit $\lambda t = \ln 100$.

En gardant le temps en jours, $\lambda = \dfrac{\ln 2}{8{,}0}\ \text{jour}^{-1}$ :

$$t = \frac{\ln 100}{\ln 2} \times 8{,}0 = 6{,}64 \times 8{,}0 = 53\ \text{jours}$$

Il faut attendre un peu moins de 7 demi-vies ($2^7 = 128$).`,
      },
      {
        title: "Le radon dans une cave",
        statement: String.raw`Le radon 222, $^{222}_{86}\text{Rn}$, est un gaz radioactif naturel qui peut s'accumuler dans les caves. Il est radioactif $\alpha$, de demi-vie $t_{1/2} = 3{,}8$ jours.

Données : Pb ($Z = 82$), Bi ($Z = 83$), Po ($Z = 84$), At ($Z = 85$).

1. Écris l'équation de la désintégration du radon 222.
2. Le noyau fils obtenu est lui-même radioactif $\alpha$. Écris l'équation de sa désintégration.
3. Le noyau obtenu à la question 2 est radioactif $\beta^-$. Écris l'équation correspondante.
4. On mesure dans une cave une activité de 400 Bq par mètre cube d'air. On ferme hermétiquement un flacon d'un litre de cet air, de sorte qu'aucun radon n'y entre plus. Quelle est l'activité du radon contenu dans le flacon à l'instant de la fermeture ?
5. Quelle fraction de cette activité subsiste 10 jours plus tard ? Déduis-en l'activité du radon du flacon à cette date.`,
        solution: String.raw`**1.** Désintégration $\alpha$ : émission d'un noyau $^{4}_{2}\text{He}$. $A = 222 - 4 = 218$ et $Z = 86 - 2 = 84$ : polonium.

$$^{222}_{86}\text{Rn} \rightarrow\ ^{218}_{84}\text{Po} +\ ^{4}_{2}\text{He}$$

**2.** $A = 218 - 4 = 214$ et $Z = 84 - 2 = 82$ : plomb.

$$^{218}_{84}\text{Po} \rightarrow\ ^{214}_{82}\text{Pb} +\ ^{4}_{2}\text{He}$$

**3.** Désintégration $\beta^-$ : $A$ reste égal à 214 et $Z = 82 + 1 = 83$ : bismuth.

$$^{214}_{82}\text{Pb} \rightarrow\ ^{214}_{83}\text{Bi} +\ ^{0}_{-1}\text{e}$$

**4.** Un mètre cube contient 1 000 litres. L'activité du radon dans un litre vaut donc $A_0 = \dfrac{400}{1\,000} = 0{,}40\ \text{Bq}$.

**5.** $\lambda = \dfrac{\ln 2}{t_{1/2}} = \dfrac{0{,}693}{3{,}8} = 0{,}182\ \text{jour}^{-1}$.

$$\frac{A}{A_0} = e^{-\lambda t} = e^{-0{,}182 \times 10} = e^{-1{,}82} = 0{,}16$$

Il reste 16 % de l'activité initiale :

$$A = 0{,}16 \times 0{,}40 = 0{,}065\ \text{Bq}$$

Vérification : 10 jours représentent un peu plus de 2,6 demi-vies, et $1/2^{2{,}6} \approx 0{,}16$. C'est cohérent.`,
      },
    ],
  },

  {
    id: "optique-geometrique",
    part: "Niveau 2",
    title: "Optique géométrique",
    summary:
      "Appliquer les lois de la réflexion et de la réfraction, puis construire et calculer l'image donnée par une lentille mince.",
    minutes: 40,
    objectives: [
      "Appliquer les lois de Snell-Descartes pour la réflexion et la réfraction",
      "Prévoir une réflexion totale et calculer l'angle limite",
      "Construire l'image d'un objet par une lentille mince convergente ou divergente",
      "Utiliser la relation de conjugaison et le grandissement avec des grandeurs algébriques",
    ],
    lesson: String.raw`## 1. Rayons lumineux et indice

Dans un milieu transparent et homogène, la lumière se propage en ligne droite. On modélise son trajet par un **rayon lumineux**, une droite munie d'une flèche.

Chaque milieu transparent est caractérisé par son **indice de réfraction** :

$$n = \frac{c}{v}$$

avec $c = 3{,}00 \times 10^{8}\ \text{m/s}$ la vitesse de la lumière dans le vide et $v$ sa vitesse dans le milieu. L'indice n'a pas d'unité et il est toujours supérieur ou égal à 1.

| Milieu | air | eau | verre ordinaire |
|---|---|---|---|
| Indice $n$ | 1,00 | 1,33 | environ 1,50 |

## 2. Réflexion et réfraction

Quand un rayon arrive sur la surface qui sépare deux milieux, une partie de la lumière est renvoyée (**réflexion**), une autre traverse en changeant de direction (**réfraction**). Tous les angles se mesurent **par rapport à la normale**, la droite perpendiculaire à la surface au point d'incidence.

### Lois de Snell-Descartes

1. Le rayon réfléchi et le rayon réfracté sont dans le **plan d'incidence** (le plan qui contient le rayon incident et la normale).
2. **Réflexion** : l'angle de réflexion est égal à l'angle d'incidence, $r = i$.
3. **Réfraction** : $n_1\sin i_1 = n_2\sin i_2$.

Conséquences :

- si $n_2 > n_1$ (air vers eau), le rayon réfracté **se rapproche** de la normale ;
- si $n_2 < n_1$ (eau vers air), il **s'en écarte**.

**Exemple 1.** Un rayon passe de l'air dans l'eau avec un angle d'incidence de 40°.

$$\sin i_2 = \frac{n_1\sin i_1}{n_2} = \frac{1{,}00 \times \sin 40°}{1{,}33} = 0{,}483 \quad \Rightarrow \quad i_2 = 28{,}9°$$

### Réflexion totale

Quand la lumière va vers un milieu **moins réfringent** ($n_1 > n_2$), l'angle de réfraction est plus grand que l'angle d'incidence. Il atteint 90° pour l'**angle limite** :

$$\sin i_{\lim} = \frac{n_2}{n_1}$$

Si $i_1 > i_{\lim}$, il n'y a plus de rayon réfracté : toute la lumière est réfléchie. C'est la **réflexion totale**, utilisée dans les fibres optiques.

**Exemple 2.** De l'eau vers l'air : $\sin i_{\lim} = \dfrac{1{,}00}{1{,}33} = 0{,}752$, donc $i_{\lim} = 48{,}8°$.

## 3. Les lentilles minces

### Vocabulaire

| | Lentille convergente | Lentille divergente |
|---|---|---|
| Forme | bords minces | bords épais |
| Effet sur un faisceau parallèle à l'axe | le fait converger au foyer image $F'$ | le fait diverger comme s'il venait de $F'$ |
| Distance focale $f' = \overline{OF'}$ | positive | négative |

- $O$ est le **centre optique**, l'**axe optique** est la droite perpendiculaire à la lentille passant par $O$.
- Le foyer objet $F$ et le foyer image $F'$ sont symétriques par rapport à $O$.
- La **vergence** est $C = \dfrac{1}{f'}$, en dioptries ($\delta$), avec $f'$ **en mètres**.

Les distances sont **algébriques** : on oriente l'axe dans le sens de la lumière (de gauche à droite). Pour un objet réel placé avant la lentille, $\overline{OA}$ est négatif.

### Construction d'une image

L'objet est une flèche $AB$ perpendiculaire à l'axe, $A$ sur l'axe. On trace deux des trois rayons particuliers issus de $B$ :

1. le rayon passant par $O$ n'est **pas dévié** ;
2. le rayon parallèle à l'axe ressort en passant par $F'$ ;
3. le rayon passant par $F$ ressort parallèle à l'axe.

Leur intersection est $B'$. Le point $A'$ est à la verticale de $B'$ sur l'axe. Pour une lentille divergente, on utilise les prolongements des rayons, tracés en pointillés.

- Image **réelle** : les rayons se croisent vraiment après la lentille, on peut la recueillir sur un écran.
- Image **virtuelle** : seuls les prolongements se croisent, on la voit en regardant à travers la lentille.

| Position de l'objet (lentille convergente) | Image |
|---|---|
| au-delà de deux fois la distance focale | réelle, renversée, plus petite |
| entre deux fois et une fois la distance focale | réelle, renversée, plus grande |
| entre le foyer $F$ et la lentille | virtuelle, droite, plus grande (loupe) |

Une lentille divergente donne toujours d'un objet réel une image virtuelle, droite et plus petite.

### Relation de conjugaison et grandissement

$$\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f'} \qquad\qquad \gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}$$

- $\gamma < 0$ : image renversée ; $\gamma > 0$ : image droite.
- $\lvert\gamma\rvert > 1$ : image agrandie ; $\lvert\gamma\rvert < 1$ : image réduite.

### Méthode

1. Écris les données avec leur signe : $\overline{OA} < 0$ pour un objet réel, $f' > 0$ ou $f' < 0$ selon la lentille.
2. Isole $\dfrac{1}{\overline{OA'}} = \dfrac{1}{f'} + \dfrac{1}{\overline{OA}}$, calcule, puis inverse.
3. Calcule $\gamma$, puis $\overline{A'B'} = \gamma \times \overline{AB}$.
4. Conclus : nature (réelle ou virtuelle), sens, taille.

## 4. Exemples résolus

**Exemple 3 : image réelle.** Un objet de 2,0 cm est placé à 30 cm d'une lentille convergente de distance focale $f' = 10\ \text{cm}$.

- $\overline{OA} = -30\ \text{cm}$.
- $\dfrac{1}{\overline{OA'}} = \dfrac{1}{10} + \dfrac{1}{-30} = \dfrac{3 - 1}{30} = \dfrac{2}{30}$ donc $\overline{OA'} = 15\ \text{cm}$.
- $\gamma = \dfrac{15}{-30} = -0{,}50$ et $\overline{A'B'} = -0{,}50 \times 2{,}0 = -1{,}0\ \text{cm}$.

L'image est réelle ($\overline{OA'} > 0$), renversée et deux fois plus petite que l'objet.

**Exemple 4 : loupe.** Avec la même lentille, l'objet est placé à 6,0 cm.

- $\dfrac{1}{\overline{OA'}} = \dfrac{1}{10} - \dfrac{1}{6{,}0} = \dfrac{3 - 5}{30} = -\dfrac{2}{30}$ donc $\overline{OA'} = -15\ \text{cm}$.
- $\gamma = \dfrac{-15}{-6{,}0} = 2{,}5$.

L'image est virtuelle (du même côté que l'objet), droite et 2,5 fois plus grande.

**Exemple 5 : lentille divergente.** $f' = -20\ \text{cm}$, objet à 30 cm.

- $\dfrac{1}{\overline{OA'}} = \dfrac{1}{-20} + \dfrac{1}{-30} = -\dfrac{5}{60}$ donc $\overline{OA'} = -12\ \text{cm}$.
- $\gamma = \dfrac{-12}{-30} = 0{,}40$ : image virtuelle, droite, réduite.`,
    keyPoints: [
      "Les angles se mesurent par rapport à la normale. Réflexion : $r = i$.",
      String.raw`Réfraction : $n_1\sin i_1 = n_2\sin i_2$ ; vers un milieu d'indice plus grand, le rayon se rapproche de la normale.`,
      String.raw`Réflexion totale si $n_1 > n_2$ et $i_1 > i_{\lim}$, avec $\sin i_{\lim} = n_2/n_1$.`,
      String.raw`Lentille : $f' > 0$ si convergente, $f' < 0$ si divergente ; vergence $C = 1/f'$ en dioptries ($f'$ en mètres).`,
      String.raw`Conjugaison : $\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$ ; grandissement $\gamma = \dfrac{\overline{OA'}}{\overline{OA}}$.`,
      "Trois rayons : par le centre optique (non dévié), parallèle à l'axe (ressort par F'), par F (ressort parallèle à l'axe).",
    ],
    pitfalls: [
      "Mesurer les angles par rapport à la surface au lieu de la normale.",
      "Oublier le signe négatif de la position de l'objet dans la relation de conjugaison.",
      "Oublier d'inverser à la fin : la relation donne 1/OA', pas OA'.",
      "Calculer la vergence avec la distance focale en centimètres, ou laisser la calculatrice en radians pour les sinus.",
    ],
    sources: [
      { label: "Réflexion et réfraction de la lumière (cours de Seconde)", site: "coursphychi.github.io", url: CP + "/2nde/lumiere/" },
      { label: "Lentilles et images (cours de Première)", site: "coursphychi.github.io", url: CP + "/1spe/lentilles/" },
      { label: "Images et couleurs : lentilles minces (cours de Première, PDF)", site: "profjahier.github.io", url: PJ + "P4-2A-images_couleurs.pdf" },
      { label: "Optique géométrique (cours en ligne, début de licence)", site: "uel.unisciel.fr", url: "https://uel.unisciel.fr/physique/optigeo/optigeo/index.html" },
    ],
    quiz: [
      {
        q: "Un rayon lumineux arrive sur un miroir plan avec un angle d'incidence de 35° (mesuré par rapport à la normale). Quel est l'angle de réflexion ?",
        choices: ["55°", "35°", "70°", "90°"],
        answer: 1,
        explain: "Deuxième loi de Snell-Descartes : l'angle de réflexion est égal à l'angle d'incidence. 55° serait l'angle avec la surface du miroir.",
      },
      {
        q: "Quelle est la vergence d'une lentille convergente de distance focale 20 cm ?",
        choices: ["0,050 δ", "20 δ", "5,0 δ", "0,20 δ"],
        answer: 2,
        explain: "C = 1 / f' avec f' en mètres : 1 / 0,20 = 5,0 δ. Utiliser 20 cm sans conversion donne 0,050.",
      },
      {
        q: "Que devient un rayon lumineux qui passe par le centre optique d'une lentille mince ?",
        choices: [
          "Il n'est pas dévié",
          "Il ressort parallèle à l'axe optique",
          "Il ressort en passant par le foyer image",
          "Il est réfléchi",
        ],
        answer: 0,
        explain: "Le rayon passant par le centre optique O traverse la lentille sans être dévié. C'est l'un des trois rayons de construction.",
      },
      {
        q: "Un rayon passe de l'air dans le verre. Par rapport à la normale, le rayon réfracté :",
        choices: [
          "s'écarte de la normale",
          "n'est jamais dévié",
          "est toujours perpendiculaire à la surface",
          "se rapproche de la normale",
        ],
        answer: 3,
        explain: "Le verre a un indice plus grand que l'air : d'après n1 sin i1 = n2 sin i2, l'angle de réfraction est plus petit que l'angle d'incidence.",
      },
      {
        type: "input",
        q: "Un rayon passe de l'air (n = 1,00) dans un verre d'indice 1,50 avec un angle d'incidence de 30°. Quel est l'angle de réfraction, en degrés ?",
        answer: 19.5,
        tolerance: 0.3,
        unit: "°",
        explain: "sin i2 = sin 30° / 1,50 = 0,333, donc i2 = 19,5°.",
      },
      {
        q: "Dans quelles conditions observe-t-on une réflexion totale ?",
        choices: [
          "La lumière va vers un milieu d'indice plus grand, quel que soit l'angle",
          "La lumière arrive perpendiculairement à la surface",
          "La lumière va vers un milieu d'indice plus petit avec un angle d'incidence supérieur à l'angle limite",
          "La lumière va vers un milieu d'indice plus petit avec un angle d'incidence inférieur à l'angle limite",
        ],
        answer: 2,
        explain: "Il faut passer vers un milieu moins réfringent et dépasser l'angle limite défini par sin i_lim = n2 / n1.",
      },
      {
        q: "Un objet est placé à 15 cm devant une lentille convergente de distance focale 5,0 cm. À quelle distance de la lentille se forme l'image ?",
        choices: ["3,75 cm", "7,5 cm", "10 cm", "20 cm"],
        answer: 1,
        explain: "1/OA' = 1/5,0 + 1/(−15) = 2/15, donc OA' = 7,5 cm. La valeur 3,75 cm vient de l'oubli du signe négatif de OA.",
      },
      {
        q: "Le grandissement d'une image vaut γ = −2. L'image est :",
        choices: [
          "droite et deux fois plus grande que l'objet",
          "renversée et deux fois plus petite que l'objet",
          "droite et deux fois plus petite que l'objet",
          "renversée et deux fois plus grande que l'objet",
        ],
        answer: 3,
        explain: "Le signe négatif indique une image renversée ; la valeur absolue 2, supérieure à 1, indique une image deux fois plus grande.",
      },
    ],
    flashcards: [
      { q: "Loi de la réfraction de Snell-Descartes ?", a: String.raw`$n_1\sin i_1 = n_2\sin i_2$, les angles étant mesurés par rapport à la normale.` },
      { q: "Condition de réflexion totale et angle limite ?", a: String.raw`Passage vers un milieu d'indice plus petit ($n_1 > n_2$) avec $i_1 > i_{\lim}$, où $\sin i_{\lim} = n_2/n_1$.` },
      { q: "Quels sont les trois rayons particuliers d'une lentille convergente ?", a: "Par le centre optique : non dévié. Parallèle à l'axe : ressort par le foyer image F'. Par le foyer objet F : ressort parallèle à l'axe." },
      { q: "Relation de conjugaison d'une lentille mince ?", a: String.raw`$\dfrac{1}{\overline{OA'}} - \dfrac{1}{\overline{OA}} = \dfrac{1}{f'}$, avec des grandeurs algébriques.` },
      { q: "Définition du grandissement ?", a: String.raw`$\gamma = \dfrac{\overline{A'B'}}{\overline{AB}} = \dfrac{\overline{OA'}}{\overline{OA}}$ ; négatif : image renversée.` },
      { q: "Quelle image une lentille divergente donne-t-elle d'un objet réel ?", a: "Une image virtuelle, droite et plus petite que l'objet, quelle que soit la position de l'objet." },
    ],
    exercises: [
      {
        title: "Du verre vers l'air",
        statement: String.raw`Un rayon lumineux se propage dans un bloc de verre d'indice $n_1 = 1{,}50$ et arrive sur la face qui sépare le verre de l'air ($n_2 = 1{,}00$).

Donnée : $c = 3{,}00 \times 10^{8}\ \text{m/s}$.

1. Calcule la vitesse de la lumière dans le verre.
2. Le rayon arrive avec un angle d'incidence $i_1 = 30°$. Calcule l'angle de réfraction dans l'air. Le rayon se rapproche-t-il ou s'écarte-t-il de la normale ?
3. Calcule l'angle limite de réfraction pour le passage du verre à l'air.
4. Que se passe-t-il si le rayon arrive avec un angle d'incidence de 45° ? Précise la direction du rayon après la surface.`,
        solution: String.raw`**1.** $v = \dfrac{c}{n_1} = \dfrac{3{,}00 \times 10^{8}}{1{,}50} = 2{,}00 \times 10^{8}\ \text{m/s}$.

**2.** Loi de Snell-Descartes : $n_1\sin i_1 = n_2\sin i_2$.

$$\sin i_2 = \frac{n_1\sin i_1}{n_2} = \frac{1{,}50 \times \sin 30°}{1{,}00} = 0{,}750 \quad \Rightarrow \quad i_2 = 48{,}6°$$

L'angle de réfraction est plus grand que l'angle d'incidence : le rayon s'écarte de la normale, car il passe dans un milieu d'indice plus petit.

**3.** L'angle limite correspond à un angle de réfraction de 90° :

$$\sin i_{\lim} = \frac{n_2}{n_1} = \frac{1{,}00}{1{,}50} = 0{,}667 \quad \Rightarrow \quad i_{\lim} = 41{,}8°$$

**4.** $45° > 41{,}8°$ : l'angle d'incidence dépasse l'angle limite. On le vérifie par le calcul : $1{,}50 \times \sin 45° = 1{,}06 > 1$, ce qui est impossible pour un sinus. Il n'y a pas de rayon réfracté : la réflexion est **totale**.

Le rayon reste dans le verre et repart avec un angle de réflexion de 45° par rapport à la normale. Il est donc dévié de 90° par rapport à sa direction initiale. C'est le principe des prismes à réflexion totale et des fibres optiques.`,
      },
      {
        title: "Projeter une image sur un écran",
        statement: String.raw`On dispose d'une lentille mince convergente de distance focale $f' = 10\ \text{cm}$ et d'un objet lumineux $AB$ de hauteur $1{,}5\ \text{cm}$, perpendiculaire à l'axe optique, $A$ étant sur l'axe.

1. Calcule la vergence de la lentille.
2. L'objet est placé à 25 cm devant la lentille. Calcule la position de l'image, le grandissement et la taille de l'image. Donne ses caractéristiques.
3. Décris la construction graphique qui permet de retrouver cette image.
4. On veut maintenant obtenir une image nette sur un écran placé à 60 cm après la lentille. À quelle distance de la lentille faut-il placer l'objet ? Quelle est alors la taille de l'image ?`,
        solution: String.raw`**1.** $C = \dfrac{1}{f'} = \dfrac{1}{0{,}10} = 10\ \delta$.

**2.** L'objet est réel : $\overline{OA} = -25\ \text{cm}$.

$$\frac{1}{\overline{OA'}} = \frac{1}{f'} + \frac{1}{\overline{OA}} = \frac{1}{10} - \frac{1}{25} = \frac{5 - 2}{50} = \frac{3}{50} \quad \Rightarrow \quad \overline{OA'} = 16{,}7\ \text{cm}$$

$$\gamma = \frac{\overline{OA'}}{\overline{OA}} = \frac{16{,}7}{-25} = -0{,}67 \qquad \overline{A'B'} = \gamma \times \overline{AB} = -0{,}67 \times 1{,}5 = -1{,}0\ \text{cm}$$

L'image est réelle (elle se forme 16,7 cm après la lentille), renversée et plus petite que l'objet (1,0 cm).

**3.** On trace l'axe optique, la lentille, les foyers $F$ et $F'$ à 10 cm de part et d'autre de $O$, puis l'objet $AB$ à 25 cm à gauche. Depuis $B$ :

- le rayon passant par $O$ continue en ligne droite ;
- le rayon parallèle à l'axe ressort en passant par $F'$.

Ces deux rayons se croisent en $B'$, sous l'axe. Le point $A'$ est le pied de la perpendiculaire à l'axe passant par $B'$. Le rayon passant par $F$, qui ressort parallèle à l'axe, passe aussi par $B'$ et permet de vérifier.

**4.** L'image doit se former sur l'écran : $\overline{OA'} = +60\ \text{cm}$.

$$\frac{1}{\overline{OA}} = \frac{1}{\overline{OA'}} - \frac{1}{f'} = \frac{1}{60} - \frac{1}{10} = \frac{1 - 6}{60} = -\frac{5}{60} \quad \Rightarrow \quad \overline{OA} = -12\ \text{cm}$$

Il faut placer l'objet à 12 cm devant la lentille, entre une fois et deux fois la distance focale.

$$\gamma = \frac{60}{-12} = -5{,}0 \qquad \overline{A'B'} = -5{,}0 \times 1{,}5 = -7{,}5\ \text{cm}$$

L'image est renversée et mesure 7,5 cm : elle est cinq fois plus grande que l'objet.`,
      },
    ],
  },
];
