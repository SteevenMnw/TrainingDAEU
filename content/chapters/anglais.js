// Anglais niveau 2 (DAEU B, Université d'Artois) : grammaire, thèmes du programme, méthode.
const BC = "https://learnenglish.britishcouncil.org/free-resources/";
const bc = (label, path) => ({ label, site: "learnenglish.britishcouncil.org", url: BC + path });
const IRREGULAR_200 = {
  label: "Liste de 200 verbes irréguliers avec audio",
  site: "anglaisfacile.com",
  url: "https://www.anglaisfacile.com/cgi2/myexam/voir2.php?id=36855",
};
const IRREGULAR_COMMON = {
  label: "Les verbes irréguliers les plus courants",
  site: "anglaisfacile.com",
  url: "https://www.anglaisfacile.com/cgi2/myexam/voir2.php?id=4560",
};
const ORLEANS = {
  label: "Examen final d'anglais du DAEU, Université d'Orléans, 2021",
  site: "univ-orleans.fr",
  url: "https://www.univ-orleans.fr/upload/public/2021-09/DAEU%20FINAL%20EXAM%202021%20.pdf",
};
const PARIS1 = {
  label: "Exemple de test d'anglais du DAEU, Université Paris 1",
  site: "formation-continue.pantheonsorbonne.fr",
  url: "https://formation-continue.pantheonsorbonne.fr/sites/default/files/2021-03/exemple_de_test_danglais_du_daeu.pdf",
};
const ARTOIS = {
  label: "Livret Programme du DAEU, Université d'Artois",
  site: "univ-artois.fr",
  url: "https://www.univ-artois.fr/sites/default/files/2026-07/programme_DAEU_juillet_2026_BD.pdf",
};

