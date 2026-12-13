// Français niveau 2 : trois sujets blancs au format de l'écrit de 3 heures.
const BASED_ON =
  "Sujet d'entraînement original, au format de l'écrit de 3 heures de Français niveau 2 de l'Université d'Artois (dissertation ou résumé-essai). Les consignes de résumé sont calquées sur des sujets réels de DAEU B (Strasbourg 2024, Lorraine 2023). L'Université d'Artois ne publie pas d'annales.";

export default [
  {
    id: "francais-blanc-1",
    subject: "francais",
    title: "Français · sujet blanc n° 1",
    subtitle: "Résumé et essai : notre rapport au temps à l'ère du numérique",
    duration: 180,
    calculator: "Non autorisée",
    intro:
      "Le sujet comporte un texte et deux parties, notées chacune sur 10 points. Lis le texte en entier avant de commencer. Temps conseillé : 1 h 15 pour le résumé, 1 h 30 pour l'essai, 15 minutes de relecture. Aucun document n'est autorisé. La correction de la langue et le soin de la présentation sont pris en compte dans les deux parties.",
    basedOn: BASED_ON,
    sections: [
      {
        title: "Partie 1 · Résumé",
        points: 10,
        rows: 16,
        statement: String.raw`**Texte rédigé pour l'entraînement** (698 mots). Il n'est extrait d'aucune publication.

### Le temps gagné, le temps perdu

**[1]** Jamais nous n'avons disposé d'autant d'outils pour gagner du temps. Un message traverse la planète en une seconde, un billet de train s'achète depuis un canapé, une démarche administrative qui exigeait autrefois une matinée d'attente se règle en quelques clics. Les machines lavent, calculent, classent et se souviennent à notre place. Un trajet que l'on préparait avec une carte et un horaire se calcule désormais tout seul. En bonne logique, nous devrions donc vivre dans l'abondance des heures libres. Pourtant, la plainte la plus répandue de notre époque tient en une phrase que chacun prononce plusieurs fois par semaine : « Je n'ai pas le temps. »

**[2]** Ce paradoxe n'a rien de mystérieux. Chaque minute libérée par la technique est aussitôt réinvestie. Puisque écrire ne coûte plus rien, nous écrivons davantage : la lettre hebdomadaire a cédé la place à des dizaines de messages quotidiens, qui appellent chacun une réponse. Puisque tout est accessible, tout devient possible, donc tout devient à faire. L'outil ne supprime pas la tâche, il en multiplie le nombre. Nous ne travaillons pas moins qu'avant devant nos écrans ; nous faisons plus de choses dans le même temps, et nous en sortons avec le sentiment d'en avoir fait trop peu.

**[3]** À cette accumulation s'ajoute un mal plus discret : la fragmentation. Nos journées ne sont plus découpées en heures, mais en instants. Une notification interrompt une lecture, un appel suspend une conversation, une alerte nous arrache à un travail qui demandait de la concentration. Or reprendre le fil d'une pensée exige un effort, et cet effort se paie. Celui qui passe d'une sollicitation à l'autre a l'impression d'être très occupé, alors qu'il n'a rien mené à son terme. Le temps n'a pas disparu : il a été émietté, et un temps en miettes ne permet ni de comprendre un texte difficile, ni d'écouter vraiment quelqu'un.

**[4]** Il serait trop simple d'accuser les seules machines. Si les écrans captent notre attention, c'est d'abord parce que des entreprises ont intérêt à la retenir : plus nous restons devant une application, plus elle rapporte à ceux qui l'ont conçue. Mais c'est aussi parce que nous y consentons. L'attente, le silence et l'ennui nous sont devenus pénibles, et le téléphone offre un remède immédiat à ces moments vides. Dans une file d'attente, dans un train, à un arrêt de bus, nous sortons l'appareil avant même d'avoir éprouvé le moindre désœuvrement. Nous avons pris l'habitude de remplir chaque intervalle, comme si une minute sans occupation était une minute volée.

**[5]** Certes, il ne s'agit pas de regretter un passé idéalisé. Personne ne souhaite revenir aux lessives à la main, aux semaines d'attente pour une réponse ou aux déplacements inutiles. Nul n'a envie non plus de renoncer à joindre en un instant un proche hospitalisé à l'autre bout du pays. Les outils numériques rendent des services réels : ils rapprochent les familles éloignées, permettent à des adultes de reprendre des études à distance, donnent accès au savoir à ceux qui vivent loin des bibliothèques. Le problème ne vient donc pas de la vitesse elle-même, mais de la place que nous lui laissons prendre. Une technique qui devait nous servir finit par dicter le rythme de nos journées dès lors que nous cessons de choisir.

**[6]** Reprendre la main suppose donc moins de renoncer que de décider. Décider qu'un repas se prend sans écran, qu'un travail important mérite une heure sans interruption, qu'un message peut attendre le lendemain sans que personne en souffre. Décider aussi de protéger des moments qui ne servent à rien : marcher sans but, regarder par la fenêtre, laisser une idée mûrir. Ces heures apparemment improductives sont celles où l'on réfléchit, où l'on se souvient, où l'on forme des projets. Le temps ne se gagne pas comme une somme d'argent que l'on mettrait de côté : il se vit ou il s'échappe. La vraie richesse n'est pas d'aller plus vite, mais de savoir à quoi l'on veut consacrer ses heures.

---

**Consigne.** Vous résumerez ce texte en **175 mots**. Une tolérance de plus ou moins 10 % est admise : votre résumé comptera donc entre **158 et 193 mots**. Vous indiquerez à la fin de votre résumé le nombre de mots utilisés.

Rappel : un résumé suit l'ordre du texte, conserve son système d'énonciation et reformule ses idées sans les commenter.`,
        solution: String.raw`### 1. Fiche d'identité du texte

- **Thème** : notre rapport au temps à l'ère du numérique.
- **Thèse** : les outils numériques ne nous ont pas donné plus de temps libre ; pour retrouver la maîtrise de notre temps, il faut faire des choix et non rejeter la technique.
- **Énonciation** : le texte est écrit à la première personne du pluriel (« nous »). Le résumé garde ce « nous ».
- **Ton** : didactique, sans polémique ; une concession au paragraphe 5.

### 2. Plan du texte

| Paragraphe | Lien logique | Idée |
|---|---|---|
| 1 | Constat et paradoxe | Nous disposons d'outils qui font gagner du temps ; **pourtant**, nous nous plaignons d'en manquer. |
| 2 | Première explication | Le temps économisé est aussitôt réemployé : l'outil multiplie les tâches. |
| 3 | **De plus** | Nos journées sont fragmentées par les interruptions ; un temps dispersé ne permet plus la concentration. |
| 4 | Recherche des responsabilités | Les entreprises captent notre attention, **mais** nous y consentons, par refus de l'ennui. |
| 5 | **Certes** (concession) | Le numérique rend de vrais services ; le problème est la place que nous laissons à la vitesse. |
| 6 | **Donc** (conclusion) | Il faut décider : fixer des limites, protéger des moments libres ; l'essentiel est de savoir à quoi consacrer son temps. |

Le texte compte six paragraphes de longueur voisine : chacun reçoit donc environ 30 mots dans le résumé.

### 3. Résumé modèle

> D'innombrables outils sont désormais censés nous faire gagner du temps. Nous devrions donc jouir de longs loisirs ; or chacun se plaint de manquer de temps.
>
> Cette contradiction s'explique aisément. Les minutes économisées sont immédiatement réemployées : comme communiquer est devenu facile, échanges et tâches se multiplient. Nous accomplissons davantage, sans jamais nous sentir quittes.
>
> En outre, nos journées sont morcelées. Les interruptions incessantes brisent la concentration et donnent l'illusion de l'activité, alors que rien n'est achevé. Un temps ainsi dispersé interdit la réflexion comme l'écoute.
>
> Les machines ne sont pas seules responsables. Des entreprises tirent profit de notre attention, mais nous sommes complices : ne supportant plus l'ennui, nous comblons le moindre moment creux.
>
> N'idéalisons pourtant pas le passé : le numérique rend d'authentiques services. Le danger tient moins à la rapidité qu'à notre passivité devant elle.
>
> À nous donc de choisir : fixer des moments sans écran, différer certaines réponses, préserver des heures libres, propices à la pensée. Le temps ne s'épargne pas ; l'essentiel est de savoir à quoi l'employer.

**180 mots** (fourchette autorisée : 158 à 193). Décompte selon la règle générale : l'espace, l'apostrophe et le trait d'union séparent les mots.

### 4. Ce qui a été fait

- **Exemples supprimés** : le billet de train, la lettre hebdomadaire, la file d'attente, les lessives à la main, le repas sans écran sont remplacés par des formulations générales.
- **Concession conservée** (paragraphe 5) : c'est une étape du raisonnement.
- **Reformulation** : « émietté » devient « morcelées », « dispersé » ; « nous y consentons » devient « nous sommes complices » ; « reprendre la main » devient « à nous de choisir ».
- **Mots repris sans dommage** : « temps », « attention », « concentration », « numérique », qui n'ont pas d'équivalent simple.

### 5. Erreurs à éviter

- Écrire « l'auteur constate que… » ou « ce texte montre… ».
- Faire de l'auteur un adversaire du numérique : le paragraphe 5 dit le contraire.
- Oublier le paragraphe 4 (la part de responsabilité de chacun), qui prépare la conclusion.
- Consacrer la moitié du résumé aux deux premiers paragraphes.

### 6. Grille de notation (10 points)

| Critère | Points |
|---|---|
| Respect du nombre de mots et indication exacte du total | 1 |
| Compréhension et fidélité : les six idées sont présentes, aucun contresens, aucun ajout | 4 |
| Ordre du texte, proportions, enchaînement logique des idées | 2 |
| Reformulation personnelle et respect de l'énonciation (« nous », pas de « l'auteur ») | 1,5 |
| Correction de la langue : syntaxe, orthographe, ponctuation | 1,5 |

Pénalités indicatives : un point en moins par tranche de dix mots hors de la fourchette ; nombre de mots absent ou inexact sanctionné ; résumé fait d'un montage de phrases recopiées noté en dessous de la moyenne.`,
      },
      {
        title: "Partie 2 · Essai",
        points: 10,
        rows: 20,
        statement: String.raw`**Sujet.** *Faut-il toujours chercher à gagner du temps ?*

Vous répondrez à cette question dans un développement argumenté et organisé d'une quarantaine de lignes au moins. Vous vous appuierez sur le texte de la première partie, sur vos lectures et sur vos connaissances personnelles.`,
        solution: String.raw`### 1. Analyse de la question

- **« gagner du temps »** : faire plus vite, réduire la durée d'une tâche pour en libérer une autre. L'expression traite le temps comme un bien que l'on économise.
- **« chercher à »** : il s'agit d'une attitude, d'un but que l'on se donne.
- **« toujours »** : mot décisif. La question ne demande pas si gagner du temps est utile (c'est évident), mais si cela doit être une règle sans exception.
- **« Faut-il »** : la question porte sur ce qui est souhaitable.

**Reformulation** : la recherche de la rapidité doit-elle guider toutes nos activités, ou certaines exigent-elles au contraire que l'on prenne son temps ?

**Écueil** : répéter le texte. Il fournit des arguments (le temps réinvesti, la fragmentation), mais la question est plus large que le numérique : elle concerne le travail, l'apprentissage, les relations.

### 2. Plan détaillé

**I. Chercher à gagner du temps est légitime et souvent nécessaire**

1. *Notre temps est limité.* Une journée n'a que vingt-quatre heures : réduire les tâches répétitives permet d'en consacrer davantage à ce qui compte. Exemple : les appareils ménagers ont libéré des heures autrefois absorbées par la lessive ou la vaisselle ; le texte le rappelle (« Personne ne souhaite revenir aux lessives à la main »).
2. *Dans certaines situations, la rapidité est vitale.* Exemple : les secours, la médecine d'urgence, où chaque minute compte.
3. *Gagner du temps élargit les possibles.* Exemple : la formation à distance permet à un adulte qui travaille d'étudier sans perdre des heures en trajets.

**II. Mais vouloir toujours aller plus vite se retourne contre nous**

1. *Le temps gagné n'est pas conservé.* Il est aussitôt occupé par de nouvelles tâches : c'est l'argument central du texte. On court sans jamais arriver.
2. *Certaines activités ne supportent pas la hâte.* Apprendre, mûrir une décision, construire une relation de confiance demandent de la durée. Exemple : la fable de La Fontaine « Le Lièvre et la Tortue » (paragraphe rédigé ci-dessous).
3. *La vitesse imposée déshumanise.* Exemple : dans *Les Temps modernes*, Charlie Chaplin montre un ouvrier soumis à la cadence de la chaîne, qui finit par perdre la raison.

**III. La vraie question est de savoir pour quoi l'on gagne du temps**

1. *Distinguer les tâches que l'on peut abréger et les moments qu'il faut laisser durer.* Gagner du temps sur une démarche administrative a un sens ; « gagner du temps » sur un repas de famille ou une lecture n'en a pas.
2. *Le temps ne manque pas, il est mal employé.* C'est l'idée que développe le philosophe romain Sénèque dans *De la brièveté de la vie* : la vie n'est pas trop courte, c'est nous qui en perdons une grande part.
3. *Accepter des moments sans but.* Le texte les défend : ce sont eux qui permettent la réflexion et les projets.

**Réponse** : il est raisonnable de gagner du temps sur ce qui nous pèse, à condition de savoir à quoi l'on destine le temps libéré. En faire un objectif permanent revient à ne jamais en profiter.

### 3. Introduction proposée

> Nos sociétés ont fait de la rapidité une qualité : on vante le train le plus rapide, la livraison la plus prompte, la réponse la plus immédiate. Pourtant, chacun éprouve le sentiment d'être toujours pressé. On peut donc se demander s'il faut toujours chercher à gagner du temps, c'est-à-dire si la recherche de la vitesse doit guider l'ensemble de nos activités. Nous verrons que ce souci est légitime, puis qu'il se retourne contre nous lorsqu'il devient systématique, avant de montrer que tout dépend de ce que l'on fait du temps ainsi libéré.

### 4. Un paragraphe entièrement rédigé (II, 2)

> En outre, certaines activités perdent toute leur valeur lorsqu'on cherche à les abréger. En effet, apprendre, réfléchir ou nouer une relation de confiance ne sont pas des tâches que l'on exécute, mais des processus qui demandent de la durée : on ne comprend pas un raisonnement en le survolant, et l'on ne devient pas l'ami de quelqu'un en dix minutes. Vouloir aller vite revient alors à manquer le but. C'est la leçon de la fable de La Fontaine « Le Lièvre et la Tortue ». Le lièvre, sûr de sa rapidité, se disperse et s'amuse en chemin ; la tortue, lente mais régulière, arrive la première. La morale est donnée dès le premier vers : « Rien ne sert de courir ; il faut partir à point. » Le fabuliste ne condamne pas la vitesse elle-même, mais l'illusion qu'elle dispense de la constance. Un adulte qui prépare un examen le vérifie chaque semaine : trois heures de révision la veille de l'épreuve ne valent pas une demi-heure de travail régulier. Dans ces domaines, chercher à gagner du temps conduit donc paradoxalement à en perdre.

Les quatre temps du paragraphe sont visibles : idée, explication (« En effet »), exemple commenté (la fable, puis l'expérience), bilan (« donc »).

### 5. Conclusion proposée

> Chercher à gagner du temps est donc utile lorsqu'il s'agit d'alléger des tâches pénibles ou de répondre à une urgence. Mais cette recherche devient absurde quand elle s'applique à tout : elle remplit nos journées au lieu de les libérer et abîme ce qui exige de la lenteur. Il ne faut donc pas toujours chercher à gagner du temps ; il faut d'abord savoir ce que l'on veut en faire.

### 6. Critères de notation (10 points)

| Critère | Points |
|---|---|
| Prise en compte de la question : le mot « toujours » est discuté, pas de hors-sujet | 2 |
| Richesse de la réflexion : arguments variés, appui sur le texte et sur des connaissances personnelles, exemples précis et commentés | 3 |
| Organisation : introduction, plan visible, paragraphes, transitions, conclusion qui répond | 2,5 |
| Correction de l'expression : syntaxe, orthographe, vocabulaire, registre | 2 |
| Présentation : alinéas, lisibilité, soin | 0,5 |

Une copie qui se contente de reprendre les idées du texte ne dépasse pas la moyenne. Une copie nuancée, appuyée sur deux ou trois exemples personnels bien exploités, atteint 8 points et plus.`,
      },
    ],
  },

  {
    id: "francais-blanc-2",
    subject: "francais",
    title: "Français · sujet blanc n° 2",
    subtitle: "Dissertation d'ordre général : le progrès scientifique et technique",
    duration: 180,
    calculator: "Non autorisée",
    intro:
      "Le sujet comporte une seule partie, notée sur 20 points. Temps conseillé : environ 1 h 10 de travail au brouillon (analyse du sujet, recherche d'idées, plan détaillé, introduction et conclusion), 1 h 35 de rédaction au propre, 15 minutes de relecture. Aucun document n'est autorisé. La correction de la langue et le soin de la présentation sont pris en compte.",
    basedOn: BASED_ON,
    sections: [
      {
        title: "Dissertation",
        points: 20,
        rows: 20,
        statement: String.raw`**Sujet.** *Le progrès scientifique et technique est-il toujours un progrès pour l'humanité ?*

Vous traiterez ce sujet dans un développement composé, argumenté et illustré d'exemples précis, tirés de vos lectures, de vos connaissances et de l'actualité.

Votre devoir comportera une introduction, un développement en deux ou trois parties et une conclusion.`,
        solution: String.raw`### 1. Analyse du sujet

| Terme | Analyse |
|---|---|
| **progrès scientifique et technique** | L'accroissement des connaissances (science) et des moyens d'agir sur le monde (technique) : médecine, machines, énergie, communication, numérique. |
| **un progrès pour l'humanité** | Le mot « progrès » est employé une seconde fois, dans un autre sens : une amélioration de la vie des hommes. Amélioration matérielle (santé, confort), mais aussi morale et sociale (liberté, justice, bonheur). |
| **l'humanité** | Tous les hommes, et pas seulement quelques-uns ; les générations futures également. |
| **toujours** | Dans tous les cas, nécessairement. Le sujet admet que le progrès scientifique est souvent bénéfique et demande s'il l'est par nature. |

**Le cœur du sujet** est le double emploi du mot « progrès ». Savoir plus et pouvoir plus, est-ce automatiquement vivre mieux ?

**Délimitation** : il ne s'agit ni de faire l'histoire des sciences, ni de dresser un catalogue d'inventions, ni de condamner la technique. Il s'agit d'examiner le lien entre deux formes de progrès.

### 2. Problématique

- Réponse évidente : oui. Nous vivons plus longtemps et moins durement que nos ancêtres.
- Objection : les mêmes connaissances ont permis des destructions sans précédent et des dégâts que personne n'avait voulus.

**Problématique** : *L'accroissement de nos connaissances et de notre puissance suffit-il à améliorer la condition humaine, ou ne devient-il un véritable progrès qu'à certaines conditions ?*

### 3. Plan détaillé (plan dialectique)

**I. Le progrès scientifique et technique a amélioré de façon indiscutable la condition humaine**

1. **Il a fait reculer la maladie et la mort.**
   La médecine a vaincu des maux devant lesquels on était impuissant. *Exemples* : Pasteur met au point le vaccin contre la rage en 1885 ; la pénicilline, découverte par Fleming en 1928, ouvre l'ère des antibiotiques. Des maladies autrefois mortelles se soignent en quelques jours.
2. **Il a allégé la peine des hommes.**
   Les machines accomplissent des tâches épuisantes ; l'eau courante, l'électricité et les appareils ménagers ont libéré des heures de travail domestique. *Exemple* : il suffit de comparer la vie des mineurs décrite par Zola dans *Germinal* avec les conditions de travail actuelles pour mesurer le chemin parcouru, auquel la mécanisation a contribué autant que le droit.
3. **Il a élargi l'accès au savoir.**
   *Exemples* : l'imprimerie, mise au point par Gutenberg au quinzième siècle, a permis de diffuser les livres bien au-delà du cercle des lettrés ; aujourd'hui, un adulte peut suivre une formation à distance depuis son domicile.

*Transition.* La science et la technique ont donc rendu la vie plus longue, moins pénible et plus instruite. Peut-on pour autant affirmer qu'elles servent toujours l'humanité ? Ce serait oublier que la puissance qu'elles donnent ne choisit pas elle-même son usage.

**II. Pourtant, il n'est pas par lui-même un progrès humain**

1. **Les mêmes connaissances soignent et détruisent.**
   *Exemple* : les travaux sur la radioactivité, pour lesquels Marie Curie a reçu deux prix Nobel, ont permis de soigner des cancers ; la physique de l'atome a aussi conduit à la bombe lancée sur Hiroshima en 1945. La découverte est la même ; l'usage est opposé.
2. **Il produit des effets que personne n'a voulus.**
   L'industrie et les transports ont apporté le confort, mais aussi la pollution et le dérèglement du climat, au point que les États ont dû s'engager à le limiter par l'accord de Paris en 2015. *Autre exemple* : l'accident nucléaire de Tchernobyl, en 1986, a montré qu'une technique mal maîtrisée peut rendre une région inhabitable.
3. **Le progrès des techniques n'est pas le progrès des mœurs.**
   Dès 1750, Rousseau soutient dans son *Discours sur les sciences et les arts* que le développement des savoirs n'a pas rendu les hommes meilleurs. *Exemple littéraire* : dans *Le Meilleur des mondes* (1932), Aldous Huxley imagine une société où la science assure à tous le confort et la santé, mais au prix de la liberté ; les individus y sont fabriqués et conditionnés pour ne rien désirer d'autre que leur sort.

*Transition.* Le progrès scientifique n'est donc ni bon ni mauvais en lui-même : il accroît notre pouvoir, pour le meilleur comme pour le pire. Dès lors, la question n'est plus de savoir s'il faut l'approuver ou le craindre, mais à quelles conditions il sert réellement l'humanité.

**III. Il ne devient un progrès pour l'humanité que s'il est orienté et maîtrisé**

1. **Il suppose une réflexion morale.**
   Rabelais l'écrivait déjà au seizième siècle dans *Pantagruel* : « Science sans conscience n'est que ruine de l'âme. » *Exemple* : dans *Frankenstein* (1818), Mary Shelley montre un savant qui réussit à créer un être vivant puis l'abandonne ; le malheur ne vient pas de la découverte, mais du refus d'en assumer les conséquences.
2. **Il suppose des règles décidées en commun.**
   Ce n'est pas aux seuls chercheurs ni aux seules entreprises de fixer les limites. *Exemples* : en France, des lois de bioéthique encadrent depuis 1994 les recherches et les pratiques qui touchent au corps humain ; le principe de précaution figure dans la Charte de l'environnement de 2005.
3. **Il suppose d'être partagé.**
   Un traitement réservé à quelques-uns n'est pas un progrès pour « l'humanité ». Le progrès scientifique ne mérite ce nom que s'il profite au plus grand nombre et ne sacrifie pas les générations futures, ce qui exige aussi des citoyens assez instruits pour en débattre.

### 4. Introduction rédigée

> En un peu plus d'un siècle, l'humanité a appris à voler, à greffer un cœur, à communiquer instantanément d'un continent à l'autre. Dans le même temps, elle a inventé des armes capables de la détruire et commencé à dérégler le climat de sa propre planète. Ce double constat invite à s'interroger : le progrès scientifique et technique, c'est-à-dire l'accroissement de nos connaissances et de nos moyens d'agir sur le monde, est-il toujours un progrès pour l'humanité, autrement dit une amélioration réelle de la vie des hommes ? Le sujet emploie deux fois le même mot, comme si savoir davantage revenait nécessairement à vivre mieux. Or rien n'est moins sûr. On peut donc se demander si l'augmentation de notre puissance suffit à améliorer la condition humaine, ou si elle ne devient un véritable progrès qu'à certaines conditions. Nous verrons d'abord que la science et la technique ont incontestablement amélioré l'existence des hommes, puis qu'elles ne constituent pas par elles-mêmes un progrès humain, avant de montrer qu'elles ne le deviennent que si elles sont orientées et maîtrisées.

### 5. Conclusion rédigée

> Le progrès scientifique et technique a donc rendu notre vie plus longue, moins pénible et plus riche en savoirs : il serait injuste de le nier. Mais il se borne à accroître notre pouvoir, et ce pouvoir sert indifféremment à guérir ou à détruire, à libérer ou à asservir. Il n'est donc pas toujours un progrès pour l'humanité ; il le devient lorsque la réflexion morale, la loi et le souci du bien commun en règlent l'usage. La responsabilité n'incombe pas à la science, mais aux hommes qui décident de ce qu'ils en font. À l'heure où des machines apprennent à écrire et à décider, cette exigence de maîtrise collective est plus actuelle que jamais.

### 6. Autres pistes recevables

- Un plan en deux parties (I. Des bienfaits incontestables ; II. Des bienfaits conditionnels) est accepté s'il est solide.
- Autres exemples possibles : *Les Temps modernes* de Chaplin (la machine qui asservit l'ouvrier) ; Descartes, qui espère dans le *Discours de la méthode* que la science rendra les hommes « comme maîtres et possesseurs de la nature » ; Hans Jonas, *Le Principe responsabilité*, sur nos devoirs envers les générations futures ; les usages actuels du numérique.
- Un exemple tiré de l'expérience professionnelle (automatisation d'un poste, outil informatique imposé) est bienvenu s'il est analysé avec recul.

### 7. Critères de notation (20 points)

| Critère | Points |
|---|---|
| Compréhension du sujet et problématique : les deux sens de « progrès » sont distingués, « toujours » est discuté | 4 |
| Richesse et pertinence de l'argumentation : idées variées, nuancées, justifiées | 5 |
| Exemples : précis, exacts, commentés | 3 |
| Organisation : introduction en trois temps, plan équilibré, paragraphes, transitions, conclusion | 4 |
| Correction de l'expression : syntaxe, orthographe, ponctuation, registre | 3 |
| Présentation : alinéas, lignes sautées entre les parties, lisibilité | 1 |

**Ce qui est pénalisé** : le catalogue d'inventions sans problématique ; le devoir entièrement favorable ou entièrement hostile au progrès ; les exemples inventés ou approximatifs ; l'absence de conclusion.

**Repères de niveau** : un devoir qui présente « des avantages et des inconvénients » avec quelques exemples obtient autour de 10. Un devoir qui distingue clairement les deux sens de « progrès » et construit une troisième partie sur les conditions atteint 14 et plus.`,
      },
    ],
  },

  {
    id: "francais-blanc-3",
    subject: "francais",
    title: "Français · sujet blanc n° 3",
    subtitle: "Résumé, vocabulaire et discussion : s'informer à l'heure de l'abondance",
    duration: 180,
    calculator: "Non autorisée",
    intro:
      "Le sujet comporte un texte et trois parties : résumé (8 points), vocabulaire (2 points), discussion (10 points). Lis le texte en entier avant de commencer. Temps conseillé : 1 h 10 pour le résumé, 15 minutes pour le vocabulaire, 1 h 20 pour la discussion, 15 minutes de relecture. Aucun document n'est autorisé. La correction de la langue est prise en compte dans les trois parties.",
    basedOn: BASED_ON,
    sections: [
      {
        title: "Partie 1 · Résumé",
        points: 8,
        rows: 16,
        statement: String.raw`**Texte rédigé pour l'entraînement** (665 mots). Il n'est extrait d'aucune publication.

### Tout savoir, ne rien comprendre ?

**[1]** Il y a un demi-siècle, s'informer demandait un geste : acheter un journal, allumer le poste à l'heure du bulletin, attendre l'édition du soir. L'information était rare, elle avait un horaire et un prix. Aujourd'hui, elle nous parvient sans que nous l'ayons demandée, à toute heure, sur un appareil que nous gardons dans la poche. Nous n'allons plus vers les nouvelles : ce sont elles qui viennent à nous. On pourrait croire que cette abondance a fait de nous les citoyens les mieux informés de l'histoire. Rien n'est moins sûr.

**[2]** Car recevoir n'est pas comprendre. Le flux continu place sur le même plan le fait majeur et l'anecdote, la guerre lointaine et la dispute entre deux célébrités. Chaque titre chasse le précédent avant que nous ayons eu le temps de nous demander ce qu'il signifiait. Au bout d'une journée, nous avons vu passer cent nouvelles et nous serions bien en peine d'en expliquer une seule. Nous connaissons le nom d'un pays en crise sans pouvoir le situer sur une carte, le montant d'un budget sans savoir ce qu'il finance. L'esprit ressemble alors à un grenier où l'on entasse sans jamais ranger : tout y est, mais on ne retrouve rien.

**[3]** Cette course favorise en outre ce qui frappe plutôt que ce qui éclaire. Pour être lu, un message doit d'abord être remarqué, et l'on remarque plus facilement ce qui indigne, effraie ou amuse. Une rumeur spectaculaire circule plus vite que le démenti qui la corrige, toujours plus terne qu'elle. Celui qui publie le premier est récompensé, même s'il se trompe ; celui qui vérifie arrive trop tard. La vitesse, qui était une qualité du journalisme, devient ainsi un piège lorsqu'elle dispense de recouper les sources.

**[4]** Il faut ajouter que nous ne voyons pas tous la même actualité. Les plateformes nous proposent en priorité ce qui ressemble à ce que nous avons déjà regardé. Peu à peu, chacun s'installe dans un paysage qui lui donne raison. Nous croyons regarder le monde par une fenêtre, et nous nous regardons dans un miroir. Le désaccord, qui oblige à préciser sa pensée, se fait plus rare, ou bien il tourne à l'affrontement entre des camps qui ne partagent plus les mêmes faits. Or un débat démocratique suppose au moins que l'on s'entende sur ce qui s'est produit avant de discuter de ce qu'il faut en penser.

**[5]** Faut-il pour autant regretter le temps où quelques journaux et deux ou trois chaînes décidaient seuls de ce qui méritait d'être su ? Certainement pas. La multiplication des sources a donné la parole à des témoins que l'on n'entendait jamais ; elle permet de comparer les versions, de remonter au document d'origine, de contrôler ceux qui informent. Un lecteur curieux peut lire le texte d'une loi, écouter un discours en entier, consulter les chiffres d'un organisme public, au lieu de se fier à ce qu'on lui en rapporte. Jamais il n'a été aussi facile de vérifier une affirmation, pour peu qu'on le veuille. L'outil qui répand l'erreur est aussi celui qui permet de la réfuter.

**[6]** Tout dépend donc de l'usage. S'informer redevient un geste volontaire dès que l'on accepte quelques règles simples : se demander qui parle et d'où il tient ce qu'il affirme, distinguer le fait du commentaire, lire l'article et non le seul titre, consulter de temps à autre un média dont on ne partage pas les opinions. Cela suppose aussi de renoncer à tout suivre. Mieux vaut comprendre trois sujets en profondeur que survoler trente. Être informé ne consiste pas à avoir tout vu, mais à pouvoir expliquer ce que l'on sait et dire pourquoi l'on y croit. Cette exigence prend du temps ; elle est pourtant le prix d'une opinion qui soit vraiment la nôtre.

---

**Consigne.** Vous résumerez ce texte en **160 mots**. Une tolérance de plus ou moins 10 % est admise : votre résumé comptera donc entre **144 et 176 mots**. Vous indiquerez à la fin de votre résumé le nombre de mots utilisés.`,
        solution: String.raw`### 1. Fiche d'identité du texte

- **Thème** : l'information à l'heure de l'abondance numérique.
- **Thèse** : recevoir beaucoup d'informations ne suffit pas à être informé ; s'informer exige une démarche volontaire et critique.
- **Énonciation** : « nous » dominant, quelques « on » de portée générale. Le résumé garde ce système.
- **Démarche** : constat, trois critiques reliées par « car », « en outre », « il faut ajouter », puis une concession (paragraphe 5) et une conclusion pratique.

### 2. Plan du texte

| Paragraphe | Lien logique | Idée |
|---|---|---|
| 1 | Constat | L'information, autrefois rare et recherchée, nous parvient désormais en continu. **Mais** sommes-nous mieux informés ? |
| 2 | **Car** | Recevoir n'est pas comprendre : le flux met tout au même niveau et ne laisse pas le temps de réfléchir. |
| 3 | **En outre** | La course à l'attention favorise l'émotion et la vitesse au détriment de la vérification. |
| 4 | **De plus** | Chacun reçoit ce qui confirme ses opinions ; le débat perd son socle de faits communs. |
| 5 | **Cependant** (concession) | L'ancien système n'était pas meilleur : la diversité des sources permet de comparer et de vérifier. |
| 6 | **Donc** | Tout dépend de l'usage : appliquer quelques règles, accepter de ne pas tout suivre ; c'est la condition d'une opinion personnelle. |

### 3. Résumé modèle

> Autrefois, s'informer exigeait une démarche ; désormais, les nouvelles nous atteignent en permanence. Cette profusion ne garantit pourtant pas que nous soyons mieux informés.
>
> En effet, recevoir n'est pas comprendre. Le flot ininterrompu mêle l'essentiel et le futile, et chaque nouvelle efface la précédente avant toute réflexion. Nous accumulons sans rien retenir.
>
> De plus, cette précipitation privilégie l'émotion sur l'explication. Le sensationnel se propage mieux que sa rectification, et la rapidité dispense de vérifier.
>
> Par ailleurs, les plateformes nous montrent surtout ce qui conforte nos goûts. Chacun s'enferme dans ses certitudes, et le débat, privé de faits communs, dégénère en affrontement.
>
> Ne regrettons cependant pas l'époque où quelques médias sélectionnaient seuls l'actualité. La diversité des sources permet de comparer et de vérifier.
>
> Tout repose donc sur notre pratique : identifier les sources, séparer faits et opinions, lire entièrement, fréquenter des avis contraires. Mieux vaut approfondir peu de sujets que tout effleurer. S'informer vraiment exige du temps, mais fonde une opinion personnelle.

**168 mots** (fourchette autorisée : 144 à 176). Décompte selon la règle générale : l'espace, l'apostrophe et le trait d'union séparent les mots.

### 4. Commentaire

- **Images supprimées ou traduites** : le grenier devient « nous accumulons sans rien retenir » ; la fenêtre et le miroir deviennent « chacun s'enferme dans ses certitudes ».
- **Question rhétorique transformée** : « Faut-il pour autant regretter… ? Certainement pas. » devient une phrase à l'impératif, « Ne regrettons cependant pas… ».
- **Énumérations condensées** : « ce qui indigne, effraie ou amuse » devient « l'émotion » ; les quatre règles du dernier paragraphe sont gardées sous une forme brève, car elles constituent la conclusion pratique du texte.

### 5. Grille de notation (8 points)

| Critère | Points |
|---|---|
| Respect du nombre de mots et indication exacte du total | 1 |
| Compréhension et fidélité : toutes les étapes sont présentes, sans contresens ni ajout | 3 |
| Ordre, proportions, liens logiques | 1,5 |
| Reformulation personnelle et respect de l'énonciation | 1,5 |
| Correction de la langue | 1 |

Contresens à éviter : présenter le texte comme une condamnation d'Internet (le paragraphe 5 l'exclut) ou comme un éloge de l'ancienne presse.`,
      },
      {
        title: "Partie 2 · Vocabulaire",
        points: 2,
        rows: 14,
        statement: String.raw`Expliquez le sens des deux expressions suivantes **dans le contexte du texte**. Chaque réponse sera rédigée en quelques lignes.

1. « ce qui frappe plutôt que ce qui éclaire » (paragraphe 3) *(1 point)*
2. « Nous croyons regarder le monde par une fenêtre, et nous nous regardons dans un miroir. » (paragraphe 4) *(1 point)*`,
        solution: String.raw`**1. « ce qui frappe plutôt que ce qui éclaire »** *(1 point)*

Les deux verbes sont employés au sens figuré et forment une antithèse. « Frapper », c'est ici produire un choc, une émotion vive : l'indignation, la peur, le rire. « Éclairer », c'est apporter de la lumière, donc faire comprendre. L'auteur veut dire que, dans la compétition pour être remarquées, les informations spectaculaires l'emportent sur celles qui expliquent. Il oppose ainsi deux effets de l'information, l'émotion et la compréhension, et regrette que la première soit avantagée.

*Attendu* : le sens figuré des deux verbes (0,5) ; l'opposition entre émotion et compréhension, reliée à l'idée du paragraphe (0,5).

**2. « Nous croyons regarder le monde par une fenêtre, et nous nous regardons dans un miroir. »** *(1 point)*

La phrase repose sur deux métaphores opposées. La fenêtre ouvre sur l'extérieur : elle représente une information qui nous ferait découvrir la réalité dans sa diversité, y compris ce qui nous dérange. Le miroir ne renvoie que notre propre image. L'auteur veut dire que les plateformes, en sélectionnant ce qui ressemble à ce que nous avons déjà consulté, nous présentent surtout nos propres goûts et nos propres opinions. Nous pensons nous informer sur le monde, alors que nous sommes confortés dans ce que nous pensions déjà. Le verbe « croyons » souligne qu'il s'agit d'une illusion.

*Attendu* : le sens des deux images (0,5) ; l'application au fonctionnement des plateformes et l'idée d'illusion (0,5).

**Conseils de méthode**

- Ne te contente pas de donner la définition du dictionnaire : la consigne dit « dans le contexte ».
- Nomme le procédé si tu le reconnais (métaphore, antithèse), mais l'essentiel est d'expliquer l'idée.
- Rédige des phrases complètes et ne paraphrase pas en reprenant les mêmes mots.`,
      },
      {
        title: "Partie 3 · Discussion",
        points: 10,
        rows: 20,
        statement: String.raw`**Sujet.** *La multiplication des sources d'information fait-elle de nous des citoyens mieux éclairés ?*

Vous répondrez à cette question dans un développement argumenté et organisé, en vous appuyant sur le texte, sur vos lectures et sur vos connaissances personnelles.`,
        solution: String.raw`### 1. Analyse de la question

- **« la multiplication des sources d'information »** : journaux, radios, chaînes, sites, réseaux sociaux, particuliers qui publient eux-mêmes. Le mot porte sur la quantité et la diversité.
- **« citoyens »** : le terme n'est pas neutre. Il ne s'agit pas du consommateur ou du curieux, mais de celui qui participe à la vie publique : voter, débattre, se forger une opinion sur les affaires communes.
- **« mieux éclairés »** : être éclairé, c'est comprendre et juger par soi-même. Ce n'est pas la même chose qu'être « plus informé ». « Mieux » suppose une comparaison avec l'époque où les sources étaient peu nombreuses.

**Reformulation** : avoir accès à des sources toujours plus nombreuses nous rend-il plus capables de comprendre le monde et de participer au débat public ?

**Enjeu** : la différence entre la quantité d'information reçue et la qualité du jugement.

### 2. Plan détaillé

**I. La diversité des sources est une condition d'un jugement libre**

1. *Sans pluralité, pas de choix.* Une information unique est une information que l'on ne peut pas contester. Exemple : dans *1984*, George Orwell imagine un État qui contrôle tout ce qui se publie et réécrit les archives pour que le passé donne toujours raison au pouvoir.
2. *La presse libre permet de contredire la version officielle.* Exemple : en 1898, Émile Zola publie « J'accuse… ! » dans le journal *L'Aurore* pour dénoncer la condamnation du capitaine Dreyfus ; l'article relance l'affaire. La loi de 1881 sur la liberté de la presse avait rendu cette publication possible.
3. *Chacun peut aujourd'hui vérifier.* Le texte le souligne : on peut comparer les versions et remonter au document d'origine.

**II. Mais l'abondance n'éclaire pas par elle-même**

1. *Trop d'informations empêche de hiérarchiser.* C'est l'image du grenier dans le texte : on accumule sans comprendre.
2. *On peut prendre des apparences pour la réalité.* Exemple : l'allégorie de la caverne de Platon (paragraphe rédigé ci-dessous).
3. *Les sources ne se valent pas.* Une rumeur et une enquête vérifiée se présentent sur le même écran, avec la même apparence. Multiplier les sources, c'est aussi multiplier les erreurs et les manipulations.

**III. Ce qui éclaire le citoyen, c'est la formation de son jugement**

1. *Apprendre à s'informer.* Identifier la source, distinguer le fait de l'opinion, croiser les versions : ces gestes s'enseignent. C'est l'une des missions de l'école, et Montaigne souhaitait déjà que l'on forme une tête bien faite plutôt qu'une tête bien pleine.
2. *Accepter la contradiction.* Lire ce qui ne nous donne pas raison est la seule manière de sortir du « miroir » décrit par le texte.
3. *Prendre le temps.* Un citoyen éclairé n'est pas celui qui a tout vu, mais celui qui a compris quelques questions essentielles.

**Réponse** : la multiplication des sources est une chance, parce qu'elle rend possible la comparaison et la vérification ; mais elle ne produit des citoyens mieux éclairés que si ceux-ci ont appris à choisir et à juger.

### 3. Introduction proposée

> Jamais les sources d'information n'ont été aussi nombreuses. Journaux, chaînes en continu, sites et réseaux sociaux nous proposent sans cesse des informations venues du monde entier. On peut dès lors se demander si cette multiplication des sources fait de nous des citoyens mieux éclairés, c'est-à-dire plus capables de comprendre les affaires communes et de juger par nous-mêmes. Nous verrons que la diversité des sources est une condition de la liberté de jugement, puis que l'abondance ne suffit pas à éclairer, avant de montrer que tout dépend de la formation de chacun.

### 4. Un paragraphe entièrement rédigé (II, 2)

> De plus, l'abondance des informations ne protège pas contre l'illusion : on peut voir beaucoup d'images sans approcher la réalité. En effet, ce que nous recevons sur nos écrans n'est jamais le monde lui-même, mais une sélection opérée par d'autres, selon des critères que nous ignorons le plus souvent. Si nous oublions cette médiation, nous prenons la représentation pour la chose. Platon a donné de cette situation une image célèbre dans l'allégorie de la caverne : des prisonniers, enchaînés depuis l'enfance face à une paroi, n'y voient défiler que des ombres et les tiennent pour la réalité, faute d'avoir jamais rien connu d'autre. Celui que l'on détache et que l'on conduit dehors est d'abord ébloui ; il lui faut du temps et des efforts pour s'habituer à la lumière. Le philosophe montre ainsi que l'on ne devient pas lucide en regardant davantage d'ombres, mais en apprenant à se retourner. De même, le lecteur qui fait défiler des centaines de titres n'en sait pas plus que celui qui n'en lit aucun, s'il ne s'interroge jamais sur leur origine. La quantité d'informations ne remplace donc pas l'effort de compréhension.

Idée (première phrase), explication (« En effet… »), exemple présenté puis interprété (Platon), application à la question (« De même… »), bilan (« donc »).

### 5. Conclusion proposée

> La multiplication des sources d'information est donc une condition nécessaire d'une opinion libre : là où une seule voix se fait entendre, il n'y a rien à comparer. Mais elle n'est pas une condition suffisante, car l'abondance peut noyer l'essentiel et enfermer chacun dans ses certitudes. Nous ne sommes des citoyens mieux éclairés que si nous avons appris à choisir nos sources, à les confronter et à prendre le temps de comprendre. L'information est offerte à tous ; le jugement, lui, reste à construire.

### 6. Critères de notation (10 points)

| Critère | Points |
|---|---|
| Prise en compte de la question : distinction entre « informé » et « éclairé », attention au mot « citoyens » | 2 |
| Richesse de la réflexion : arguments tirés du texte et de connaissances personnelles, exemples précis et commentés | 3 |
| Organisation : introduction, plan visible, paragraphes, transitions, conclusion | 2,5 |
| Correction de l'expression | 2 |
| Présentation | 0,5 |

Une copie qui répète les arguments du texte sans exemple personnel ne dépasse pas 5 sur 10. Une réponse nuancée, qui exploite deux ou trois références précises, atteint 8 et plus.`,
      },
    ],
  },
];