export default [
  // ───────────────────────────── 1
  {
    id: "present-tenses",
    part: "Grammaire",
    title: "Les temps du présent",
    summary: "Choisir entre present simple et present continuous, et construire correctement questions et négations.",
    minutes: 30,
    objectives: [
      "Former le present simple et le present continuous aux formes affirmative, négative et interrogative",
      "Choisir le bon temps selon la situation : habitude ou action en cours",
      "Placer correctement les adverbes de fréquence",
      "Reconnaître les verbes d'état, qui ne se mettent pas à la forme en -ing",
    ],
    lesson: String.raw`## Deux présents pour une seule forme française

En français, « je travaille » peut vouloir dire « je travaille en général » ou « je suis en train de travailler ». En anglais, tu dois choisir :

- **present simple** : *I work in a hospital.* (Je travaille dans un hôpital : c'est mon métier.)
- **present continuous** : *I am working on my English right now.* (Je travaille mon anglais en ce moment.)

C'est le premier réflexe à acquérir, à l'oral comme à l'écrit.

## Le present simple

### Formation

On utilise la base verbale. À la troisième personne du singulier (he, she, it), on ajoute **-s**. Pour la négation et la question, on a besoin de l'auxiliaire **do / does**.

| Forme | I / you / we / they | he / she / it |
|---|---|---|
| Affirmative | I work | she work**s** |
| Négative | I **don't** work | she **doesn't** work |
| Interrogative | **Do** you work? | **Does** she work? |
| Réponse courte | Yes, I do. / No, I don't. | Yes, she does. / No, she doesn't. |

Attention : après *does* ou *doesn't*, le verbe reste à la base verbale, sans -s. *Does she work?* et non *Does she works?*

### Orthographe de la troisième personne

- Cas général : + s (*plays, reads*).
- Après -s, -sh, -ch, -x, -o : + es (*watches, finishes, goes, does*).
- Consonne + y : le y devient -ies (*study, studies*). Mais *play, plays*.
- *have* devient *has*. *be* est à part : *I am, you are, he is*.

### Emplois

1. **Habitudes et routines** : *I get up at seven every day.* (Je me lève à sept heures tous les jours.)
2. **Vérités générales** : *Water boils at 100 degrees.* (L'eau bout à 100 degrés.)
3. **Situations permanentes** : *My parents live in Arras.* (Mes parents habitent à Arras.)
4. **Goûts et opinions** : *She likes jazz.* (Elle aime le jazz.)
5. **Horaires officiels** : *The train leaves at 8.15.* (Le train part à 8 h 15.)

### Les adverbes de fréquence

| Adverbe | Sens |
|---|---|
| always | toujours |
| usually | d'habitude |
| often | souvent |
| sometimes | parfois |
| rarely, hardly ever | rarement, presque jamais |
| never | jamais |

**Place** : avant le verbe, mais après *be*.

- *I **often** go to the cinema.* (Je vais souvent au cinéma.)
- *He **never** eats meat.* (Il ne mange jamais de viande.)
- *She **is always** late.* (Elle est toujours en retard.)

Les expressions longues se placent en fin de phrase : *I go swimming **twice a week**.* (Je vais nager deux fois par semaine.)

## Le present continuous

### Formation

**be** conjugué au présent + verbe en **-ing**.

| Forme | Exemple | Traduction |
|---|---|---|
| Affirmative | She **is reading**. | Elle est en train de lire. |
| Négative | She **isn't reading**. | Elle n'est pas en train de lire. |
| Interrogative | **Is** she **reading**? | Est-ce qu'elle lit ? |
| Réponse courte | Yes, she is. / No, she isn't. | |

Orthographe du -ing : *make, making* (le e final tombe) ; *run, running* et *sit, sitting* (on double la consonne après une voyelle courte) ; *study, studying*.

### Emplois

1. **Action en cours au moment où l'on parle** : *Be quiet, the baby is sleeping.* (Silence, le bébé dort.)
2. **Situation temporaire** : *I'm staying with a friend this week.* (Je loge chez un ami cette semaine.)
3. **Changement en cours** : *Prices are going up.* (Les prix augmentent.)
4. **Projet déjà organisé** : *We're meeting the teacher on Friday.* (Nous voyons le professeur vendredi.)

Mots qui annoncent souvent ce temps : *now, right now, at the moment, today, this week, currently, Look!, Listen!*

## Comparer les deux temps

| Present simple | Present continuous |
|---|---|
| *What do you do?* (Que fais-tu dans la vie ?) | *What are you doing?* (Que fais-tu là, maintenant ?) |
| *He works in a bank.* (C'est son métier.) | *He is working from home today.* (Aujourd'hui seulement.) |
| *It rains a lot in Wales.* (En général.) | *It is raining.* (En ce moment.) |

## Les verbes d'état

Certains verbes ne décrivent pas une action mais un état : un sentiment, une opinion, une possession. Ils ne se mettent normalement **pas** à la forme en -ing, même si l'on parle de maintenant.

| Famille | Verbes |
|---|---|
| Goûts et sentiments | like, love, hate, prefer, want, need |
| Pensée et opinion | know, understand, believe, think (= être d'avis), remember, mean, agree |
| Possession | have (= posséder), own, belong |
| Apparence et sens | seem, look (= avoir l'air), sound, smell, taste |

- *I **know** the answer.* et non *I am knowing the answer.*
- *I **want** a coffee now.* et non *I am wanting a coffee.*
- *Do you **understand**?* et non *Are you understanding?*

Quelques verbes ont deux sens. *I think you are right.* (opinion, état) mais *I am thinking about my exam.* (je réfléchis, action). *I have two children.* (possession) mais *I am having lunch.* (je déjeune, action).

## Construire une question

L'ordre est toujours le même : **mot interrogatif + auxiliaire + sujet + verbe**.

- *Where **do** you live?* (Où habites-tu ?)
- *What time **does** the lesson start?* (À quelle heure commence le cours ?)
- *Why **are** you laughing?* (Pourquoi ris-tu ?)

Avec *be*, pas besoin de *do* : ***Are** you ready?* (Es-tu prêt ?)

## À l'oral : te présenter

Le present simple est le temps de la présentation. Prépare quelques phrases sûres :

- *I live in Lens and I work as a carer.* (J'habite à Lens et je travaille comme aide-soignant.)
- *I don't work on Wednesdays.* (Je ne travaille pas le mercredi.)
- *At the moment, I'm studying for the DAEU.* (En ce moment, je prépare le DAEU.)
`,
    keyPoints: [
      "Present simple : habitudes, vérités générales, situations permanentes. Present continuous : action en cours, situation temporaire, projet organisé.",
      "À la troisième personne du singulier, le present simple prend un -s : she works, he goes, it has.",
      "Négation et question au present simple : do / does + base verbale (She doesn't work. Does she work?).",
      "Present continuous : be + verbe en -ing (I am working, she isn't listening).",
      "L'adverbe de fréquence se place avant le verbe, mais après be : I often read, I am often tired.",
      "Les verbes d'état (know, like, want, understand, believe) restent au present simple.",
    ],
    pitfalls: [
      "Oublier le -s de la troisième personne : on dit 'she lives', pas 'she live'.",
      "Garder le -s après does : 'Does he like tea?' et non 'Does he likes tea?'.",
      "Traduire mot à mot 'je suis d'accord' par 'I am agree' : agree est un verbe, on dit 'I agree'.",
      "Mettre un verbe d'état à la forme en -ing : 'I am knowing' est incorrect, on dit 'I know'.",
    ],
    sources: [
      bc("Grammaire A1-A2 : present simple et present continuous", "grammar/a1-a2"),
      bc("Stative verbs (verbes d'état)", "grammar/b1-b2/stative-verbs"),
      bc("English grammar reference", "grammar/english-grammar-reference"),
    ],
    quiz: [
      {
        q: "Complète : « She ___ to work by bus every day. »",
        choices: ["go", "goes", "is going", "going"],
        answer: 1,
        explain: "« Every day » indique une habitude : present simple. À la troisième personne du singulier, go devient goes.",
      },
      {
        q: "Complète : « Look! It ___ . »",
        choices: ["rains", "rain", "is raining", "raining"],
        answer: 2,
        explain: "« Look! » montre que l'action se déroule sous nos yeux : present continuous, be + -ing.",
      },
      {
        q: "Quelle est la forme négative de « He likes coffee » ?",
        choices: ["He doesn't like coffee.", "He don't likes coffee.", "He doesn't likes coffee.", "He isn't like coffee."],
        answer: 0,
        explain: "Avec he, on utilise doesn't, puis la base verbale sans -s : doesn't like.",
      },
      {
        q: "Quelle phrase est correcte ?",
        choices: ["I always am tired on Mondays.", "Always I am tired on Mondays.", "I am tired always on Mondays.", "I am always tired on Mondays."],
        answer: 3,
        explain: "L'adverbe de fréquence se place après le verbe be : I am always tired.",
      },
      {
        q: "Complète : « ___ your sister live in Lille? »",
        choices: ["Do", "Does", "Is", "Are"],
        answer: 1,
        explain: "« Your sister » correspond à she : la question au present simple se forme avec does.",
      },
      {
        q: "Complète : « Sorry, I ___ what you mean. Can you explain again? »",
        choices: ["am not understanding", "not understand", "don't understand", "doesn't understand"],
        answer: 2,
        explain: "Understand est un verbe d'état : pas de forme en -ing. Avec I, la négation se forme avec don't.",
      },
      {
        type: "input",
        q: "Mets le verbe au bon temps (deux mots) : « Right now, the children ___ (play) in the garden. »",
        answer: "are playing",
        accept: ["are playing."],
        explain: "« Right now » indique une action en cours : present continuous. Sujet pluriel, donc are + playing.",
      },
      {
        type: "input",
        q: "Complète à la forme négative : « My brother ___ (not / work) on Sundays. »",
        answer: "doesn't work",
        accept: ["does not work", "doesn’t work", "doesnt work"],
        explain: "Habitude : present simple. À la troisième personne, la négation est doesn't (does not) + base verbale.",
      },
    ],
    flashcards: [
      { q: "Quand utilise-t-on le present simple ?", a: "Pour une habitude, une vérité générale, une situation permanente, un goût. Exemple : I work in a shop." },
      { q: "Comment forme-t-on le present continuous ?", a: "be (am, is, are) + verbe en -ing. Exemple : She is reading." },
      { q: "Où placer always, often, never ?", a: "Avant le verbe (I often read), mais après be (I am often late)." },
      { q: "What do you do? / What are you doing?", a: "Que fais-tu dans la vie ? (métier) / Que fais-tu en ce moment ?" },
      { q: "Cite cinq verbes d'état.", a: "know, like, want, understand, believe (aussi : need, love, hate, remember, belong). Pas de forme en -ing." },
      { q: "Troisième personne de : study, watch, have, go", a: "studies, watches, has, goes" },
    ],
    exercises: [
      {
        title: "Simple ou continuous ?",
        statement: String.raw`Mets le verbe entre parenthèses au present simple ou au present continuous.

1. My sister ___ (work) in a bakery. She ___ (start) at five every morning.
2. Be quiet, please. I ___ (try) to study.
3. ___ you ___ (like) your new job?
4. We ___ (not / go) to the gym on Fridays.
5. Why ___ she ___ (cry)? What's wrong?
6. I ___ (think) this exercise is easy.
7. This week, Paul ___ (stay) at his mother's because his flat is being painted.
8. How often ___ he ___ (visit) his grandparents?`,
        solution: String.raw`1. My sister **works** in a bakery. She **starts** at five every morning. (métier et habitude)
2. I **am trying** to study. (action en cours)
3. **Do** you **like** your new job? (like est un verbe d'état)
4. We **don't go** to the gym on Fridays. (habitude, forme négative)
5. Why **is** she **crying**? (action en cours)
6. I **think** this exercise is easy. (think = opinion, verbe d'état)
7. Paul **is staying** at his mother's. (situation temporaire, « this week »)
8. How often **does** he **visit** his grandparents? (fréquence, donc present simple)`,
      },
      {
        title: "Expression orale guidée : ma semaine",
        statement: String.raw`Prépare une présentation d'environ une minute (80 à 100 mots), à dire à voix haute.

Tu dois :

- dire où tu habites et ce que tu fais dans la vie (present simple) ;
- décrire ta routine avec au moins trois adverbes de fréquence ;
- dire ce que tu fais en ce moment ou cette année (present continuous) ;
- utiliser au moins une phrase négative.`,
        solution: String.raw`**Exemple de réponse**

*My name is Karim and I live in Béthune, a town near Arras. I work as a delivery driver, so I usually get up very early. I start work at six and I often finish at two in the afternoon. I don't work at weekends. In the evening, I sometimes cook for my family, but I never watch TV during the week because I need time to study. This year, I am preparing for the DAEU and I am taking English lessons twice a week. At the moment, I am learning a lot of new vocabulary.*

**Ce qu'il faut vérifier dans ta réponse**

- Le -s à la troisième personne si tu parles de quelqu'un d'autre (*my wife works*).
- La place des adverbes : *I usually get up*, *I am never late*.
- be + -ing pour ce qui est en cours cette année : *I am preparing*.
- *I work **as** a driver* (comme métier), et non *I work like a driver*.`,
      },
    ],
  },

  // ───────────────────────────── 2
  {
    id: "past-tenses",
    part: "Grammaire",
    title: "Les temps du passé et le present perfect",
    summary: "Raconter un événement passé et choisir entre past simple, past continuous et present perfect.",
    minutes: 40,
    objectives: [
      "Former le past simple des verbes réguliers et des verbes irréguliers les plus courants",
      "Utiliser le past continuous pour décrire une action en cours dans le passé",
      "Former le present perfect et l'employer avec for, since, just, already, yet, ever, never",
      "Choisir entre past simple et present perfect",
      "Parler d'une habitude passée avec used to",
    ],
    lesson: String.raw`## Le past simple : une action terminée

Le past simple raconte un fait **terminé**, situé à un **moment précis** du passé. Ce moment est dit ou sous-entendu : *yesterday, last week, in 2015, two years ago, when I was a child*.

- *I visited London in 2019.* (J'ai visité Londres en 2019.)
- *She left school at sixteen.* (Elle a quitté l'école à seize ans.)

Attention : le passé composé français se traduit très souvent par un past simple, et non par un present perfect.

### Formation

| Forme | Exemple | Traduction |
|---|---|---|
| Affirmative (régulier) | I work**ed** yesterday. | J'ai travaillé hier. |
| Affirmative (irrégulier) | I **went** to Lille. | Je suis allé à Lille. |
| Négative | I **didn't** work. / I **didn't go**. | Je n'ai pas travaillé. / Je ne suis pas allé. |
| Interrogative | **Did** you work? / **Did** you **go**? | As-tu travaillé ? / Es-tu allé ? |

Après *did* et *didn't*, le verbe revient à la base verbale : *Did you see him?* et non *Did you saw him?*

Le verbe *be* se conjugue sans *did* : *I was, you were, he was, we were, they were*. *Were you at home?* *I wasn't there.*

Orthographe des verbes réguliers : *live, lived* ; *stop, stopped* ; *study, studied* ; *play, played*.

### Les verbes irréguliers les plus courants

| Base | Past simple | Participe passé | Sens |
|---|---|---|---|
| be | was / were | been | être |
| have | had | had | avoir |
| do | did | done | faire |
| go | went | gone | aller |
| come | came | come | venir |
| see | saw | seen | voir |
| take | took | taken | prendre |
| make | made | made | faire, fabriquer |
| get | got | got | obtenir, devenir |
| give | gave | given | donner |
| say | said | said | dire |
| tell | told | told | raconter, dire à quelqu'un |
| know | knew | known | savoir, connaître |
| think | thought | thought | penser |
| buy | bought | bought | acheter |
| find | found | found | trouver |
| write | wrote | written | écrire |
| speak | spoke | spoken | parler |
| eat | ate | eaten | manger |
| leave | left | left | partir, quitter |
| meet | met | met | rencontrer |

Apprends-les par petits groupes, à voix haute, avec les trois formes.

## Le past continuous : le décor de l'histoire

### Formation

**was / were + verbe en -ing** : *I was working, they were sleeping.*

### Emplois

1. Une action **en cours** à un moment du passé : *At eight o'clock, I was having dinner.* (À huit heures, j'étais en train de dîner.)
2. Une action longue **interrompue** par une action courte au past simple :

- *I **was cooking** when the phone **rang**.* (Je cuisinais quand le téléphone a sonné.)
- ***While** she **was driving**, she **saw** an accident.* (Pendant qu'elle conduisait, elle a vu un accident.)

Il correspond souvent à l'imparfait français, mais pas pour les habitudes (voir *used to* plus bas).

## Le present perfect : un lien avec le présent

### Formation

**have / has + participe passé** : *I have finished. She has gone. Have you eaten? He hasn't called.*

Formes contractées : *I've, you've, she's, we've, they've, haven't, hasn't*.

### Emplois

| Emploi | Mots clés | Exemple |
|---|---|---|
| Expérience de vie, sans date | ever, never, before | *Have you **ever** been to Ireland?* (Es-tu déjà allé en Irlande ?) |
| Action récente, résultat visible | just, already, yet | *I've **just** finished.* (Je viens de finir.) |
| Situation commencée dans le passé qui dure encore | for, since | *I have lived here **for** ten years.* (J'habite ici depuis dix ans.) |

### for ou since ?

- **for** + une durée : *for two hours, for six months, for a long time*.
- **since** + un point de départ : *since Monday, since 2020, since I was a child*.

Attention au piège : « j'habite ici depuis 2020 » se dit *I **have lived** here since 2020*, et non *I live here since 2020*.

### just, already, yet

- *I've **just** seen her.* (Je viens de la voir.)
- *I've **already** done it.* (Je l'ai déjà fait.) : phrase affirmative.
- *Have you finished **yet**?* (As-tu déjà fini ?) *I haven't finished **yet**.* (Je n'ai pas encore fini.) : question et négation, en fin de phrase.

## Past simple ou present perfect ?

| Past simple | Present perfect |
|---|---|
| Moment précis, terminé | Pas de date, ou période non terminée |
| *I **saw** that film last week.* | *I **have seen** that film.* (peu importe quand) |
| *She **worked** there for two years.* (elle n'y travaille plus) | *She **has worked** there for two years.* (elle y travaille encore) |
| *When **did** you arrive?* | *Have you **ever** arrived late?* |

Règle pratique : avec *yesterday, ago, last, in 2010, when*, on utilise **toujours** le past simple.

## used to : une habitude passée

**used to + base verbale** décrit une habitude ou un état du passé qui n'existe plus.

- *I **used to** smoke.* (Avant, je fumais.)
- *We **used to** live in the countryside.* (Autrefois, nous vivions à la campagne.)
- Négation et question : *I **didn't use to** like vegetables.* *Did you **use to** play football?*

C'est très utile à l'oral pour parler de ton parcours : *I used to work in a factory, but now I want to become a nurse.* (Je travaillais en usine, mais maintenant je veux devenir infirmier.)
`,
    keyPoints: [
      "Past simple : action terminée à un moment précis (yesterday, ago, last year, in 2018). Régulier : -ed. Irréguliers à apprendre.",
      "Négation et question au past simple : didn't / did + base verbale (I didn't go. Did you go?).",
      "Past continuous : was / were + -ing, pour une action en cours dans le passé, souvent interrompue (when, while).",
      "Present perfect : have / has + participe passé, pour une expérience (ever, never), un fait récent (just, already, yet) ou une situation qui dure (for, since).",
      "for + durée, since + point de départ.",
      "used to + base verbale : habitude passée qui n'existe plus.",
    ],
    pitfalls: [
      "Utiliser le present perfect avec une date passée : 'I have seen him yesterday' est faux, on dit 'I saw him yesterday'.",
      "Traduire 'depuis' avec un présent : 'I live here since 2020' est faux, on dit 'I have lived here since 2020'.",
      "Garder le verbe au passé après did : 'Did you went?' est faux, on dit 'Did you go?'.",
      "Confondre for et since : 'since three years' est faux, on dit 'for three years'.",
    ],
    sources: [
      bc("Present perfect", "grammar/b1-b2/present-perfect"),
      bc("Present perfect: just, yet, still, already", "grammar/b1-b2/present-perfect-just-yet-still-already"),
      bc("Past habits: used to, would, past simple", "grammar/b1-b2-grammar/past-habits-used-to-would-past-simple"),
      IRREGULAR_COMMON,
    ],
    quiz: [
      {
        q: "Complète : « Yesterday I ___ to the cinema with a friend. »",
        choices: ["go", "gone", "went", "have gone"],
        answer: 2,
        explain: "« Yesterday » est un moment précis et terminé : past simple. Le past simple de go est went.",
      },
      {
        q: "Complète : « Did you ___ the film last night? »",
        choices: ["see", "saw", "seen", "seeing"],
        answer: 0,
        explain: "Après did, le verbe est à la base verbale : Did you see.",
      },
      {
        q: "Complète : « I have lived in Arras ___ 2015. »",
        choices: ["for", "during", "ago", "since"],
        answer: 3,
        explain: "2015 est un point de départ : since. On utiliserait for avec une durée (for ten years).",
      },
      {
        q: "Complète : « While I ___ dinner, the phone rang. »",
        choices: ["cooked", "was cooking", "have cooked", "am cooking"],
        answer: 1,
        explain: "Action longue en cours dans le passé, interrompue par une action courte : past continuous, was cooking.",
      },
      {
        q: "Quelle phrase est correcte ?",
        choices: ["I have seen him yesterday.", "I have saw him yesterday.", "I seen him yesterday.", "I saw him yesterday."],
        answer: 3,
        explain: "Avec yesterday, le present perfect est impossible : on emploie le past simple, saw.",
      },
      {
        q: "Complète : « Have you finished your homework ___ ? »",
        choices: ["ago", "since", "yet", "last"],
        answer: 2,
        explain: "Dans une question au present perfect, « déjà » se dit yet, placé en fin de phrase.",
      },
      {
        type: "input",
        q: "Quel est le participe passé du verbe « write » ?",
        answer: "written",
        explain: "write, wrote, written. Exemple : She has written three emails.",
      },
      {
        type: "input",
        q: "Complète avec un seul mot (habitude passée) : « When I was a child, I ___ to play football every Saturday. »",
        answer: "used",
        explain: "used to + base verbale exprime une habitude du passé qui n'existe plus : I used to play.",
      },
    ],
    flashcards: [
      { q: "go, see, take : past simple et participe passé", a: "go, went, gone / see, saw, seen / take, took, taken" },
      { q: "for ou since ?", a: "for + durée (for two years) ; since + point de départ (since 2020, since Monday)." },
      { q: "Comment traduire « Je viens de finir » ?", a: "I have just finished. (present perfect + just)" },
      { q: "Quels mots imposent le past simple ?", a: "yesterday, ago, last (week, year), in + année, when. Exemple : I arrived two days ago." },
      { q: "Formation du past continuous", a: "was / were + verbe en -ing. Exemple : They were sleeping when I arrived." },
      { q: "buy, think, write, speak : les trois formes", a: "buy, bought, bought / think, thought, thought / write, wrote, written / speak, spoke, spoken" },
    ],
    exercises: [
      {
        title: "Past simple, past continuous ou present perfect ?",
        statement: String.raw`Mets le verbe entre parenthèses au temps qui convient.

1. I ___ (meet) my wife in 2010.
2. ___ you ever ___ (eat) Indian food?
3. She ___ (not / call) me last night.
4. We ___ (know) each other for fifteen years, and we are still friends.
5. When I ___ (arrive), they ___ (watch) a film.
6. He ___ just ___ (leave). You can still catch him.
7. Where ___ you ___ (go) on holiday last summer?
8. I ___ (not / finish) my essay yet.`,
        solution: String.raw`1. I **met** my wife in 2010. (date précise : past simple)
2. **Have** you ever **eaten** Indian food? (expérience, ever : present perfect)
3. She **didn't call** me last night. (last night : past simple)
4. We **have known** each other for fifteen years. (situation qui dure encore : present perfect ; know est un verbe d'état, pas de -ing)
5. When I **arrived**, they **were watching** a film. (action courte qui interrompt une action en cours)
6. He **has** just **left**. (fait très récent : present perfect + just)
7. Where **did** you **go** on holiday last summer? (last summer : past simple)
8. I **haven't finished** my essay yet. (not ... yet : present perfect)`,
      },
      {
        title: "Expression écrite guidée : mon parcours",
        statement: String.raw`Écris 80 à 100 mots pour raconter ton parcours avant le DAEU.

Tu dois utiliser :

- au moins trois verbes au past simple, dont deux irréguliers ;
- une phrase avec *used to* ;
- une phrase au present perfect avec *for* ou *since* ;
- une phrase avec *when* ou *while* et le past continuous.`,
        solution: String.raw`**Exemple de réponse**

*I left school when I was seventeen because I wanted to earn money. First, I found a job in a supermarket, and then I worked in a warehouse for eight years. I used to think that studying was not for me. One day, while I was talking to a colleague, she told me about the DAEU. I decided to try. I have been a student again since September, and I have already learnt a lot. It is not always easy, but I have never felt so motivated.*

**Points à vérifier**

- Dates et moments précis : past simple (*I left, I found, she told me*).
- *for eight years* avec le past simple, car cette période est terminée.
- *since September* avec le present perfect, car la situation continue.
- *while I was talking* : past continuous pour l'action en cours.`,
      },
    ],
  },

  // ───────────────────────────── 3
  {
    id: "future-modals",
    part: "Grammaire",
    title: "Le futur et les modaux",
    summary: "Parler de l'avenir avec will, be going to et le présent continu, et exprimer capacité, obligation, conseil, permission et probabilité.",
    minutes: 35,
    objectives: [
      "Choisir entre will, be going to et le présent continu pour parler du futur",
      "Construire une phrase avec un modal : affirmative, négative, interrogative",
      "Exprimer la capacité, l'obligation, l'interdiction, le conseil et la permission",
      "Nuancer une probabilité avec may, might et must",
    ],
    lesson: String.raw`## Trois façons de parler du futur

L'anglais n'a pas de terminaison de futur comme le français. Il utilise plusieurs constructions, selon ce que l'on veut dire.

### will + base verbale

Formes : *I will go* (*I'll go*), *I will not go* (*I won't go*), *Will you go?*

| Emploi | Exemple | Traduction |
|---|---|---|
| Décision prise au moment où l'on parle | *I'm tired. I'll go to bed.* | Je suis fatigué. Je vais aller me coucher. |
| Prédiction, opinion sur l'avenir | *I think it will be difficult.* | Je pense que ce sera difficile. |
| Promesse, offre | *I'll help you.* *I won't be late.* | Je t'aiderai. Je ne serai pas en retard. |
| Fait futur certain | *She will be forty next year.* | Elle aura quarante ans l'an prochain. |

On trouve souvent *will* après *I think, I hope, I'm sure, probably, maybe*.

### be going to + base verbale

| Emploi | Exemple | Traduction |
|---|---|---|
| Intention, décision déjà prise | *I'm going to study biology next year.* | Je vais étudier la biologie l'an prochain. |
| Prédiction fondée sur un indice visible | *Look at the sky. It's going to rain.* | Regarde le ciel. Il va pleuvoir. |

Négation et question : *I'm not going to give up.* *Are you going to apply?*

### Le présent continu à valeur de futur

Il sert pour un **rendez-vous ou un projet déjà organisé**, avec une date ou une heure : *I'm seeing the dentist on Monday.* (Je vois le dentiste lundi.) *We're flying to Dublin next week.* (Nous prenons l'avion pour Dublin la semaine prochaine.)

### Comparer

- *I'll call him.* : je le décide maintenant.
- *I'm going to call him.* : j'avais déjà l'intention de le faire.
- *I'm calling him at six.* : c'est prévu, l'heure est fixée.

Attention : après *when, as soon as, if, before, after*, on met le **présent**, pas *will* : *I'll phone you **when I arrive**.* (Je t'appellerai quand j'arriverai.)

## Les modaux : règles communes

Les modaux (*can, could, must, should, may, might, will, would*) suivent tous les mêmes règles :

1. Ils sont suivis de la **base verbale sans to** : *She can swim.*
2. Ils ne prennent **jamais de -s** à la troisième personne : *He must go.*
3. Ils se passent de *do* : *Can you help me?* *You shouldn't worry.*

*have to* n'est pas un vrai modal : il se conjugue comme un verbe normal (*she has to, do you have to, I didn't have to*).

## Le sens des modaux

| Sens | Modal | Exemple | Traduction |
|---|---|---|---|
| Capacité présente | can / can't | *I can drive.* | Je sais conduire. |
| Capacité passée | could / couldn't | *I could read at five.* | Je savais lire à cinq ans. |
| Obligation | must, have to | *You must wear a helmet.* *I have to work tomorrow.* | Tu dois porter un casque. Je dois travailler demain. |
| Absence d'obligation | don't have to | *You don't have to come.* | Tu n'es pas obligé de venir. |
| Interdiction | mustn't, can't | *You mustn't park here.* | Il est interdit de se garer ici. |
| Conseil | should / shouldn't | *You should rest.* | Tu devrais te reposer. |
| Permission | can, could, may | *Can I open the window?* *May I come in?* | Puis-je ouvrir la fenêtre ? Puis-je entrer ? |
| Possibilité | may, might, could | *It might rain.* | Il se peut qu'il pleuve. |
| Quasi-certitude | must / can't | *She must be tired.* *It can't be true.* | Elle doit être fatiguée. Ce n'est pas possible. |

### must ou have to ?

Au présent, les deux expriment l'obligation. *must* vient plutôt de celui qui parle (*I must call my mother*), *have to* d'une règle extérieure (*I have to wear a uniform at work*). Dans la pratique, *have to* est le plus courant à l'oral.

*must* n'a ni passé ni futur : on utilise *had to* et *will have to*.

- *Yesterday I **had to** take the bus.* (Hier, j'ai dû prendre le bus.)
- *You **will have to** register before June.* (Tu devras t'inscrire avant juin.)

### mustn't et don't have to : deux sens opposés

- *You **mustn't** tell him.* (Tu ne dois pas lui dire : c'est interdit.)
- *You **don't have to** tell him.* (Tu n'es pas obligé de lui dire : tu es libre.)

### can, could et be able to

*can* n'existe qu'au présent, *could* au passé. Pour les autres temps, on utilise *be able to* : *I will be able to help you tomorrow.* (Je pourrai t'aider demain.) *I have never been able to sing.* (Je n'ai jamais su chanter.)

### Les degrés de probabilité

| Degré | Exemple |
|---|---|
| Presque sûr que oui | *He **must** be at work.* (Il doit être au travail.) |
| Possible | *He **may** be at work.* / *He **might** be at work.* (Il est peut-être au travail.) |
| Presque sûr que non | *He **can't** be at work, it's Sunday.* (Il ne peut pas être au travail.) |

## Demander poliment

Les modaux rendent une demande plus polie, ce qui compte à l'oral.

- *Can you repeat, please?* (courant)
- *Could you speak more slowly, please?* (plus poli)
- *Would you like a coffee?* (proposition)
- *Shall we start?* (On commence ?)
`,
    keyPoints: [
      "will : décision immédiate, prédiction, promesse. be going to : intention déjà prise, prédiction fondée sur un indice. Présent continu : projet organisé avec date.",
      "Après when, if, as soon as, on met le présent et non will : I'll call you when I arrive.",
      "Un modal est suivi de la base verbale sans to, ne prend pas de -s et se passe de do.",
      "mustn't = interdiction ; don't have to = absence d'obligation.",
      "should = conseil ; may, might, could = possibilité ; must = quasi-certitude.",
      "Passé et futur de l'obligation : had to, will have to. Futur de la capacité : will be able to.",
    ],
    pitfalls: [
      "Ajouter to après un modal : 'I must to go' est faux, on dit 'I must go'.",
      "Ajouter un -s : 'She cans swim' est faux, on dit 'She can swim'.",
      "Confondre 'you mustn't' (c'est interdit) et 'you don't have to' (ce n'est pas obligatoire).",
      "Mettre will après when ou if : 'when I will arrive' est faux, on dit 'when I arrive'.",
    ],
    sources: [
      bc("Future forms: will, be going to, present continuous", "grammar/b1-b2/future-forms-will-be-going-present-continuous"),
      bc("Modals: permission and obligation", "grammar/b1-b2/modals-permission-obligation"),
      bc("Modals: deductions about the present", "grammar/b1-b2/modals-deductions-about-present"),
      bc("Past ability", "grammar/b1-b2/past-ability"),
    ],
    quiz: [
      {
        q: "« The phone is ringing. » « OK, I ___ answer it. »",
        choices: ["am going to", "'ll", "am answering", "answer"],
        answer: 1,
        explain: "La décision est prise au moment où l'on parle : on emploie will (I'll answer it).",
      },
      {
        q: "Complète : « Look at those black clouds! It ___ rain. »",
        choices: ["will to", "is raining", "must to", "is going to"],
        answer: 3,
        explain: "La prédiction s'appuie sur un indice visible (les nuages) : be going to.",
      },
      {
        q: "Complète : « You ___ smoke in the hospital. It is forbidden. »",
        choices: ["mustn't", "don't have to", "might not", "shouldn't to"],
        answer: 0,
        explain: "« It is forbidden » : c'est une interdiction, donc mustn't. « Don't have to » signifierait que ce n'est pas obligatoire.",
      },
      {
        q: "Complète : « Tomorrow is Sunday, so I ___ get up early. »",
        choices: ["mustn't", "can't", "don't have to", "must"],
        answer: 2,
        explain: "Il n'y a pas d'obligation de se lever tôt : don't have to (ne pas être obligé de).",
      },
      {
        q: "Quelle phrase est correcte ?",
        choices: ["She cans speak Spanish.", "She can to speak Spanish.", "She can speak Spanish.", "She can speaks Spanish."],
        answer: 2,
        explain: "Un modal ne prend pas de -s et il est suivi de la base verbale sans to.",
      },
      {
        q: "Complète : « You look exhausted. You ___ go to bed earlier. »",
        choices: ["should", "may", "can't", "will be able"],
        answer: 0,
        explain: "On donne un conseil : should + base verbale (tu devrais).",
      },
      {
        type: "input",
        q: "Mets le verbe à la forme qui convient (deux mots) : « I ___ (meet) my teacher at 5 pm tomorrow. It's in my diary. »",
        answer: "am meeting",
        accept: ["'m meeting", "’m meeting", "i'm meeting", "i am meeting"],
        explain: "Rendez-vous déjà fixé, avec une heure : présent continu à valeur de futur.",
      },
      {
        type: "input",
        q: "Complète avec un modal (un mot) : « Il se peut qu'il soit en retard » se dit « He ___ be late. »",
        answer: "might",
        accept: ["may", "could"],
        explain: "La possibilité s'exprime avec might, may ou could, suivis de la base verbale.",
      },
    ],
    flashcards: [
      { q: "will ou be going to ?", a: "will : décision immédiate, prédiction, promesse. be going to : intention déjà prise ou indice visible." },
      { q: "mustn't / don't have to", a: "mustn't : c'est interdit. don't have to : ce n'est pas obligatoire." },
      { q: "Comment dire « j'ai dû » et « je devrai » ?", a: "I had to / I will have to (must n'a ni passé ni futur)." },
      { q: "Trois règles communes aux modaux", a: "Base verbale sans to, pas de -s à la troisième personne, pas de do dans les questions et négations." },
      { q: "Comment donner un conseil ?", a: "should / shouldn't + base verbale : You should apply. You shouldn't worry." },
      { q: "Comment dire « je pourrai » ?", a: "I will be able to (can n'a pas de futur)." },
    ],
    exercises: [
      {
        title: "Choisir le bon modal ou le bon futur",
        statement: String.raw`Complète chaque phrase avec l'une des formes proposées.

*must, mustn't, don't have to, should, might, can't, 'll, am going to*

1. You ___ use your phone during the exam. It's against the rules.
2. I've decided: I ___ apply for a nursing course next year.
3. It's free, so you ___ pay.
4. Wait, I ___ open the door for you.
5. Take an umbrella. It ___ rain this afternoon, I'm not sure.
6. He has worked all night. He ___ be exhausted.
7. You ___ see a doctor if the pain continues.
8. That ___ be Julie. She is in Spain this week.`,
        solution: String.raw`1. You **mustn't** use your phone during the exam. (interdiction)
2. I **am going to** apply for a nursing course next year. (intention déjà prise)
3. It's free, so you **don't have to** pay. (absence d'obligation)
4. Wait, I **'ll** open the door for you. (décision immédiate, offre)
5. It **might** rain this afternoon. (possibilité)
6. He **must** be exhausted. (quasi-certitude)
7. You **should** see a doctor. (conseil)
8. That **can't** be Julie. (quasi-certitude négative)`,
      },
      {
        title: "Expression orale guidée : mes projets",
        statement: String.raw`Prépare une réponse d'environ une minute à la question : *What are your plans after the DAEU?*

Tu dois utiliser :

- *be going to* pour une intention ;
- *will* après *I think* ou *I hope* ;
- *have to* ou *will have to* pour une obligation ;
- *might* ou *may* pour une possibilité ;
- *will be able to* pour une capacité future.`,
        solution: String.raw`**Exemple de réponse**

*After the DAEU, I am going to apply to university because I want to study biology. I think it will be hard at first, but I hope I will pass my exams. I will have to organise my time carefully, because I have two children and a part-time job. I might move to Lille if I get a place there, but I am not sure yet. With a degree, I will be able to find a more interesting job, perhaps in a laboratory. I know I must work regularly, so I study a little every evening.*

**Points à vérifier**

- *I am going to apply* : projet décidé.
- *I think it will be* : opinion sur l'avenir.
- *I will have to* et *I will be able to* : futur de *must* et de *can*.
- *if I get a place* : présent après *if*, jamais *will*.`,
      },
    ],
  },

  // ───────────────────────────── 4
  {
    id: "conditionals-passive",
    part: "Grammaire",
    title: "Conditionnels, voix passive et discours indirect",
    summary: "Formuler une hypothèse avec if, transformer une phrase au passif et rapporter les paroles de quelqu'un.",
    minutes: 40,
    objectives: [
      "Construire les conditionnels 0, 1 et 2 et reconnaître le conditionnel 3",
      "Former la voix passive aux temps courants",
      "Transformer une phrase active en phrase passive et inversement",
      "Rapporter une affirmation ou une question au discours indirect",
    ],
    lesson: String.raw`## Les phrases avec if

Une phrase conditionnelle a deux parties : la condition (avec *if*) et la conséquence. L'ordre est libre. Si *if* est en tête, on met une virgule : *If it rains, I'll stay at home.* = *I'll stay at home if it rains.*

| Type | Condition (if ...) | Conséquence | Sens |
|---|---|---|---|
| 0 | présent simple | présent simple | vérité générale |
| 1 | présent simple | will + base verbale | situation possible dans le futur |
| 2 | past simple | would + base verbale | situation imaginaire, peu probable |
| 3 | past perfect | would have + participe passé | regret, passé irréel |

### Conditionnel 0 : toujours vrai

*If you heat ice, it melts.* (Si on chauffe de la glace, elle fond.)
*If I drink coffee in the evening, I don't sleep.* (Si je bois du café le soir, je ne dors pas.)

### Conditionnel 1 : possible

*If I pass the DAEU, I will go to university.* (Si je réussis le DAEU, j'irai à l'université.)
*If you don't hurry, you'll miss the bus.* (Si tu ne te dépêches pas, tu rateras le bus.)

Jamais de *will* après *if* : *If it rains* et non *If it will rain*.

On peut remplacer *will* par un modal ou un impératif : *If you are tired, you should rest.* *If you see Paul, tell him to call me.*

*unless* signifie « sauf si, à moins que » : *I won't go unless you come with me.* (Je n'irai pas sauf si tu viens avec moi.)

### Conditionnel 2 : imaginaire

*If I had more time, I would learn Spanish.* (Si j'avais plus de temps, j'apprendrais l'espagnol.)
*If I won the lottery, I would travel around the world.* (Si je gagnais au loto, je ferais le tour du monde.)
*What would you do if you lost your job?* (Que ferais-tu si tu perdais ton emploi ?)

Le past simple ne parle pas du passé ici : il marque l'irréel, comme l'imparfait français. Avec *be*, on emploie souvent *were* à toutes les personnes : *If I **were** you, I would accept.* (Si j'étais toi, j'accepterais.) C'est la formule classique pour donner un conseil.

Forme contractée : *I'd go, she'd say* (= *would*).

### Conditionnel 3 : en ouverture

Il exprime un regret sur le passé : *If I had studied more, I would have passed.* (Si j'avais plus étudié, j'aurais réussi.) À ton niveau, il suffit de le reconnaître dans un texte.

## La voix passive

### À quoi sert-elle ?

Au passif, le sujet **subit** l'action. On l'utilise quand celui qui fait l'action est inconnu, évident ou peu important. Elle est fréquente dans les articles de presse et les textes scientifiques.

- Actif : *Someone stole my bike.* (Quelqu'un a volé mon vélo.)
- Passif : *My bike **was stolen**.* (Mon vélo a été volé.)

### Formation

**be conjugué + participe passé**. C'est *be* qui porte le temps.

| Temps | Actif | Passif |
|---|---|---|
| Present simple | They make cars here. | Cars **are made** here. |
| Present continuous | They are repairing the road. | The road **is being repaired**. |
| Past simple | Fleming discovered penicillin. | Penicillin **was discovered** by Fleming. |
| Present perfect | They have closed the shop. | The shop **has been closed**. |
| Futur avec will | They will announce the results. | The results **will be announced**. |
| Modal | You must wear a mask. | A mask **must be worn**. |

Pour dire **qui** fait l'action, on ajoute *by* : *The novel was written **by** a young author.* (Le roman a été écrit par un jeune auteur.)

### Transformer de l'actif au passif

1. Le complément d'objet devient sujet.
2. On conjugue *be* au temps du verbe actif.
3. On ajoute le participe passé.
4. On ajoute *by* + l'ancien sujet, seulement s'il apporte une information.

*The mayor opened the new library in May.* devient *The new library **was opened** by the mayor in May.*

Le passif traduit souvent le « on » français : *English is spoken here.* (On parle anglais ici.) *I was told to wait.* (On m'a dit d'attendre.)

## Le discours indirect : les bases

Quand on rapporte des paroles avec un verbe au passé (*said, told*), les temps reculent d'un cran.

| Discours direct | Discours indirect |
|---|---|
| present simple : "I **work** here." | past simple : He said he **worked** there. |
| present continuous : "I **am leaving**." | past continuous : She said she **was leaving**. |
| past simple : "I **saw** her." | past perfect : He said he **had seen** her. |
| present perfect : "I **have finished**." | past perfect : She said she **had finished**. |
| will : "I **will** call." | would : He said he **would** call. |
| can : "I **can** help." | could : She said she **could** help. |

Les pronoms et les repères changent aussi : *I* devient *he* ou *she*, *my* devient *his* ou *her*, *here* devient *there*, *today* devient *that day*, *tomorrow* devient *the next day*, *yesterday* devient *the day before*.

### say ou tell ?

- *say* (something) : *She said (that) she was tired.*
- *tell* **somebody** (something) : *She told **me** (that) she was tired.*

On ne dit jamais *She said me*.

### Rapporter une question

On utilise *ask*. L'ordre des mots redevient celui d'une phrase affirmative, sans *do* et sans point d'interrogation.

- "Where do you live?" devient *He asked me where I **lived**.*
- "Are you ready?" devient *She asked **if** I was ready.* (question fermée : *if* ou *whether*)

### Rapporter un ordre

*tell / ask* + personne + *to* + base verbale : "Sit down." devient *He told me **to sit** down.* "Don't be late." devient *She told us **not to be** late.*
`,
    keyPoints: [
      "Conditionnel 0 : if + présent, présent. Conditionnel 1 : if + présent, will. Conditionnel 2 : if + past simple, would.",
      "Jamais will ni would dans la partie avec if.",
      "If I were you, I would... : la formule pour donner un conseil.",
      "Passif : be au temps voulu + participe passé (is made, was built, has been sold, will be sent). L'agent est introduit par by.",
      "Discours indirect après said : les temps reculent (present devient past, will devient would, can devient could).",
      "say something, mais tell somebody something. Question rapportée : ordre sujet + verbe, avec if pour une question fermée.",
    ],
    pitfalls: [
      "Mettre will après if : 'If it will rain' est faux, on dit 'If it rains'.",
      "Mettre would dans les deux parties : 'If I would have money, I would buy it' est faux, on dit 'If I had money'.",
      "Oublier be au passif ou utiliser le past simple au lieu du participe : 'The letter was wrote' est faux, on dit 'was written'.",
      "Dire 'He said me' : il faut 'He told me' ou 'He said to me'.",
    ],
    sources: [
      bc("Conditionals: zero, first and second", "grammar/b1-b2/conditionals-zero-first-second"),
      bc("Conditionals: third and mixed", "grammar/b1-b2/conditionals-third-mixed"),
      bc("Passives", "grammar/b1-b2/passives"),
      bc("Reported speech: statements", "grammar/b1-b2/reported-speech-statements"),
    ],
    quiz: [
      {
        q: "Complète : « If it rains tomorrow, we ___ at home. »",
        choices: ["stayed", "would stay", "will stay", "are staying yesterday"],
        answer: 2,
        explain: "Situation possible dans le futur : conditionnel 1, if + présent, will + base verbale.",
      },
      {
        q: "Complète : « If I ___ more money, I would travel more. »",
        choices: ["had", "have", "would have", "will have"],
        answer: 0,
        explain: "Situation imaginaire : conditionnel 2, if + past simple, would + base verbale. Pas de would après if.",
      },
      {
        q: "Complète : « If you heat ice, it ___ . »",
        choices: ["would melt", "melted", "is melted", "melts"],
        answer: 3,
        explain: "Vérité générale : conditionnel 0, présent simple dans les deux parties.",
      },
      {
        q: "Quel est le passif de « Shakespeare wrote Hamlet » ?",
        choices: ["Hamlet is written by Shakespeare.", "Hamlet was written by Shakespeare.", "Hamlet was wrote by Shakespeare.", "Hamlet has written by Shakespeare."],
        answer: 1,
        explain: "Le verbe actif est au past simple : be au past simple (was) + participe passé (written).",
      },
      {
        q: "Complète : « English ___ all over the world. »",
        choices: ["speaks", "is speaking", "is spoken", "spoke"],
        answer: 2,
        explain: "L'anglais ne parle pas, il est parlé : passif au présent, is + participe passé spoken.",
      },
      {
        q: "« I am tired, » she said. Quelle est la bonne phrase au discours indirect ?",
        choices: ["She said she was tired.", "She said me she is tired.", "She told she was tired.", "She said that I am tired."],
        answer: 0,
        explain: "Après said, le présent recule au past simple et I devient she. On dit 'said' sans complément de personne, ou 'told me'.",
      },
      {
        type: "input",
        q: "Complète (un mot) : « If I ___ (be) you, I would apply for the job. »",
        answer: "were",
        accept: ["was"],
        explain: "Conditionnel 2 : past simple après if. Avec be, on emploie de préférence were à toutes les personnes (If I were you).",
      },
      {
        type: "input",
        q: "Mets le verbe au passif futur (trois mots) : « The results ___ (announce) next week. »",
        answer: "will be announced",
        accept: ["'ll be announced", "’ll be announced"],
        explain: "Passif avec will : will be + participe passé. Les résultats seront annoncés.",
      },
    ],
    flashcards: [
      { q: "Conditionnel 1 : structure et exemple", a: "If + présent simple, will + base verbale. If I have time, I will call you." },
      { q: "Conditionnel 2 : structure et exemple", a: "If + past simple, would + base verbale. If I had time, I would call you." },
      { q: "Comment former le passif ?", a: "be conjugué au temps voulu + participe passé. The house was built in 1950." },
      { q: "Comment traduire « On m'a dit que... » ?", a: "I was told that... (passif)" },
      { q: "say ou tell ?", a: "say something (He said he was ill) ; tell somebody something (He told me he was ill)." },
      { q: "unless", a: "« Sauf si, à moins que ». I won't come unless you invite me." },
    ],
    exercises: [
      {
        title: "Transformations : passif et discours indirect",
        statement: String.raw`**A. Mets ces phrases à la voix passive.**

1. They build new houses every year.
2. A journalist interviewed the minister yesterday.
3. They have cancelled the meeting.
4. The company will hire fifty people.

**B. Rapporte ces paroles au discours indirect.**

5. "I work in a bank," Tom said.
6. "I will help you," she told me.
7. "Where do you live?" he asked me.
8. "Can you drive?" she asked him.`,
        solution: String.raw`**A.**

1. New houses **are built** every year.
2. The minister **was interviewed** by a journalist yesterday.
3. The meeting **has been cancelled**.
4. Fifty people **will be hired** (by the company).

Dans les phrases 1 et 3, on ne garde pas *by them* : cela n'apporte aucune information.

**B.**

5. Tom said (that) he **worked** in a bank.
6. She told me (that) she **would** help me.
7. He asked me where I **lived**. (ordre sujet + verbe, pas de *do*)
8. She asked him **if** he **could** drive. (question fermée : *if*)`,
      },
      {
        title: "Expression écrite guidée : et si... ?",
        statement: String.raw`Écris 80 à 100 mots pour répondre à la question : *What would you do if you had one year of free time and enough money?*

Tu dois utiliser :

- au moins trois phrases au conditionnel 2 ;
- une phrase au conditionnel 1 sur un projet réel ;
- une phrase au passif.`,
        solution: String.raw`**Exemple de réponse**

*If I had one year of free time and enough money, I would travel. First, I would visit Scotland, because I have always wanted to see the Highlands. If I were brave enough, I would go alone and stay with local families to improve my English. I would also take a painting course, because I was never taught to draw at school. Of course, this is only a dream. In real life, if I pass the DAEU this year, I will start a degree in September, and that will be another kind of adventure.*

**Points à vérifier**

- *If I had ..., I would travel* : past simple après *if*, *would* dans l'autre partie.
- *If I were brave enough* : *were* avec *I*.
- *I was never taught* : passif au past simple.
- *if I pass ..., I will start* : conditionnel 1 pour le projet réel.`,
      },
    ],
  },

  // ───────────────────────────── 5
  {
    id: "comparatives-relatives-questions",
    part: "Grammaire",
    title: "Comparer, préciser, questionner, quantifier",
    summary: "Employer comparatifs et superlatifs, pronoms relatifs, questions bien construites, articles et quantifieurs.",
    minutes: 40,
    objectives: [
      "Former le comparatif et le superlatif des adjectifs courts, longs et irréguliers",
      "Relier deux phrases avec who, which, that, whose ou where",
      "Poser une question correcte, y compris une question portant sur le sujet",
      "Choisir entre a, an, the ou l'absence d'article",
      "Utiliser some, any, much, many, a few, a little",
    ],
    lesson: String.raw`## Comparatifs et superlatifs

### Formation

| Type d'adjectif | Comparatif | Superlatif |
|---|---|---|
| Court (une syllabe) : cheap | cheap**er** than | **the** cheap**est** |
| Court finissant par voyelle + consonne : big | big**ger** than | the big**gest** |
| Deux syllabes en -y : easy | eas**ier** than | the eas**iest** |
| Long (deux syllabes et plus) : expensive | **more** expensive than | **the most** expensive |

### Irréguliers

| Adjectif | Comparatif | Superlatif |
|---|---|---|
| good | better | the best |
| bad | worse | the worst |
| far | further | the furthest |
| much, many | more | the most |
| little | less | the least |

### Exemples

- *The train is **faster than** the bus.* (Le train est plus rapide que le bus.)
- *This flat is **more expensive than** mine.* (Cet appartement est plus cher que le mien.)
- *It is **the best** film I have ever seen.* (C'est le meilleur film que j'aie jamais vu.)
- *She is **the tallest** girl **in** the class.* (Elle est la plus grande de la classe : *in* et non *of* pour un lieu ou un groupe.)

### Égalité et infériorité

- ***as** + adjectif + **as*** : *He is as old as me.* (Il a le même âge que moi.) *It is not as difficult as it looks.* (Ce n'est pas aussi difficile que ça en a l'air.)
- ***less** + adjectif + **than*** : *This book is less interesting than the first one.*

Pour nuancer : *much better* (bien meilleur), *a bit cheaper* (un peu moins cher), *far more interesting* (beaucoup plus intéressant).

## Les pronoms relatifs

Ils relient deux phrases et évitent une répétition.

| Pronom | Remplace | Exemple | Traduction |
|---|---|---|---|
| who | une personne | The man **who** lives here is a teacher. | L'homme qui habite ici est professeur. |
| which | une chose, un animal | The book **which** is on the table is mine. | Le livre qui est sur la table est à moi. |
| that | personne ou chose | The film **that** I saw was great. | Le film que j'ai vu était super. |
| whose | possession | The girl **whose** father is a doctor. | La fille dont le père est médecin. |
| where | un lieu | The town **where** I was born. | La ville où je suis né. |

- *that* peut remplacer *who* ou *which* dans une relative qui identifie la personne ou la chose.
- Quand le pronom est **complément**, on peut le supprimer : *The film (that) I saw.* *The people (who) we met.*
- Quand il est **sujet**, il est obligatoire : *The man **who** called you.*
- Entre deux virgules (information en plus), *that* est impossible : *My brother, **who** lives in Paris, is a nurse.*

## Poser des questions

### L'ordre des mots

**Mot interrogatif + auxiliaire + sujet + verbe** : *Where **do** you **work**?* *What **did** she **say**?* *When **will** they **arrive**?* *Why **are** you **laughing**?*

| Mot interrogatif | Sens | Exemple |
|---|---|---|
| what | quoi, quel | What do you do? |
| who | qui | Who did you see? |
| where | où | Where is the station? |
| when | quand | When does it start? |
| why | pourquoi | Why did you stop? |
| which | lequel (choix limité) | Which bus goes to the centre? |
| whose | à qui | Whose bag is this? |
| how | comment | How do you spell it? |
| how much / how many | combien | How much does it cost? How many children do you have? |
| how long | combien de temps | How long have you lived here? |
| how often | à quelle fréquence | How often do you train? |
| how old / how far | quel âge / à quelle distance | How far is it? |

### Les questions sujet

Quand *who* ou *what* est le **sujet** du verbe, on ne met pas d'auxiliaire *do* : l'ordre est celui d'une phrase affirmative.

- *Who **called** you?* (Qui t'a appelé ? *who* est sujet.)
- *Who **did you call**?* (Qui as-tu appelé ? *who* est complément.)
- *What **happened**?* (Que s'est-il passé ?)

### La préposition en fin de question

*Where do you come **from**?* *Who are you talking **to**?* *What is it **about**?*

## Les articles

| Article | Emploi | Exemple |
|---|---|---|
| a / an | une chose parmi d'autres, première mention ; métier | I have **a** car. She is **a** nurse. **an** hour. |
| the | chose précise, connue ou unique | **The** car is red. **the** sun. |
| pas d'article | généralité au pluriel ou avec un indénombrable | I like **music**. **Dogs** are friendly. |

*an* devant un son voyelle : *an apple, an hour* (le h est muet), mais *a university* (son « you »).

Sans article aussi : *go to work, go to school, at home, have breakfast, play football, speak English.*

## Les quantifieurs

En anglais, il faut savoir si le nom est **dénombrable** (*a book, two books*) ou **indénombrable** (*water, money, information, advice, luggage, work, furniture*). Un indénombrable n'a ni pluriel ni article *a*.

| Quantifieur | Dénombrable pluriel | Indénombrable |
|---|---|---|
| beaucoup de (questions, négations) | **many** friends | **much** time |
| beaucoup de (partout) | **a lot of** friends | **a lot of** time |
| quelques, un peu de | **a few** days | **a little** money |
| peu de | **few** people | **little** hope |
| combien ? | **How many** books? | **How much** money? |

### some et any

- **some** dans les phrases affirmatives : *I have some questions.*
- **any** dans les questions et les négations : *Do you have any questions?* *I don't have any money.*
- **some** dans une question quand on offre ou demande quelque chose : *Would you like some tea?* *Can I have some water?*

Les composés suivent la même règle : *something / anything, somebody / anybody, somewhere / anywhere*.
`,
    keyPoints: [
      "Adjectif court : -er than, the -est. Adjectif long : more ... than, the most. Irréguliers : good, better, the best ; bad, worse, the worst.",
      "as ... as pour l'égalité, not as ... as et less ... than pour l'infériorité.",
      "who pour les personnes, which pour les choses, that pour les deux, whose pour la possession, where pour le lieu.",
      "Question : mot interrogatif + auxiliaire + sujet + verbe. Question sujet : pas de do (Who called?).",
      "some dans l'affirmation, any dans la question et la négation.",
      "many et a few avec les dénombrables ; much et a little avec les indénombrables.",
    ],
    pitfalls: [
      "Cumuler les deux formes : 'more easier' est faux, on dit 'easier' ; 'more good' est faux, on dit 'better'.",
      "Écrire 'that' au lieu de 'than' dans une comparaison : 'bigger than'.",
      "Mettre un pluriel ou 'a' à un indénombrable : 'informations', 'an advice', 'a work' sont faux ; on dit 'information', 'some advice', 'a job'.",
      "Mettre 'the' devant une généralité : 'I love the music' (en général) est faux, on dit 'I love music'.",
    ],
    sources: [
      bc("Modifying comparatives", "grammar/b1-b2/modifying-comparatives"),
      bc("Relative clauses: defining relative clauses", "grammar/b1-b2/relative-clauses-defining-relative-clauses"),
      bc("Relative clauses: non-defining relative clauses", "grammar/b1-b2/relative-clauses-non-defining-relative-clauses"),
      ORLEANS,
    ],
    quiz: [
      {
        q: "Complète : « This exercise is ___ than the last one. »",
        choices: ["more easy", "easier", "more easier", "easiest"],
        answer: 1,
        explain: "Adjectif de deux syllabes en -y : le y devient -ier. On ne cumule jamais more et -er.",
      },
      {
        q: "Complète : « It's ___ film I have ever seen. »",
        choices: ["the most good", "better", "the goodest", "the best"],
        answer: 3,
        explain: "Superlatif irrégulier de good : the best.",
      },
      {
        q: "Complète : « The woman ___ lives next door is a doctor. »",
        choices: ["who", "which", "whose", "where"],
        answer: 0,
        explain: "L'antécédent est une personne et le pronom est sujet de lives : who (ou that).",
      },
      {
        q: "Complète : « That's the man ___ car was stolen. »",
        choices: ["who", "which", "whose", "that"],
        answer: 2,
        explain: "Il y a un lien de possession (la voiture de cet homme) : whose, « dont ».",
      },
      {
        q: "Complète : « How ___ sugar do you take in your coffee? »",
        choices: ["many", "much", "few", "any"],
        answer: 1,
        explain: "Sugar est indénombrable : how much. On dirait how many avec un pluriel dénombrable.",
      },
      {
        q: "Quelle question est correcte pour demander « Qui a cassé la vitre ? »",
        choices: ["Who did break the window?", "Who did broke the window?", "Who the window broke?", "Who broke the window?"],
        answer: 3,
        explain: "Who est le sujet du verbe : pas d'auxiliaire do, le verbe se met directement au past simple.",
      },
      {
        type: "input",
        q: "Complète avec un quantifieur (un mot) : « Is there ___ milk in the fridge? »",
        answer: "any",
        accept: ["some"],
        explain: "Dans une question neutre, on emploie any. (Some serait possible si l'on s'attend à une réponse positive.)",
      },
      {
        type: "input",
        q: "Mets l'adjectif au comparatif (un mot) : « My results are ___ (bad) than last year. »",
        answer: "worse",
        explain: "Comparatif irrégulier : bad, worse, the worst.",
      },
    ],
    flashcards: [
      { q: "good, bad, far : comparatif et superlatif", a: "better, the best / worse, the worst / further, the furthest" },
      { q: "who, which, whose, where", a: "who : personne ; which : chose ; whose : possession (dont) ; where : lieu (où)." },
      { q: "Ordre des mots dans une question", a: "Mot interrogatif + auxiliaire + sujet + verbe : Where do you live?" },
      { q: "Who called you? / Who did you call?", a: "Qui t'a appelé ? (who sujet, pas de do) / Qui as-tu appelé ? (who complément)" },
      { q: "much / many / a little / a few", a: "much et a little + indénombrable (much time, a little money) ; many et a few + pluriel (many people, a few days)." },
      { q: "Cinq noms indénombrables qui piègent les francophones", a: "information, advice, luggage, furniture, work (jamais de -s ni de a)." },
    ],
    exercises: [
      {
        title: "Questions à formuler et phrases à relier",
        statement: String.raw`**A. Pose la question qui correspond à la partie en gras.**

1. She lives **in Manchester**.
2. He started his job **in March**.
3. **Emma** phoned the manager.
4. They have **three** children.
5. The ticket costs **twenty pounds**.

**B. Relie les deux phrases avec un pronom relatif.**

6. I have a neighbour. He speaks five languages.
7. This is the school. I learnt English there.
8. I met a woman. Her son is a famous actor.
9. The phone was very expensive. I bought it last week.`,
        solution: String.raw`**A.**

1. **Where does she live?**
2. **When did he start his job?**
3. **Who phoned the manager?** (question sujet : pas de *did*)
4. **How many children do they have?**
5. **How much does the ticket cost?** (ou *How much is the ticket?*)

**B.**

6. I have a neighbour **who** speaks five languages. (ou *that*)
7. This is the school **where** I learnt English.
8. I met a woman **whose** son is a famous actor.
9. The phone **(that / which)** I bought last week was very expensive. (pronom complément : on peut le supprimer)`,
      },
      {
        title: "Expression écrite guidée : comparer deux villes",
        statement: String.raw`Écris 80 à 100 mots pour comparer deux villes ou deux lieux que tu connais (par exemple ta ville et une grande ville).

Tu dois utiliser :

- au moins deux comparatifs de supériorité (un adjectif court, un adjectif long) ;
- *as ... as* ou *not as ... as* ;
- un superlatif ;
- une proposition relative avec *where* ou *which* ;
- *much*, *many*, *a few* ou *a little*.`,
        solution: String.raw`**Exemple de réponse**

*I live in Arras, which is a medium-sized town in the north of France. It is much smaller and quieter than Lille. In Lille, there are many shops, cinemas and museums, so life is more exciting, but it is also more expensive. Flats in Arras are not as expensive as flats in Lille, and there is not much traffic. The main square, where there is a market every Saturday, is the most beautiful place in the town. There are only a few jobs in my field here, so I might move one day, but I would miss the calm.*

**Points à vérifier**

- *smaller, quieter* (adjectifs courts) ; *more exciting, more expensive* (adjectifs longs).
- *not as expensive as* : comparatif d'infériorité naturel.
- *the most beautiful place **in** the town* : *in* après un superlatif pour un lieu.
- *many shops* (dénombrable), *not much traffic* (indénombrable), *a few jobs*.`,
      },
    ],
  },

  // ───────────────────────────── 6
  {
    id: "travel-tourism",
    part: "Thèmes du niveau 2",
    title: "Travel and tourism",
    summary: "Acquérir le vocabulaire du voyage et savoir raconter un séjour, se débrouiller sur place et discuter du tourisme.",
    minutes: 30,
    objectives: [
      "Connaître le vocabulaire essentiel des transports, de l'hébergement et des activités",
      "Se débrouiller dans des situations courantes : réserver, demander son chemin, signaler un problème",
      "Raconter un voyage au passé",
      "Donner son avis sur les avantages et les inconvénients du tourisme",
    ],
    lesson: String.raw`## Pourquoi ce thème ?

« Tourisme et voyage » est le premier thème du niveau 2. À l'oral, on peut te demander de raconter un voyage, de décrire une affiche touristique ou de donner ton avis sur le tourisme de masse. Il te faut donc du vocabulaire, quelques expressions toutes prêtes et des idées simples.

## Vocabulaire essentiel

### Se déplacer

| Anglais | Français |
|---|---|
| a journey | un trajet, un voyage (le déplacement) |
| a trip | un voyage, une excursion (aller et retour) |
| travel (indénombrable), to travel | les voyages, voyager |
| a flight | un vol |
| to take off / to land | décoller / atterrir |
| a single ticket / a return ticket | un aller simple / un aller-retour |
| a platform | un quai |
| a delay, to be delayed | un retard, être retardé |
| to miss (a train) | rater (un train) |
| luggage (indénombrable), a suitcase | les bagages, une valise |
| a boarding pass | une carte d'embarquement |
| customs | la douane |
| abroad | à l'étranger |
| to hire a car (UK), to rent a car (US) | louer une voiture |

### Se loger et visiter

| Anglais | Français |
|---|---|
| accommodation (indénombrable) | l'hébergement |
| to book, a booking | réserver, une réservation |
| a single / double room | une chambre simple / double |
| a guest house, a bed and breakfast | une maison d'hôtes, une chambre d'hôtes |
| a youth hostel | une auberge de jeunesse |
| a campsite | un camping |
| to go sightseeing | visiter, faire du tourisme |
| a guided tour | une visite guidée |
| a landmark | un monument, un site emblématique |
| the seaside, the countryside | le bord de mer, la campagne |
| a landscape, the scenery | un paysage |
| crowded | bondé, plein de monde |
| a package holiday | un séjour tout compris |
| a souvenir | un souvenir (objet) |
| a memory | un souvenir (dans la tête) |

Trois mots à ne pas confondre : *travel* est général et indénombrable (*I love travel*, *travel broadens the mind*) ; *a journey* est le trajet d'un point à un autre (*a three-hour journey*) ; *a trip* est le déplacement complet, souvent court (*a business trip, a day trip*).

## Expressions utiles

### Les prépositions du voyage

- *to go **on** holiday* (partir en vacances), *to be **on** holiday*
- *to go **to** Spain*, mais *to go abroad* et *to go home* (sans *to*)
- *to travel **by** train, by plane, by car*, mais ***on** foot*
- *to arrive **in** London* (ville, pays), *to arrive **at** the airport* (lieu précis)
- *to stay **at** a hotel, **with** friends*

### Sur place

| Situation | Phrase | Traduction |
|---|---|---|
| Réserver | I'd like to book a double room for two nights, please. | Je voudrais réserver une chambre double pour deux nuits. |
| À l'accueil | I have a booking in the name of Martin. | J'ai une réservation au nom de Martin. |
| Le prix | How much is a return ticket to Oxford? | Combien coûte un aller-retour pour Oxford ? |
| Le chemin | Excuse me, how do I get to the station? | Excusez-moi, comment va-t-on à la gare ? |
| Indiquer | Go straight on, then turn left at the traffic lights. | Allez tout droit, puis tournez à gauche au feu. |
| Un problème | I'm afraid there is a problem with my room. | Je crains qu'il y ait un problème avec ma chambre. |
| Un retard | Our flight has been delayed. | Notre vol a été retardé. |

### Raconter un voyage

- *Last summer, I went to ... with ...* (L'été dernier, je suis allé à ... avec ...)
- *We stayed in a small hotel near the beach.* (Nous avons logé dans un petit hôtel près de la plage.)
- *The best part was ...* (Le meilleur moment a été ...)
- *What I liked most was the food.* (Ce que j'ai préféré, c'est la nourriture.)
- *I had never seen such a beautiful place.* (Je n'avais jamais vu un endroit aussi beau.)
- *I'd love to go back one day.* (J'adorerais y retourner un jour.)
- *I have never been to ..., but I'd like to go.* (Je ne suis jamais allé à ..., mais j'aimerais y aller.)

## Texte modèle

**A weekend in Edinburgh**

*Last October, I spent a long weekend in Edinburgh with my sister. We took the train to London and then flew to Scotland. The journey was long, but it was worth it. We stayed in a small guest house near the old town, which was cheaper than a hotel. On the first day, we went sightseeing: we visited the castle and walked along the Royal Mile. The streets were crowded, but the atmosphere was friendly. The next day, we went on a guided tour of the Highlands. The landscape was amazing, even in the rain! What I liked most was talking to local people. At first I was afraid to speak English, but everybody was patient with me. I came home tired but happy, and I would love to go back in the summer.*

Observe : le récit est au **past simple** (*spent, took, stayed, visited*), la description au passé avec *was / were*, et le projet final avec *would love to*.

## Idées pour discuter du tourisme

| Avantages | Inconvénients |
|---|---|
| It creates jobs for local people. (Cela crée des emplois.) | Popular places are overcrowded in summer. (Les lieux connus sont bondés.) |
| You discover other cultures and become more open-minded. | Flying is bad for the environment. |
| It helps you improve your English. | Prices go up for local people. |
| You relax and forget your daily routine. | Some tourists do not respect the places they visit. |

Mots utiles : *mass tourism* (tourisme de masse), *sustainable tourism* (tourisme durable), *a carbon footprint* (une empreinte carbone), *local people* (les habitants), *to damage* (abîmer), *to protect* (protéger).

## Questions typiques à l'oral, avec amorces

1. **Do you like travelling? Why?** *Yes, I do. I enjoy discovering new places because ...* / *Not really. I prefer staying at home because ...*
2. **Tell me about your best holiday.** *My best holiday was in ... I went there with ... We stayed ... The best part was ...*
3. **Which country would you like to visit?** *I have always wanted to go to ... because ... If I had enough money, I would ...*
4. **Do you prefer the seaside, the mountains or cities?** *I prefer ... because it is more relaxing than ... I am not very keen on ...*
5. **Is tourism good for a country?** *On the one hand, it creates jobs ... On the other hand, it can damage ...*
6. **How can we travel in a more responsible way?** *I think we should take the train more often ... We could also ...*
`,
    keyPoints: [
      "travel est général et indénombrable, a journey est le trajet, a trip est un déplacement complet, souvent court.",
      "luggage et accommodation sont indénombrables : pas de -s, pas de a.",
      "Prépositions : go on holiday, travel by train, on foot, arrive in London, arrive at the airport, go abroad.",
      "Un voyage se raconte au past simple ; une expérience sans date au present perfect (I have never been to...).",
      "Pour discuter : on the one hand... on the other hand..., avec deux avantages et deux inconvénients du tourisme.",
    ],
    pitfalls: [
      "Dire 'I went in London' ou 'I have been in holidays' : on dit 'I went to London' et 'I was on holiday'.",
      "Confondre souvenir et memory : 'a souvenir' est un objet, 'a memory' est un souvenir dans la tête.",
      "Écrire 'luggages' ou 'a travel' : on dit 'my luggage' et 'a trip' ou 'a journey'.",
      "Dire 'I visited my friends' pour un monument : on visite un lieu (visit a museum), et l'on fait du tourisme avec 'go sightseeing'.",
    ],
    sources: [
      bc("Vocabulaire B1-B2", "vocabulary/b1-b2"),
      bc("Vocabulaire A1-A2", "vocabulary/a1-a2"),
      bc("Listening B1", "listening/b1"),
      ARTOIS,
    ],
    quiz: [
      {
        q: "Comment dit-on « les bagages » en anglais ?",
        choices: ["the luggages", "the baggages", "the luggage", "the suitcase"],
        answer: 2,
        explain: "Luggage est indénombrable : il ne prend jamais de -s. A suitcase est une valise.",
      },
      {
        q: "Complète : « Last year we went ___ holiday to Spain. »",
        choices: ["on", "in", "at", "to"],
        answer: 0,
        explain: "L'expression est to go on holiday (partir en vacances).",
      },
      {
        q: "Complète : « The ___ took six hours because of the traffic. »",
        choices: ["travel", "voyage", "luggage", "journey"],
        answer: 3,
        explain: "A journey est le trajet d'un point à un autre. Travel est un nom indénombrable et général.",
      },
      {
        q: "Complète : « I'd like to ___ a double room for two nights, please. »",
        choices: ["rent", "book", "command", "keep"],
        answer: 1,
        explain: "Réserver une chambre se dit to book a room. « Command » est un faux ami (commander se dit to order).",
      },
      {
        q: "Quelle est la meilleure réponse à la question « How was your trip? »",
        choices: ["Yes, I do.", "By train.", "It was great, thanks. The weather was lovely.", "For two weeks."],
        answer: 2,
        explain: "« How was...? » demande une appréciation : on répond par un avis (It was great).",
      },
      {
        q: "Que signifie « abroad » ?",
        choices: ["à l'étranger", "à bord", "au large", "au bord de la mer"],
        answer: 0,
        explain: "Abroad signifie à l'étranger : to go abroad, to live abroad, sans préposition.",
      },
      {
        type: "input",
        q: "Complète (un mot, « retardé ») : « Our flight was ___ by two hours because of the fog. »",
        answer: "delayed",
        explain: "To be delayed : être retardé. C'est une forme passive, be + participe passé.",
      },
      {
        type: "input",
        q: "Complète avec le participe passé de be : « I have never ___ to Scotland. »",
        answer: "been",
        explain: "Pour dire qu'on est (ou non) déjà allé quelque part, on emploie have been to.",
      },
    ],
    flashcards: [
      { q: "a journey / a trip / travel", a: "le trajet / le voyage complet, souvent court / les voyages en général (indénombrable)" },
      { q: "accommodation", a: "l'hébergement (indénombrable : pas de -s)" },
      { q: "to go sightseeing", a: "faire du tourisme, visiter une ville" },
      { q: "a return ticket / a single ticket", a: "un aller-retour / un aller simple" },
      { q: "Comment réserver une chambre poliment ?", a: "I'd like to book a double room for two nights, please." },
      { q: "crowded / overcrowded", a: "bondé, plein de monde / surpeuplé" },
    ],
    exercises: [
      {
        title: "Dialogue à compléter : à la réception",
        statement: String.raw`Complète le dialogue avec les mots suivants :

*booking, key, breakfast, nights, single, floor, afraid, how much*

**Receptionist:** Good evening. Can I help you?
**Guest:** Good evening. I have a (1) ___ in the name of Lefebvre.
**Receptionist:** Let me check. Yes, a (2) ___ room for three (3) ___ .
**Guest:** That's right. (4) ___ is it per night?
**Receptionist:** It's sixty pounds, and (5) ___ is included. It is served from seven to ten.
**Guest:** Perfect. Is the room quiet? I'm (6) ___ I'm a light sleeper.
**Receptionist:** Don't worry, it's on the third (7) ___ , at the back. Here is your (8) ___ . Enjoy your stay!`,
        solution: String.raw`1. **booking** (une réservation)
2. **single** (une chambre pour une personne)
3. **nights**
4. **How much** (combien : le prix)
5. **breakfast** (le petit-déjeuner)
6. **afraid** (*I'm afraid* = je crains que, formule polie)
7. **floor** (l'étage)
8. **key** (la clé)

Entraîne-toi à jouer les deux rôles à voix haute.`,
      },
      {
        title: "Expression écrite : raconter un voyage",
        statement: String.raw`Écris environ 100 mots pour raconter un voyage ou une sortie que tu as faits (ou que tu inventes).

Plan conseillé :

1. Où, quand, avec qui, comment (transport).
2. L'hébergement et deux activités.
3. Ce que tu as préféré et ton impression générale.

Utilise le past simple, au moins quatre mots du vocabulaire de la leçon et un comparatif ou un superlatif.`,
        solution: String.raw`**Exemple de réponse**

*Two years ago, I went to Brittany with my partner and our two children. We travelled by car, and the journey took seven hours. We stayed at a campsite near the seaside because it was cheaper than a hotel. Every morning, we went to the beach, and in the afternoon we went sightseeing in the small towns nearby. One day, we took a boat trip to an island. The scenery was wonderful and it was the best day of the holiday. The weather was not always sunny, but we did not mind. I have very good memories of that week.*

**Points à vérifier**

- Verbes au past simple : *went, travelled, stayed, took*.
- *by car*, *near the seaside*, *went sightseeing* : expressions de la leçon.
- *cheaper than*, *the best day of the holiday* : comparatif et superlatif.
- *memories* (souvenirs dans la tête) et non *souvenirs*.`,
      },
    ],
  },

  // ───────────────────────────── 7
  {
    id: "modern-world-technology",
    part: "Thèmes du niveau 2",
    title: "The modern world: technology and social media",
    summary: "Parler des technologies, d'internet, des réseaux sociaux et de l'intelligence artificielle, et peser le pour et le contre.",
    minutes: 30,
    objectives: [
      "Connaître le vocabulaire des appareils, d'internet et des réseaux sociaux",
      "Décrire ses propres usages numériques",
      "Présenter les avantages et les inconvénients d'une technologie",
      "Donner un avis nuancé sur les réseaux sociaux et l'intelligence artificielle",
    ],
    lesson: String.raw`## Pourquoi ce thème ?

Le « monde moderne » est un sujet de discussion idéal pour un oral : tout le monde a une expérience et un avis. L'examinateur attend que tu saches décrire tes habitudes, comparer avec le passé et présenter le pour et le contre.

## Vocabulaire essentiel

### Les appareils et internet

| Anglais | Français |
|---|---|
| a device | un appareil |
| a smartphone, a mobile (phone) | un smartphone, un portable |
| a laptop | un ordinateur portable |
| a screen | un écran |
| a keyboard | un clavier |
| to charge, a charger | recharger, un chargeur |
| to go online, to be online | aller en ligne, être connecté |
| a website, a link | un site web, un lien |
| a search engine | un moteur de recherche |
| to look something up | chercher une information |
| to download / to upload | télécharger / mettre en ligne |
| a password | un mot de passe |
| to log in / to log out | se connecter / se déconnecter |
| an app | une application |
| a tool | un outil |
| to work remotely | travailler à distance |

### Les réseaux sociaux

| Anglais | Français |
|---|---|
| social media, a social network | les réseaux sociaux, un réseau social |
| to post, a post | publier, une publication |
| to share | partager |
| to like, to comment | aimer, commenter |
| a follower, to follow | un abonné, suivre |
| to go viral | devenir viral |
| to keep in touch with | rester en contact avec |
| to scroll | faire défiler |
| privacy | la vie privée |
| personal data | les données personnelles |
| fake news | les fausses informations |
| a scam | une arnaque |
| cyberbullying | le cyberharcèlement |
| to be addicted to | être dépendant de |
| screen time | le temps d'écran |

### L'intelligence artificielle

| Anglais | Français |
|---|---|
| artificial intelligence (AI) | l'intelligence artificielle (IA) |
| a chatbot | un agent conversationnel |
| to replace | remplacer |
| to save time | gagner du temps |
| to rely on | dépendre de, compter sur |
| reliable / unreliable | fiable / peu fiable |
| a threat | une menace |
| a breakthrough | une avancée majeure |

Remarque : *information*, *news*, *data* et *software* ne prennent pas de -s de pluriel. On dit *The news **is** good* et *a piece of information*.

## Expressions utiles

### Parler de ses habitudes

- *I use my phone to check my emails and read the news.* (J'utilise mon téléphone pour consulter mes mails et lire les actualités.)
- *I spend about two hours a day **on** social media.* (Je passe environ deux heures par jour sur les réseaux sociaux.)
- *I am not very good with computers.* (Je ne suis pas très à l'aise avec les ordinateurs.)
- *I couldn't live without my phone.* (Je ne pourrais pas vivre sans mon téléphone.)
- *I try to switch off my phone in the evening.* (J'essaie d'éteindre mon téléphone le soir.)

### Comparer avec le passé

- *People used to write letters; now they send messages.* (Avant, on écrivait des lettres ; maintenant, on envoie des messages.)
- *Twenty years ago, there were no smartphones.* (Il y a vingt ans, il n'y avait pas de smartphones.)
- *Life is easier than before, but also faster.* (La vie est plus facile qu'avant, mais aussi plus rapide.)

### Présenter le pour et le contre

| Pour | Contre |
|---|---|
| Thanks to the internet, we can ... (Grâce à internet, on peut ...) | The problem is that ... (Le problème, c'est que ...) |
| It allows people to ... (Cela permet aux gens de ...) | It can be dangerous for ... (Cela peut être dangereux pour ...) |
| One of the main advantages is ... | One major drawback is ... (Un inconvénient majeur est ...) |
| It makes life easier. | It makes people lazy. |
| It is a useful tool for learning. | Not everything you read online is true. |

Attention : *allow* se construit avec une personne et *to* : *It allows **us to** work from home.* On ne dit pas *It allows to work*.

## Texte modèle

**Are we too connected?**

*Today, most people cannot imagine life without a smartphone. We use it to talk to our friends, find our way, pay in shops and even learn a language. Thanks to social media, I can keep in touch with my cousins who live abroad, and I often look up information for my studies. However, there are also some drawbacks. Many people, including me, spend too much time scrolling instead of talking to their family. Teenagers can be victims of cyberbullying, and fake news spreads very quickly. Artificial intelligence is the latest change. It can save time, for example when it translates a text, but we should not rely on it for everything, because it sometimes makes mistakes. In my opinion, technology is a wonderful tool if we use it carefully. We should control our phones, not the opposite.*

Observe la construction : une idée générale, des avantages avec un exemple personnel, *However* pour passer aux inconvénients, puis *In my opinion* pour conclure.

## Questions typiques à l'oral, avec amorces

1. **How often do you use the internet, and what for?** *I use it every day. I mainly use it to ... and to ...*
2. **Are you on social media? Why or why not?** *Yes, I am on ... I use it to keep in touch with ...* / *No, I'm not, because I want to protect my privacy.*
3. **What are the dangers of social media for young people?** *The main danger is ... Another problem is ... Parents should ...*
4. **Could you live without your phone for a week?** *It would be difficult because ... But I think I would feel more relaxed.*
5. **Is artificial intelligence a threat or an opportunity?** *I think it is both. On the one hand, it can help doctors ... On the other hand, some jobs might disappear.*
6. **Has technology changed the way we learn?** *Yes, definitely. For example, I use ... to revise. When I was at school, we only had books.*
`,
    keyPoints: [
      "to spend time on social media, to be on a network, to look something up, to keep in touch with : expressions de base à maîtriser.",
      "information, news, data, software : pas de pluriel en -s ; the news is, a piece of information.",
      "Thanks to (grâce à) pour un avantage ; because of (à cause de) pour un inconvénient.",
      "It allows people to + verbe : il faut toujours un complément de personne après allow.",
      "Structure d'un avis nuancé : avantages, However, inconvénients, In my opinion.",
    ],
    pitfalls: [
      "Traduire 'actuellement' par 'actually' : actually signifie 'en fait' ; 'actuellement' se dit currently ou at the moment.",
      "Dire 'I am agree with this idea' : on dit 'I agree with this idea'.",
      "Écrire 'informations' ou 'the news are' : ces noms sont indénombrables ou singuliers en anglais.",
      "Dire 'It permits to communicate' : on dit 'It allows us to communicate'.",
    ],
    sources: [
      bc("Vocabulaire B1-B2", "vocabulary/b1-b2"),
      bc("Reading B1", "reading/b1"),
      bc("Contrasting ideas: although, despite and others", "grammar/b1-b2/contrasting-ideas-although-despite-others"),
      ARTOIS,
    ],
    quiz: [
      {
        q: "Que signifie « privacy » ?",
        choices: ["la privation", "la vie privée", "la propriété", "le secteur privé"],
        answer: 1,
        explain: "Privacy désigne la vie privée, la confidentialité : to protect your privacy.",
      },
      {
        q: "Complète : « I spend too much time ___ social media. »",
        choices: ["in", "at", "to", "on"],
        answer: 3,
        explain: "On dit on social media, on the internet, on my phone.",
      },
      {
        q: "Que signifie « actually » ?",
        choices: ["en fait", "actuellement", "activement", "bientôt"],
        answer: 0,
        explain: "Actually est un faux ami : il signifie en fait, en réalité. Actuellement se dit currently ou at the moment.",
      },
      {
        q: "Complète : « She ___ a photo of her dog on Instagram yesterday. »",
        choices: ["has posted", "posts", "posted", "is posting"],
        answer: 2,
        explain: "« Yesterday » impose le past simple : posted.",
      },
      {
        q: "Complète : « Thanks ___ the internet, we can find information very quickly. »",
        choices: ["for", "to", "of", "at"],
        answer: 1,
        explain: "Grâce à se dit thanks to. (Thanks for sert à remercier : thanks for your help.)",
      },
      {
        q: "Quel mot est un synonyme de « drawback » ?",
        choices: ["advantage", "drawing", "background", "disadvantage"],
        answer: 3,
        explain: "A drawback est un inconvénient, comme a disadvantage.",
      },
      {
        type: "input",
        q: "Complète (un mot) : « AI stands for artificial ___ . »",
        answer: "intelligence",
        explain: "AI est le sigle de artificial intelligence, l'intelligence artificielle.",
      },
      {
        type: "input",
        q: "Complète (un mot, « mot de passe ») : « You should never share your ___ with anyone. »",
        answer: "password",
        accept: ["passwords"],
        explain: "Un mot de passe se dit a password.",
      },
    ],
    flashcards: [
      { q: "a device", a: "un appareil (téléphone, tablette, ordinateur)" },
      { q: "to keep in touch with", a: "rester en contact avec" },
      { q: "a drawback", a: "un inconvénient (synonyme : a disadvantage)" },
      { q: "thanks to / because of", a: "grâce à (positif) / à cause de (négatif)" },
      { q: "actually / currently", a: "en fait, en réalité / actuellement" },
      { q: "to rely on", a: "dépendre de, compter sur. We rely on our phones too much." },
    ],
    exercises: [
      {
        title: "Le mot juste",
        statement: String.raw`Complète chaque phrase avec l'un des mots suivants :

*password, addicted, fake, download, privacy, touch, device, rely*

1. You need a strong ___ to protect your account.
2. My son is ___ to video games: he plays five hours a day.
3. Don't believe everything you read: there is a lot of ___ news online.
4. You can ___ the app for free.
5. I don't post photos of my children because I care about their ___ .
6. Social media helps me keep in ___ with old friends.
7. A tablet is a useful ___ for reading.
8. We shouldn't ___ on AI for everything.`,
        solution: String.raw`1. **password** (mot de passe)
2. **addicted** (*to be addicted to* : être dépendant de)
3. **fake** (*fake news* : fausses informations)
4. **download** (télécharger)
5. **privacy** (vie privée)
6. **touch** (*to keep in touch with* : rester en contact avec)
7. **device** (appareil)
8. **rely** (*to rely on* : dépendre de)`,
      },
      {
        title: "Expression orale guidée : pour ou contre les réseaux sociaux ?",
        statement: String.raw`Prépare une réponse d'une minute et demie (environ 120 mots) à la question : *Do you think social media is good for society?*

Plan imposé :

1. Une phrase d'introduction.
2. Deux avantages, avec un exemple personnel.
3. *However* + deux inconvénients.
4. Ton avis, introduit par *In my opinion* ou *Personally*.

Dis ta réponse à voix haute, puis écris-la.`,
        solution: String.raw`**Exemple de réponse**

*Social media is part of our daily life, and it has both good and bad sides. First, it allows people to keep in touch. For example, my best friend moved to Canada three years ago, and thanks to social media we talk every week. It is also a useful tool to find information or even a job. However, there are some serious drawbacks. Many people are addicted to their phones and spend hours scrolling. In addition, fake news spreads very quickly, and it is sometimes difficult to know what is true. Personally, I think social media is good for society if we use it in a sensible way. We should teach children how to protect their privacy.*

**Points à vérifier**

- *it allows people **to** keep in touch* : complément de personne après *allow*.
- *thanks to* pour l'avantage ; *However* et *In addition* pour organiser.
- *sensible* signifie « raisonnable » (faux ami).
- *Personally, I think ...* : l'avis arrive à la fin, clairement annoncé.`,
      },
    ],
  },

  // ───────────────────────────── 8
  {
    id: "work-and-jobs",
    part: "Thèmes du niveau 2",
    title: "Work and jobs",
    summary: "Parler de son parcours professionnel, comprendre une offre d'emploi, rédiger une candidature et répondre aux questions d'un entretien.",
    minutes: 35,
    objectives: [
      "Connaître le vocabulaire de la recherche d'emploi et des conditions de travail",
      "Présenter son parcours et ses compétences",
      "Rédiger les phrases clés d'un CV et d'une lettre de motivation",
      "Répondre aux questions classiques d'un entretien d'embauche",
    ],
    lesson: String.raw`## Pourquoi ce thème ?

Le travail est au cœur du programme du niveau 2 : recherche d'emploi, CV, lettre de motivation, entretien, conditions de travail. C'est aussi un thème où tu as beaucoup à dire, car tu as une expérience. À l'oral, tu parleras presque toujours de ton parcours et de ton projet.

## Vocabulaire essentiel

### Chercher et trouver un emploi

| Anglais | Français |
|---|---|
| a job (dénombrable) / work (indénombrable) | un emploi / le travail |
| to look for a job | chercher un emploi |
| a job advert, a vacancy | une offre d'emploi, un poste à pourvoir |
| to apply for a job | postuler à un emploi |
| an application, an applicant | une candidature, un candidat |
| a CV (UK), a résumé (US) | un CV |
| a cover letter | une lettre de motivation |
| a job interview | un entretien d'embauche |
| skills | des compétences |
| a degree, a qualification | un diplôme universitaire, un diplôme |
| a training course | une formation |
| work experience, an internship | l'expérience professionnelle, un stage |
| to hire, to recruit | embaucher, recruter |
| an employer / an employee | un employeur / un salarié |
| to be unemployed, unemployment | être au chômage, le chômage |

### Les conditions de travail

| Anglais | Français |
|---|---|
| a salary, wages | un salaire (mensuel), une paie |
| to earn | gagner (de l'argent) |
| a full-time / part-time job | un emploi à temps plein / à temps partiel |
| a permanent / temporary contract | un contrat à durée indéterminée / temporaire |
| to work shifts, a night shift | travailler en horaires décalés, un poste de nuit |
| overtime | les heures supplémentaires |
| a day off, paid leave | un jour de congé, les congés payés |
| a colleague, a manager, a team | un collègue, un responsable, une équipe |
| to be promoted | être promu |
| to resign, to quit | démissionner |
| to be made redundant, to be fired | être licencié (économique), être renvoyé |
| to retire, retirement | prendre sa retraite, la retraite |
| to work from home | télétravailler |
| work-life balance | l'équilibre entre travail et vie privée |
| stressful, rewarding, demanding | stressant, gratifiant, exigeant |

## Parler de son métier

- *What do you do (for a living)?* (Que fais-tu dans la vie ?)
- *I am **a** nurse.* (Je suis infirmier : il faut l'article *a*.)
- *I work **as** a cashier **in** a supermarket.* (Je travaille comme caissier dans un supermarché.)
- *I work **for** a transport company.* (Je travaille pour une entreprise de transport.)
- *I am **in charge of** the orders.* (Je suis responsable des commandes.)
- *I have worked there **for** six years.* (J'y travaille depuis six ans.)
- *I used to work in a factory.* (Avant, je travaillais en usine.)
- *I am currently unemployed, and I am looking for a job in ...* (Je suis actuellement sans emploi et je cherche un poste dans ...)

## Le CV

Un CV anglais est court et factuel. Les rubriques habituelles :

| Rubrique | Contenu |
|---|---|
| Personal details | nom, adresse, téléphone, e-mail |
| Profile | deux lignes pour te présenter |
| Work experience | du poste le plus récent au plus ancien |
| Education and qualifications | diplômes, formations |
| Skills | langues, informatique, permis de conduire |
| Interests | loisirs utiles au poste |

On y emploie des verbes d'action au past simple, sans sujet : *Managed a team of five people. Served customers. Organised deliveries.*

## La lettre de motivation

| Moment | Phrase | Traduction |
|---|---|---|
| Appel | Dear Mr Brown, / Dear Ms Taylor, / Dear Sir or Madam, | Monsieur, Madame, |
| Objet | I am writing to apply for the position of receptionist advertised on your website. | Je vous écris pour postuler au poste de réceptionniste annoncé sur votre site. |
| Expérience | I have five years' experience in customer service. | J'ai cinq ans d'expérience dans le service client. |
| Qualités | I am reliable, hard-working and I enjoy working in a team. | Je suis fiable, travailleur et j'aime travailler en équipe. |
| Motivation | I would like to work for your company because ... | J'aimerais travailler pour votre entreprise parce que ... |
| Disponibilité | I am available for an interview at any time. | Je suis disponible pour un entretien à tout moment. |
| Clôture | I look forward to hearing from you. | Dans l'attente de votre réponse. |
| Formule finale | Yours sincerely, (nom connu) / Yours faithfully, (Dear Sir or Madam) | Cordialement, |

Dans une lettre formelle, on évite les contractions : *I am* plutôt que *I'm*.

## Texte modèle : une lettre courte

*Dear Ms Taylor,*

*I am writing to apply for the position of part-time shop assistant advertised in the local newspaper.*

*I worked as a cashier in a supermarket for six years, so I am used to serving customers and handling money. I am friendly, patient and reliable. I am currently studying for a diploma, which is why I am looking for a part-time job. I am available every afternoon and at weekends.*

*I enclose my CV, and I would be happy to give you more details in an interview.*

*I look forward to hearing from you.*

*Yours sincerely,*
*Julie Martin*

## L'entretien d'embauche

| Question | Amorce de réponse |
|---|---|
| Can you tell me about yourself? | I am ... years old and I live in ... I have worked as ... for ... |
| Why do you want this job? | I am interested in this job because ... I would like to develop my skills in ... |
| What are your strengths? | I am well organised and I learn quickly. For example, ... |
| What are your weaknesses? | I am sometimes too shy, but I am working on it. |
| Why did you leave your last job? | I wanted a new challenge. / My contract ended. |
| Where do you see yourself in five years? | I hope I will have a degree and a permanent job in ... |
| Do you have any questions? | Yes. What are the working hours? Is training provided? |

## Questions typiques à l'oral, avec amorces

1. **What is your job, or what was your last job?** *I work as ... / I used to work as ... My job consisted of ...*
2. **What did you like and dislike about it?** *What I liked most was ... The worst part was ...*
3. **What would be your ideal job?** *My dream job would be ... because I enjoy ...*
4. **Is it better to earn a lot of money or to enjoy your job?** *In my opinion, it is more important to ... because ...*
5. **Would you like to work from home?** *Yes, because I would save time ... / No, I would miss my colleagues ...*
6. **Why did you decide to go back to studying?** *I decided to take the DAEU because I want to ... With this diploma, I will be able to ...*
`,
    keyPoints: [
      "a job est dénombrable, work est indénombrable : I'm looking for a job, I have a lot of work.",
      "Métier : I am a nurse (avec a), I work as a nurse, I work for a company, I work in a hospital.",
      "to apply for a job, a job interview, a cover letter, skills, a degree : le vocabulaire central de la candidature.",
      "Lettre formelle : Dear Ms Taylor, ... I am writing to apply for ... I look forward to hearing from you. Yours sincerely,",
      "Depuis combien de temps : I have worked there for six years (present perfect + for).",
    ],
    pitfalls: [
      "Dire 'I am nurse' : en anglais, il faut l'article devant un métier, 'I am a nurse'.",
      "Dire 'a work' ou 'I search a work' : on dit 'I am looking for a job'.",
      "Dire 'I look forward to hear from you' : après 'look forward to', le verbe est en -ing, 'to hearing'.",
      "Confondre 'a formation' et 'a training course', 'a stage' (une scène) et 'an internship', 'to pass an exam' (réussir) et 'to take an exam' (passer).",
    ],
    sources: [
      bc("Writing B1", "writing/b1"),
      bc("Vocabulaire B1-B2", "vocabulary/b1-b2"),
      bc("Verbs and prepositions", "grammar/b1-b2/verbs-prepositions"),
      ARTOIS,
    ],
    quiz: [
      {
        q: "Complète : « I would like to apply ___ the position of receptionist. »",
        choices: ["to", "at", "for", "on"],
        answer: 2,
        explain: "Postuler à un poste se dit to apply for a job, a position.",
      },
      {
        q: "Comment dit-on « un entretien d'embauche » ?",
        choices: ["a job interview", "a work meeting", "a job entertainment", "a hiring talk"],
        answer: 0,
        explain: "Un entretien d'embauche est a job interview.",
      },
      {
        q: "Complète : « She works ___ a nurse in a large hospital. »",
        choices: ["like", "as", "for", "such"],
        answer: 1,
        explain: "Pour indiquer un métier, on dit work as. « Like » signifierait « à la manière de ».",
      },
      {
        q: "Quelle phrase est correcte ?",
        choices: ["I'm looking for a work.", "I'm searching a work.", "I look a job.", "I'm looking for a job."],
        answer: 3,
        explain: "Work est indénombrable : on dit a job. Chercher se dit look for.",
      },
      {
        q: "Une lettre commence par « Dear Mr Brown, ». Quelle formule finale convient en anglais britannique ?",
        choices: ["Yours sincerely,", "Kisses,", "Yours faithfully,", "See you,"],
        answer: 0,
        explain: "Quand on connaît le nom du destinataire, on termine par Yours sincerely. Yours faithfully suit Dear Sir or Madam.",
      },
      {
        q: "Complète : « My father ___ last year, at 64. Now he has plenty of free time. »",
        choices: ["resigned from school", "was hired", "retired", "applied"],
        answer: 2,
        explain: "To retire signifie prendre sa retraite.",
      },
      {
        type: "input",
        q: "Complète (un mot) : « I have worked in this shop ___ five years. »",
        answer: "for",
        explain: "Five years est une durée : for. On utiliserait since avec un point de départ (since 2020).",
      },
      {
        type: "input",
        q: "Complète (un mot) : « Someone who has no job is ___ . »",
        answer: "unemployed",
        accept: ["jobless"],
        explain: "Unemployed signifie au chômage, sans emploi. Le nom est unemployment.",
      },
    ],
    flashcards: [
      { q: "to apply for a job", a: "postuler à un emploi (an application : une candidature)" },
      { q: "skills / a degree", a: "des compétences / un diplôme universitaire" },
      { q: "Comment terminer une lettre formelle ?", a: "I look forward to hearing from you. Yours sincerely, (nom connu) ou Yours faithfully, (Dear Sir or Madam)." },
      { q: "to be made redundant / to resign / to retire", a: "être licencié / démissionner / prendre sa retraite" },
      { q: "a full-time job / a part-time job", a: "un emploi à temps plein / à temps partiel" },
      { q: "Comment dire « Je suis infirmier depuis dix ans » ?", a: "I have been a nurse for ten years." },
    ],
    exercises: [
      {
        title: "Lettre de motivation à compléter",
        statement: String.raw`Complète la lettre avec les mots suivants :

*apply, experience, forward, available, sincerely, skills, enclose, advertised*

*Dear Mr Wilson,*

*I am writing to (1) ___ for the position of hotel receptionist (2) ___ on your website.*

*I have three years' (3) ___ in a tourist office, where I welcomed visitors from many countries. I have good computer (4) ___ and I speak French and English.*

*I (5) ___ my CV. I am (6) ___ for an interview at any time.*

*I look (7) ___ to hearing from you.*

*Yours (8) ___ ,*
*Thomas Dubois*`,
        solution: String.raw`1. **apply** (*to apply for* : postuler à)
2. **advertised** (annoncé)
3. **experience** (*three years' experience* : trois ans d'expérience)
4. **skills** (compétences)
5. **enclose** (*I enclose my CV* : je joins mon CV)
6. **available** (disponible)
7. **forward** (*I look forward to hearing from you*)
8. **sincerely** (le nom du destinataire est connu)`,
      },
      {
        title: "Expression orale guidée : simulation d'entretien",
        statement: String.raw`Réponds à voix haute, puis par écrit, aux quatre questions suivantes (deux ou trois phrases chacune). Tu peux parler de ton vrai parcours ou imaginer un candidat.

1. Can you tell me about yourself?
2. What are your strengths?
3. Why did you decide to go back to studying?
4. Where do you see yourself in five years?`,
        solution: String.raw`**Exemple de réponses**

1. *My name is Sandrine, I am thirty-four and I live near Lens. I have worked as a care assistant in a retirement home for nine years. I am married and I have one daughter.*
2. *I think I am patient and reliable. In my job, I have to stay calm in difficult situations. I also enjoy working in a team.*
3. *I left school at seventeen without any qualifications. I have always regretted it. I decided to take the DAEU because I would like to become a nurse, and I need this diploma to apply to nursing school.*
4. *In five years, I hope I will be a qualified nurse. I would like to work in a hospital, perhaps in the children's ward.*

**Points à vérifier**

- *I have worked as ... for nine years* : present perfect, car la situation continue.
- *I left school at seventeen* : past simple pour un fait daté.
- *I would like to become **a** nurse* : article devant le métier.
- *I hope I will be ...* : *will* après *I hope*.`,
      },
    ],
  },

  // ───────────────────────────── 9
  {
    id: "arts-and-culture",
    part: "Thèmes du niveau 2",
    title: "Arts and culture: films, books and paintings",
    summary: "Présenter un film, un livre ou un tableau, en résumer le contenu et donner un avis argumenté.",
    minutes: 30,
    objectives: [
      "Connaître le vocabulaire du cinéma, de la littérature et de la peinture",
      "Présenter une œuvre : titre, auteur, genre, époque, sujet",
      "Décrire un tableau ou une image en situant les éléments",
      "Exprimer un avis positif, négatif ou nuancé et le justifier",
    ],
    lesson: String.raw`## Pourquoi ce thème ?

Le thème « arts » couvre le cinéma, la littérature et la peinture. À l'oral, on peut te demander de parler d'un film ou d'un livre que tu as aimé, ou de décrire une image. Tu n'as pas besoin d'être spécialiste : il faut savoir présenter, résumer simplement et dire ce que tu en penses.

## Vocabulaire essentiel

### Le cinéma

| Anglais | Français |
|---|---|
| a film (UK), a movie (US) | un film |
| a director | un réalisateur |
| an actor, an actress, the cast | un acteur, une actrice, la distribution |
| the main character | le personnage principal |
| the plot | l'intrigue |
| a scene | une scène |
| the soundtrack | la bande originale |
| subtitles | les sous-titres |
| a comedy, a thriller, a drama | une comédie, un thriller, un drame |
| a cartoon, an animated film | un dessin animé, un film d'animation |
| a science fiction film, a horror film | un film de science-fiction, d'horreur |
| the ending | la fin |
| to be released | sortir (pour un film) |
| a TV series | une série télévisée |

### La littérature

| Anglais | Français |
|---|---|
| a novel | un roman |
| a short story | une nouvelle |
| a writer, an author | un écrivain, un auteur |
| a poem, poetry | un poème, la poésie |
| a play | une pièce de théâtre |
| a chapter | un chapitre |
| a detective story | un roman policier |
| a biography | une biographie |
| a bestseller | un succès de librairie |
| to be published | être publié |

### La peinture

| Anglais | Français |
|---|---|
| a painting, a painter | un tableau, un peintre |
| a portrait, a landscape | un portrait, un paysage |
| a still life | une nature morte |
| a masterpiece | un chef-d'œuvre |
| an exhibition, an art gallery | une exposition, un musée d'art |
| bright / dark colours | des couleurs vives / sombres |
| in the foreground / in the background | au premier plan / à l'arrière-plan |
| to depict, to show | représenter, montrer |

### Les adjectifs pour donner son avis

| Positif | Négatif |
|---|---|
| moving (émouvant) | boring (ennuyeux) |
| funny (drôle) | disappointing (décevant) |
| gripping (captivant) | predictable (prévisible) |
| brilliant, outstanding (remarquable) | slow (lent) |
| thought-provoking (qui fait réfléchir) | confusing (difficile à suivre) |

Attention à la paire **-ing / -ed** : *The film was bor**ing**.* (Le film était ennuyeux.) *I was bor**ed**.* (Je m'ennuyais.) De même : *interesting / interested, moving / moved, disappointing / disappointed, surprising / surprised*.

## Présenter une œuvre

| Étape | Phrases utiles |
|---|---|
| Identifier | *I'd like to talk about ... It is a film directed by ... / a novel written by ...* |
| Situer | *It was released in 2000. / It was published in ... It is set in England in the 1980s.* |
| Résumer | *It tells the story of ... / It is about a boy who ... The main character is ...* |
| Détailler | *At the beginning, ... Then, ... In the end, ...* |
| Juger | *What I liked most was ... The acting is excellent. I found it very moving.* |
| Conseiller | *I would recommend it to anyone who likes ... It is worth seeing / reading.* |

Deux règles pratiques :

- On **résume une histoire au présent** : *The hero leaves his village and meets ...*
- On présente l'œuvre au **passif** : *It was directed by ..., it was written by ..., it was painted in ...*

## Texte modèle : parler d'un film

*I'd like to talk about "Billy Elliot", a British film directed by Stephen Daldry. It was released in 2000. The film is set in the north-east of England during the miners' strike of 1984. It tells the story of Billy, an eleven-year-old boy whose father and brother are miners. His father wants him to learn boxing, but Billy discovers that he loves ballet. At first, his family is against it, because they think dancing is not for boys. However, his teacher believes in him and helps him prepare for an audition in London. What I liked most was the relationship between Billy and his father, which changes a lot during the film. The soundtrack is great, and the ending is very moving. I would recommend this film because it shows that you should follow your dreams, whatever people say.*

## Décrire un tableau ou une image

### Situer les éléments

| Expression | Traduction |
|---|---|
| in the foreground / in the background | au premier plan / à l'arrière-plan |
| in the middle, in the centre | au milieu, au centre |
| on the left / on the right | à gauche / à droite |
| at the top / at the bottom | en haut / en bas |
| in the top left-hand corner | dans le coin en haut à gauche |
| next to, behind, in front of | à côté de, derrière, devant |

On décrit ce que l'on voit avec *there is / there are* et le **present continuous** : *There is a woman in the foreground. She is sitting on a bench and she is reading.*

### Exemple

*This is "The Starry Night", a famous painting by Vincent van Gogh. It was painted in 1889. It shows a village at night. In the foreground, on the left, there is a tall dark tree. In the middle, we can see small houses and a church. Most of the painting is the sky, which is full of bright stars and swirling clouds. The colours are mainly blue and yellow. The village looks calm, but the sky seems to be moving. I find this painting fascinating because it makes me feel both peaceful and a little anxious.*

## Donner son avis

- *In my opinion, ... / I think that ... / To my mind, ...*
- *I really enjoyed it. / I loved it. / I couldn't put it down.* (Je ne pouvais pas le lâcher : pour un livre.)
- *I didn't like it very much. / It was a bit disappointing. / I'm not keen on horror films.*
- *I prefer comedies **to** dramas.*
- *It made me laugh / cry / think.* (*make* + personne + base verbale)
- *It reminds me of my childhood.* (Cela me rappelle mon enfance.)

## Questions typiques à l'oral, avec amorces

1. **What kind of films do you like?** *I'm fond of ... because ... I'm not very keen on ...*
2. **Tell me about the last film or series you watched.** *The last film I saw was ... It is about ... I found it ...*
3. **Do you read much? What do you read?** *To be honest, I don't read many novels, but I often read ... / Yes, I love detective stories ...*
4. **Do you prefer reading the book or watching the film?** *I prefer ... because you can imagine the characters yourself ...*
5. **Have you ever been to a museum or an exhibition?** *Yes, I have. I went to the Louvre-Lens museum ... years ago and I saw ...*
6. **Is culture important in our lives?** *Yes, I think so. Films and books help us to relax, but also to understand other people ...*
`,
    keyPoints: [
      "Présenter : It was directed by / written by / painted by ... It is set in ... It tells the story of ... It is about ...",
      "Une histoire se résume au présent simple ; une image se décrit avec there is / there are et le present continuous.",
      "Situer : in the foreground, in the background, on the left, on the right, at the top, at the bottom.",
      "Adjectif en -ing pour la chose (boring, interesting), en -ed pour la personne (bored, interested).",
      "Toujours justifier son avis : I found it moving because ... What I liked most was ...",
    ],
    pitfalls: [
      "Dire 'I am interesting in art' : on dit 'I am interested in art'.",
      "Dire 'the history of the film' : l'intrigue est 'the story' ou 'the plot' ; 'history' est l'Histoire.",
      "Dire 'on the picture' : on dit 'in the picture', 'in the painting', 'in the foreground'.",
      "Traduire 'un roman' par 'a roman' : on dit 'a novel'.",
    ],
    sources: [
      bc("Vocabulaire B1-B2", "vocabulary/b1-b2"),
      bc("Writing B1", "writing/b1"),
      bc("Passives", "grammar/b1-b2/passives"),
      ARTOIS,
    ],
    quiz: [
      {
        q: "Complète : « The film ___ in London in the 1980s. »",
        choices: ["sets", "is set", "is setting", "has set"],
        answer: 1,
        explain: "Pour dire où et quand se déroule une histoire, on emploie le passif : it is set in.",
      },
      {
        q: "Comment dit-on « le réalisateur » ?",
        choices: ["the realiser", "the producer", "the conductor", "the director"],
        answer: 3,
        explain: "Le réalisateur d'un film est the director. The producer est le producteur, the conductor un chef d'orchestre.",
      },
      {
        q: "Complète : « I'm very ___ in modern art. »",
        choices: ["interested", "interesting", "interest", "interests"],
        answer: 0,
        explain: "La forme en -ed décrit ce que ressent la personne : I am interested in.",
      },
      {
        q: "Complète : « The book was so ___ that I fell asleep. »",
        choices: ["bored", "bore", "boring", "boringly"],
        answer: 2,
        explain: "La forme en -ing décrit la chose qui provoque le sentiment : the book was boring. (I was bored.)",
      },
      {
        q: "Comment dit-on « l'intrigue » d'un film ou d'un roman ?",
        choices: ["the intrigue", "the plot", "the history", "the cast"],
        answer: 1,
        explain: "The plot désigne l'intrigue. History est l'Histoire, the cast la distribution.",
      },
      {
        q: "Complète : « In the ___ , far away behind the houses, we can see mountains. »",
        choices: ["foreground", "front", "bottom", "background"],
        answer: 3,
        explain: "Ce qui est loin, derrière, se trouve in the background (à l'arrière-plan).",
      },
      {
        type: "input",
        q: "Complète (un mot) : « Hamlet was written ___ William Shakespeare. »",
        answer: "by",
        explain: "Au passif, celui qui fait l'action est introduit par by.",
      },
      {
        type: "input",
        q: "Complète (un mot, « à mon avis ») : « In my ___ , it is a masterpiece. »",
        answer: "opinion",
        accept: ["view"],
        explain: "À mon avis se dit in my opinion (ou in my view).",
      },
    ],
    flashcards: [
      { q: "the plot / the main character / the ending", a: "l'intrigue / le personnage principal / la fin" },
      { q: "It is set in ...", a: "L'histoire se déroule à, en ... (lieu et époque)" },
      { q: "in the foreground / in the background", a: "au premier plan / à l'arrière-plan" },
      { q: "boring / bored", a: "ennuyeux (la chose) / qui s'ennuie (la personne)" },
      { q: "a novel / a short story / a play", a: "un roman / une nouvelle / une pièce de théâtre" },
      { q: "Comment recommander une œuvre ?", a: "I would recommend it to anyone who likes ... It is worth seeing (ou reading)." },
    ],
    exercises: [
      {
        title: "-ing ou -ed ? Actif ou passif ?",
        statement: String.raw`**A. Choisis la bonne forme.**

1. The ending was very (surprising / surprised).
2. I was (disappointing / disappointed) by the second film.
3. It is a (moving / moved) story about two brothers.
4. Are you (interesting / interested) in painting?

**B. Mets le verbe au passif, au temps indiqué.**

5. The novel ___ (publish, past simple) in 1997.
6. The film ___ (direct, past simple) by a young woman.
7. The story ___ (set, present simple) in New York.
8. This portrait ___ (paint, past simple) in the nineteenth century.`,
        solution: String.raw`**A.**

1. **surprising** (c'est la fin qui surprend)
2. **disappointed** (c'est moi qui ressens la déception)
3. **moving** (l'histoire émeut)
4. **interested** (*to be interested in*)

**B.**

5. The novel **was published** in 1997.
6. The film **was directed** by a young woman.
7. The story **is set** in New York. (*set* est irrégulier : set, set, set)
8. This portrait **was painted** in the nineteenth century.`,
      },
      {
        title: "Expression écrite : ma critique",
        statement: String.raw`Écris environ 120 mots pour présenter un film, une série ou un livre que tu as aimé.

Plan conseillé :

1. Titre, genre, auteur ou réalisateur, date si tu la connais.
2. Où et quand se passe l'histoire ; résumé en trois phrases, au présent.
3. Ce que tu as aimé (deux raisons) et à qui tu le recommandes.

Ne raconte pas la fin !`,
        solution: String.raw`**Exemple de réponse**

*I would like to talk about "The Intouchables", a French comedy-drama which was released in 2011. It is set in Paris. It tells the story of Philippe, a rich man who cannot move his arms or legs after an accident. He needs someone to help him every day, and he chooses Driss, a young man from a poor suburb who has no experience. At first, they have nothing in common, but little by little they become close friends. What I liked most was the humour: the film is very funny, even though the subject is serious. The two main actors are brilliant. I would recommend this film to anyone who needs a good laugh and a little hope.*

**Points à vérifier**

- Présentation au passif : *was released*, *is set*.
- Résumé au présent : *he needs, he chooses, they become*.
- Relatives : *a rich man **who** cannot move*, *a comedy-drama **which** was released*.
- Avis justifié : *What I liked most was ...*, *I would recommend ... to anyone who ...*`,
      },
    ],
  },

  // ───────────────────────────── 10
  {
    id: "oral-and-writing-skills",
    part: "Méthode",
    title: "Réussir l'oral et l'écrit",
    summary: "Appliquer une méthode sûre pour se présenter, commenter un document, tenir une conversation, comprendre un texte et rédiger.",
    minutes: 40,
    objectives: [
      "Se présenter et présenter son projet en deux minutes",
      "Commenter un document en trois temps : describe, analyse, give your opinion",
      "Tenir la conversation : gagner du temps, faire répéter, exprimer accord et désaccord",
      "Éviter les pièges de prononciation et les faux amis les plus fréquents",
      "Justifier une réponse right / wrong et rédiger un texte structuré de 150 à 250 mots",
    ],
    lesson: String.raw`## Ce qui t'attend

À l'Université d'Artois, l'anglais du DAEU est surtout évalué à l'oral : contrôle continu et oral final en présentiel, oral terminal à distance. D'autres universités proposent un écrit (compréhension, grammaire, rédaction). Les deux compétences se travaillent ensemble : ce que tu sais écrire, tu sauras le dire.

## Partie 1 : réussir l'oral

### Se présenter

Prépare une présentation de deux minutes et répète-la jusqu'à la connaître sans la réciter.

| Étape | Amorces |
|---|---|
| Identité | *My name is ... I am ... years old and I live in ...* |
| Famille | *I am married / single. I have two children.* |
| Parcours | *I left school at ... I have worked as ... for ... years.* |
| Aujourd'hui | *At the moment, I am preparing for the DAEU.* |
| Projet | *I would like to become ... / I am going to apply for ...* |
| Loisirs | *In my free time, I enjoy cooking and reading.* |

Attention à l'âge : *I **am** forty*, jamais *I have forty years*.

### Présenter un document ou une image

Suis toujours le même plan en trois temps.

| Étape | Ce que tu fais | Amorces |
|---|---|---|
| 1. Describe | Nature du document, puis ce que l'on voit | *This document is a poster / a photo / a cartoon / an advert. It shows ... In the foreground, there is ... At the top, we can read ...* |
| 2. Analyse | Le message, le but, le public visé | *The aim of this document is to ... It is meant for young people. The slogan suggests that ... The picture symbolises ...* |
| 3. Give your opinion | Ton avis, relié à ton expérience | *In my opinion, ... I find this poster effective because ... It reminds me of ...* |

Termine par une phrase de conclusion : *To conclude, I think this document is ...*

### Phrases de secours

| Besoin | Phrase | Traduction |
|---|---|---|
| Gagner du temps | *Well, let me think ...* / *That's an interesting question.* | Eh bien, laissez-moi réfléchir ... |
| Chercher un mot | *I don't know the word in English, but it's a kind of ...* | Je ne connais pas le mot, mais c'est une sorte de ... |
| Faire répéter | *Sorry, could you repeat that, please?* | Pourriez-vous répéter ? |
| Faire ralentir | *Could you speak more slowly, please?* | Pourriez-vous parler plus lentement ? |
| Vérifier | *Do you mean ...?* / *I'm not sure I understand.* | Voulez-vous dire ... ? |
| Se corriger | *Sorry, I mean ...* | Pardon, je veux dire ... |

Demander de répéter n'enlève pas de points. Rester silencieux, si.

### Accord et désaccord

- Accord : *I agree (with you).* *That's true.* *Absolutely.* *You're right.*
- Accord partiel : *I agree up to a point, but ...* *That's true, but ...*
- Désaccord poli : *I'm afraid I don't agree.* *I'm not sure about that.* *I see your point, but ...*

### Les connecteurs

| Fonction | Connecteurs |
|---|---|
| Ordonner | first, secondly, then, finally |
| Ajouter | and, also, moreover, in addition |
| Opposer | but, however, although, on the one hand ... on the other hand |
| Cause | because, as, since, because of + nom |
| Conséquence | so, therefore, that's why |
| Exemple | for example, for instance, such as |
| Conclure | to conclude, in short, all in all |

### Prononciation : les pièges des francophones

| Piège | Conseil | Exemples |
|---|---|---|
| Le h | Il se souffle : *hotel, house, happy*. Ne l'ajoute pas ailleurs : *I am* et non « hI ham ». | hungry (affamé) / angry (en colère) |
| Le th | Langue entre les dents : son sourd dans *think, three*, sonore dans *this, they*. | think n'est pas sink |
| Le -ed final | /t/ après un son sourd, /d/ après un son sonore, /ɪd/ seulement après t ou d. | worked /t/, lived /d/, wanted /ɪd/ |
| Le -s final | Il se prononce toujours, contrairement au français. | she works, two books |
| i court et i long | Deux sons différents. | ship / sheep, live / leave |
| Lettres muettes | Certaines lettres ne se prononcent pas. | know, listen, walk, talk, could, island |
| L'accent de mot | Une syllabe est plus forte que les autres. | COMfortable, hoTEL, deVElop, inforMAtion |
| Les mots transparents | Ils s'écrivent presque pareil mais se prononcent autrement. | culture, nation, idea (ai-DI-a) |

Dans les mots en *-tion*, l'accent tombe sur la syllabe qui précède : *infor**MA**tion, edu**CA**tion*.

## Partie 2 : réussir l'écrit

### Comprendre un texte

1. Lis le titre, puis le texte **en entier** une première fois, sans t'arrêter aux mots inconnus.
2. Lis toutes les questions, puis relis le texte crayon en main.
3. Appuie-toi sur les **mots transparents** (*important, different, problem, solution, technology*) et sur le contexte.
4. Méfie-toi des **faux amis**.

| Faux ami | Vrai sens | Le mot français se dit |
|---|---|---|
| actually | en fait | actuellement : currently |
| eventually | finalement | éventuellement : possibly |
| a library | une bibliothèque | une librairie : a bookshop |
| sensible | raisonnable | sensible : sensitive |
| sympathetic | compatissant | sympathique : nice, friendly |
| to attend | assister à | attendre : to wait for |
| to rest | se reposer | rester : to stay |
| a journey | un trajet | une journée : a day |
| to pretend | faire semblant | prétendre : to claim |
| large | grand | large : wide |

### Right, wrong ou not mentioned

- **Right** : le texte dit la même chose avec d'autres mots.
- **Wrong** : le texte dit le contraire ou autre chose.
- **Not mentioned** : le texte n'en parle pas, même si cela te paraît vrai.

Justifie toujours par une **citation exacte et courte**, entre guillemets, en indiquant la ligne si elle est numérotée. Ne recopie pas un paragraphe entier. Pour *not mentioned*, il n'y a pas de citation à donner.

Pour les questions « in your own words », reformule : change les mots, garde l'idée.

### Rédiger 150 à 250 mots

**Avant d'écrire (10 minutes)** : lis le sujet deux fois, note tes idées en anglais, choisis un plan.

| Partie | Contenu | Longueur |
|---|---|---|
| Introduction | Présenter le sujet, annoncer ton point de vue | 2 ou 3 phrases |
| Paragraphe 1 | Première idée + exemple | 4 ou 5 phrases |
| Paragraphe 2 | Deuxième idée ou idée opposée + exemple | 4 ou 5 phrases |
| Conclusion | Ton avis final | 2 phrases |

**Pendant** : fais des phrases courtes (sujet, verbe, complément). N'écris que ce que tu sais dire correctement. Relie les idées avec des connecteurs.

**Relecture (5 à 10 minutes)**, point par point :

1. Chaque phrase a-t-elle un sujet et un verbe ?
2. Le -s de la troisième personne (*she works*) et les pluriels.
3. Les temps : past simple avec une date, present perfect avec *for* et *since*.
4. L'adjectif avant le nom et invariable : *two big houses*.
5. Les majuscules : *I*, *English*, *Monday*, *July*.
6. Le nombre de mots.
`,
    keyPoints: [
      "Document à l'oral : describe (ce que je vois), analyse (le message et le but), give your opinion (mon avis justifié).",
      "Phrases de secours à connaître par cœur : Could you repeat that, please? Let me think. I mean...",
      "Accord : I agree with you. Désaccord poli : I'm afraid I don't agree. Jamais 'I am agree'.",
      "Prononciation : souffler le h, prononcer le -s final, -ed en /t/, /d/ ou /ɪd/, placer l'accent de mot.",
      "Right / wrong : toujours une citation courte et exacte ; not mentioned si le texte n'en parle pas.",
      "Rédaction : introduction, deux paragraphes avec exemples, conclusion, connecteurs, relecture ciblée.",
    ],
    pitfalls: [
      "Dire 'I have 35 years' ou 'I am agree' : on dit 'I am 35' et 'I agree'.",
      "Prononcer le -ed comme une syllabe entière dans 'worked' ou 'lived' : il ne s'entend comme /ɪd/ qu'après t ou d (wanted, needed).",
      "Répondre 'wrong' quand le texte n'en parle pas : dans ce cas, la réponse est 'not mentioned'.",
      "Écrire de longues phrases traduites du français : préfère des phrases courtes et sûres.",
    ],
    sources: [
      bc("Writing B1", "writing/b1"),
      bc("Reading B1", "reading/b1"),
      ORLEANS,
      PARIS1,
    ],
    quiz: [
      {
        q: "Tu n'as pas compris la question de l'examinateur. Quelle phrase convient le mieux ?",
        choices: ["What?", "Repeat!", "Sorry, could you repeat that, please?", "I don't speak English."],
        answer: 2,
        explain: "Could you ... please? est la demande polie attendue. Elle montre que tu sais gérer l'échange.",
      },
      {
        q: "Que signifie « a library » ?",
        choices: ["une bibliothèque", "une librairie", "une liberté", "un livret"],
        answer: 0,
        explain: "Library est un faux ami : c'est une bibliothèque. Une librairie se dit a bookshop.",
      },
      {
        q: "Quel connecteur exprime l'opposition ?",
        choices: ["moreover", "therefore", "for instance", "however"],
        answer: 3,
        explain: "However signifie cependant. Moreover ajoute, therefore exprime la conséquence, for instance donne un exemple.",
      },
      {
        q: "Comment se prononce la terminaison -ed dans « worked » ?",
        choices: ["/ɪd/, comme dans wanted", "/t/", "/d/", "Elle ne se prononce pas"],
        answer: 1,
        explain: "Après un son sourd comme /k/, -ed se prononce /t/. On n'entend /ɪd/ qu'après t ou d.",
      },
      {
        q: "Quelle phrase exprime poliment un désaccord ?",
        choices: ["I am not agree.", "I'm disagree with you.", "I'm afraid I don't agree.", "I don't agree me."],
        answer: 2,
        explain: "Agree est un verbe : I don't agree. « I'm afraid » adoucit le désaccord.",
      },
      {
        q: "Dans un exercice right / wrong / not mentioned, comment justifier la réponse « wrong » ?",
        choices: [
          "En citant entre guillemets la phrase exacte du texte qui dit autre chose",
          "En recopiant tout le paragraphe",
          "En donnant son avis personnel",
          "En traduisant l'affirmation en français",
        ],
        answer: 0,
        explain: "On attend une citation courte et exacte, entre guillemets, qui prouve la réponse.",
      },
      {
        type: "input",
        q: "Complète (un mot) : « I agree ___ you. »",
        answer: "with",
        explain: "Être d'accord avec quelqu'un se dit to agree with somebody.",
      },
      {
        type: "input",
        q: "Faux ami : par quel mot français traduit-on « eventually » ?",
        answer: "finalement",
        accept: ["enfin", "à la fin", "au final", "en fin de compte"],
        explain: "Eventually signifie finalement, au bout du compte. Éventuellement se dit possibly.",
      },
    ],
    flashcards: [
      { q: "Les trois temps de la présentation d'un document", a: "Describe (décrire), analyse (expliquer le message et le but), give your opinion (donner son avis)." },
      { q: "Comment gagner du temps à l'oral ?", a: "Well, let me think... / That's an interesting question." },
      { q: "Prononciation de -ed : worked, lived, wanted", a: "/t/ après un son sourd (worked), /d/ après un son sonore (lived), /ɪd/ après t ou d (wanted)." },
      { q: "actually / eventually / sensible", a: "en fait / finalement / raisonnable (trois faux amis)" },
      { q: "Trois connecteurs d'opposition", a: "however (cependant), although (bien que), on the other hand (d'un autre côté)" },
      { q: "Plan d'une rédaction de 150 à 250 mots", a: "Introduction, deux paragraphes (une idée et un exemple chacun), conclusion avec ton avis. Puis relecture." },
    ],
    exercises: [
      {
        title: "Right, wrong ou not mentioned ?",
        statement: String.raw`Lis ce court texte (written for practice), puis réponds.

*Maria is forty-two. She left school at sixteen and worked in a clothes factory for twenty years. When the factory closed, she decided to go back to studying. She is now preparing for a diploma at evening classes, three times a week. It is not easy, because she also has a part-time job in a bakery, but her two daughters help her at home. Next year, she hopes to start training as a nurse.*

Pour chaque affirmation, écris *right*, *wrong* ou *not mentioned* et justifie par une citation si c'est possible.

1. Maria stopped studying when she was a teenager.
2. She lost her job because she was often late.
3. She studies every evening.
4. Her husband helps her with the housework.
5. She wants to work in healthcare.`,
        solution: String.raw`1. **Right** : "She left school at sixteen".
2. **Wrong** : "When the factory closed, she decided to go back to studying." Elle a perdu son emploi parce que l'usine a fermé.
3. **Wrong** : "at evening classes, three times a week". Trois fois par semaine, ce n'est pas tous les soirs.
4. **Not mentioned** : le texte parle seulement de ses deux filles ("her two daughters help her at home"), il ne dit rien d'un mari.
5. **Right** : "she hopes to start training as a nurse".

**Méthode** : la citation est courte et exacte. Pour la question 4, ne suppose rien : si le texte ne le dit pas, c'est *not mentioned*.`,
      },
      {
        title: "Présenter une image à l'oral",
        statement: String.raw`Voici la description d'une photo.

*Photo : une salle de classe pour adultes, le soir. Au premier plan, une femme d'une cinquantaine d'années écrit dans un cahier, concentrée. À côté d'elle, un homme plus jeune lève la main. À l'arrière-plan, une enseignante montre un tableau où l'on lit « It's never too late to learn ».*

Prépare une présentation d'environ une minute et demie en suivant le plan : describe, analyse, give your opinion. Dis-la à voix haute, puis écris-la (100 à 130 mots).`,
        solution: String.raw`**Exemple de réponse**

*This document is a photo. It shows a classroom for adults, probably in the evening. In the foreground, there is a woman in her fifties. She is writing in a notebook and she looks very focused. Next to her, a younger man is raising his hand, so he probably wants to ask a question. In the background, a teacher is pointing at the board, where we can read "It's never too late to learn".*

*The aim of this photo is to show that education is not only for young people. The sentence on the board is the main message: you can go back to studying at any age.*

*Personally, I completely agree with this idea. It reminds me of my own situation, because I am preparing for the DAEU at the age of thirty-eight. To conclude, I find this photo very encouraging.*

**Points à vérifier**

- Description au present continuous : *she is writing, he is raising his hand*.
- Repères : *in the foreground, next to her, in the background*.
- Message : *The aim of this photo is to ...*
- Avis relié à ton expérience, puis conclusion.`,
      },
    ],
  },
];
