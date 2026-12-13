// Français niveau 2 (UC1) : maîtriser la langue, comprendre un texte, écrire à l'examen.
const VOLTAIRE = "projet-voltaire.fr";

export default [
  {
    id: "accords",
    part: "Maîtriser la langue",
    title: "Les accords : verbe, adjectif, participe passé",
    summary: "Accorder sans hésiter le verbe avec son sujet, l'adjectif avec le nom et le participe passé dans les cas courants.",
    minutes: 40,
    objectives: [
      "Retrouver le sujet d'un verbe, même éloigné ou inversé, et accorder le verbe",
      "Accorder l'adjectif avec un ou plusieurs noms, y compris les adjectifs de couleur",
      "Accorder le participe passé employé avec être et avec avoir",
      "Traiter les verbes pronominaux les plus courants",
    ],
    lesson: String.raw`## Pourquoi commencer par là

À l'écrit de français, la correction de la langue fait partie des critères de notation, dans le résumé comme dans l'essai ou la dissertation. Une copie pleine de fautes d'accord perd des points et, surtout, elle se lit mal. La bonne nouvelle : les accords obéissent à un petit nombre de règles. Si tu prends l'habitude de te poser deux ou trois questions simples, tu en corrigeras la plupart à la relecture.

## 1. L'accord du verbe avec son sujet

### La règle

Le verbe s'accorde en personne et en nombre avec son sujet. Pour trouver le sujet, pose la question **« Qui est-ce qui ? »** (ou « Qu'est-ce qui ? ») devant le verbe.

*Les enfants de ma voisine jouent dehors.* Qui est-ce qui joue ? Les enfants. Le verbe est donc au pluriel.

### Les cas qui piègent

| Situation | Exemple correct | Ce qu'il faut voir |
|---|---|---|
| Sujet éloigné du verbe | *Les résultats de cette longue enquête **surprennent**.* | Le sujet est « les résultats », pas « enquête ». |
| Sujet placé après le verbe | *Dans la cour **jouent** des enfants.* | Le sujet est inversé : « des enfants ». |
| Pronom placé devant le verbe | *Il les **regarde**.* | « les » est un complément. Le sujet est « il ». |
| Pronom relatif « qui » | *C'est moi qui **ai** raison.* | « qui » reprend « moi » : première personne. |
| Plusieurs sujets | *Le père et la fille **arrivent**.* | Deux sujets au singulier donnent un pluriel. |
| « on », « chacun », « tout le monde », « personne » | *Tout le monde **est** venu.* | Toujours le singulier. |
| « la plupart », « beaucoup », « peu » (de + nom pluriel) | *La plupart des candidats **ont** réussi.* | Le verbe se met au pluriel. |

Avec un nom collectif suivi d'un complément au pluriel (*une foule de curieux*, *un groupe d'élèves*), les deux accords sont admis : *une foule de curieux attendait* ou *attendaient*. Ne perds pas de temps sur ce cas.

## 2. L'accord de l'adjectif

L'adjectif s'accorde en genre (masculin, féminin) et en nombre (singulier, pluriel) avec le nom ou le pronom qu'il qualifie, même s'il en est séparé par un verbe.

- *une décision importante* ; *des décisions importantes*
- *Ces mesures semblent nécessaires.*

**Plusieurs noms.** L'adjectif qui qualifie plusieurs noms se met au pluriel. Si l'un des noms est masculin, l'adjectif est au masculin pluriel : *une veste et un pantalon noirs*.

**Les adjectifs de couleur.**

| Cas | Règle | Exemples |
|---|---|---|
| Adjectif simple | Il s'accorde | *des yeux bleus, des robes vertes* |
| Nom employé comme couleur | Invariable | *des chaussures marron, des rideaux orange* |
| Couleur en deux mots | Invariable | *des chemises bleu clair, des yeux vert foncé* |

Exception utile : *rose* et *mauve*, qui viennent pourtant de noms, s'accordent (*des joues roses*).

**« Demi ».** Devant le nom, il est invariable et suivi d'un trait d'union : *une demi-heure*. Après le nom, il s'accorde en genre seulement : *deux heures et demie*.

## 3. L'accord du participe passé

Le participe passé est la forme du verbe qui suit un auxiliaire : *parti, fini, pris, écrit*. Pour entendre sa dernière lettre, mets-le au féminin : *prise*, donc *pris* ; *écrite*, donc *écrit*.

### Employé seul ou avec « être »

Employé sans auxiliaire, il s'accorde comme un adjectif : *des portes fermées*.

Avec l'auxiliaire **être**, il s'accorde avec le **sujet** :

- *Elles sont parties tôt.*
- *La loi a été votée hier.* (« été » ne varie jamais ; « votée » s'accorde avec « la loi ».)

### Avec « avoir »

Avec l'auxiliaire **avoir**, le participe passé **ne s'accorde jamais avec le sujet**. Il s'accorde avec le **complément d'objet direct (COD)**, mais seulement si ce COD est placé **avant** le verbe.

Méthode en deux questions :

1. Je cherche le COD en posant la question « quoi ? » ou « qui ? » après le verbe.
2. Je regarde sa place. Après le verbe ou absent : pas d'accord. Avant le verbe : accord.

| Phrase | COD | Place | Accord |
|---|---|---|---|
| *Elle a écrit trois lettres.* | trois lettres | après | non |
| *Les lettres qu'elle a écrites* | qu' (= les lettres) | avant | oui |
| *Ces lettres, elle les a écrites.* | les | avant | oui |
| *Quelles lettres a-t-elle écrites ?* | quelles lettres | avant | oui |
| *Elles ont dormi.* | aucun | | non |
| *Elle leur a parlé.* | aucun (« leur » répond à « à qui ? ») | | non |

Le COD placé avant le verbe est presque toujours un pronom : *le, la, les, l', que, me, te, nous, vous*.

Deux cas à connaître :

- Avec le pronom **en**, le participe reste invariable : *Des erreurs, j'en ai trouvé.*
- **Fait** suivi d'un infinitif est toujours invariable : *les vestes que j'ai fait nettoyer* ; *elle s'est fait couper les cheveux*.

### Les verbes pronominaux

Un verbe pronominal se conjugue avec un pronom de la même personne que le sujet (*se lever, s'enfuir*) et toujours avec l'auxiliaire être. Trois cas couvrent l'essentiel.

**Cas 1 : le verbe n'existe qu'à la forme pronominale** (*s'enfuir, se souvenir, s'absenter, s'évanouir*). Accord avec le sujet : *Elles se sont enfuies.*

**Cas 2 : le pronom « se » est le COD** (il répond à la question « qui ? »). On raisonne comme avec avoir : le COD est placé avant, donc on accorde. *Elle s'est lavée.* (Elle a lavé qui ? Elle-même.)

Attention : si le COD est un autre mot placé après le verbe, il n'y a plus d'accord. *Elle s'est lavé les mains.* (Elle a lavé quoi ? Les mains, placé après.)

**Cas 3 : le pronom « se » signifie « à soi » ou « l'un à l'autre »**. Il n'y a pas de COD, donc pas d'accord. C'est le cas de *se téléphoner, se parler, se sourire, se succéder, se plaire, se nuire, se mentir, se ressembler*.

- *Elles se sont téléphoné.* (On téléphone **à** quelqu'un.)
- *Les ministres se sont succédé.* (On succède **à** quelqu'un.)
- *Elle s'est rendu compte de son erreur.* (Expression invariable.)

## Méthode de relecture

1. Souligne chaque verbe conjugué et cherche son sujet avec « qui est-ce qui ? ».
2. Pour chaque participe passé, repère l'auxiliaire : être (sujet) ou avoir (COD placé avant).
3. Pour chaque adjectif, demande-toi quel nom il qualifie.

À l'examen, garde dix minutes pour cette relecture ciblée : c'est le temps le mieux payé de l'épreuve.`,
    keyPoints: [
      "Le verbe s'accorde avec son sujet, que l'on trouve avec la question « qui est-ce qui ? », même s'il est éloigné ou inversé.",
      "« On », « chacun », « tout le monde » demandent le singulier ; « la plupart des » + nom pluriel demande le pluriel.",
      "Avec être, le participe passé s'accorde avec le sujet.",
      "Avec avoir, il s'accorde avec le COD seulement si celui-ci est placé avant le verbe.",
      "Verbes pronominaux : pas d'accord quand « se » signifie « à soi » ou « l'un à l'autre » (ils se sont téléphoné, parlé, succédé).",
      "Noms employés comme couleurs (marron, orange) et couleurs en deux mots (bleu clair) : invariables.",
    ],
    pitfalls: [
      "Accorder le verbe avec le nom le plus proche au lieu du vrai sujet : « les résultats de l'enquête surprennent », et non « surprend ».",
      "Accorder le participe passé avec le sujet quand l'auxiliaire est avoir : on écrit « elles ont mangé ».",
      "Écrire « elle s'est lavée les mains » : le COD « les mains » est placé après, donc « lavé ».",
      "Écrire « c'est moi qui a » : « qui » reprend « moi », donc « c'est moi qui ai ».",
    ],
    sources: [
      { label: "Accords : adjectif ou participe passé (répertoire de règles)", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/regles-orthographe/c/accords-adjectif-ou-participe-passe/" },
      { label: "« Elle a chanté » ou « elle a chantée » ?", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/regles-orthographe/elle-a-chante-ou-elle-a-chantee/" },
      { label: "« Les pommes que j'ai mangées »", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/regles-orthographe/les-pommes-que-j-ai-mange-les-pommes-que-j-ai-mangees/" },
      { label: "« Ils se sont téléphoné »", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/regles-orthographe/ils-se-sont-telephone-ils-se-sont-telephones/" },
    ],
    quiz: [
      {
        q: "Complète : « Dans le jardin … deux grands arbres. »",
        choices: ["poussent", "pousse", "pousses", "poussez"],
        answer: 0,
        explain: "Qu'est-ce qui pousse ? Deux grands arbres. Le sujet est placé après le verbe, mais il commande quand même l'accord au pluriel.",
      },
      {
        q: "Complète : « La plupart des candidats … en avance. »",
        choices: ["est arrivé", "sont arrivés", "sont arrivé", "est arrivés"],
        answer: 1,
        explain: "Avec « la plupart des » suivi d'un nom pluriel, le verbe se met au pluriel. Avec être, le participe s'accorde avec le sujet : arrivés.",
      },
      {
        q: "Complète : « C'est moi qui … raison. »",
        choices: ["a", "as", "ai", "est"],
        answer: 2,
        explain: "Le pronom relatif « qui » reprend « moi » : le verbe se met à la première personne du singulier, comme dans « j'ai raison ».",
      },
      {
        q: "Complète : « Les lettres que j'ai … hier sont déjà parties. »",
        choices: ["écrit", "écrits", "écrite", "écrites"],
        answer: 3,
        explain: "Auxiliaire avoir. J'ai écrit quoi ? « que », qui reprend « les lettres » (féminin pluriel) et qui est placé avant le verbe : on accorde.",
      },
      {
        q: "Complète : « Elle a … trois kilos de pommes. »",
        choices: ["acheté", "achetée", "achetés", "achetées"],
        answer: 0,
        explain: "Avec avoir, on n'accorde jamais avec le sujet. Le COD « trois kilos de pommes » est placé après le verbe : pas d'accord.",
      },
      {
        q: "Complète : « Elles se sont … pendant une heure. »",
        choices: ["téléphonées", "téléphonés", "téléphoné", "téléphonée"],
        answer: 2,
        explain: "On téléphone à quelqu'un : « se » signifie « l'une à l'autre », ce n'est pas un COD. Le participe reste invariable.",
      },
      {
        q: "Quelle phrase est correctement écrite ?",
        choices: [
          "Elle s'est lavée les mains.",
          "Elle s'est laver les mains.",
          "Elle c'est lavé les mains.",
          "Elle s'est lavé les mains.",
        ],
        answer: 3,
        explain: "Elle a lavé quoi ? Les mains. Ce COD est placé après le verbe : le participe ne s'accorde pas. On écrirait en revanche « elle s'est lavée ».",
      },
      {
        type: "input",
        q: "Écris l'adjectif de couleur comme il convient : « des rideaux (orange) ». Réponds par un seul mot.",
        answer: "orange",
        explain: "« Orange » est un nom de fruit employé comme adjectif de couleur : il reste invariable, comme « marron ».",
      },
    ],
    flashcards: [
      { q: "Quelle question poser pour trouver le sujet d'un verbe ?", a: "« Qui est-ce qui ? » (ou « qu'est-ce qui ? ») devant le verbe. La réponse est le sujet, même s'il est loin ou placé après le verbe." },
      { q: "Participe passé avec l'auxiliaire être : avec quoi s'accorde-t-il ?", a: "Avec le sujet : « elles sont parties », « la loi a été votée »." },
      { q: "Participe passé avec l'auxiliaire avoir : quelle règle ?", a: "Jamais d'accord avec le sujet. Accord avec le COD seulement s'il est placé avant le verbe : « les lettres que j'ai écrites »." },
      { q: "« Ils se sont téléphoné » : pourquoi pas de s ?", a: "On téléphone à quelqu'un : « se » veut dire « l'un à l'autre ». Il n'y a pas de COD, donc pas d'accord. Même chose pour se parler, se sourire, se succéder, se plaire." },
      { q: "Des chaussures (marron), des chemises (bleu clair) : accord ?", a: "Aucun. Un nom employé comme couleur et une couleur en deux mots restent invariables : des chaussures marron, des chemises bleu clair." },
      { q: "« Fait » suivi d'un infinitif : accord ?", a: "Toujours invariable : « elle s'est fait couper les cheveux », « les vestes que j'ai fait nettoyer »." },
    ],
    exercises: [
      {
        title: "Corriger un paragraphe",
        statement: String.raw`Le paragraphe suivant contient **huit fautes d'accord**. Recopie-le en les corrigeant, puis justifie chaque correction en une ligne.

> Les réformes que le gouvernement a annoncé la semaine dernière ont surpris. La plupart des syndicats s'est déclaré inquiets. Les ministres se sont succédés à la télévision pour les défendre, mais les explications qu'ils ont donné n'ont pas convaincus. « C'est nous, les salariés, qui paieront », ont répétés les manifestants. Des promesses, on en a entendues beaucoup.`,
        solution: String.raw`**Texte corrigé**

> Les réformes que le gouvernement a **annoncées** la semaine dernière ont surpris. La plupart des syndicats **se sont déclarés** inquiets. Les ministres se sont **succédé** à la télévision pour les défendre, mais les explications qu'ils ont **données** n'ont pas **convaincu**. « C'est nous, les salariés, qui **paierons** », ont **répété** les manifestants. Des promesses, on en a **entendu** beaucoup.

**Justifications**

1. *annoncées* : auxiliaire avoir ; le COD « que », qui reprend « les réformes » (féminin pluriel), est placé avant le verbe.
2. *se sont déclarés* : avec « la plupart des syndicats », le verbe est au pluriel. Le pronom « se » est COD (ils ont déclaré eux-mêmes inquiets) et il est placé avant : accord au masculin pluriel.
3. *succédé* : on succède à quelqu'un ; « se » n'est pas un COD, le participe est invariable.
4. *données* : auxiliaire avoir ; le COD « qu' », qui reprend « les explications », est placé avant.
5. *convaincu* : auxiliaire avoir, aucun COD exprimé : pas d'accord.
6. *paierons* : « qui » reprend « nous » ; le verbe se met à la première personne du pluriel.
7. *répété* : auxiliaire avoir ; le sujet inversé « les manifestants » ne commande pas l'accord du participe, et le COD (les paroles rapportées) n'est pas un pronom placé avant.
8. *entendu* : avec le pronom « en », le participe passé reste invariable.`,
      },
      {
        title: "Accorder et justifier",
        statement: String.raw`Écris correctement le participe passé ou l'adjectif entre parenthèses et justifie ton choix.

1. Les décisions que nous avons (prendre) sont (difficile).
2. Elles se sont (souvenir) de leur première rentrée.
3. Marie et Paul se sont (parler) longuement, puis ils se sont (quitter).
4. Elle porte une jupe et un chemisier (blanc) avec des bottes (marron).
5. La pétition a été (signer) par mille personnes.
6. Elle s'est (faire) expliquer la consigne.`,
        solution: String.raw`1. *prises*, *difficiles*. Avec avoir, le COD « que » (= les décisions) est placé avant : accord au féminin pluriel. L'adjectif « difficiles » s'accorde avec le sujet « les décisions ».
2. *souvenues*. « Se souvenir » n'existe qu'à la forme pronominale : accord avec le sujet « elles ».
3. *parlé*, *quittés*. On parle à quelqu'un : pas de COD, pas d'accord. On quitte quelqu'un : « se » est COD, placé avant ; accord au masculin pluriel, car le groupe compte un homme.
4. *blancs*, *marron*. « Blancs » qualifie deux noms dont l'un est masculin : masculin pluriel. « Marron » est un nom employé comme couleur : invariable.
5. *signée*. Auxiliaire être (voix passive) : accord avec le sujet « la pétition ». « Été » ne varie pas.
6. *fait*. « Fait » suivi d'un infinitif est toujours invariable.`,
      },
    ],
  },

  {
    id: "homophones-conjugaison",
    part: "Maîtriser la langue",
    title: "Homophones grammaticaux et terminaisons verbales",
    summary: "Choisir entre a et à, ces et ses, é et er, j'aurai et j'aurais grâce à des tests de remplacement fiables.",
    minutes: 40,
    objectives: [
      "Distinguer les principaux homophones grammaticaux par un test de remplacement",
      "Choisir entre les terminaisons en é, er et ez",
      "Distinguer le futur du conditionnel à la première personne",
      "Employer le subjonctif après les tournures qui l'exigent",
    ],
    lesson: String.raw`## Le principe : remplacer pour entendre

Les homophones sont des mots qui se prononcent de la même façon mais ne s'écrivent pas de la même façon. Tu ne peux pas te fier à ton oreille : il faut un **test**. Le principe est toujours le même : tu remplaces le mot qui te fait hésiter par un autre mot, et tu regardes si la phrase reste correcte.

## 1. Les homophones grammaticaux

### Le tableau des tests

| Tu hésites entre | Test | Exemple |
|---|---|---|
| **a** / **à** | Si on peut dire « avait », c'est le verbe avoir : **a**. Sinon, **à**. | *Il a (avait) rendez-vous à Arras.* |
| **et** / **est** | Si on peut dire « était », c'est **est**. Si on peut dire « et puis », c'est **et**. | *Elle est (était) calme et (et puis) attentive.* |
| **on** / **ont** | « avaient » : **ont**. « il » : **on**. | *On (il) dit qu'ils ont (avaient) raison.* |
| **son** / **sont** | « étaient » : **sont**. « mon » : **son**. | *Ses amis sont (étaient) venus avec son (mon) accord.* |
| **ou** / **où** | « ou bien » : **ou**. Sinon **où** (lieu ou moment). | *Le jour où il viendra, lundi ou (ou bien) mardi.* |
| **ce** / **se** | **se** est devant un verbe pronominal (on peut conjuguer : je me, tu te). **ce** désigne (« ce livre ») ou précède « qui », « que ». | *Il se (je me) demande ce que tu fais.* |
| **ces** / **ses** | **ces** montre (« ces gens-là »). **ses** marque la possession (« les siens »). | *Ces arguments (ceux-là) ; il défend ses idées (les siennes).* |
| **c'est** / **s'est** | « cela est » : **c'est**. Verbe pronominal (« je me suis ») : **s'est**. | *C'est (cela est) vrai : il s'est (je me suis) trompé.* |
| **la** / **là** / **l'a** | « l'avait » : **l'a**. « ici » : **là**. Sinon **la**. | *La lettre, il l'a (l'avait) posée là (ici).* |
| **sa** / **ça** | « cela » : **ça**. « ma » : **sa**. | *Sa (ma) décision, ça (cela) me surprend.* |
| **peu** / **peut** / **peux** | « pouvait » : **peut** (il) ou **peux** (je, tu). « pas beaucoup » : **peu**. | *Il peut (pouvait) réussir avec peu de moyens.* |
| **sans** / **s'en** | **s'en** est devant un verbe (« je m'en »). **sans** marque l'absence. | *Il s'en (je m'en) va sans un mot.* |

### « Leur » ou « leurs »

- Devant un **verbe**, *leur* est un pronom : il signifie « à eux », « à elles ». Il est **invariable**. Test : au singulier, on dirait « lui ». *Je leur parle.* (Je lui parle.)
- Devant un **nom**, *leur* est un déterminant. Il prend un *s* si le nom est au pluriel : *leur maison, leurs enfants*.

### « Quelque », « quelques » ou « quel que »

| Forme | Emploi | Exemple |
|---|---|---|
| **quelques** + nom pluriel | « plusieurs » | *Il reste quelques places.* |
| **quelque** + nom singulier | « un certain » | *depuis quelque temps* |
| **quelque** + nombre | « environ », invariable | *quelque deux cents personnes* |
| **quel que** (deux mots) + verbe être au subjonctif | s'accorde avec le sujet du verbe | *quelle que soit la raison ; quels que soient les risques* |

Repère : si le mot suivant est *soit*, *soient*, *puisse*, écris en deux mots et accorde « quel ».

## 2. Les terminaisons en é, er, ez

Ces trois terminaisons se prononcent de façon identique pour les verbes en *-er*. Remplace le verbe par un verbe du troisième groupe comme **vendre**.

| Si tu entends | Écris | Exemple |
|---|---|---|
| vendre | **-er** (infinitif) | *Il faut terminer (vendre) ce travail.* |
| vendu | **-é** (participe passé, à accorder) | *Il a terminé (vendu) ce travail.* |
| vendez | **-ez** (vous) | *Vous terminez (vendez) ce travail.* |

Deux repères rapides :

- Après une **préposition** (*à, de, pour, sans*), le verbe est toujours à l'infinitif : *sans hésiter, pour commencer*.
- Après **avoir** ou **être**, c'est un participe passé : *elle est arrivée, ils ont changé*. Après un autre verbe conjugué, c'est un infinitif : *il veut changer, elle va arriver*.

## 3. Futur ou conditionnel : j'aurai, j'aurais

À la première personne du singulier, le futur se termine par **-rai** et le conditionnel par **-rais**. Le test : passe à **nous**.

- *Demain, je viendrai.* On dirait « nous viendrons » : futur, pas de *s*.
- *Si je pouvais, je viendrais.* On dirait « nous viendrions » : conditionnel, avec *s*.

| Structure | Temps de la principale | Exemple |
|---|---|---|
| si + présent | futur | *Si j'ai le temps, je relirai ma copie.* |
| si + imparfait | conditionnel présent | *Si j'avais le temps, je relirais ma copie.* |
| si + plus-que-parfait | conditionnel passé | *Si j'avais eu le temps, j'aurais relu ma copie.* |

Règle absolue : dans une hypothèse, **jamais de conditionnel juste après « si »**. On n'écrit pas « si j'aurais su », mais *si j'avais su*.

Le conditionnel sert aussi à atténuer une demande ou une affirmation : *je voudrais, j'aimerais, il faudrait*. Dans une dissertation, il permet de présenter une idée avec prudence : *on pourrait objecter que…*

## 4. Indicatif ou subjonctif

L'indicatif présente un fait comme réel. Le subjonctif présente un fait comme voulu, souhaité, douteux ou simplement envisagé.

| Après… | Mode | Exemple |
|---|---|---|
| il faut que, vouloir que, souhaiter que, douter que | subjonctif | *Il faut que tu sois à l'heure.* |
| bien que, quoique, pour que, afin que, avant que, à condition que, sans que | subjonctif | *Bien qu'il ait raison, on ne l'écoute pas.* |
| penser que, croire que, espérer que (forme affirmative) | indicatif | *J'espère qu'il viendra.* |
| après que, parce que, puisque, alors que, pendant que | indicatif | *Après qu'il est parti, nous avons parlé.* |

Pour les verbes en *-er*, les deux modes se confondent souvent (*que je parle*). Test : remplace par **faire**. *Il faut que je fasse* : c'est donc bien un subjonctif.

Formes à savoir par cœur :

- **avoir** : que j'aie, que tu aies, qu'il ait, que nous ayons, que vous ayez, qu'ils aient ;
- **être** : que je sois, que tu sois, qu'il soit, que nous soyons, que vous soyez, qu'ils soient.

Attention : *ayons, ayez, soyons, soyez* ne prennent pas de *i* après le *y*. On écrit aussi *que je voie, qu'il croie, qu'elle puisse, que nous fassions*.

## En pratique

À la relecture, repère les petits mots à risque (*a, et, ou, ces, leur*) et les verbes qui se terminent par le son « é ». Applique le test sans réfléchir davantage : il prend deux secondes et il ne trompe pas.`,
    keyPoints: [
      "Un homophone se vérifie par remplacement : a/avait, est/était, ont/avaient, sont/étaient, ou/ou bien.",
      "« Leur » devant un verbe est invariable ; devant un nom, il s'accorde en nombre.",
      "« Quel que » en deux mots devant le verbe être au subjonctif : quelle que soit, quels que soient.",
      "é, er ou ez : remplacer par vendu, vendre ou vendez.",
      "Futur -rai, conditionnel -rais : passer à « nous » (viendrons ou viendrions). Jamais de conditionnel juste après « si ».",
      "Subjonctif après il faut que, bien que, pour que, avant que ; indicatif après après que et espérer que.",
    ],
    pitfalls: [
      "Écrire « si j'aurais su » : après « si », on emploie l'imparfait ou le plus-que-parfait (« si j'avais su »).",
      "Écrire « je leurs ai dit » : devant un verbe, « leur » ne prend jamais de s.",
      "Confondre « c'est » (cela est) et « s'est » (verbe pronominal), ou « ces » (ceux-là) et « ses » (les siens).",
      "Écrire « bien qu'il est » ou « qu'il aie » : on écrit « bien qu'il soit », « qu'il ait ».",
    ],
    sources: [
      { label: "Répertoire des règles d'orthographe", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/regles-orthographe/" },
      { label: "« Quelque » ou « quel que » ?", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/regles-orthographe/quelque-ou-quel-que/" },
      { label: "« J'aurai » ou « j'aurais » ?", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/regles-orthographe/jaurai-ou-jaurais/" },
      { label: "Indicatif ou subjonctif : utiliser le bon mode", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/regles-orthographe/indicatif-ou-subjonctif-utiliser-le-bon-mode/" },
    ],
    quiz: [
      {
        q: "Complète : « Il … parti … Lille ce matin. »",
        choices: ["est / à", "et / a", "est / a", "et / à"],
        answer: 0,
        explain: "On peut dire « il était parti » : c'est le verbe être, « est ». On ne peut pas dire « avait Lille » : c'est la préposition « à ».",
      },
      {
        q: "Quelle phrase est correctement écrite ?",
        choices: [
          "Prends un stylo où un crayon.",
          "Voici la ville ou je suis né.",
          "Voici la ville où je suis né.",
          "Tu viens où tu restes ?",
        ],
        answer: 2,
        explain: "« Où » avec accent indique le lieu ou le moment. « Ou » sans accent peut être remplacé par « ou bien ».",
      },
      {
        q: "Complète : « Elle … trompée de salle, mais … sans gravité. »",
        choices: ["c'est / s'est", "s'est / c'est", "ses / c'est", "s'est / ces"],
        answer: 1,
        explain: "« Se tromper » est un verbe pronominal (je me suis trompée) : « s'est ». Ensuite, on peut dire « cela est sans gravité » : « c'est ».",
      },
      {
        q: "Complète : « Je … ai rendu … copies. »",
        choices: ["leurs / leurs", "leur / leur", "leurs / leur", "leur / leurs"],
        answer: 3,
        explain: "Devant le verbe, « leur » est un pronom invariable (je lui ai rendu). Devant le nom pluriel « copies », le déterminant prend un s.",
      },
      {
        q: "Complète : « Elle a oublié de … la porte. »",
        choices: ["fermé", "fermez", "fermer", "fermée"],
        answer: 2,
        explain: "Après la préposition « de », le verbe est à l'infinitif. Test : « elle a oublié de vendre », donc -er.",
      },
      {
        q: "Complète : « Si j'avais plus de temps, je … davantage. »",
        choices: ["lirai", "lirais", "lisais", "lirait"],
        answer: 1,
        explain: "Si + imparfait entraîne le conditionnel présent. Avec « nous », on dirait « nous lirions » : c'est donc « lirais », avec un s.",
      },
      {
        q: "Complète : « … soient vos difficultés, vous pouvez progresser. »",
        choices: ["Quelles que", "Quelques", "Quels que", "Quelque"],
        answer: 0,
        explain: "Devant le verbe être au subjonctif, on écrit « quel que » en deux mots et « quel » s'accorde avec le sujet « difficultés », féminin pluriel.",
      },
      {
        type: "input",
        q: "Conjugue le verbe avoir : « Il faut que tu … confiance en toi. » Réponds par un seul mot.",
        answer: "aies",
        explain: "« Il faut que » demande le subjonctif. Avoir au subjonctif : que j'aie, que tu aies, qu'il ait.",
      },
    ],
    flashcards: [
      { q: "Comment choisir entre « a » et « à » ?", a: "Remplace par « avait ». Si la phrase reste correcte, c'est le verbe avoir : « a ». Sinon, c'est la préposition « à »." },
      { q: "Comment choisir entre é, er et ez ?", a: "Remplace par le verbe vendre : « vendu » donne -é, « vendre » donne -er, « vendez » donne -ez. Après une préposition : toujours -er." },
      { q: "« Je viendrai » ou « je viendrais » ?", a: "Passe à « nous ». « Nous viendrons » : futur, -rai. « Nous viendrions » : conditionnel, -rais." },
      { q: "Quel temps après « si » dans une hypothèse ?", a: "Présent, imparfait ou plus-que-parfait, jamais le conditionnel : « si j'avais su, je serais venu »." },
      { q: "Cite quatre conjonctions suivies du subjonctif.", a: "Bien que, pour que, avant que, à condition que (et aussi afin que, sans que, quoique)." },
      { q: "« Quelque » ou « quel que » ?", a: "« Quel que » en deux mots devant le verbe être au subjonctif, avec accord (quelle que soit la raison). « Quelques » devant un nom pluriel (quelques jours)." },
    ],
    exercises: [
      {
        title: "Choisir le bon homophone",
        statement: String.raw`Recopie le texte en choisissant la bonne forme entre parenthèses. Indique à chaque fois le test que tu as utilisé.

> Depuis (quelque / quelques) années, (on / ont) entend dire que les jeunes ne savent plus écrire. (C'est / S'est) aller un peu vite. (Ces / Ses) critiques oublient que (leur / leurs) parents faisaient aussi des fautes. (Quelle que / Quelque) soit l'époque, chaque génération (a / à) reproché (a / à) la suivante de mal parler. La langue (ce / se) transforme, (et / est) il faut l'accepter (sans / s'en) renoncer (a / à) l'exigence.`,
        solution: String.raw`> Depuis **quelques** années, **on** entend dire que les jeunes ne savent plus écrire. **C'est** aller un peu vite. **Ces** critiques oublient que **leurs** parents faisaient aussi des fautes. **Quelle que** soit l'époque, chaque génération **a** reproché **à** la suivante de mal parler. La langue **se** transforme, **et** il faut l'accepter **sans** renoncer **à** l'exigence.

**Tests**

- *quelques* : devant un nom au pluriel, sens de « plusieurs ».
- *on* : on peut dire « il entend » ; on ne peut pas dire « avaient entend ».
- *C'est* : « cela est aller un peu vite ».
- *Ces* : « ces critiques-là » ; il ne s'agit pas des critiques de quelqu'un.
- *leurs* : devant un nom au pluriel (« parents »), le déterminant s'accorde.
- *Quelle que* : devant « soit », en deux mots ; accord avec « l'époque », féminin singulier.
- *a* reproché : « avait reproché ». *à* la suivante : « avait la suivante » est impossible.
- *se* transforme : verbe pronominal (« je me transforme »).
- *et* : « et puis il faut l'accepter » ; « était il faut » est impossible.
- *sans* : marque l'absence ; « je m'en renoncer » est impossible.
- *à* l'exigence : préposition (on renonce à quelque chose).`,
      },
      {
        title: "Terminaisons verbales",
        statement: String.raw`Écris correctement les verbes entre parenthèses.

1. Si nous (vouloir, imparfait) vraiment (changer) les choses, il (falloir, conditionnel) (commencer) dès maintenant.
2. Demain, je (relire) mon brouillon avant de le (recopier).
3. Bien que ce texte (être) difficile, vous (pouvoir, futur) le (résumer).
4. J'(aimer, conditionnel) que vous (avoir) le temps de (corriger) vos copies.
5. Après qu'il (avoir, passé composé de terminer) son plan, il a (rédiger) l'introduction.`,
        solution: String.raw`1. Si nous **voulions** vraiment **changer** les choses, il **faudrait commencer** dès maintenant. Après « si », l'imparfait ; dans la principale, le conditionnel. « Changer » et « commencer » sont des infinitifs (on dirait « vendre »).
2. Demain, je **relirai** mon brouillon avant de le **recopier**. Futur : « nous relirons ». Après la préposition « de », l'infinitif.
3. Bien que ce texte **soit** difficile, vous **pourrez** le **résumer**. « Bien que » demande le subjonctif. « Résumer » : infinitif après un verbe conjugué qui n'est pas un auxiliaire.
4. J'**aimerais** que vous **ayez** le temps de **corriger** vos copies. Conditionnel de souhait (« nous aimerions »). Le souhait entraîne le subjonctif : « ayez », sans i après le y.
5. Après qu'il **a terminé** son plan, il a **rédigé** l'introduction. « Après que » est suivi de l'indicatif. « Terminé » et « rédigé » sont des participes passés (on dirait « vendu »).`,
      },
    ],
  },

  {
    id: "phrase-ponctuation-connecteurs",
    part: "Maîtriser la langue",
    title: "Phrase, ponctuation et connecteurs logiques",
    summary: "Construire des phrases complètes, les ponctuer et les relier par le connecteur qui exprime exactement la relation voulue.",
    minutes: 35,
    objectives: [
      "Construire des phrases simples et complexes correctes",
      "Ponctuer un texte, en particulier placer la virgule et les deux-points",
      "Choisir le connecteur logique adapté à la relation entre deux idées",
      "Adopter le registre de langue attendu dans une copie",
    ],
    lesson: String.raw`## 1. Construire une phrase correcte

### Phrase simple, phrase complexe

Une phrase commence par une majuscule, se termine par un point et contient au moins un **verbe conjugué**.

- La **phrase simple** contient un seul verbe conjugué : *Le télétravail supprime les trajets.*
- La **phrase complexe** en contient plusieurs. Chaque verbe conjugué est le centre d'une **proposition**.

Il existe trois manières de relier des propositions.

| Procédé | Outil | Exemple |
|---|---|---|
| Juxtaposition | virgule, point-virgule, deux-points | *Il pleut ; le match est annulé.* |
| Coordination | mais, ou, et, donc, or, ni, car | *Il pleut, donc le match est annulé.* |
| Subordination | que, qui, parce que, bien que, si, quand… | *Le match est annulé parce qu'il pleut.* |

### La subordination

Une proposition subordonnée dépend d'une proposition principale. **Elle ne peut pas former une phrase à elle seule.**

- Incorrect : *Parce que le numérique a tout changé.* (On attend la suite.)
- Correct : *Nos habitudes ont évolué parce que le numérique a tout changé.*

Les subordonnées les plus utiles dans une copie :

- la **relative**, qui complète un nom : *les élèves qui révisent régulièrement progressent* ;
- la **complétive**, qui complète un verbe : *je pense que cette mesure est utile* ;
- la **circonstancielle**, qui exprime la cause, la conséquence, le but, l'opposition, la condition : *bien que cette solution soit coûteuse, elle est efficace*.

### Cinq constructions à surveiller

1. **L'interrogation indirecte.** On écrit *Je me demande ce que cette loi changera*, sans « est-ce que », sans inversion et sans point d'interrogation.
2. **La négation.** À l'écrit, elle est complète : *ce n'est pas vrai*, *on n'a rien vu*.
3. **Le pronom relatif « dont ».** Il remplace un complément introduit par « de » : *le livre dont je parle* (je parle de ce livre), et non « le livre que je parle ».
4. **« Malgré que ».** Préfère *bien que* suivi du subjonctif, ou *malgré* suivi d'un nom : *malgré la pluie*.
5. **La longueur.** Au-delà de trois lignes, une phrase devient risquée. Coupe-la en deux.

## 2. La ponctuation

| Signe | Rôle | Exemple |
|---|---|---|
| Point | Termine la phrase. | *Le débat est ouvert.* |
| Virgule | Sépare les éléments d'une énumération ; isole un complément placé en tête ou une précision. | *Depuis dix ans, le télétravail se développe.* |
| Point-virgule | Sépare deux propositions liées par le sens. | *Les uns approuvent ; les autres s'inquiètent.* |
| Deux-points | Annoncent une explication, une énumération ou une citation. | *Le constat est simple : nous lisons moins.* |
| Guillemets | Encadrent une citation ou un mot que l'on ne reprend pas à son compte. | *Ce « progrès » a un coût.* |
| Point d'interrogation | Termine une question directe. | *Faut-il s'en inquiéter ?* |

Trois règles pour la virgule :

- **Jamais de virgule entre le sujet et son verbe** : *Les élèves sérieux réussissent*, et non « Les élèves sérieux, réussissent ».
- Une précision que l'on pourrait retirer se place **entre deux virgules** : *Le maire, élu en mars, a tenu parole.*
- Devant *mais*, *car*, *donc*, on met en général une virgule. On n'en met pas **après** : *Il a réussi, car il a travaillé.*

Dans une copie, évite les points de suspension et les points d'exclamation : ils donnent une impression de relâchement.

## 3. Les connecteurs logiques

Un connecteur indique le lien entre deux idées. C'est lui qui transforme une liste de remarques en raisonnement. Encore faut-il que le lien existe : n'écris pas « donc » si la seconde idée ne découle pas de la première.

| Relation | Connecteurs | Exemple |
|---|---|---|
| **Addition** | de plus, en outre, par ailleurs, d'une part… d'autre part, non seulement… mais encore | *De plus, cette mesure est peu coûteuse.* |
| **Cause** | car, en effet, parce que, puisque, étant donné que, grâce à, à cause de | *Il échoue, car il ne s'entraîne pas.* |
| **Conséquence** | donc, ainsi, c'est pourquoi, par conséquent, si bien que, de sorte que | *Il s'entraîne ; par conséquent, il progresse.* |
| **Opposition** | mais, en revanche, au contraire, alors que, tandis que | *Lui hésite ; elle, en revanche, se décide vite.* |
| **Concession** | certes… mais, bien que, même si, pourtant, cependant, néanmoins, toutefois, malgré | *Certes, l'outil est utile, mais il a des limites.* |
| **But** | pour, pour que, afin de, afin que, dans le but de | *Il relit afin d'éviter les fautes.* |
| **Illustration** | par exemple, ainsi, notamment, c'est le cas de | *Certains métiers, par exemple infirmier, manquent de bras.* |
| **Conclusion** | en somme, en définitive, finalement, pour conclure | *En définitive, tout dépend de l'usage.* |

### Trois distinctions qui rapportent des points

- **Opposition ou concession ?** L'opposition met face à face deux faits : *Paul est grand, alors que Luc est petit.* La concession admet un fait puis montre qu'il n'empêche pas l'autre : *Bien qu'il soit petit, Luc joue au basket.*
- **« En effet » ou « en fait » ?** *En effet* confirme et explique ce qui précède. *En fait* corrige ce qui précède : il signifie « en réalité ».
- **« Car » ou « donc » ?** *Car* introduit la cause, *donc* la conséquence : *Il est fatigué, car il a mal dormi. Il a mal dormi, donc il est fatigué.*

Varie tes connecteurs : une copie qui enchaîne « de plus… de plus… de plus » paraît mécanique.

## 4. Le registre de langue

Une copie d'examen s'écrit en registre **courant ou soutenu**, jamais familier.

| À éviter | À préférer |
|---|---|
| du coup | donc, par conséquent |
| au final | finalement, en définitive |
| ça | cela |
| pas mal de | beaucoup de, de nombreux |
| les gens | les individus, chacun, beaucoup |
| un truc, une chose | un élément, un phénomène, un fait |
| on s'en fiche | on s'en désintéresse |
| par contre (toléré) | en revanche |

Autres règles : pas d'abréviations (*bcp, càd*), pas de tutoiement du lecteur, pas de formules orales (*bon, voilà, bref*). Écris les nombres en lettres quand ils sont courts. Emploie *nous* ou des tournures impersonnelles (*il semble que, on peut penser que*) plutôt que *je* à chaque phrase.`,
    keyPoints: [
      "Une phrase contient au moins un verbe conjugué ; une subordonnée seule (« Parce que… ») n'est pas une phrase.",
      "Pas de virgule entre le sujet et le verbe ; une précision supprimable se place entre deux virgules.",
      "Les deux-points annoncent une explication, une énumération ou une citation.",
      "Chaque connecteur exprime une relation précise : car (cause), donc (conséquence), en revanche (opposition), certes… mais (concession).",
      "La copie s'écrit en registre courant ou soutenu : ni « du coup », ni « ça », ni abréviations.",
    ],
    pitfalls: [
      "Écrire une subordonnée isolée : « Ce qui pose problème. » ou « Bien que ce soit vrai. »",
      "Employer « en effet » pour introduire une opposition, ou « donc » sans lien de conséquence réel.",
      "Garder la forme directe dans une interrogation indirecte : « je me demande qu'est-ce que… ».",
      "Écrire des phrases de cinq lignes où le lecteur perd le sujet et le verbe.",
    ],
    sources: [
      { label: "Tableau des connecteurs logiques", site: "e-fle.univ-lille.fr", url: "https://e-fle.univ-lille.fr/methodo/co/methodo_ecrit_intro_web/res/connecteurs.pdf" },
      { label: "Fautes d'orthographe : les erreurs courantes", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/dossier-voltaire/fautes-d-orthographe-erreurs-courantes/" },
      { label: "Répertoire des règles d'orthographe", site: VOLTAIRE, url: "https://www.projet-voltaire.fr/regles-orthographe/" },
    ],
    quiz: [
      {
        q: "Lequel de ces connecteurs introduit une concession ?",
        choices: ["car", "donc", "certes", "par exemple"],
        answer: 2,
        explain: "« Certes » admet une idée que l'on va ensuite nuancer avec « mais ». « Car » exprime la cause, « donc » la conséquence, « par exemple » l'illustration.",
      },
      {
        q: "Complète : « Il a révisé régulièrement ; …, il a réussi son examen. »",
        choices: ["pourtant", "par conséquent", "en revanche", "car"],
        answer: 1,
        explain: "La réussite découle du travail : c'est une conséquence. « Pourtant » et « en revanche » marqueraient une opposition qui n'existe pas ici.",
      },
      {
        q: "Complète : « Les écrans rendent de grands services ; …, ils peuvent isoler. »",
        choices: ["en effet", "c'est pourquoi", "par exemple", "en revanche"],
        answer: 3,
        explain: "La seconde idée s'oppose à la première. « En effet » confirmerait, « c'est pourquoi » exprimerait une conséquence.",
      },
      {
        q: "Quelle phrase est correctement ponctuée ?",
        choices: [
          "Depuis dix ans, le télétravail se développe.",
          "Le télétravail, se développe depuis dix ans.",
          "Les candidats, qui ont révisé réussissent.",
          "Il a réussi car, il a révisé.",
        ],
        answer: 0,
        explain: "Un complément placé en tête de phrase est suivi d'une virgule. On ne sépare jamais le sujet du verbe par une seule virgule, et on ne met pas de virgule après « car ».",
      },
      {
        q: "Laquelle de ces suites de mots forme une phrase complète ?",
        choices: [
          "Parce que le numérique a tout changé.",
          "Bien que cette solution soit coûteuse.",
          "Ce qui pose un problème grave.",
          "Cette solution est coûteuse, mais elle est efficace.",
        ],
        answer: 3,
        explain: "Les trois autres sont des propositions subordonnées sans proposition principale : elles ne peuvent pas constituer une phrase à elles seules.",
      },
      {
        q: "Quelle réécriture de « Du coup, les gens s'en fichent complètement. » convient dans une copie ?",
        choices: [
          "Du coup, les gens s'en moquent.",
          "Par conséquent, beaucoup s'en désintéressent.",
          "Donc les gens s'en fichent pas mal.",
          "Au final, tout le monde s'en fiche.",
        ],
        answer: 1,
        explain: "« Du coup », « au final », « s'en ficher » et « pas mal » appartiennent au registre familier. La deuxième phrase dit la même chose en registre courant.",
      },
      {
        q: "« Comme il pleuvait, le match a été annulé. » Quelle relation exprime la proposition en tête de phrase ?",
        choices: ["la cause", "la conséquence", "le but", "la concession"],
        answer: 0,
        explain: "« Comme » placé en tête de phrase équivaut à « puisque » : la pluie est la cause de l'annulation.",
      },
      {
        q: "Quelle phrase est correctement construite ?",
        choices: [
          "Je me demande qu'est-ce que cette loi changera.",
          "Je me demande ce que cette loi changera-t-elle.",
          "Je me demande ce que cette loi changera.",
          "Je me demande ce que cette loi changera ?",
        ],
        answer: 2,
        explain: "Dans l'interrogation indirecte, « qu'est-ce que » devient « ce que », il n'y a pas d'inversion du sujet et la phrase se termine par un point.",
      },
    ],
    flashcards: [
      { q: "Quels sont les trois moyens de relier deux propositions ?", a: "La juxtaposition (ponctuation), la coordination (mais, ou, et, donc, or, ni, car) et la subordination (que, qui, parce que, bien que…)." },
      { q: "Quelle différence entre opposition et concession ?", a: "L'opposition confronte deux faits (alors que, en revanche). La concession admet un fait qui n'empêche pas l'autre (bien que, certes… mais, pourtant)." },
      { q: "« En effet » ou « en fait » ?", a: "« En effet » confirme et explique ce qui précède. « En fait » le corrige : il signifie « en réalité »." },
      { q: "À quoi servent les deux-points ?", a: "À annoncer une explication, une énumération ou une citation." },
      { q: "Cite trois connecteurs de conséquence.", a: "Donc, par conséquent, c'est pourquoi (et aussi ainsi, si bien que, de sorte que)." },
      { q: "Par quoi remplacer « du coup » et « au final » dans une copie ?", a: "« Du coup » : donc, par conséquent. « Au final » : finalement, en définitive." },
    ],
    exercises: [
      {
        title: "Relier des idées",
        statement: String.raw`Voici six phrases simples, dans l'ordre. Réécris-les en **un paragraphe de trois ou quatre phrases**, en utilisant au moins quatre connecteurs logiques différents. Souligne les connecteurs et indique la relation qu'ils expriment.

1. Le télétravail supprime les trajets quotidiens.
2. Les salariés gagnent du temps.
3. Ils sont moins fatigués.
4. Le télétravail isole.
5. Les échanges informels entre collègues disparaissent.
6. Beaucoup d'entreprises choisissent d'alterner travail à distance et présence au bureau.`,
        solution: String.raw`**Proposition de corrigé**

> **Puisque** le télétravail supprime les trajets quotidiens, les salariés gagnent du temps ; **de plus**, ils sont moins fatigués. **Cependant**, cette organisation isole, **car** les échanges informels entre collègues disparaissent. **C'est pourquoi** beaucoup d'entreprises choisissent d'alterner travail à distance et présence au bureau.

**Relations exprimées**

- *Puisque* : cause (la suppression des trajets explique le gain de temps).
- *de plus* : addition (un second avantage).
- *Cependant* : concession (on passe aux limites sans nier les avantages).
- *car* : cause (explication de l'isolement).
- *C'est pourquoi* : conséquence (la solution retenue découle des deux constats).

D'autres choix sont possibles (*ainsi*, *en outre*, *toutefois*, *en effet*, *par conséquent*), à condition que le connecteur corresponde bien à la relation entre les idées. Remarque la ponctuation : virgule après la subordonnée placée en tête, point-virgule entre deux propositions liées, virgule devant « car ».`,
      },
      {
        title: "Réécrire dans le bon registre",
        statement: String.raw`Le passage suivant, extrait d'une copie, contient des tournures familières, des phrases incomplètes et des erreurs de ponctuation. Réécris-le dans une langue correcte, puis liste les corrections effectuées.

> Les réseaux sociaux ça prend pas mal de temps aux gens. Parce qu'on y va tout le temps. Du coup, on se demande est-ce que c'est vraiment utile ? Par contre, les jeunes, disent que ça leur sert à garder le contact, avec leurs amis. Ce qui est vrai. Au final faut juste pas en abuser...`,
        solution: String.raw`**Proposition de corrigé**

> Les réseaux sociaux occupent une part importante de notre temps, parce que nous les consultons sans cesse. On peut donc se demander s'ils sont réellement utiles. Les jeunes affirment cependant qu'ils leur permettent de garder le contact avec leurs amis, ce qui est vrai. En définitive, il suffit de ne pas en abuser.

**Corrections effectuées**

1. Suppression de la reprise orale du sujet (« les réseaux sociaux ça ») et de « ça », remplacé par un verbe précis.
2. « pas mal de temps aux gens » : remplacé par « une part importante de notre temps ».
3. La subordonnée isolée « Parce qu'on y va tout le temps. » est rattachée à la phrase principale.
4. « Du coup » devient « donc ».
5. L'interrogation indirecte est rétablie : « se demander s'ils sont », sans « est-ce que » et sans point d'interrogation.
6. « Par contre » devient « cependant ».
7. Suppression de la virgule entre le sujet « les jeunes » et le verbe, et de la virgule inutile avant « avec leurs amis ».
8. La relative isolée « Ce qui est vrai. » est rattachée à la phrase précédente par une virgule.
9. « Au final faut juste pas » : sujet rétabli (« il »), négation complète (« ne pas »), « en définitive » à la place de « au final ».
10. Suppression des points de suspension.`,
      },
    ],
  },

  {
    id: "situation-communication-these",
    part: "Comprendre un texte",
    title: "Situation de communication, thème et thèse",
    summary: "Identifier qui parle, à qui et dans quel but, puis dégager le thème, la thèse, les arguments et les exemples d'un texte.",
    minutes: 35,
    objectives: [
      "Exploiter le paratexte avant de lire le texte",
      "Décrire la situation de communication et la visée d'un texte",
      "Distinguer thème, thèse, arguments, exemples et thèse rejetée",
      "Repérer le système d'énonciation et les marques de l'opinion",
      "Lire l'implicite d'un texte",
    ],
    lesson: String.raw`## Pourquoi ce chapitre est décisif

Résumer un texte ou en discuter suppose d'abord de l'avoir compris. Or comprendre un texte d'idées, ce n'est pas comprendre chaque mot : c'est savoir **qui parle, de quoi, pour défendre quelle idée, et par quel chemin**. Les questions de ce chapitre sont celles que tu dois te poser au brouillon pendant les quinze premières minutes de l'épreuve.

## 1. Le paratexte : lire autour du texte

Le **paratexte** est l'ensemble des informations qui entourent le texte : le nom de l'auteur, le titre de l'ouvrage ou du journal, la date, parfois un chapeau de présentation ou des notes.

Il te renseigne avant même la lecture :

- la **date** situe le texte dans une époque (un texte de 1990 sur les écrans ne parle pas des téléphones actuels) ;
- la **source** indique le genre : article de presse, essai, discours, tribune ;
- le **titre** annonce souvent le thème, parfois la thèse.

## 2. La situation de communication

Pour tout texte, pose quatre questions.

| Question | Ce que tu cherches | Indices |
|---|---|---|
| **Qui parle ?** | l'émetteur : un journaliste, un scientifique, un témoin, un écrivain | paratexte, pronoms *je, nous* |
| **À qui ?** | le destinataire : le grand public, des spécialistes, des élus, des jeunes | pronom *vous*, niveau du vocabulaire |
| **Quand et où ?** | le contexte | date, allusions à l'actualité |
| **Dans quel but ?** | la visée du texte | verbes, ton, ponctuation |

Les principales **visées** :

- **informer** : transmettre des faits (*L'épreuve dure trois heures.*) ;
- **expliquer** : faire comprendre un phénomène ;
- **argumenter** : défendre une opinion pour la faire partager ;
- **faire agir** : pousser le lecteur à changer de comportement (*Signez cette pétition.*).

Les textes d'examen sont presque toujours **argumentatifs**.

## 3. Thème, thèse, arguments, exemples

Ces quatre mots sont les outils de base. Ne les confonds pas.

| Notion | Définition | Question à se poser |
|---|---|---|
| **Thème** | le sujet dont parle le texte | De quoi est-il question ? |
| **Thèse** | l'opinion que l'auteur défend sur ce thème | Qu'en pense l'auteur ? |
| **Argument** | une raison qui justifie la thèse | Pourquoi le pense-t-il ? |
| **Exemple** | un cas concret qui illustre ou prouve un argument | Sur quel fait s'appuie-t-il ? |

Le thème s'exprime par un **groupe nominal** (*la lecture chez les jeunes*). La thèse s'exprime par une **phrase complète** qui affirme quelque chose (*Les jeunes lisent toujours, mais autrement*).

### Un exemple analysé

> On répète que les jeunes ne lisent plus. C'est faux : ils lisent autrement. D'abord, ils lisent sur écran des textes courts mais très nombreux. Une lycéenne qui échange des messages, consulte des articles et suit des forums lit plusieurs heures par jour. Ensuite, les récits qu'ils aiment existent toujours, sous d'autres formes.

- **Thème** : la lecture chez les jeunes.
- **Thèse rejetée** : les jeunes ne lisent plus (« On répète que… »).
- **Thèse défendue** : les jeunes lisent encore, mais d'une autre manière.
- **Argument 1** : ils lisent beaucoup de textes courts sur écran (« D'abord »).
- **Exemple** : la lycéenne.
- **Argument 2** : leurs récits préférés ont changé de forme (« Ensuite »).

### La thèse rejetée

Très souvent, l'auteur commence par exposer une opinion qu'il ne partage pas, pour mieux la contredire. On l'appelle **thèse rejetée** ou thèse adverse. Elle se reconnaît à des formules de mise à distance : *on dit que, certains prétendent, il est courant de penser, selon une idée reçue*. Elle est suivie d'un retournement : *or, mais, pourtant, en réalité, c'est oublier que*.

Attention : attribuer à l'auteur la thèse qu'il combat est le contresens le plus grave dans un résumé.

### Où se trouve la thèse ?

Elle peut être formulée au début (l'auteur annonce puis démontre), à la fin (il démontre puis conclut), ou n'être jamais écrite noir sur blanc. Dans ce dernier cas, c'est à toi de la formuler en une phrase.

## 4. Le système d'énonciation

L'énonciation, c'est la manière dont l'auteur se manifeste dans son texte.

- **Les pronoms.** *Je* : l'auteur s'engage personnellement. *Nous* : il s'inclut dans un groupe avec ses lecteurs. *On* : opinion générale, ou groupe dont il se distingue. Aucun pronom personnel de première personne : le texte se veut objectif.
- **Les temps.** Le présent de vérité générale (*L'homme est un être social*) domine dans les textes d'idées.
- **Les modalisateurs.** Ce sont les mots qui révèlent le jugement ou le degré de certitude de l'auteur.

| Type de modalisateur | Exemples |
|---|---|
| Certitude | *il est évident que, sans aucun doute, assurément* |
| Doute, prudence | *peut-être, il semble que, sans doute*, conditionnel (*ce serait*) |
| Jugement favorable | *heureusement, remarquable, salutaire, précieux* |
| Jugement défavorable | *hélas, scandaleux, prétendu, dérisoire* |

Dans le résumé, tu dois **conserver le système d'énonciation** du texte : si l'auteur écrit *nous*, tu écris *nous*.

## 5. Explicite et implicite

L'**explicite** est ce qui est dit en toutes lettres. L'**implicite** est ce que le texte laisse entendre sans le dire.

- *Encore un train en retard : quelle surprise !* L'auteur ne dit pas que les retards sont habituels, mais « encore » et l'exclamation ironique le font comprendre.
- *Lui, au moins, a lu le dossier.* Sous-entendu : les autres ne l'ont pas lu.

Pour lire l'implicite, sois attentif aux petits mots (*encore, même, au moins, enfin*), aux guillemets de distance (*ce « progrès »*) et à l'ironie.

## Méthode : la fiche d'identité du texte

Au brouillon, avant tout autre travail, complète ces six lignes :

1. Auteur, source, date.
2. Thème (un groupe nominal).
3. Thèse défendue (une phrase).
4. Thèse rejetée, s'il y en a une.
5. Pronoms employés et ton général.
6. Visée : informer, expliquer, convaincre, faire agir.

Si tu peux remplir cette fiche, tu as compris le texte.`,
    keyPoints: [
      "Le paratexte (auteur, source, date, titre) se lit avant le texte.",
      "Quatre questions : qui parle, à qui, quand, dans quel but ?",
      "Le thème est le sujet (groupe nominal) ; la thèse est l'opinion défendue (phrase complète).",
      "L'argument justifie la thèse ; l'exemple illustre ou prouve l'argument.",
      "La thèse rejetée est introduite par « on dit que », « certains pensent », puis contredite par « mais », « or », « en réalité ».",
      "Les modalisateurs (heureusement, peut-être, prétendu) révèlent le jugement de l'auteur.",
    ],
    pitfalls: [
      "Confondre le thème et la thèse : « le travail » est un thème, « le travail épanouit » est une thèse.",
      "Attribuer à l'auteur la thèse qu'il rejette parce qu'elle figure au début du texte.",
      "Prendre un exemple pour un argument et lui donner trop de place.",
      "Ignorer le paratexte, puis commettre un anachronisme.",
    ],
    sources: [
      { label: "Le texte argumentatif", site: "alloprof.qc.ca", url: "https://www.alloprof.qc.ca/fr/eleves/bv/francais/le-texte-argumentatif-secondaire-4-f1110s4" },
      { label: "Descriptif de l'épreuve de français du DAEU", site: "universite-paris-saclay.fr", url: "https://www.universite-paris-saclay.fr/sites/default/files/media/2020-05/francais_-_fiche_de_concordance_19-20_0.pdf" },
      { label: "Sujet de français DAEU B, décembre 2024", site: "sfc.unistra.fr", url: "https://sfc.unistra.fr/wp-content/uploads/2025/07/Controle-continu-autrui1.pdf" },
    ],
    quiz: [
      {
        q: "Qu'appelle-t-on le paratexte ?",
        choices: [
          "Le résumé du texte rédigé par le candidat",
          "Les informations qui entourent le texte : auteur, titre, source, date",
          "Le premier paragraphe du texte",
          "L'ensemble des exemples du texte",
        ],
        answer: 1,
        explain: "Le paratexte désigne tout ce qui accompagne le texte sans en faire partie. Il renseigne sur l'auteur, l'époque et le genre.",
      },
      {
        q: "Le thème d'un texte, c'est…",
        choices: [
          "l'opinion défendue par l'auteur",
          "la raison qui justifie cette opinion",
          "le cas concret qui l'illustre",
          "le sujet dont le texte parle",
        ],
        answer: 3,
        explain: "Le thème répond à la question « de quoi est-il question ? ». L'opinion défendue est la thèse, la raison est l'argument, le cas concret est l'exemple.",
      },
      {
        q: "« On prétend que le télétravail rend paresseux. En réalité, il oblige chacun à s'organiser seul et développe l'autonomie. » Quelle est la thèse de l'auteur ?",
        choices: [
          "Le télétravail développe l'autonomie des salariés.",
          "Le télétravail rend paresseux.",
          "Le télétravail.",
          "Il faut interdire le télétravail.",
        ],
        answer: 0,
        explain: "« En réalité » introduit l'opinion de l'auteur. La première phrase, annoncée par « on prétend que », est la thèse qu'il rejette.",
      },
      {
        q: "Dans le même passage, comment appelle-t-on l'idée « le télétravail rend paresseux » ?",
        choices: ["un exemple", "le thème", "la thèse rejetée", "le paratexte"],
        answer: 2,
        explain: "C'est une opinion que l'auteur rapporte pour la contredire. La formule « on prétend que » la met à distance.",
      },
      {
        q: "« Le télétravail supprime les trajets. Ainsi, une salariée qui habite à quarante kilomètres de son bureau récupère près de deux heures par jour. » La seconde phrase est…",
        choices: ["une thèse rejetée", "un exemple", "une concession", "le thème"],
        answer: 1,
        explain: "Elle présente un cas concret qui illustre l'argument énoncé dans la première phrase. « Ainsi » introduit ici l'illustration.",
      },
      {
        q: "Laquelle de ces phrases contient un modalisateur qui révèle le jugement de l'auteur ?",
        choices: [
          "L'immeuble compte douze logements.",
          "Les logements sont vides depuis deux ans.",
          "La mairie a été informée en janvier.",
          "Il est scandaleux que ces logements restent vides.",
        ],
        answer: 3,
        explain: "« Scandaleux » exprime un jugement défavorable. Les trois autres phrases se contentent de rapporter des faits.",
      },
      {
        q: "« Lui, au moins, a lu le dossier avant la réunion. » Que laisse entendre cette phrase ?",
        choices: [
          "Que le dossier était trop long",
          "Que la réunion a été annulée",
          "Que les autres participants ne l'avaient pas lu",
          "Que tout le monde avait lu le dossier",
        ],
        answer: 2,
        explain: "« Au moins » oppose implicitement cette personne aux autres. L'information n'est pas dite : elle est sous-entendue.",
      },
      {
        q: "« Signez cette pétition avant vendredi : chaque voix compte. » Quelle est la visée principale de cet énoncé ?",
        choices: ["faire agir le lecteur", "raconter un événement", "décrire un lieu", "définir une notion"],
        answer: 0,
        explain: "L'impératif « signez » et l'argument qui suit cherchent à obtenir un comportement du lecteur.",
      },
    ],
    flashcards: [
      { q: "Quelles sont les quatre questions de la situation de communication ?", a: "Qui parle ? À qui ? Quand et où ? Dans quel but ?" },
      { q: "Thème ou thèse ?", a: "Le thème est le sujet du texte (un groupe nominal : « la lecture »). La thèse est l'opinion défendue sur ce sujet (une phrase : « la lecture forme l'esprit critique »)." },
      { q: "Comment reconnaître une thèse rejetée ?", a: "Elle est attribuée à d'autres (« on dit que », « certains pensent », « une idée reçue veut que ») puis contredite par « mais », « or », « pourtant », « en réalité »." },
      { q: "Qu'est-ce qu'un modalisateur ?", a: "Un mot ou une tournure qui révèle le jugement ou le degré de certitude de l'auteur : heureusement, peut-être, il est évident que, prétendu, conditionnel." },
      { q: "Explicite ou implicite ?", a: "L'explicite est dit en toutes lettres. L'implicite est sous-entendu : le lecteur le déduit d'indices comme « encore », « même », « au moins », ou de l'ironie." },
      { q: "Que contient la fiche d'identité d'un texte ?", a: "Auteur, source et date ; thème ; thèse défendue ; thèse rejetée ; pronoms et ton ; visée." },
    ],
    exercises: [
      {
        title: "Fiche d'identité d'un texte",
        statement: String.raw`Lis ce texte, rédigé pour l'entraînement, puis réponds aux questions.

> Il est de bon ton de se moquer des jardins partagés, ces parcelles que des habitants cultivent ensemble au pied des immeubles. Trois tomates et quelques radis, dit-on, ne nourriront jamais une ville. L'objection est juste, mais elle manque l'essentiel. Ces jardins ne produisent pas d'abord des légumes : ils produisent des voisins. Des personnes qui se croisaient sans se saluer se retrouvent autour d'un arrosoir, échangent des conseils, puis des services. Dans un quartier que je connais bien, une retraitée y apprend aux enfants à reconnaître les plantes, et ces enfants l'aident en retour à porter ses courses. Nous aurions tort de mépriser ces lieux modestes : à l'heure où tant de citadins se plaignent de la solitude, ils retissent heureusement des liens que rien d'autre ne remplace.

1. Quel est le thème du texte ?
2. Quelle est la thèse rejetée ? Quels mots l'introduisent ?
3. Formule la thèse de l'auteur en une phrase.
4. Relève un argument et l'exemple qui l'illustre.
5. Étudie l'énonciation : pronoms, modalisateurs.`,
        solution: String.raw`1. **Thème** : les jardins partagés en ville.

2. **Thèse rejetée** : les jardins partagés sont inutiles, voire ridicules, parce qu'ils produisent trop peu pour nourrir une ville. Elle est introduite par « Il est de bon ton de se moquer » et par « dit-on », qui montrent que l'auteur rapporte une opinion répandue sans la prendre à son compte. Le retournement se fait avec « mais elle manque l'essentiel ».

3. **Thèse défendue** : les jardins partagés sont précieux parce qu'ils recréent du lien social entre les habitants.

4. **Argument** : en réunissant les habitants autour d'une activité commune, ces jardins les amènent à se parler puis à s'entraider (« ils produisent des voisins »). **Exemple** : la retraitée qui apprend aux enfants à reconnaître les plantes, et les enfants qui portent ses courses.

5. **Énonciation**
   - « je » (« un quartier que je connais bien ») : l'auteur s'appuie sur son expérience personnelle.
   - « nous » (« Nous aurions tort ») : il associe le lecteur à sa réflexion.
   - « on » (« dit-on ») : il désigne les moqueurs, dont il se distingue.
   - Modalisateurs : « heureusement » (jugement favorable), « modestes » (appréciation), le conditionnel « aurions tort » (mise en garde atténuée), « L'objection est juste » (concession).

   Le texte a une visée argumentative : il cherche à faire changer le lecteur de regard sur ces jardins.`,
      },
      {
        title: "Thème, thèse, implicite",
        statement: String.raw`Pour chacun des trois passages, indique le thème, formule la thèse en une phrase, puis explique ce que le passage laisse entendre sans le dire.

**A.** « Les supermarchés nous promettent le choix. Trente marques de yaourts, en effet, quelle liberté ! »

**B.** « On peut bien sûr continuer à construire des parkings au centre des villes. On peut aussi continuer à s'étonner que les enfants n'y jouent plus dehors. »

**C.** « Même les élèves les plus réticents ont demandé à emprunter le livre à la fin de la séance. »`,
        solution: String.raw`**A.** Thème : le choix offert par les supermarchés. Thèse : l'abondance des produits n'est pas une vraie liberté. Implicite : l'exclamation « quelle liberté ! » est ironique. L'auteur dit le contraire de ce qu'il pense ; il laisse entendre que choisir entre trente yaourts presque identiques est dérisoire.

**B.** Thème : la place de la voiture dans les centres-villes. Thèse : donner la priorité à la voiture chasse les enfants de l'espace public. Implicite : l'auteur ne dit pas que les parkings sont la cause du phénomène, mais la répétition de « on peut continuer » rapproche les deux faits et suggère le lien. « Bien sûr » est ironique : il ne conseille pas réellement de continuer.

**C.** Thème : l'effet d'une séance de lecture sur une classe. Thèse : la séance a été une réussite complète. Implicite : « même » sous-entend que les élèves les plus réticents étaient les moins susceptibles d'être intéressés ; s'ils ont demandé le livre, c'est que tous les autres aussi ont été conquis.`,
      },
    ],
  },

  {
    id: "procedes-argumentatifs",
    part: "Comprendre un texte",
    title: "Les procédés argumentatifs",
    summary: "Reconnaître les types d'arguments et de raisonnements, la concession et la réfutation, pour suivre la démarche d'un auteur et construire la tienne.",
    minutes: 35,
    objectives: [
      "Distinguer convaincre et persuader",
      "Identifier les principaux types d'arguments",
      "Reconnaître un raisonnement déductif, inductif, par l'absurde, concessif ou par analogie",
      "Distinguer concession et réfutation, exemple illustratif et exemple argumentatif",
    ],
    lesson: String.raw`## 1. Convaincre et persuader

Argumenter, c'est chercher à faire partager une opinion. Deux voies sont possibles, et les bons textes les combinent.

| | Convaincre | Persuader |
|---|---|---|
| S'adresse à… | la **raison** | les **sentiments** |
| Moyens | arguments, preuves, raisonnement logique, faits | émotion, images, récit touchant, appel aux valeurs, implication du lecteur |
| Indices | connecteurs logiques, chiffres, vocabulaire neutre | vocabulaire affectif, exclamations, questions rhétoriques, *nous*, *vous* |

Exemple : pour défendre le don du sang, on peut **convaincre** (rappeler que le sang ne se fabrique pas et que les réserves doivent être renouvelées) ou **persuader** (raconter l'histoire d'une enfant sauvée par une transfusion).

## 2. Les types d'arguments

| Type | Principe | Exemple |
|---|---|---|
| **Argument logique** | Il s'appuie sur un lien de cause à effet ou sur une déduction. | *Moins on dort, moins on mémorise : veiller la veille d'un examen est donc une erreur.* |
| **Argument d'autorité** | Il s'appuie sur une personne ou une institution reconnue. | *Comme le rappelle l'Organisation mondiale de la santé, l'activité physique protège le cœur.* |
| **Argument d'expérience** | Il s'appuie sur des faits observés ou vécus. | *Dans mon entreprise, le passage à la semaine de quatre jours a fait reculer les absences.* |
| **Argument par analogie** | Il rapproche la situation d'une autre, mieux connue. | *Un esprit sans lecture est comme un jardin sans eau.* |
| **Argument de valeur** | Il invoque un principe admis par tous : justice, liberté, égalité. | *Il serait injuste que seuls les plus riches puissent se soigner.* |
| **Argument ad hominem** | Il attaque la personne de l'adversaire et non ses idées. | *Vous critiquez mon projet, mais vous n'avez jamais rien réussi.* |

L'argument *ad hominem* ne prouve rien sur le fond. Tu dois savoir le reconnaître dans un texte polémique, mais ne l'emploie jamais dans une copie. De même, un argument d'autorité ne vaut que si l'autorité citée est compétente dans le domaine dont on parle.

## 3. Les types de raisonnement

Un raisonnement est la manière d'enchaîner les arguments pour arriver à une conclusion.

### Le raisonnement déductif

On part d'une **règle générale** pour en tirer une conclusion sur un **cas particulier**. Sa forme classique est le syllogisme :

> Tous les hommes sont mortels. Or Socrate est un homme. Donc Socrate est mortel.

Dans une copie : *Toute activité régulière développe une compétence. Or la lecture est une activité régulière. Elle développe donc une compétence.*

### Le raisonnement inductif

On part de **cas particuliers** pour formuler une **règle générale**.

> Dans cette classe, les élèves qui lisent beaucoup écrivent mieux. On l'observe aussi dans la classe voisine. La lecture améliore donc l'expression écrite.

Son risque est la **généralisation hâtive** : *J'ai interrogé dix voisins, aucun ne lit le journal ; donc plus personne ne lit le journal.* Dix cas ne font pas une loi.

### Le raisonnement par l'absurde

On suppose vraie l'idée que l'on veut combattre, puis on montre qu'elle conduit à une conséquence impossible ou ridicule.

> Si les écrans rendaient vraiment idiot, les ingénieurs qui passent leurs journées devant eux seraient les premiers touchés. Ce n'est évidemment pas le cas.

### Le raisonnement concessif

On commence par **admettre** une partie de la thèse adverse, puis on montre qu'elle ne suffit pas.

> Certes, la voiture est pratique. Mais elle pollue et encombre les villes.

Structure : *certes, il est vrai que, sans doute, on peut admettre que* + *mais, cependant, toutefois, il n'en reste pas moins que*.

### Le raisonnement par analogie

On établit une ressemblance entre deux situations pour transférer à la seconde ce qui est admis pour la première.

> On n'apprend pas à nager en lisant un manuel : il faut entrer dans l'eau. De même, on n'apprend pas à écrire sans écrire.

L'analogie éclaire, mais elle ne prouve pas à elle seule : deux situations ne sont jamais identiques.

## 4. Concession et réfutation

Face à la thèse adverse, l'auteur a deux attitudes possibles.

- **Concéder** : reconnaître que l'adversaire a en partie raison, puis nuancer ou dépasser son idée. La concession montre que l'on a examiné l'opinion opposée ; elle rend l'argumentation plus crédible.
- **Réfuter** : démontrer que l'adversaire a tort. On peut contester ses faits (*ce chiffre est inexact*), son raisonnement (*la conclusion ne découle pas de ce constat*), ou montrer ses conséquences inacceptables.

| Concession | Réfutation |
|---|---|
| *Certes, le télétravail isole parfois, mais il libère du temps.* | *Il est faux de dire que le télétravail isole : les échanges n'ont jamais été aussi nombreux.* |
| Accord partiel, puis nuance | Désaccord, puis preuve |

Dans tes propres écrits, la concession est un outil précieux : elle t'évite les affirmations brutales et te permet de construire un plan nuancé.

## 5. Les exemples

Un argument sans exemple reste abstrait ; un exemple sans argument ne prouve rien. On distingue deux emplois.

- **L'exemple illustratif** vient **après** l'argument. Il le rend concret. On peut le supprimer sans détruire le raisonnement. C'est celui que tu élimines dans un résumé.
- **L'exemple argumentatif** tient lieu d'argument. L'auteur part d'un cas précis et en tire lui-même une idée générale. Si tu le supprimes, l'idée disparaît. Dans un résumé, tu en gardes l'idée sous une forme condensée.

Exemple illustratif : *La lecture développe l'imagination. Ainsi, un enfant qui lit un conte invente les visages des personnages.*

Exemple argumentatif : *Lorsque la première ligne de tramway a rouvert dans cette ville, les commerces du centre ont retrouvé des clients : preuve que limiter la voiture ne tue pas le commerce.*

## Méthode : repérer la démarche d'un texte

1. Encadre les **connecteurs logiques** : ils signalent les étapes.
2. Dans la marge, note en un mot le rôle de chaque paragraphe : *constat, thèse adverse, concession, argument 1, exemple, réfutation, conclusion*.
3. Demande-toi si l'auteur cherche plutôt à convaincre ou à persuader, et par quels moyens.

Ce schéma te servira directement : c'est le plan de ton futur résumé.`,
    keyPoints: [
      "Convaincre s'adresse à la raison (arguments, preuves) ; persuader s'adresse aux sentiments (émotion, images).",
      "Types d'arguments : logique, d'autorité, d'expérience, par analogie, de valeur, ad hominem.",
      "Déduction : du général au particulier. Induction : du particulier au général.",
      "Le raisonnement par l'absurde montre qu'une idée mène à une conséquence inacceptable.",
      "Concéder, c'est admettre en partie (certes… mais) ; réfuter, c'est démontrer que l'idée est fausse.",
      "L'exemple illustratif accompagne un argument ; l'exemple argumentatif en tient lieu.",
    ],
    pitfalls: [
      "Confondre déduction et induction : regarde si l'on part de la règle ou des cas.",
      "Prendre une concession pour l'opinion de l'auteur : ce qui compte vient après le « mais ».",
      "Tirer une règle générale de deux ou trois cas (généralisation hâtive).",
      "Croire qu'un argument d'autorité dispense de raisonner.",
    ],
    sources: [
      { label: "Les stratégies argumentatives (fiche)", site: "alloprof.qc.ca", url: "https://cms.alloprof.qc.ca/sites/default/files/2024-02/Les-strategies-argumentatives.pdf" },
      { label: "Le texte argumentatif", site: "alloprof.qc.ca", url: "https://www.alloprof.qc.ca/fr/eleves/bv/francais/le-texte-argumentatif-secondaire-4-f1110s4" },
    ],
    quiz: [
      {
        q: "Convaincre, c'est s'adresser avant tout…",
        choices: ["aux sentiments du lecteur", "à la raison du lecteur", "à la mémoire du lecteur", "à l'imagination du lecteur"],
        answer: 1,
        explain: "Convaincre passe par des arguments et des preuves qui s'adressent à la raison. Persuader passe par l'émotion.",
      },
      {
        q: "« Comme le rappelle l'Organisation mondiale de la santé, l'activité physique régulière protège le cœur. » Quel type d'argument est employé ?",
        choices: ["argument ad hominem", "argument par analogie", "argument d'expérience", "argument d'autorité"],
        answer: 3,
        explain: "L'auteur s'appuie sur une institution reconnue et compétente dans le domaine de la santé.",
      },
      {
        q: "« Tous les hommes sont mortels ; or Socrate est un homme ; donc Socrate est mortel. » Ce raisonnement est…",
        choices: ["déductif", "inductif", "concessif", "par l'absurde"],
        answer: 0,
        explain: "On part d'une règle générale pour conclure sur un cas particulier : c'est une déduction, ici sous la forme d'un syllogisme.",
      },
      {
        q: "« J'ai interrogé dix voisins : aucun ne lit le journal. Donc plus personne ne lit le journal. » Ce raisonnement est…",
        choices: ["déductif et rigoureux", "par analogie", "inductif, avec une généralisation hâtive", "concessif"],
        answer: 2,
        explain: "On passe de quelques cas particuliers à une règle générale : c'est une induction. Dix cas ne suffisent pas à fonder la conclusion.",
      },
      {
        q: "« Certes, la voiture est pratique ; mais elle pollue et encombre les villes. » Que fait l'auteur dans la première proposition ?",
        choices: ["Il réfute la thèse adverse.", "Il concède un point à la thèse adverse.", "Il donne un exemple.", "Il énonce sa thèse."],
        answer: 1,
        explain: "« Certes » admet une part de vérité dans l'opinion opposée. L'idée de l'auteur vient après « mais ».",
      },
      {
        q: "« Si les écrans rendaient vraiment idiot, les ingénieurs qui les conçoivent seraient les premiers touchés : c'est manifestement faux. » Quel raisonnement reconnais-tu ?",
        choices: ["par analogie", "inductif", "concessif", "par l'absurde"],
        answer: 3,
        explain: "On suppose vraie l'idée combattue et on montre qu'elle conduit à une conséquence contraire à la réalité.",
      },
      {
        q: "« Vous critiquez mon projet, mais vous n'avez jamais rien réussi vous-même. » Cet argument est…",
        choices: ["ad hominem", "d'autorité", "logique", "d'expérience"],
        answer: 0,
        explain: "Il attaque la personne de l'adversaire au lieu de répondre à sa critique. Il ne prouve rien sur le fond.",
      },
      {
        q: "« On n'apprend pas à nager en lisant un manuel ; de même, on n'apprend pas à écrire sans écrire. » Quel procédé est utilisé ?",
        choices: ["un raisonnement par l'absurde", "une réfutation", "un raisonnement par analogie", "un argument d'autorité"],
        answer: 2,
        explain: "« De même » rapproche deux situations pour appliquer à l'écriture ce que chacun admet pour la natation.",
      },
    ],
    flashcards: [
      { q: "Convaincre ou persuader ?", a: "Convaincre : s'adresser à la raison par des arguments et des preuves. Persuader : toucher les sentiments par l'émotion, les images, l'implication du lecteur." },
      { q: "Déduction ou induction ?", a: "Déduction : de la règle générale au cas particulier. Induction : de cas particuliers à une règle générale (attention à la généralisation hâtive)." },
      { q: "Qu'est-ce qu'un raisonnement par l'absurde ?", a: "On suppose vraie l'idée que l'on combat et on montre qu'elle mène à une conséquence impossible ou ridicule." },
      { q: "Quelle est la structure d'une concession ?", a: "Certes / il est vrai que / sans doute + idée adverse admise, puis mais / cependant / toutefois + idée de l'auteur." },
      { q: "Qu'est-ce qu'un argument ad hominem ?", a: "Un argument qui attaque la personne de l'adversaire au lieu de discuter ses idées. À reconnaître, jamais à employer." },
      { q: "Exemple illustratif ou argumentatif ?", a: "L'illustratif suit un argument et le rend concret (on peut le supprimer). L'argumentatif tient lieu d'argument : l'idée générale est tirée du cas." },
    ],
    exercises: [
      {
        title: "Analyser une démarche argumentative",
        statement: String.raw`Lis ce texte, rédigé pour l'entraînement, puis réponds aux questions.

> **(1)** Faut-il supprimer les notes à l'école ? Beaucoup de parents s'y opposent : sans notes, disent-ils, les élèves ne travailleraient plus. **(2)** Il est vrai que la note fournit un repère simple et que certains élèves en ont besoin pour se situer. **(3)** Mais elle mesure mal ce qu'elle prétend mesurer. Un élève qui obtient huit sur vingt sait qu'il a échoué ; il ne sait pas ce qu'il doit corriger. **(4)** Un médecin qui se contenterait d'annoncer à son patient « votre santé vaut huit sur vingt » ne le soignerait pas : il lui faut un diagnostic. Il en va de même pour l'élève. **(5)** D'ailleurs, les enseignants qui remplacent la note par un commentaire précis constatent que leurs élèves relisent davantage leurs copies. **(6)** Ce n'est donc pas la note qu'il faut défendre, mais l'information qu'elle devrait donner.

1. Quelle est la thèse rejetée ? Quelle est la thèse défendue ?
2. Quel procédé reconnais-tu dans la phrase (2) ? Quel est son intérêt ?
3. Nomme le type d'argument ou de raisonnement utilisé en (3), en (4) et en (5).
4. L'auteur cherche-t-il plutôt à convaincre ou à persuader ? Justifie.`,
        solution: String.raw`1. **Thèse rejetée** : il faut conserver les notes, car sans elles les élèves ne travailleraient plus (opinion attribuée à « beaucoup de parents », introduite par « disent-ils »). **Thèse défendue** : la note en elle-même importe peu ; ce qui compte, c'est que l'évaluation indique à l'élève ce qu'il doit améliorer.

2. La phrase (2) est une **concession** (« Il est vrai que »). L'auteur admet que la note a une utilité comme repère. L'intérêt est double : il montre qu'il a examiné l'opinion adverse, ce qui le rend plus crédible, et il prépare le retournement introduit par « Mais » en (3).

3. - En (3) : **argument logique**. L'auteur explique pourquoi la note est insuffisante (elle indique l'échec, pas sa cause), puis l'appuie sur un exemple illustratif (l'élève qui obtient huit).
   - En (4) : **raisonnement par analogie**. La situation de l'élève est rapprochée de celle d'un patient ; « Il en va de même » marque le transfert.
   - En (5) : **argument d'expérience**. L'auteur s'appuie sur ce que constatent des enseignants dans leur pratique.

4. L'auteur cherche surtout à **convaincre**. Son texte progresse par étapes logiques marquées par des connecteurs (« Il est vrai que », « Mais », « D'ailleurs », « donc »), il s'appuie sur une explication et sur des faits observés, et son vocabulaire reste neutre. L'analogie du médecin apporte toutefois une image frappante, qui relève en partie de la persuasion.`,
      },
      {
        title: "Concéder puis réfuter",
        statement: String.raw`On te donne la thèse suivante : **« Les jeux vidéo sont une perte de temps. »**

1. Rédige une phrase de **concession** suivie d'une nuance (deux à trois lignes).
2. Rédige une **réfutation** en trois ou quatre lignes, appuyée sur un argument logique.
3. Propose un argument **par analogie** qui défende les jeux vidéo.
4. Explique pourquoi la phrase suivante est un mauvais argument : « Ceux qui critiquent les jeux vidéo sont des gens aigris qui n'ont jamais su s'amuser. »`,
        solution: String.raw`1. **Concession**. *Certes, un joueur qui passe ses nuits devant l'écran au détriment de son sommeil et de son travail gaspille son temps ; mais c'est l'excès qui est en cause, non le jeu lui-même.*

2. **Réfutation**. *Il est inexact de dire que les jeux vidéo sont une perte de temps. Une activité n'est perdue que si elle n'apporte rien. Or beaucoup de jeux obligent à résoudre des problèmes, à coopérer avec d'autres joueurs et à persévérer après un échec. Ils exercent donc des capacités utiles, comme le font d'autres loisirs.*

3. **Analogie**. *On ne reproche pas à un joueur d'échecs de perdre son temps : on admet que ce jeu forme la réflexion. De même, un jeu vidéo de stratégie demande d'anticiper et de planifier.*

4. C'est un argument ***ad hominem*** : il s'en prend aux personnes qui critiquent (« aigris ») au lieu de répondre à leur critique. Il ne dit rien des jeux vidéo eux-mêmes et repose de plus sur une généralisation. Dans une copie, il affaiblit celui qui l'emploie.`,
      },
    ],
  },

  {
    id: "figures-registres",
    part: "Comprendre un texte",
    title: "Figures de style et registres",
    summary: "Reconnaître les figures de style et les registres les plus fréquents et expliquer l'effet qu'ils produisent dans une argumentation.",
    minutes: 35,
    objectives: [
      "Identifier une douzaine de figures de style courantes",
      "Distinguer les figures proches : comparaison et métaphore, litote et euphémisme, antithèse et oxymore",
      "Reconnaître les principaux registres d'un texte",
      "Expliquer l'effet d'un procédé sur le lecteur",
    ],
    lesson: String.raw`## À quoi servent les figures de style ?

Une figure de style est une manière de s'exprimer qui s'écarte de la formulation la plus simple pour frapper le lecteur. Dans un texte d'idées, elle n'est pas un ornement : elle sert à **persuader**. Elle rend une idée visible, mémorable ou émouvante.

À l'examen, on peut te demander d'expliquer une expression imagée du texte. Tu dois aussi comprendre ces procédés pour ne pas commettre de contresens : prendre une ironie au premier degré, c'est attribuer à l'auteur le contraire de ce qu'il pense.

Pour toute figure, réponds en trois temps : **je nomme** le procédé, **je cite** les mots, **j'explique l'effet**.

## 1. Les figures d'analogie

Elles rapprochent deux réalités qui se ressemblent.

| Figure | Définition | Exemple | Effet |
|---|---|---|---|
| **Comparaison** | Rapprochement de deux éléments à l'aide d'un outil : *comme, tel, pareil à, ressembler à* | *Il est têtu comme une mule.* | Rend l'idée concrète. |
| **Métaphore** | Rapprochement **sans outil** de comparaison | *Cette réunion est un marathon.* | Image plus dense, plus frappante. |
| **Personnification** | On prête à une chose ou à une idée des comportements humains | *La ville s'éveille et s'étire.* | Rend vivant ce qui est abstrait ou inanimé. |

La différence entre comparaison et métaphore tient au seul mot de liaison : *La vie est **comme** un voyage* (comparaison) ; *La vie est un voyage* (métaphore).

## 2. Les figures d'exagération et d'atténuation

| Figure | Définition | Exemple | Effet |
|---|---|---|---|
| **Hyperbole** | Exagération | *Je meurs de faim. Je te l'ai dit mille fois.* | Insiste, dramatise, fait sourire. |
| **Litote** | Dire **moins** pour faire entendre **plus**, souvent par une négation | *Ce n'est pas mauvais* (= c'est très bon). | Renforce l'idée par la retenue. |
| **Euphémisme** | Adoucir une réalité pénible ou choquante | *Il nous a quittés* (= il est mort). | Ménage le lecteur, mais peut aussi masquer la réalité. |

Litote et euphémisme atténuent tous deux l'expression, mais leur but diffère. La litote veut **renforcer** l'idée ; l'euphémisme veut l'**adoucir**. Dans un texte polémique, l'auteur dénonce parfois les euphémismes des autres : parler d'un « plan de sauvegarde de l'emploi » pour désigner des licenciements, par exemple.

## 3. Les figures d'opposition

| Figure | Définition | Exemple | Effet |
|---|---|---|---|
| **Antithèse** | Opposition de deux idées dans une même phrase ou un même passage | *Les uns s'enrichissent, les autres s'appauvrissent.* | Souligne un contraste. |
| **Oxymore** | Deux mots de sens contraire **réunis dans une même expression** | *un silence assourdissant, une douce violence* | Crée une image surprenante, dit une réalité contradictoire. |
| **Ironie (antiphrase)** | Dire le contraire de ce que l'on pense, en le laissant comprendre | *Quel courage, vraiment, d'insulter les gens derrière un pseudonyme !* | Ridiculise la cible, crée une complicité avec le lecteur. |

L'antithèse oppose deux termes séparés dans la phrase ; l'oxymore les colle l'un à l'autre.

L'ironie se repère grâce au contexte : exagération, exclamation, adverbes comme *vraiment, bien sûr, évidemment*, contradiction avec le reste du texte.

## 4. Les figures d'insistance

| Figure | Définition | Exemple | Effet |
|---|---|---|---|
| **Anaphore** | Répétition d'un mot ou d'un groupe **en début** de phrases ou de propositions | *Partout des écrans, partout des alertes, partout du bruit.* | Martèle l'idée, donne du rythme. |
| **Énumération** | Suite de termes de même nature | *Il a tout vendu : la maison, la voiture, les meubles.* | Effet d'accumulation. |
| **Gradation** | Énumération dont les termes sont de plus en plus forts (ou de plus en plus faibles) | *Il est fatigué, épuisé, anéanti.* | Effet de progression, d'amplification. |
| **Question rhétorique** | Question qui n'attend pas de réponse, parce que la réponse est évidente | *Peut-on accepter qu'un enfant dorme dehors ?* | Implique le lecteur et l'oblige à donner raison à l'auteur. |

## 5. Les registres

Le registre (ou tonalité) est l'effet d'ensemble qu'un texte cherche à produire sur le lecteur. Un même texte peut en mêler plusieurs.

| Registre | Effet recherché | Indices |
|---|---|---|
| **Didactique** | instruire, expliquer | vocabulaire précis, définitions, exemples, connecteurs logiques, présent de vérité générale |
| **Polémique** | combattre une idée ou une personne | vocabulaire dépréciatif, attaques, ironie, exclamations, questions rhétoriques |
| **Ironique** | faire sourire aux dépens d'une cible, critiquer | antiphrases, exagérations, fausse naïveté |
| **Lyrique** | faire partager des sentiments personnels | première personne, vocabulaire des émotions, phrases amples, exclamations |
| **Pathétique** | émouvoir, susciter la pitié | vocabulaire de la souffrance, victimes innocentes, détails touchants |
| **Tragique** | inspirer la terreur et la pitié devant un destin inévitable | vocabulaire de la mort et de la fatalité, absence d'issue |
| **Comique** | faire rire | jeux de mots, situations absurdes, exagération, caricature |

### Deux distinctions utiles

- **Pathétique ou tragique ?** Le pathétique fait pleurer sur un malheur qui aurait pu être évité. Le tragique montre un malheur auquel le personnage ne peut pas échapper.
- **Polémique ou didactique ?** Le texte didactique explique calmement ; le texte polémique attaque. Les textes donnés à l'examen sont le plus souvent didactiques, avec des passages polémiques ou ironiques.

## 6. Rédiger une explication

Question type : *Expliquez l'expression « un temps en miettes » dans son contexte.*

Réponse attendue, en trois temps :

1. **Sens littéral et procédé** : l'expression est une métaphore. Les miettes sont les petits débris d'un pain que l'on a brisé.
2. **Sens dans le texte** : l'auteur désigne des journées coupées par des interruptions continuelles, où l'on ne dispose plus de longues plages de temps.
3. **Effet et rôle dans l'argumentation** : l'image fait sentir une perte. Comme des miettes ne font plus un pain, des instants dispersés ne permettent plus une activité suivie. Elle appuie l'idée que le temps n'a pas disparu, mais qu'il est devenu inutilisable.

Trois à cinq lignes suffisent. Ne te contente jamais de nommer la figure : c'est l'explication du sens et de l'effet qui est notée.`,
    keyPoints: [
      "Comparaison : avec un outil (comme, tel). Métaphore : sans outil.",
      "Litote : dire moins pour faire entendre plus. Euphémisme : adoucir une réalité pénible.",
      "Antithèse : opposition de deux idées dans la phrase. Oxymore : deux mots contraires accolés.",
      "L'ironie dit le contraire de ce que pense l'auteur : la prendre au premier degré est un contresens.",
      "Registres : didactique (expliquer), polémique (attaquer), pathétique (émouvoir), lyrique (exprimer ses sentiments), tragique, comique, ironique.",
      "Pour expliquer une figure : nommer, citer, donner le sens dans le contexte et l'effet.",
    ],
    pitfalls: [
      "Nommer une figure sans expliquer son effet : la question porte toujours sur le sens.",
      "Confondre litote et euphémisme : demande-toi si l'auteur veut renforcer ou adoucir.",
      "Lire une phrase ironique au premier degré et attribuer à l'auteur l'opinion dont il se moque.",
      "Appeler métaphore une comparaison introduite par « comme ».",
    ],
    sources: [
      { label: "Les figures de style", site: "alloprof.qc.ca", url: "https://www.alloprof.qc.ca/fr/eleves/bv/francais/les-figures-de-style-secondaire-4-5-f1349" },
      { label: "Les registres littéraires", site: "letudiant.fr", url: "https://www.letudiant.fr/lycee/methodologie-lycee/article/les-registres.html" },
    ],
    quiz: [
      {
        q: "« Cette réunion est un marathon. » Quelle figure de style reconnais-tu ?",
        choices: ["une comparaison", "une litote", "une métaphore", "une anaphore"],
        answer: 2,
        explain: "La réunion est assimilée à un marathon sans outil de comparaison. Avec « comme un marathon », ce serait une comparaison.",
      },
      {
        q: "« Je te l'ai répété mille fois. » Quelle figure de style reconnais-tu ?",
        choices: ["une hyperbole", "un euphémisme", "une antithèse", "une personnification"],
        answer: 0,
        explain: "Le nombre est volontairement exagéré pour insister : c'est une hyperbole.",
      },
      {
        q: "Pour dire qu'un plat est excellent, on déclare : « Ce n'est pas mauvais du tout. » Il s'agit…",
        choices: ["d'un euphémisme", "d'une litote", "d'un oxymore", "d'une gradation"],
        answer: 1,
        explain: "On dit moins pour faire entendre plus, à l'aide d'une négation. Le but est de renforcer l'éloge, non d'adoucir une réalité pénible.",
      },
      {
        q: "« Les personnes en fin de vie » pour « les mourants » : cette formulation est…",
        choices: ["une hyperbole", "une litote", "une métaphore", "un euphémisme"],
        answer: 3,
        explain: "L'expression adoucit une réalité douloureuse : c'est un euphémisme.",
      },
      {
        q: "« Un silence assourdissant suivit son discours. » Quelle figure reconnais-tu ?",
        choices: ["une antithèse", "une comparaison", "un oxymore", "une énumération"],
        answer: 2,
        explain: "Deux mots de sens contraire sont réunis dans le même groupe : le silence, qui est absence de bruit, et « assourdissant ».",
      },
      {
        q: "« Partout des écrans, partout des alertes, partout du bruit. » Quelle figure domine ?",
        choices: ["une anaphore", "un euphémisme", "une litote", "une personnification"],
        answer: 0,
        explain: "Le mot « partout » est répété au début de chaque groupe : c'est une anaphore, qui martèle l'idée d'envahissement.",
      },
      {
        q: "« Quel courage, vraiment, d'insulter les gens à l'abri d'un pseudonyme ! » Quel procédé l'auteur emploie-t-il ?",
        choices: ["l'hyperbole", "l'ironie", "la comparaison", "la gradation"],
        answer: 1,
        explain: "L'auteur dit « courage » pour faire entendre « lâcheté » : c'est une antiphrase, forme la plus courante de l'ironie.",
      },
      {
        q: "Un texte décrit longuement la détresse d'enfants privés de soins pour émouvoir le lecteur et susciter sa compassion. Quel est son registre dominant ?",
        choices: ["didactique", "comique", "ironique", "pathétique"],
        answer: 3,
        explain: "Le registre pathétique cherche à émouvoir en montrant la souffrance de victimes. Le registre didactique, lui, cherche à expliquer.",
      },
    ],
    flashcards: [
      { q: "Comparaison ou métaphore ?", a: "La comparaison utilise un outil (comme, tel, pareil à). La métaphore rapproche sans outil : « cette réunion est un marathon »." },
      { q: "Litote ou euphémisme ?", a: "La litote dit moins pour faire entendre plus (« ce n'est pas mauvais »). L'euphémisme adoucit une réalité pénible (« il nous a quittés »)." },
      { q: "Antithèse ou oxymore ?", a: "L'antithèse oppose deux idées dans une phrase. L'oxymore réunit deux mots contraires dans une même expression : « un silence assourdissant »." },
      { q: "Qu'est-ce qu'une question rhétorique ?", a: "Une fausse question dont la réponse est évidente. Elle implique le lecteur et le conduit à approuver l'auteur." },
      { q: "Quels indices signalent le registre polémique ?", a: "Vocabulaire dépréciatif, attaques contre une idée ou une personne, ironie, exclamations, questions rhétoriques." },
      { q: "Comment expliquer une figure de style à l'examen ?", a: "En trois temps : nommer le procédé, donner son sens dans le contexte, expliquer l'effet produit et son rôle dans l'argumentation." },
    ],
    exercises: [
      {
        title: "Identifier et expliquer des figures",
        statement: String.raw`Pour chacune des phrases suivantes, nomme la figure de style principale et explique en une ou deux phrases l'effet produit.

1. « Nos téléphones sont des laisses que nous tenons nous-mêmes. »
2. « Le chômage frappe, isole, humilie, détruit. »
3. « Faut-il vraiment attendre une catastrophe pour agir ? »
4. « La forêt recule, le béton avance. »
5. « Cet élève n'est pas le plus ponctuel de la classe. »
6. « Les réseaux sociaux nous promettent mille amis. Quelle chance : nous ne serons plus jamais seuls ! »`,
        solution: String.raw`1. **Métaphore** (les téléphones sont assimilés à des laisses, sans outil de comparaison). L'image suggère que nous sommes attachés comme des animaux domestiques ; la précision « que nous tenons nous-mêmes » ajoute l'idée d'une servitude volontaire.

2. **Gradation** (énumération de verbes de plus en plus forts : frapper, isoler, humilier, détruire). Elle fait sentir l'aggravation progressive des effets du chômage et donne à la phrase un rythme martelé.

3. **Question rhétorique**. La réponse attendue est évidemment « non ». L'auteur implique le lecteur et lui fait admettre de lui-même qu'il faut agir sans tarder ; l'adverbe « vraiment » accentue le reproche.

4. **Antithèse** (« recule » s'oppose à « avance », « forêt » à « béton »), renforcée par deux **personnifications**. La construction en deux propositions parallèles rend visible le remplacement de la nature par les constructions, comme dans un affrontement.

5. **Litote**. On dit moins (« pas le plus ponctuel ») pour faire entendre plus : l'élève est souvent en retard. La retenue de la formule la rend légèrement moqueuse. (Si l'intention est seulement de ménager l'élève, on peut aussi y voir un euphémisme : justifie ton choix.)

6. **Ironie** (antiphrase). « Quelle chance » et « plus jamais seuls » disent le contraire de la pensée de l'auteur, qui estime que ces « amis » n'empêchent pas la solitude. L'hyperbole « mille amis » et l'exclamation signalent la moquerie. Le registre est ironique et polémique.`,
      },
      {
        title: "Reconnaître un registre",
        statement: String.raw`Voici deux courts textes rédigés pour l'entraînement, sur le même thème. Identifie le registre dominant de chacun, relève trois indices et précise l'effet recherché.

**Texte A**

> On appelle gaspillage alimentaire le fait de jeter des aliments encore consommables. Il se produit à toutes les étapes : dans les champs, lors du transport, dans les magasins et, enfin, dans les foyers. Pour le réduire, deux gestes sont efficaces : distinguer la date limite de consommation de la date de durabilité minimale, et planifier ses repas avant de faire ses courses.

**Texte B**

> Ils jettent. Ils jettent le pain d'hier, les fruits à peine tachés, le plat que personne n'a voulu finir. Ils jettent sans regarder, puis s'indignent au journal du soir que des enfants aient faim. Bel exploit, en vérité : jamais une société n'avait réussi à gaspiller autant en se plaignant aussi fort !`,
        solution: String.raw`**Texte A : registre didactique.**

- Une définition ouvre le texte (« On appelle gaspillage alimentaire… »).
- Le vocabulaire est précis et neutre (« date limite de consommation », « date de durabilité minimale ») et le présent a une valeur de vérité générale.
- L'organisation est logique et annoncée (« à toutes les étapes », énumération ordonnée, « enfin », « deux gestes »).

Effet recherché : informer et expliquer, pour que le lecteur comprenne le phénomène et sache comment agir. L'auteur cherche à convaincre par la clarté.

**Texte B : registre polémique, avec recours à l'ironie.**

- L'anaphore de « Ils jettent » martèle l'accusation, et le pronom « ils » désigne une cible dont l'auteur se sépare.
- L'énumération (« le pain d'hier, les fruits à peine tachés, le plat… ») accumule les preuves du gaspillage.
- L'antiphrase « Bel exploit, en vérité » et l'exclamation finale tournent en dérision la contradiction entre le gaspillage et l'indignation.

Effet recherché : dénoncer un comportement, faire honte et provoquer une réaction. L'auteur cherche à persuader en suscitant l'indignation du lecteur.`,
      },
    ],
  },

  {
    id: "resume-de-texte",
    part: "Écrire à l'examen",
    title: "Le résumé de texte",
    summary: "Réduire un texte argumentatif au quart de sa longueur en restant fidèle à ses idées, à son ordre et à son énonciation.",
    minutes: 45,
    objectives: [
      "Dégager le plan et les idées essentielles d'un texte",
      "Reformuler sans recopier ni déformer",
      "Respecter le nombre de mots imposé et savoir les compter",
      "Conserver l'ordre et le système d'énonciation du texte",
    ],
    lesson: String.raw`## 1. Ce que l'on attend de toi

Résumer, c'est **redire en plus court, avec tes propres mots, ce que l'auteur a dit**. Le résumé est une réduction du texte, pas un commentaire. Les règles sont les mêmes dans toutes les universités.

| Règle | Ce que cela signifie |
|---|---|
| **Longueur imposée** | En général le quart du texte, avec une marge de plus ou moins 10 %. Tu indiques le nombre de mots à la fin. |
| **Fidélité** | Toutes les idées essentielles, rien que les idées du texte. Aucun avis personnel, aucun ajout. |
| **Ordre du texte** | Tu suis la progression de l'auteur, sans la réorganiser. |
| **Même énonciation** | Tu te mets à la place de l'auteur. Tu n'écris jamais « l'auteur pense que », « le texte dit que ». S'il écrit *nous*, tu écris *nous*. |
| **Reformulation** | Tu ne recopies pas des morceaux de phrases. Seuls les mots clés sans équivalent peuvent être repris. |
| **Rédaction** | Un texte suivi, avec des connecteurs logiques, dans une langue correcte. Pas de style télégraphique. |

## 2. La méthode en six étapes

Pour un résumé noté sur dix points dans une épreuve de trois heures, compte environ **une heure et quart**.

### Étape 1 : deux lectures (10 minutes)

Première lecture sans stylo, pour comprendre le sens général. Ensuite, complète la fiche d'identité : thème, thèse, thèse rejetée, pronoms, ton. Seconde lecture stylo en main.

### Étape 2 : le découpage (10 minutes)

- Encadre les **connecteurs logiques** : ils marquent les articulations.
- Souligne les **mots clés** et les phrases qui portent les idées.
- Mets entre crochets ce qui disparaîtra : exemples illustratifs, répétitions, anecdotes, citations.
- Trace un trait entre les grandes parties. Les paragraphes aident, mais une même idée peut en occuper deux.

### Étape 3 : le plan du texte (10 minutes)

Au brouillon, écris pour chaque partie **une phrase** qui en donne l'idée, précédée du lien logique qui la relie à la précédente (*or, donc, mais, de plus*). Tu obtiens le squelette du texte.

### Étape 4 : le budget de mots

Répartis le total en proportion. Si une partie occupe un tiers du texte, elle occupera un tiers du résumé. Tu évites ainsi le défaut classique : un début détaillé et une fin sacrifiée.

### Étape 5 : la rédaction (30 minutes)

Rédige à partir de ton plan, **texte retourné**, pour ne pas recopier. Vérifie ensuite sur le texte que rien n'est déformé.

Techniques pour reformuler et condenser :

| Technique | Texte | Résumé |
|---|---|---|
| Remplacer une énumération par un terme général | *la radio, la télévision, les journaux* | *les médias* |
| Remplacer une proposition par un nom | *parce que les prix ont augmenté* | *à cause de l'inflation* |
| Remplacer une périphrase par le mot juste | *ceux qui achètent nos produits* | *les clients* |
| Changer la construction | *Il est impossible de nier que…* | *Assurément,…* |
| Supprimer l'exemple, garder l'idée | *Ainsi, une lycéenne qui…* | (supprimé) |

### Étape 6 : comptage et relecture (10 minutes)

Compte les mots, ajuste, puis relis pour l'orthographe. Écris le total à la fin : *(75 mots)*. Un dépassement de la marge est sanctionné, et un nombre annoncé inexact l'est davantage.

## 3. Comment compter les mots

La règle la plus répandue : **un mot est une suite de lettres séparée des autres par un espace, une apostrophe ou un trait d'union.**

| Expression | Nombre de mots |
|---|---|
| *l'auteur* | 2 |
| *c'est-à-dire* | 4 |
| *il n'y a pas* | 5 |
| *a-t-il* | 2 (le *t* de liaison ne compte pas) |
| *1936*, *25 %* | 1 |

Quelques universités comptent pour un seul mot les composés qui forment une unité (*aujourd'hui, peut-être*). Si le sujet précise sa règle, applique-la. Sinon, tiens-toi à la règle générale et reste au milieu de la fourchette.

Calcul de la fourchette : pour 175 mots à 10 % près, la marge est de 17,5 mots ; tu dois rendre entre **158 et 193 mots**.

## 4. Un exemple complet

### Le texte (rédigé pour l'entraînement, 283 mots)

> Lorsqu'un grille-pain tombe en panne, le réflexe le plus courant consiste à le jeter et à en acheter un autre. Le calcul semble raisonnable : l'appareil neuf coûte souvent moins cher que la réparation, et il arrive le lendemain. Pourtant, ce geste devenu banal mérite d'être interrogé.
>
> D'abord, il repose sur un prix trompeur. Si l'objet neuf est bon marché, c'est que son étiquette ne dit rien des matières extraites, de l'énergie dépensée pour le fabriquer et le transporter, ni des déchets qu'il laissera. Ces coûts existent, mais d'autres les paient, ailleurs ou plus tard.
>
> Ensuite, jeter nous appauvrit d'une autre manière. Celui qui ne répare plus ne comprend plus les objets qui l'entourent. Il dépend entièrement de ceux qui les vendent. Nos grands-parents savaient recoudre, recoller, remplacer une pièce ; ce savoir modeste leur donnait une forme d'autonomie que nous avons perdue sans même nous en apercevoir.
>
> On objectera que tout le monde n'a ni le temps ni l'habileté nécessaires, et que certains appareils sont conçus pour ne pas pouvoir être ouverts. C'est exact. Mais cette difficulté n'est pas une fatalité : elle résulte de choix de fabrication, que des règles peuvent modifier, et elle recule déjà là où des ateliers associatifs accueillent ceux qui veulent apprendre.
>
> Réparer n'est donc pas un geste nostalgique. C'est une façon de ménager les ressources, de retrouver une compétence et de refuser que la durée de vie de nos objets soit décidée sans nous. Avant de jeter, la question à se poser n'est pas seulement « combien cela coûte-t-il ? », mais « qu'est-ce que je perds en remplaçant ? ».

### Le plan du texte

1. Constat : on remplace au lieu de réparer, et cela paraît logique. **Pourtant**, cette habitude est discutable (thèse).
2. **D'abord**, le prix du neuf cache des coûts écologiques supportés par d'autres.
3. **Ensuite**, ne plus réparer rend ignorant et dépendant.
4. **Certes**, réparer est difficile ; **mais** cette difficulté vient de choix que l'on peut changer.
5. **Donc** réparer préserve les ressources et notre autonomie.

### Le résumé (objectif : 71 mots, le quart de 283, soit entre 64 et 78)

> Remplacer un appareil en panne plutôt que le réparer paraît rationnel. Ce réflexe est pourtant discutable.
>
> D'abord, le bas prix du neuf masque des coûts écologiques que d'autres supportent. Ensuite, renoncer à réparer nous rend ignorants et dépendants.
>
> Certes, réparer demande du temps, de l'adresse et des objets démontables ; mais ces obstacles tiennent à des choix industriels réformables.
>
> Réparer permet donc d'économiser les ressources et de reconquérir notre autonomie. *(73 mots)*

### Ce qu'il faut observer

- **L'énonciation est conservée** : « nous rend », « notre autonomie », comme dans le texte. Nulle part on ne lit « l'auteur ».
- **L'ordre est respecté** et chaque étape du plan occupe une ou deux phrases.
- **Les exemples ont disparu** : le grille-pain devient « un appareil », les grands-parents ne sont plus mentionnés, mais l'idée d'autonomie perdue est gardée.
- **La concession est maintenue** (« Certes… mais ») : c'est une étape du raisonnement, pas un détail.
- **Les mots sont ceux du candidat** : « masque » pour « ne dit rien », « obstacles » pour « difficulté », « réformables » pour « que des règles peuvent modifier ».
- **Les paragraphes** suivent les grandes étapes du texte.`,
    keyPoints: [
      "Le résumé reprend les idées essentielles du texte, dans son ordre, sans avis personnel.",
      "On garde le système d'énonciation de l'auteur : jamais « l'auteur dit que ».",
      "On reformule : pas de montage de citations.",
      "La longueur est imposée (souvent le quart) avec une marge de 10 % ; on indique le nombre de mots.",
      "Un mot est séparé par un espace, une apostrophe ou un trait d'union : « c'est-à-dire » compte pour quatre.",
      "Le plan du texte, fait au brouillon avec les liens logiques, est la clé du résumé.",
    ],
    pitfalls: [
      "Écrire « l'auteur explique que… » ou donner son avis sur le texte.",
      "Recopier des phrases entières en changeant deux mots.",
      "Détailler le début et expédier la fin, faute d'avoir réparti les mots.",
      "Supprimer la concession ou la thèse rejetée, puis ne plus comprendre la logique du texte.",
    ],
    sources: [
      { label: "La contraction de texte (méthode)", site: "sites.ac-nancy-metz.fr", url: "https://sites.ac-nancy-metz.fr/lettres/wp-content/uploads/2023/06/Contraction-de-texte.pdf" },
      { label: "Définition officielle de la contraction de texte et de l'essai (Bulletin officiel)", site: "education.gouv.fr", url: "https://www.education.gouv.fr/bo/20/Special7/MENE2019312N.htm" },
      { label: "Baccalauréat technologique 2025 : contraction de texte et essai (sujet)", site: "education.gouv.fr", url: "https://www.education.gouv.fr/sites/default/files/2025-06/baccalaur-at-technologique-2025-fran-ais---preuve-anticip-e-440673.pdf" },
    ],
    quiz: [
      {
        q: "Résumer un texte, c'est…",
        choices: [
          "donner son avis sur les idées de l'auteur",
          "recopier les phrases les plus importantes",
          "redire l'essentiel en plus court, avec ses propres mots",
          "expliquer comment l'auteur a construit son texte",
        ],
        answer: 2,
        explain: "Le résumé est une réduction fidèle et reformulée. Il ne commente pas, ne juge pas et ne recopie pas.",
      },
      {
        type: "input",
        q: "Un texte compte 640 mots. Combien de mots doit viser un résumé au quart ?",
        answer: 160,
        tolerance: 0,
        unit: "mots",
        explain: "640 divisé par 4 donne 160. Avec une marge de 10 %, on peut rendre entre 144 et 176 mots.",
      },
      {
        q: "Le sujet demande un résumé de 175 mots, à plus ou moins 10 %. Quelle fourchette est autorisée ?",
        choices: ["de 158 à 193 mots", "de 165 à 185 mots", "de 150 à 200 mots", "de 170 à 180 mots"],
        answer: 0,
        explain: "10 % de 175 font 17,5 mots. On peut donc rendre de 158 à 193 mots.",
      },
      {
        q: "Le texte commence ainsi : « Je crois que nous lisons trop vite. » Quel début de résumé convient ?",
        choices: [
          "L'auteur croit que nous lisons trop vite.",
          "Dans ce texte, il est dit que les gens lisent trop vite.",
          "Selon le journaliste, on lit trop vite.",
          "Nous lisons trop vite.",
        ],
        answer: 3,
        explain: "Le résumé garde l'énonciation du texte : on parle à la place de l'auteur, sans le mentionner, et l'on conserve le « nous ».",
      },
      {
        q: "Dans quel ordre présente-t-on les idées dans un résumé ?",
        choices: [
          "De la plus importante à la moins importante",
          "Dans l'ordre du texte",
          "Les arguments favorables, puis les arguments défavorables",
          "Dans l'ordre que l'on juge le plus clair",
        ],
        answer: 1,
        explain: "Le résumé respecte la progression de l'auteur. Réorganiser le texte, c'est déjà le transformer.",
      },
      {
        q: "Selon la règle générale de décompte, combien de mots compte « c'est-à-dire » ?",
        choices: ["1", "2", "3", "4"],
        answer: 3,
        explain: "L'apostrophe et les traits d'union séparent les mots : c' / est / à / dire, soit quatre mots.",
      },
      {
        q: "Quelle est la meilleure reformulation de : « La vitesse, qui était une qualité du journalisme, devient un piège lorsqu'elle dispense de recouper les sources. » ?",
        choices: [
          "La vitesse était une qualité du journalisme, elle devient un piège.",
          "La rapidité, atout de la presse, se retourne contre elle quand elle remplace la vérification.",
          "L'auteur trouve que les journalistes vont trop vite.",
          "Les journalistes sont des menteurs pressés.",
        ],
        answer: 1,
        explain: "La deuxième proposition garde toute l'idée avec d'autres mots. La première recopie et oublie la condition, la troisième change l'énonciation, la quatrième déforme le texte.",
      },
      {
        q: "Que supprime-t-on en priorité quand on résume ?",
        choices: [
          "Les exemples illustratifs et les répétitions",
          "La thèse de l'auteur",
          "Les liens logiques entre les idées",
          "La concession faite à la thèse adverse",
        ],
        answer: 0,
        explain: "Les exemples qui se contentent d'illustrer et les redites peuvent disparaître sans que le raisonnement soit atteint. La thèse, les liens logiques et la concession en font partie.",
      },
    ],
    flashcards: [
      { q: "Quelles sont les cinq règles du résumé ?", a: "Longueur imposée (marge de 10 %), fidélité aux idées, ordre du texte, même énonciation, reformulation dans une langue correcte." },
      { q: "Comment calcule-t-on la fourchette de mots ?", a: "On prend 10 % du nombre demandé et on l'ajoute puis on le retranche. Pour 160 mots : de 144 à 176." },
      { q: "Comment compte-t-on les mots ?", a: "Un mot est séparé des autres par un espace, une apostrophe ou un trait d'union : « l'auteur » fait 2 mots, « c'est-à-dire » en fait 4. Un nombre en chiffres compte pour 1." },
      { q: "Que signifie « conserver l'énonciation » ?", a: "Écrire comme si l'on était l'auteur : mêmes pronoms, pas de « l'auteur dit que », pas de « ce texte montre »." },
      { q: "Cite trois techniques pour condenser.", a: "Remplacer une énumération par un terme général ; remplacer une proposition par un nom ; supprimer l'exemple en gardant l'idée." },
      { q: "Quelles sont les étapes au brouillon ?", a: "Deux lectures, découpage (connecteurs, mots clés), plan du texte en une phrase par partie, budget de mots, rédaction texte retourné, comptage et relecture." },
    ],
    exercises: [
      {
        title: "Résumer un court texte",
        statement: String.raw`Résume le texte suivant (rédigé pour l'entraînement, 184 mots) en **50 mots, à plus ou moins 10 %** (de 45 à 55 mots). Indique le nombre de mots utilisés.

> On présente volontiers la marche comme une activité de retraités ou de touristes. C'est mal la connaître. Marcher est d'abord le moyen de transport le plus fiable qui soit : il ne tombe jamais en panne, ne connaît ni grève ni embouteillage, et ne coûte rien. Pour les trajets de moins d'un kilomètre, très nombreux en ville, le piéton arrive souvent avant l'automobiliste, qui doit encore chercher une place.
>
> Mais la marche est surtout un remède discret. Les médecins le répètent : une demi-heure de marche quotidienne entretient le cœur, les muscles et le sommeil. Elle agit aussi sur l'humeur. Qui n'a jamais constaté qu'un souci paraît moins lourd après un tour du quartier ?
>
> Enfin, marcher change notre regard. En voiture, la ville défile ; à pied, on la voit. On remarque une façade, on salue un voisin, on découvre une boutique. Le marcheur habite vraiment les lieux qu'il traverse.
>
> Il ne s'agit pas de renoncer aux autres transports, indispensables pour les longues distances. Il s'agit de cesser de considérer nos jambes comme un dernier recours.`,
        solution: String.raw`**Plan du texte**

1. Thèse rejetée : la marche serait un loisir secondaire. Thèse : c'est une erreur.
2. *D'abord*, c'est un mode de déplacement fiable, gratuit, rapide sur de courtes distances.
3. *Mais surtout*, elle entretient la santé du corps et le moral.
4. *Enfin*, elle fait découvrir vraiment les lieux.
5. Conclusion : sans remplacer les autres transports, elle mérite mieux que la dernière place.

**Résumé proposé**

> La marche est injustement dédaignée. C'est pourtant un mode de déplacement sûr, gratuit et rapide sur de courtes distances. Elle préserve en outre la santé physique et morale. Enfin, elle permet de découvrir réellement son environnement. Sans remplacer les autres transports, elle mérite donc une vraie place. *(48 mots)*

**Commentaire**

- La thèse rejetée est condensée en un mot (« injustement dédaignée »).
- Les exemples (la panne, la grève, la façade, le voisin) et la question rhétorique ont disparu ; les idées qu'ils illustraient sont conservées.
- « Les médecins le répètent » n'est pas repris : c'est un argument d'autorité au service de l'idée, que l'on garde seule.
- Les connecteurs (« pourtant », « en outre », « enfin », « donc ») reproduisent la progression du texte.
- Aucune formule du type « l'auteur affirme » : l'énonciation est celle du texte.`,
      },
      {
        title: "Reformuler et compter",
        statement: String.raw`**A. Reformule** chacune des phrases suivantes en une phrase plus courte, sans reprendre les mots soulignés par des astérisques.

1. Les personnes qui *achètent* nos produits sont de plus en plus *exigeantes* sur la *provenance* de ce qu'elles *consomment*.
2. Il n'est *pas possible de nier* que la *télévision, la radio et les journaux* ont *perdu une partie de leur public*.
3. Parce que les *prix ont augmenté*, beaucoup de familles ont été *obligées de réduire* leurs *dépenses de loisirs*.

**B. Compte les mots** de chaque expression selon la règle générale.

1. aujourd'hui, l'école n'est plus ce qu'elle était
2. c'est-à-dire en 2024
3. Y a-t-il un porte-parole ?

**C.** Un sujet demande un résumé en 140 mots, à plus ou moins 10 %. Quelle est la fourchette ? Un candidat rend 157 mots : est-il dans la marge ?`,
        solution: String.raw`**A. Reformulations possibles**

1. *Les clients se soucient toujours plus de l'origine des marchandises.* Une périphrase (« les personnes qui achètent nos produits ») est remplacée par le mot juste (« les clients »).
2. *Assurément, les médias traditionnels ont vu leur audience reculer.* L'énumération est remplacée par un terme général, la tournure négative par un adverbe.
3. *L'inflation a contraint de nombreux foyers à restreindre leurs sorties.* La proposition de cause devient le sujet de la phrase.

**B. Décompte**

1. *aujourd'hui, l'école n'est plus ce qu'elle était* : aujourd / hui / l / école / n / est / plus / ce / qu / elle / était, soit **11 mots** selon la règle générale (10 si le sujet précise que « aujourd'hui » compte pour un seul mot).
2. *c'est-à-dire en 2024* : c / est / à / dire / en / 2024, soit **6 mots**. La date en chiffres compte pour un mot.
3. *Y a-t-il un porte-parole ?* : Y / a / il / un / porte / parole, soit **6 mots**. Le *t* de liaison ne compte pas ; les signes de ponctuation non plus.

**C. Fourchette**

10 % de 140 font 14 mots. La fourchette va de **126 à 154 mots**. Avec 157 mots, le candidat dépasse la limite haute de trois mots : il sera pénalisé. Il doit supprimer un adjectif ou une précision secondaire pour revenir dans la marge.`,
      },
    ],
  },

  {
    id: "essai-paragraphe-argumente",
    part: "Écrire à l'examen",
    title: "L'essai et le paragraphe argumenté",
    summary: "Répondre à une question de réflexion par un texte organisé, fait de paragraphes qui associent une idée, une explication et un exemple.",
    minutes: 40,
    objectives: [
      "Analyser la question posée et en dégager l'enjeu",
      "Trouver des idées dans le texte et dans sa culture personnelle",
      "Construire un paragraphe argumenté complet",
      "Organiser un essai court avec introduction, développement et conclusion",
    ],
    lesson: String.raw`## 1. L'exercice

Après le résumé, le sujet pose une **question de réflexion** en lien avec le texte. On l'appelle essai, discussion ou paragraphe argumenté selon les universités. Dans tous les cas, on attend de toi une **réponse personnelle, argumentée et organisée**.

Ce que les correcteurs évaluent :

- la **prise en compte de la question** : tu réponds à ce qui est demandé, pas à côté ;
- la **richesse de la réflexion** : des arguments tirés du texte **et** de tes connaissances ;
- l'**organisation** : un plan visible, des paragraphes, des transitions ;
- la **correction de la langue** et la **présentation**.

Longueur habituelle : une page et demie à deux pages, soit trois ou quatre paragraphes de développement. Réserve-lui environ une heure et demie.

## 2. Analyser la question

Recopie la question au brouillon et travaille-la mot par mot.

**Exemple** : *La lecture de livres est-elle encore indispensable à l'ère des écrans ?*

| Élément | Analyse |
|---|---|
| *la lecture de livres* | pas toute lecture : la lecture longue, suivie, de romans ou d'essais |
| *indispensable* | mot fort : dont on ne peut pas se passer. À distinguer de « utile » ou « agréable ». |
| *encore* | sous-entend qu'elle l'était autrefois et que quelque chose a changé |
| *à l'ère des écrans* | contexte : information immédiate, textes courts, images, sollicitations |
| forme de la question | question fermée (« est-elle… ? ») : elle appelle une réponse nuancée, ni oui ni non tout sec |

Repère toujours les **petits mots qui changent tout** : *toujours, seulement, encore, vraiment, nécessairement, peut-on, faut-il*. Ils t'indiquent ce qu'il faut discuter.

Reformule ensuite la question avec tes mots : *Les écrans peuvent-ils remplacer ce que le livre apporte, ou le livre garde-t-il un rôle que rien d'autre ne remplit ?*

## 3. Chercher des idées

Deux réservoirs :

1. **Le texte.** Il t'a donné des arguments. Tu peux t'appuyer sur lui, le prolonger ou le contester, mais **sans le recopier ni le résumer une seconde fois**.
2. **Ta culture personnelle.** Lectures, films, histoire, actualité, vie professionnelle, expérience d'adulte en reprise d'études. Un exemple vécu est recevable s'il est présenté avec recul et s'il a une portée générale.

Pour faire venir les idées, change de point de vue : l'individu et la société ; hier et aujourd'hui ; les avantages et les limites ; les causes et les conséquences ; le jeune, l'adulte, la personne âgée.

Note tout en vrac, puis classe : regroupe les idées qui vont ensemble et élimine celles qui s'éloignent de la question.

## 4. Le paragraphe argumenté

C'est l'unité de base. Un paragraphe développe **une seule idée** en quatre temps.

| Étape | Rôle | Formules utiles |
|---|---|---|
| **1. Idée** | Annoncer l'argument en une phrase | *Tout d'abord, … / En outre, … / Il faut ajouter que…* |
| **2. Explication** | Justifier, dire pourquoi c'est vrai | *En effet, … / Cela s'explique par… / Autrement dit, …* |
| **3. Exemple** | Prouver par un cas précis et le commenter | *Ainsi, … / C'est ce que montre… / On le voit dans…* |
| **4. Bilan** | Conclure le paragraphe en revenant à la question | *Ainsi, … / On voit donc que…* |

Sur la copie, le paragraphe commence par un **alinéa** (un retrait) et forme un seul bloc.

### Un paragraphe rédigé

Question : *La lecture de livres est-elle encore indispensable à l'ère des écrans ?*

> Tout d'abord, la lecture de livres reste indispensable parce qu'elle exerce une attention que les écrans tendent à disperser. En effet, lire un roman ou un essai suppose de suivre pendant des heures le fil d'une histoire ou d'un raisonnement, sans être interrompu, alors que la navigation sur un téléphone nous fait passer d'un contenu à l'autre en quelques secondes. Or cette capacité à se concentrer longtemps est nécessaire pour comprendre une question complexe, qu'il s'agisse d'un contrat, d'un programme politique ou d'un cours. C'est ce que suggère Ray Bradbury dans *Fahrenheit 451* : dans la société qu'il imagine, les livres sont brûlés et les habitants vivent entourés d'écrans géants qui les distraient en permanence ; ils ont perdu l'habitude de réfléchir par eux-mêmes. Le romancier montre ainsi que le livre n'est pas seulement un objet, mais un entraînement de l'esprit. La lecture suivie demeure donc irremplaçable pour qui veut rester maître de son attention.

Repère les quatre temps : l'idée (première phrase), l'explication (« En effet… Or… »), l'exemple commenté (Bradbury), le bilan (« donc »).

## 5. Le plan d'un essai court

Deux ou trois parties suffisent. Le plan dépend de la question.

| Type de question | Plan conseillé |
|---|---|
| Question fermée : *Faut-il… ? Peut-on… ? Est-il vrai que… ?* | **Plan nuancé** : 1. Certes, … 2. Mais… (3. À quelles conditions ?) |
| Question ouverte : *Pourquoi… ? En quoi… ? Comment… ?* | **Plan par arguments** : deux ou trois réponses, de la plus évidente à la plus profonde |

Pour notre exemple :

1. **Certes, les écrans remplissent une partie des fonctions du livre** : ils informent vite, donnent accès à d'immenses ressources et font lire ceux qui n'ouvriraient pas un livre.
2. **Mais le livre exerce une attention et une imagination que l'écran sollicite peu** (paragraphe rédigé ci-dessus ; second argument : le lecteur construit lui-même les images).
3. **Les deux supports sont donc complémentaires, à condition de préserver un temps de lecture longue.**

Place en dernier l'idée à laquelle tu tiens le plus : c'est celle que le correcteur retiendra.

## 6. Introduction et conclusion

**L'introduction** (cinq à huit lignes) comporte trois temps :

1. une **amorce** qui amène le sujet à partir d'un constat (jamais « De tout temps… ») ;
2. la **question** reprise ou reformulée, avec la définition du mot clé ;
3. l'**annonce du plan**.

> Nous passons chaque jour plusieurs heures devant des écrans qui nous informent et nous distraient. On peut donc se demander si la lecture de livres, longtemps considérée comme la voie principale de la culture, reste indispensable, c'est-à-dire si l'on ne peut vraiment pas s'en passer. Nous verrons que les écrans assurent une partie de ses fonctions, puis que le livre conserve un rôle propre, avant de montrer que les deux supports se complètent.

**La conclusion** (quatre à six lignes) fait le **bilan** du parcours et **répond clairement** à la question. Elle peut s'achever par un élargissement, à condition qu'il reste sobre. Elle n'apporte ni argument ni exemple nouveau.

## 7. Gérer son temps

| Durée | Tâche |
|---|---|
| 10 min | analyse de la question |
| 20 min | recherche d'idées et plan |
| 10 min | introduction et conclusion au brouillon |
| 40 min | rédaction directe du développement au propre |
| 10 min | relecture |

Ne rédige pas tout le développement au brouillon : tu n'aurais pas le temps de recopier.`,
    keyPoints: [
      "On commence par analyser chaque mot de la question, surtout les petits mots (toujours, seulement, encore).",
      "Les idées viennent du texte et de la culture personnelle ; on ne recopie pas le texte.",
      "Un paragraphe = une idée, une explication, un exemple commenté, un bilan.",
      "Question fermée : plan nuancé (certes, mais, à quelles conditions). Question ouverte : plan par arguments.",
      "Introduction : amorce, question, annonce du plan. Conclusion : bilan et réponse, sans idée nouvelle.",
    ],
    pitfalls: [
      "Répondre à une autre question que celle qui est posée, faute d'avoir analysé les mots clés.",
      "Aligner des exemples sans idée, ou des idées sans exemple.",
      "Résumer de nouveau le texte au lieu de réfléchir à partir de lui.",
      "Rédiger en un seul bloc, sans alinéas ni connecteurs.",
    ],
    sources: [
      { label: "Définition officielle de la contraction de texte et de l'essai (Bulletin officiel)", site: "education.gouv.fr", url: "https://www.education.gouv.fr/bo/20/Special7/MENE2019312N.htm" },
      { label: "Sujet de français DAEU B, décembre 2024 (résumé et paragraphe argumenté)", site: "sfc.unistra.fr", url: "https://sfc.unistra.fr/wp-content/uploads/2025/07/Controle-continu-autrui1.pdf" },
      { label: "Baccalauréat technologique 2025 : contraction de texte et essai (sujet)", site: "education.gouv.fr", url: "https://www.education.gouv.fr/sites/default/files/2025-06/baccalaur-at-technologique-2025-fran-ais---preuve-anticip-e-440673.pdf" },
    ],
    quiz: [
      {
        q: "Quelle est la première chose à faire devant une question d'essai ?",
        choices: [
          "Rédiger l'introduction",
          "Chercher une citation",
          "Analyser les mots de la question",
          "Relire le résumé",
        ],
        answer: 2,
        explain: "Sans analyse des mots clés, on risque le hors-sujet, qui est la faute la plus lourdement sanctionnée.",
      },
      {
        q: "Dans quel ordre se construit un paragraphe argumenté ?",
        choices: [
          "idée, explication, exemple, bilan",
          "exemple, bilan, idée, explication",
          "explication, exemple, idée, bilan",
          "bilan, idée, exemple, explication",
        ],
        answer: 0,
        explain: "On annonce l'argument, on le justifie, on le prouve par un exemple commenté, puis on conclut en revenant à la question.",
      },
      {
        q: "Laquelle de ces phrases peut servir d'idée directrice à un paragraphe ?",
        choices: [
          "Dans Germinal, Zola décrit la vie des mineurs.",
          "Ma voisine a retrouvé un emploi l'an dernier.",
          "En 1936, les salariés obtiennent des congés payés.",
          "Le travail donne à chacun une place reconnue dans la société.",
        ],
        answer: 3,
        explain: "L'idée directrice est une affirmation générale que l'on va justifier. Les trois autres phrases sont des exemples.",
      },
      {
        q: "Dans la question « Faut-il toujours aller plus vite ? », quel mot invite le plus à nuancer la réponse ?",
        choices: ["faut-il", "toujours", "aller", "vite"],
        answer: 1,
        explain: "« Toujours » pose la question des limites : il suffit d'un cas où la vitesse nuit pour que la réponse ne soit plus un oui sans réserve.",
      },
      {
        q: "Que doit contenir l'introduction d'un essai ?",
        choices: [
          "Un premier argument et un exemple",
          "Le résumé du texte étudié",
          "Une amorce, la question et l'annonce du plan",
          "La réponse définitive à la question",
        ],
        answer: 2,
        explain: "L'introduction amène le sujet, pose la question et annonce le parcours. Les arguments viennent dans le développement, la réponse dans la conclusion.",
      },
      {
        q: "Comment utiliser le texte du résumé dans l'essai ?",
        choices: [
          "Il est interdit d'y faire référence.",
          "Il faut en recopier les meilleurs passages.",
          "Il faut le résumer de nouveau en première partie.",
          "On peut s'appuyer sur ses idées, en les complétant par des connaissances personnelles.",
        ],
        answer: 3,
        explain: "Le texte est un point d'appui. Les correcteurs attendent aussi des arguments et des exemples personnels.",
      },
      {
        q: "Pour appuyer l'idée « le travail donne une place dans la société », quel exemple est le plus efficace ?",
        choices: [
          "Tout le monde sait que le travail est important.",
          "La personne au chômage vit souvent sa situation comme une mise à l'écart, au-delà de la perte de revenu.",
          "Il y a beaucoup de métiers différents.",
          "Le travail, c'est la santé.",
        ],
        answer: 1,
        explain: "Un bon exemple est précis et prouve l'idée : ici, ce que l'on perd avec l'emploi révèle ce que l'emploi apportait. Les autres réponses sont des généralités.",
      },
      {
        q: "Que fait-on dans la conclusion d'un essai ?",
        choices: [
          "On dresse le bilan et on répond clairement à la question.",
          "On ajoute le meilleur argument, gardé pour la fin.",
          "On s'excuse de ne pas avoir tout traité.",
          "On recopie l'introduction.",
        ],
        answer: 0,
        explain: "La conclusion ferme la réflexion : bilan des étapes et réponse. Elle n'introduit aucun argument nouveau.",
      },
    ],
    flashcards: [
      { q: "Quels sont les quatre temps du paragraphe argumenté ?", a: "L'idée (l'argument annoncé), l'explication (pourquoi), l'exemple commenté (la preuve), le bilan (retour à la question)." },
      { q: "Quels sont les trois temps de l'introduction ?", a: "Une amorce qui amène le sujet, la question reprise ou reformulée avec ses mots clés définis, l'annonce du plan." },
      { q: "Quel plan pour une question fermée (« Faut-il… ? ») ?", a: "Un plan nuancé : certes (ce qui va dans un sens), mais (ce qui va dans l'autre), puis éventuellement à quelles conditions." },
      { q: "D'où viennent les idées d'un essai ?", a: "Du texte étudié (sans le recopier) et de la culture personnelle : lectures, films, histoire, actualité, expérience présentée avec recul." },
      { q: "Qu'est-ce qu'un bon exemple ?", a: "Un exemple précis, exact, relié à l'idée et commenté : on dit ce qu'il prouve." },
      { q: "Que ne doit pas contenir la conclusion ?", a: "Un argument ou un exemple nouveau. Elle fait le bilan et répond à la question." },
    ],
    exercises: [
      {
        title: "Rédiger un paragraphe argumenté",
        statement: String.raw`Question : **« Réparer les objets plutôt que les remplacer : est-ce seulement une affaire d'économie ? »**

1. Analyse la question : quels mots faut-il examiner ? Reformule-la.
2. Propose un plan en deux ou trois parties.
3. Rédige entièrement **un** paragraphe argumenté de dix à quinze lignes, correspondant à l'une des parties.`,
        solution: String.raw`**1. Analyse**

- *réparer plutôt que remplacer* : il s'agit d'un choix entre deux comportements face à l'objet abîmé.
- *seulement* : mot décisif. La question admet que la réparation a un intérêt économique et demande s'il y en a **d'autres**.
- *affaire d'économie* : le fait de dépenser moins.

Reformulation : *Répare-t-on uniquement pour dépenser moins, ou ce geste a-t-il d'autres raisons d'être, écologiques, personnelles, sociales ?*

**2. Plan possible**

1. Certes, réparer répond d'abord à un souci d'économie (prolonger la vie d'un objet coûteux, faire face à un budget serré).
2. Mais c'est aussi un geste écologique : on évite de produire un objet neuf et un déchet.
3. C'est enfin une manière de gagner en autonomie et de créer du lien (transmission de savoir-faire, ateliers de réparation).

**3. Paragraphe rédigé (partie 3)**

> Enfin, réparer est une manière de reprendre la main sur les objets qui nous entourent. En effet, celui qui sait remplacer une pièce ou recoudre un vêtement ne dépend plus entièrement des fabricants et des vendeurs : il comprend comment les choses fonctionnent et peut décider lui-même de leur durée de vie. Ce savoir a aussi une dimension collective, car il se transmet. Dans les ateliers de réparation associatifs, des bénévoles apprennent aux habitants du quartier à démonter un appareil ou à ressemeler une chaussure ; on y vient avec un objet en panne et l'on en repart avec une compétence, souvent aussi avec de nouvelles connaissances. L'intérêt financier est alors secondaire : beaucoup de ceux qui fréquentent ces lieux pourraient racheter l'objet sans difficulté. Réparer n'est donc pas seulement une affaire d'économie ; c'est une façon de gagner en autonomie et de retisser des liens.

**Ce que le correcteur y trouve** : une idée annoncée (« reprendre la main »), une explication (« En effet… »), un exemple précis et commenté (les ateliers), un bilan qui reprend les mots de la question (« pas seulement une affaire d'économie »).`,
      },
      {
        title: "Introduction et conclusion",
        statement: String.raw`Question : **« Peut-on apprendre à tout âge ? »**

Le plan retenu est le suivant :

1. Certes, apprendre à l'âge adulte présente des difficultés réelles.
2. Mais l'adulte dispose d'atouts que l'enfant n'a pas.
3. Apprendre à tout âge est donc possible, à condition que la société le permette.

Rédige l'introduction (cinq à huit lignes) et la conclusion (quatre à six lignes) de cet essai.`,
        solution: String.raw`**Introduction**

> On associe spontanément l'apprentissage à l'enfance et à l'école, comme s'il existait un âge pour apprendre et un autre pour appliquer ce que l'on sait. Pourtant, de nombreux adultes reprennent des études, changent de métier ou découvrent une langue après quarante ans. Peut-on, dès lors, apprendre à tout âge, c'est-à-dire acquérir des connaissances et des savoir-faire nouveaux quelle que soit l'étape de la vie ? Nous verrons d'abord que l'apprentissage à l'âge adulte se heurte à de vraies difficultés, puis que l'adulte possède des atouts propres, avant de montrer que cette possibilité dépend aussi des conditions que la société lui offre.

Les trois temps sont présents : l'amorce (une idée reçue, puis un constat qui la contredit), la question reprise avec la définition de « apprendre », l'annonce du plan en trois étapes.

**Conclusion**

> Apprendre à l'âge adulte demande donc plus d'efforts d'organisation qu'à vingt ans : le temps manque, la fatigue pèse et la crainte de l'échec est réelle. Mais l'expérience, la motivation et la capacité à donner du sens à ce que l'on étudie compensent largement ces obstacles. On peut ainsi répondre que l'on apprend à tout âge, pourvu que des dispositifs adaptés, comme la formation continue ou les diplômes ouverts aux adultes, rendent ce projet réalisable. La vraie question n'est alors plus celle de l'âge, mais celle des moyens que l'on accorde à ceux qui veulent apprendre.

La conclusion reprend les trois étapes, répond nettement à la question et s'achève par un élargissement sobre, sans argument nouveau.`,
      },
    ],
  },

  {
    id: "dissertation",
    part: "Écrire à l'examen",
    title: "La dissertation d'ordre général",
    summary: "Analyser un sujet, poser une problématique, bâtir un plan et rédiger une dissertation complète en trois heures.",
    minutes: 45,
    objectives: [
      "Analyser un sujet et définir ses mots clés",
      "Formuler une problématique",
      "Choisir un plan adapté : dialectique, analytique ou thématique",
      "Rédiger une introduction en trois temps, des transitions et une conclusion",
      "Répartir son temps sur trois heures",
    ],
    lesson: String.raw`## 1. Qu'est-ce qu'une dissertation ?

La dissertation d'ordre général est une réflexion écrite, organisée et argumentée, sur une question de société ou de culture. Il n'y a pas de texte support : tu disposes seulement du sujet, de ta réflexion et de tes connaissances. À l'Artois, l'écrit de trois heures peut prendre cette forme.

Ce n'est ni un exposé de connaissances, ni un témoignage. C'est une **démonstration** : tu poses un problème, tu l'examines par étapes, tu parviens à une réponse.

## 2. Analyser le sujet (15 minutes)

### Les formes de sujets

| Forme | Exemple | Ce qui est attendu |
|---|---|---|
| Question directe | *Le travail n'est-il qu'une contrainte ?* | Discuter, nuancer, répondre |
| Citation à discuter | *« … » Qu'en pensez-vous ?* | Expliquer l'opinion citée, puis en montrer la valeur et les limites |
| Question ouverte | *Pourquoi lit-on des romans ?* | Proposer plusieurs réponses classées |

### Le travail sur les mots

1. **Souligne les mots clés** et définis-les. Cherche pour chacun des synonymes, des contraires, des sens différents.
2. **Repère les mots de liaison et de restriction** : *ne… que, toujours, encore, nécessairement*.
3. **Délimite le sujet** : de quoi parle-t-il exactement, et de quoi ne parle-t-il pas ?

**Exemple** : *Le travail n'est-il qu'une contrainte ?*

- *travail* : activité par laquelle on produit quelque chose d'utile. Emploi rémunéré, mais aussi travail domestique, études, bénévolat.
- *contrainte* : ce qui est imposé, ce que l'on subit. Contraire : liberté, choix, plaisir.
- *ne… que* : restriction. Le sujet admet que le travail **est** une contrainte et demande s'il se **réduit** à cela.

## 3. Formuler la problématique

La problématique est la **question précise que le sujet oblige à se poser**. Elle fait apparaître une tension entre deux idées qui semblent toutes deux vraies. Sans tension, il n'y a rien à discuter.

Méthode : cherche la réponse évidente, puis ce qui la contredit.

- Évidence : on travaille par nécessité, pour gagner sa vie.
- Objection : beaucoup de personnes souffrent d'être privées de travail, et certaines travaillent sans y être obligées.
- **Problématique** : *Le travail est-il seulement une obligation que nous subissons pour vivre, ou peut-il être aussi un moyen de nous accomplir ?*

Une bonne problématique n'est pas le sujet recopié, et elle ne contient pas déjà la réponse.

## 4. Choisir un plan

| Plan | Principe | Pour quels sujets ? |
|---|---|---|
| **Dialectique** | 1. Thèse (certes…) 2. Antithèse ou limites (mais…) 3. Dépassement (à quelles conditions ? en réalité…) | Questions fermées, opinions à discuter |
| **Analytique** | 1. Constat 2. Causes 3. Conséquences ou solutions | Sujets qui demandent d'expliquer un phénomène |
| **Thématique** | Deux ou trois réponses de même sens, classées de la plus simple à la plus profonde | Questions ouvertes : *pourquoi, en quoi, comment* |

Dans le plan dialectique, la troisième partie ne dit pas « un peu des deux ». Elle **déplace la question** : elle précise à quelles conditions une thèse devient vraie, ou distingue deux sens d'un mot. Si tu n'as pas de véritable troisième partie, un plan solide en deux parties vaut mieux qu'une troisième partie creuse.

Chaque partie comprend **deux ou trois paragraphes**, construits chacun sur le modèle : idée, explication, exemple, bilan.

## 5. L'introduction en trois temps

Elle se rédige entièrement au brouillon, une fois le plan terminé.

1. **L'amorce** : un constat, un fait d'actualité, une référence, qui conduit naturellement au sujet. Évite « De tout temps, les hommes… ».
2. **Le sujet et la problématique** : tu cites le sujet, tu définis ses mots clés, tu poses la problématique.
3. **L'annonce du plan** : une phrase qui présente les grandes parties.

Elle tient en un seul paragraphe d'une dizaine de lignes.

## 6. Le développement et les transitions

- Saute **une ligne** entre l'introduction, chaque partie et la conclusion. Commence chaque paragraphe par un **alinéa**.
- N'écris ni titres ni numéros : ce sont les phrases qui montrent le plan.
- Entre deux parties, rédige une **transition** de deux ou trois lignes. Elle fait le bilan de la partie qui s'achève et annonce la suivante en soulevant une objection.

> Le travail apparaît donc comme une nécessité souvent pénible. Pourtant, si tel était le cas, comment expliquer que la perte d'un emploi soit vécue comme une épreuve qui dépasse la seule question de l'argent ?

## 7. La conclusion

1. **Bilan** : le chemin parcouru, en deux ou trois phrases.
2. **Réponse** nette à la problématique.
3. **Ouverture** facultative : une question voisine que la réflexion fait apparaître. Si elle est artificielle, supprime-la.

Aucun exemple, aucun argument nouveau.

## 8. Gérer les trois heures

| Durée | Tâche |
|---|---|
| 15 min | Analyse du sujet, définitions, problématique |
| 20 min | Recherche d'idées et d'exemples, en vrac |
| 20 min | Plan détaillé : parties, paragraphes, un exemple par paragraphe |
| 15 min | Introduction et conclusion rédigées au brouillon |
| 1 h 35 | Rédaction au propre |
| 15 min | Relecture : accords, homophones, ponctuation |

Le développement se rédige **directement au propre** à partir du plan détaillé. Vise trois à quatre pages.

## 9. Exemple de plan détaillé

Sujet : *Le travail n'est-il qu'une contrainte ?*

**I. Le travail se présente d'abord comme une contrainte**

1. Il répond à une nécessité : il faut gagner sa vie. Peu de personnes travailleraient autant si elles n'y étaient pas obligées.
2. Il impose un cadre : horaires, hiérarchie, objectifs. Exemple : dans *Les Temps modernes*, Charlie Chaplin montre un ouvrier soumis à la cadence de la chaîne jusqu'à l'épuisement.
3. Il peut user le corps et l'esprit. Exemple : dans *Germinal*, Zola décrit la vie des mineurs du Nord, épuisés par un labeur qui leur permet à peine de se nourrir.

**II. Mais il est aussi une source d'accomplissement**

1. Il développe des compétences et procure la fierté de l'ouvrage bien fait : l'artisan, le soignant, l'enseignant.
2. Il donne une place dans la société. La preuve par le manque : le chômage est souvent vécu comme une mise à l'écart, pas seulement comme une perte de revenu.
3. Il protège de maux plus graves. À la fin de *Candide*, Voltaire fait dire à un personnage que le travail éloigne « trois grands maux : l'ennui, le vice et le besoin ».

**III. Tout dépend des conditions dans lesquelles on travaille**

1. Le même métier peut épanouir ou détruire selon l'autonomie laissée et la reconnaissance reçue.
2. Le droit a peu à peu limité la contrainte : réduction de la durée du travail, congés payés obtenus en 1936.
3. Le travail devient un accomplissement quand il a un sens pour celui qui l'exerce, ce qui suppose de pouvoir le choisir ou en changer, par exemple grâce à la formation.

**Réponse** : le travail est bien une contrainte, mais il ne se réduit pas à cela ; il peut devenir un moyen de se réaliser lorsque ses conditions le permettent.`,
    keyPoints: [
      "La dissertation est une démonstration : un problème, des étapes, une réponse.",
      "On analyse chaque mot du sujet, en particulier les restrictions (ne… que, toujours).",
      "La problématique fait apparaître une tension entre deux idées ; elle ne recopie pas le sujet.",
      "Trois plans : dialectique (thèse, limites, dépassement), analytique (constat, causes, solutions), thématique.",
      "Introduction en trois temps : amorce, sujet et problématique, annonce du plan.",
      "Une heure de brouillon environ, un peu plus d'une heure et demie de rédaction, quinze minutes de relecture.",
    ],
    pitfalls: [
      "Réciter des connaissances sur le thème sans répondre à la question posée.",
      "Faire une troisième partie qui répète « un peu des deux » sans déplacer la question.",
      "Rédiger tout le devoir au brouillon et manquer de temps pour recopier.",
      "Commencer par « De tout temps » ou terminer par un argument nouveau.",
    ],
    sources: [
      { label: "Programmes et ressources en français (voie générale et technologique)", site: "eduscol.education.gouv.fr", url: "https://eduscol.education.gouv.fr/5793/programmes-et-ressources-en-francais-voie-gt" },
      { label: "Livret Programme du DAEU", site: "univ-artois.fr", url: "https://www.univ-artois.fr/sites/default/files/2026-07/programme_DAEU_juillet_2026_BD.pdf" },
      { label: "Examen de français DAEU 2019 (sujet)", site: "univ-orleans.fr", url: "https://www.univ-orleans.fr/siteD8/default/files/2019-10/DAEU_EXAMEN%20de%20Fran%C3%A7ais%202019.pdf" },
      { label: "Descriptif de l'épreuve de français du DAEU", site: "universite-paris-saclay.fr", url: "https://www.universite-paris-saclay.fr/sites/default/files/media/2020-05/francais_-_fiche_de_concordance_19-20_0.pdf" },
    ],
    quiz: [
      {
        q: "Qu'est-ce qu'une problématique ?",
        choices: [
          "Le sujet recopié mot pour mot",
          "La question précise, née d'une tension, à laquelle le devoir va répondre",
          "La liste des exemples du devoir",
          "La réponse donnée dans la conclusion",
        ],
        answer: 1,
        explain: "La problématique met en évidence le problème que pose le sujet. Elle guide tout le développement.",
      },
      {
        q: "Sujet : « Le progrès technique rend-il l'homme plus libre ? » Quel plan convient le mieux ?",
        choices: ["dialectique", "chronologique", "analytique : constat, causes, solutions", "aucun plan n'est nécessaire"],
        answer: 0,
        explain: "Une question fermée appelle une discussion : ce qui va dans le sens du oui, ce qui le limite, puis un dépassement.",
      },
      {
        q: "Sujet : « Comment expliquer le succès des réseaux sociaux et quels en sont les effets ? » Quel plan convient le mieux ?",
        choices: ["dialectique", "par ordre alphabétique", "thèse puis antithèse", "analytique"],
        answer: 3,
        explain: "Le sujet demande d'expliquer un phénomène : on part du constat, on en cherche les causes, puis on examine les conséquences.",
      },
      {
        q: "Pour le sujet « Peut-on vivre sans travailler ? », quelle est la meilleure problématique ?",
        choices: [
          "Peut-on vivre sans travailler ?",
          "Qu'est-ce que le travail ?",
          "Le travail est-il seulement un moyen de subvenir à ses besoins, dont on pourrait se passer, ou répond-il à un besoin plus profond ?",
          "Nous allons montrer que le travail est indispensable.",
        ],
        answer: 2,
        explain: "Elle fait apparaître une tension entre deux conceptions du travail. La première recopie le sujet, la deuxième est trop large, la quatrième donne déjà la réponse.",
      },
      {
        q: "Dans quel ordre se déroule l'introduction ?",
        choices: [
          "annonce du plan, problématique, amorce",
          "amorce, sujet et problématique, annonce du plan",
          "problématique, exemple, annonce du plan",
          "amorce, premier argument, problématique",
        ],
        answer: 1,
        explain: "On amène le sujet, on le pose et on le problématise, puis on annonce le parcours. Aucun argument ne figure dans l'introduction.",
      },
      {
        q: "À quoi sert une transition entre deux parties ?",
        choices: [
          "À donner un exemple supplémentaire",
          "À répéter l'introduction",
          "À allonger la copie",
          "À faire le bilan de la partie qui s'achève et à annoncer la suivante",
        ],
        answer: 3,
        explain: "La transition montre que le raisonnement avance : elle conclut une étape et justifie le passage à la suivante, souvent par une objection.",
      },
      {
        q: "Dans un plan dialectique, que fait la troisième partie ?",
        choices: [
          "Elle dépasse l'opposition, par exemple en précisant à quelles conditions une thèse est vraie.",
          "Elle répète la première partie.",
          "Elle raconte une expérience personnelle.",
          "Elle donne tort aux deux thèses sans rien proposer.",
        ],
        answer: 0,
        explain: "La troisième partie déplace la question : conditions, distinction entre deux sens d'un mot, point de vue plus large.",
      },
      {
        q: "Sur une épreuve de trois heures, combien de temps est-il raisonnable de consacrer au brouillon (analyse, idées, plan, introduction et conclusion) ?",
        choices: ["environ 10 minutes", "environ 30 minutes", "environ 1 heure 10", "environ 2 heures 15"],
        answer: 2,
        explain: "Un peu plus d'une heure de préparation permet de rédiger ensuite directement au propre pendant une heure et demie et de garder quinze minutes pour relire.",
      },
    ],
    flashcards: [
      { q: "Quelles sont les trois étapes de l'analyse du sujet ?", a: "Définir les mots clés, repérer les mots de restriction (ne… que, toujours), délimiter ce dont le sujet parle et ne parle pas." },
      { q: "Comment trouver une problématique ?", a: "Chercher la réponse évidente, puis ce qui la contredit. La problématique formule cette tension sous forme de question." },
      { q: "Quels sont les trois types de plans ?", a: "Dialectique (thèse, limites, dépassement), analytique (constat, causes, conséquences ou solutions), thématique (plusieurs réponses classées)." },
      { q: "Que contient l'introduction ?", a: "Une amorce, le sujet avec ses mots clés définis et la problématique, l'annonce du plan. En un seul paragraphe." },
      { q: "Que contient la conclusion ?", a: "Le bilan du parcours, une réponse nette à la problématique, éventuellement une ouverture. Rien de nouveau." },
      { q: "Comment répartir trois heures ?", a: "Environ 1 h 10 de brouillon (analyse, idées, plan, introduction et conclusion), 1 h 35 de rédaction au propre, 15 minutes de relecture." },
    ],
    exercises: [
      {
        title: "Du sujet à la problématique et au plan",
        statement: String.raw`Sujet : **« Faut-il toujours dire la vérité ? »**

1. Analyse les termes du sujet.
2. Formule une problématique.
3. Propose un plan détaillé en trois parties, avec deux idées par partie et un exemple pour chaque partie.`,
        solution: String.raw`**1. Analyse**

- *Faut-il* : idée d'obligation. Obligation morale (le devoir d'honnêteté) plutôt que légale.
- *dire la vérité* : exprimer ce que l'on sait ou croit vrai. Contraires : mentir (affirmer le faux), mais aussi se taire (ne pas dire). La nuance entre les deux sera utile.
- *toujours* : en toute circonstance, sans exception. C'est le mot à discuter : il suffit d'un cas où la vérité nuit gravement pour que la réponse ne soit plus un oui absolu.

**2. Problématique**

*La sincérité est-elle un devoir absolu, ou certaines situations justifient-elles que l'on taise ou que l'on déguise la vérité ?*

**3. Plan détaillé**

**I. Dire la vérité est un devoir, car la confiance en dépend**

1. Aucune relation ne tient sans confiance : en amitié, en famille, au travail, le mensonge découvert détruit le lien.
2. La vie collective exige la vérité : la justice repose sur des témoignages sincères, le débat public sur des faits exacts.
- Exemple : dans *Le Misanthrope* de Molière, Alceste refuse toute hypocrisie et exige une franchise complète ; il a raison de dénoncer les flatteries intéressées de la cour.

**II. Pourtant, la vérité peut blesser inutilement ou mettre en danger**

1. Une franchise brutale peut faire souffrir sans rien apporter : la politesse et le tact supposent de ne pas tout dire.
2. Dans des situations extrêmes, mentir protège : cacher une personne poursuivie injustement et nier sa présence n'est pas une faute.
- Exemple : le même Alceste, à force de tout dire, se rend insupportable et finit seul ; Molière montre aussi les limites de la sincérité sans nuance.

**III. Il faut donc distinguer mentir, se taire et choisir la manière de dire**

1. Ne pas tout dire n'est pas mentir : le secret professionnel du médecin ou la discrétion sont légitimes.
2. Ce qui compte est l'intention : le mensonge qui sert son auteur trompe autrui ; la retenue qui ménage une personne la respecte. La vérité due à quelqu'un doit lui être dite, mais avec égards et au bon moment.
- Exemple : un médecin doit informer son patient de son état ; il choisit cependant ses mots et le moment pour le faire.

**Réponse** : la vérité est la règle, parce que la confiance en dépend ; mais « toujours » est excessif. On ne doit pas tromper, ce qui n'oblige pas à tout dire ni à le dire sans ménagement.`,
      },
      {
        title: "Rédiger une introduction et une transition",
        statement: String.raw`Sujet : **« Le travail n'est-il qu'une contrainte ? »**

En t'appuyant sur le plan détaillé donné dans le cours :

1. rédige l'introduction complète ;
2. rédige la transition entre la deuxième et la troisième partie.`,
        solution: String.raw`**1. Introduction**

> Lorsque l'on demande à quelqu'un ce qu'il ferait s'il gagnait une forte somme à la loterie, la première réponse est souvent : « J'arrêterais de travailler. » Cette réaction en dit long sur la manière dont le travail est perçu, comme une obligation dont on se délivrerait volontiers. Le travail, c'est-à-dire l'activité par laquelle on produit des biens ou des services utiles, n'est-il pourtant qu'une contrainte, quelque chose que l'on subit sans l'avoir choisi ? Bien des personnes privées d'emploi en souffrent, et d'autres continuent de travailler sans y être forcées. On peut donc se demander si le travail est seulement une nécessité imposée pour vivre, ou s'il peut aussi permettre à chacun de s'accomplir. Nous verrons d'abord en quoi le travail est une contrainte, puis en quoi il constitue une source d'épanouissement, avant de montrer que tout dépend des conditions dans lesquelles il s'exerce.

- Amorce : une situation familière qui révèle l'opinion courante.
- Sujet cité, mots clés définis (« travail », « contrainte »), restriction « ne… que » prise en compte.
- Problématique formulée comme une alternative.
- Annonce du plan en trois temps.

**2. Transition entre les parties II et III**

> Le travail n'est donc pas seulement subi : il forme, il intègre, il donne parfois un sens à l'existence. Comment comprendre alors qu'il épuise les uns quand il comble les autres ? La réponse ne tient sans doute pas au travail lui-même, mais aux conditions dans lesquelles chacun l'exerce.

La transition dresse le bilan de la deuxième partie, relève la contradiction avec la première et annonce l'idée qui permettra de la dépasser.`,
      },
    ],
  },

  {
    id: "culture-generale-exemples",
    part: "Écrire à l'examen",
    title: "Culture générale : trouver et utiliser de bons exemples",
    summary: "Se constituer un stock d'exemples sûrs sur les grands thèmes de société et savoir les exploiter dans un essai ou une dissertation.",
    minutes: 40,
    objectives: [
      "Reconnaître ce qui fait la valeur d'un exemple",
      "Introduire et commenter un exemple dans un paragraphe",
      "Mobiliser des notions et des références sûres sur sept thèmes fréquents",
      "Se préparer sans inventer ni citation ni chiffre",
    ],
    lesson: String.raw`## 1. Ce qu'est un bon exemple

Dans l'essai comme dans la dissertation, les correcteurs attendent que tu t'appuies sur tes **connaissances personnelles**. Un bon exemple présente quatre qualités.

| Qualité | Explication |
|---|---|
| **Précis** | Un titre, un auteur, un événement daté, une situation décrite. Pas « dans beaucoup de livres ». |
| **Exact** | Tu ne cites que ce dont tu es sûr. |
| **Pertinent** | Il prouve l'idée du paragraphe, et pas une idée voisine. |
| **Commenté** | Tu expliques ce qu'il montre. Un exemple seulement mentionné ne rapporte rien. |

### Où trouver des exemples ?

- La **littérature** et le **cinéma** : quelques œuvres bien connues valent mieux que vingt titres alignés.
- L'**histoire** et les **sciences** : des faits établis.
- L'**actualité** : des faits durables, pas la polémique de la semaine.
- L'**expérience** : ta vie professionnelle et ton parcours d'adulte en reprise d'études sont une ressource, à condition de les présenter avec recul (*« On observe dans de nombreuses entreprises que… »*).

### La règle d'or : ne rien inventer

N'invente **ni citation, ni chiffre, ni titre**. Un correcteur repère une citation fabriquée, et tout le devoir perd sa crédibilité. Si tu n'es pas sûr des mots exacts, rapporte l'idée sans guillemets : *Montaigne préférait une tête bien faite à une tête bien pleine.* Si tu n'as pas le chiffre, écris *une grande partie de, la majorité de, de plus en plus*.

### Introduire et exploiter un exemple

En trois gestes : **présenter** (auteur, titre, situation), **rapporter** l'essentiel en une ou deux phrases, **interpréter** (*ce roman montre que…*).

> Dans *1984*, George Orwell imagine une société où chaque habitant est observé en permanence par un écran installé chez lui. Cette surveillance ne sert pas seulement à punir : elle conduit chacun à se contrôler lui-même. Le roman montre ainsi qu'un individu qui se sait regardé cesse d'être libre, avant même toute interdiction.

## 2. Sept thèmes à préparer

Pour chaque thème : des notions à savoir définir, des questions typiques, des exemples sûrs.

### Le numérique et les réseaux sociaux

- **Notions** : économie de l'attention (des services gratuits qui tirent profit du temps que nous leur consacrons) ; données personnelles et vie privée ; fracture numérique (inégalités d'accès et de maîtrise).
- **Questions** : *Les réseaux sociaux rapprochent-ils les individus ? Internet rend-il plus libre ? Les écrans nous font-ils gagner du temps ?*
- **Exemples** : *1984* d'Orwell (la surveillance généralisée) ; l'allégorie de la caverne de Platon, où des prisonniers prennent des ombres pour la réalité ; le règlement européen sur la protection des données (RGPD), appliqué depuis 2018 ; le droit à la déconnexion, inscrit dans le Code du travail français.

### Le travail

- **Notions** : aliénation (travail où l'on ne se reconnaît plus) ; reconnaissance et épanouissement ; automatisation et télétravail.
- **Questions** : *Le travail n'est-il qu'une contrainte ? Peut-on s'épanouir au travail ? Les machines vont-elles remplacer l'homme ?*
- **Exemples** : *Germinal* de Zola (1885), sur les mineurs du Nord ; *Les Temps modernes* de Chaplin (1936), sur le travail à la chaîne ; la fin de *Candide* de Voltaire (« il faut cultiver notre jardin ») ; la fable de La Fontaine « Le Laboureur et ses Enfants », dont la morale est que le travail est un trésor ; les congés payés obtenus en 1936.

### L'environnement

- **Notions** : développement durable (répondre aux besoins du présent sans compromettre ceux des générations futures, selon la définition du rapport Brundtland de 1987) ; responsabilité envers les générations futures ; sobriété.
- **Questions** : *Le progrès est-il compatible avec la protection de la nature ? Les gestes individuels suffisent-ils ? Sommes-nous responsables des générations futures ?*
- **Exemples** : Descartes, qui espère dans le *Discours de la méthode* que la science rendra les hommes « comme maîtres et possesseurs de la nature » ; Hans Jonas, *Le Principe responsabilité* (1979), sur nos devoirs envers l'avenir ; l'accord de Paris sur le climat (2015) ; *L'Homme qui plantait des arbres* de Giono, récit d'un berger qui fait renaître une région.

### L'école et la culture

- **Notions** : instruction (transmettre des savoirs) et éducation (former une personne) ; égalité des chances ; esprit critique.
- **Questions** : *À quoi sert la culture générale ? L'école peut-elle réduire les inégalités ? Peut-on apprendre à tout âge ?*
- **Exemples** : les lois Ferry de 1881 et 1882, qui rendent l'école primaire gratuite, l'instruction obligatoire et l'enseignement public laïque ; Montaigne et la « tête bien faite » plutôt que « bien pleine » (*Essais*) ; *Fahrenheit 451* de Bradbury (1953), où les livres sont brûlés ; le DAEU lui-même, exemple de seconde chance offerte aux adultes.

### Le progrès scientifique

- **Notions** : progrès technique et progrès moral (l'un n'entraîne pas l'autre) ; principe de précaution ; bioéthique.
- **Questions** : *La science rend-elle l'homme meilleur ? Faut-il avoir peur du progrès ? Tout ce qui est possible est-il souhaitable ?*
- **Exemples** : Rabelais, « Science sans conscience n'est que ruine de l'âme » (*Pantagruel*) ; *Frankenstein* de Mary Shelley (1818), où un savant est dépassé par sa créature ; Pasteur et le vaccin contre la rage (1885) ; Marie Curie, deux fois prix Nobel, dont les découvertes sur la radioactivité ont servi la médecine ; la bombe atomique lancée sur Hiroshima en 1945 ; *Le Meilleur des mondes* d'Aldous Huxley (1932).

### Le regard des autres et l'identité

- **Notions** : conformisme (régler sa conduite sur celle du groupe) ; être et paraître ; besoin de reconnaissance.
- **Questions** : *Peut-on se passer du regard des autres ? Faut-il chercher à ressembler aux autres ? Les autres nous aident-ils à nous connaître ?*
- **Exemples** : Sartre, *Huis clos* (1944), et sa réplique « L'enfer, c'est les autres », qui exprime notre dépendance au jugement d'autrui ; *Cyrano de Bergerac* de Rostand, héros brillant qui se croit indigne d'être aimé à cause de son apparence ; *Le Misanthrope* de Molière, sur la sincérité et l'hypocrisie sociale ; le conte d'Andersen « Les Habits neufs de l'empereur », où personne n'ose dire ce qu'il voit ; le mythe de Narcisse, amoureux de son reflet.

### Les médias et l'information

- **Notions** : fait et opinion ; désinformation ; pluralisme et liberté de la presse.
- **Questions** : *Sommes-nous bien informés ? Peut-on faire confiance aux médias ? Faut-il limiter la liberté d'expression ?*
- **Exemples** : « J'accuse… ! », article de Zola publié dans *L'Aurore* en 1898 pour défendre Dreyfus, preuve du pouvoir de la presse ; la loi de 1881 sur la liberté de la presse ; l'article 11 de la Déclaration des droits de l'homme et du citoyen de 1789, sur la libre communication des pensées et des opinions ; *1984* d'Orwell, où le pouvoir réécrit le passé ; *Bel-Ami* de Maupassant, sur les liens entre presse, argent et ambition.

## 3. Se préparer efficacement

1. **Choisis cinq ou six œuvres** que tu connais vraiment et note pour chacune : auteur, époque, histoire en trois lignes, deux idées qu'elle illustre.
2. **Rends tes exemples polyvalents.** *1984* sert pour le numérique, les médias, la liberté, le langage. *Germinal* sert pour le travail, la justice sociale, le progrès.
3. **Tiens une fiche par thème** : trois notions définies, trois exemples.
4. **Entraîne-toi** à écrire, pour chaque exemple, les trois phrases : présenter, rapporter, interpréter.

Le jour de l'épreuve, un exemple bien commenté par paragraphe suffit. La qualité prime sur la quantité.`,
    keyPoints: [
      "Un bon exemple est précis, exact, pertinent et commenté.",
      "On n'invente jamais une citation, un chiffre ou un titre ; dans le doute, on rapporte l'idée sans guillemets.",
      "Pour exploiter un exemple : présenter, rapporter, interpréter.",
      "Cinq ou six œuvres bien connues, utilisables sur plusieurs thèmes, suffisent.",
      "Pour chaque grand thème, connaître deux ou trois notions et savoir les définir.",
    ],
    pitfalls: [
      "Citer une œuvre sans dire ce qu'elle prouve.",
      "Inventer une citation ou un pourcentage pour faire sérieux.",
      "Raconter longuement un film ou un roman au lieu d'argumenter.",
      "S'en tenir à des exemples personnels sans portée générale.",
    ],
    sources: [
      { label: "Programmes et ressources en français (voie générale et technologique)", site: "eduscol.education.gouv.fr", url: "https://eduscol.education.gouv.fr/5793/programmes-et-ressources-en-francais-voie-gt" },
      { label: "Livret Programme du DAEU", site: "univ-artois.fr", url: "https://www.univ-artois.fr/sites/default/files/2026-07/programme_DAEU_juillet_2026_BD.pdf" },
      { label: "Sujet de français DAEU B, décembre 2024 (thème : autrui)", site: "sfc.unistra.fr", url: "https://sfc.unistra.fr/wp-content/uploads/2025/07/Controle-continu-autrui1.pdf" },
      { label: "Baccalauréat technologique 2025 : contraction de texte et essai (sujet)", site: "education.gouv.fr", url: "https://www.education.gouv.fr/sites/default/files/2025-06/baccalaur-at-technologique-2025-fran-ais---preuve-anticip-e-440673.pdf" },
    ],
    quiz: [
      {
        q: "Lequel de ces exemples est le mieux formulé pour une copie ?",
        choices: [
          "Beaucoup de livres parlent de la surveillance.",
          "Dans 1984, George Orwell imagine une société où chacun est observé par un écran : il montre qu'être surveillé conduit à se censurer soi-même.",
          "Tout le monde sait que nous sommes surveillés.",
          "Un écrivain célèbre a dit que la surveillance était dangereuse.",
        ],
        answer: 1,
        explain: "L'exemple est précis (auteur, titre, situation) et commenté : il dit ce que l'œuvre montre. Les autres réponses sont vagues ou invérifiables.",
      },
      {
        q: "Tu veux citer un auteur, mais tu n'es pas sûr des mots exacts. Que fais-tu ?",
        choices: [
          "J'écris une phrase vraisemblable entre guillemets.",
          "J'attribue la phrase à un autre auteur plus connu.",
          "Je rapporte l'idée sans guillemets, en l'attribuant à l'auteur.",
          "J'invente un chiffre à la place.",
        ],
        answer: 2,
        explain: "Les guillemets garantissent l'exactitude des mots. Sans certitude, on reformule l'idée : c'est honnête et tout aussi efficace.",
      },
      {
        type: "input",
        q: "Quel romancier français a écrit Germinal, roman sur les mineurs du Nord ? Réponds par son nom de famille.",
        answer: "Zola",
        accept: ["zola", "Émile Zola", "Emile Zola", "émile zola", "emile zola"],
        explain: "Germinal, publié en 1885, est un roman d'Émile Zola. Il fournit un exemple solide sur les conditions de travail et la justice sociale.",
      },
      {
        q: "Qui a écrit « Science sans conscience n'est que ruine de l'âme » ?",
        choices: ["Rabelais", "Voltaire", "Victor Hugo", "Descartes"],
        answer: 0,
        explain: "La formule figure dans Pantagruel, de Rabelais. Elle signifie que le savoir doit s'accompagner d'une réflexion morale.",
      },
      {
        q: "Quel film de Charlie Chaplin illustre la déshumanisation du travail à la chaîne ?",
        choices: ["Le Dictateur", "Le Kid", "La Ruée vers l'or", "Les Temps modernes"],
        answer: 3,
        explain: "Dans Les Temps modernes (1936), l'ouvrier joué par Chaplin est soumis à la cadence de la machine jusqu'à perdre la raison.",
      },
      {
        q: "De quelle pièce vient la réplique « L'enfer, c'est les autres » ?",
        choices: ["Le Misanthrope, de Molière", "Huis clos, de Sartre", "Cyrano de Bergerac, de Rostand", "Antigone, d'Anouilh"],
        answer: 1,
        explain: "La réplique est prononcée dans Huis clos, de Jean-Paul Sartre. Elle exprime la dépendance de chacun au jugement des autres.",
      },
      {
        q: "L'allégorie de la caverne, où des prisonniers prennent des ombres pour la réalité, convient particulièrement pour illustrer…",
        choices: [
          "la pénibilité du travail manuel",
          "la protection de l'environnement",
          "la confusion entre les images et la réalité, par exemple devant les écrans",
          "l'histoire de l'école obligatoire",
        ],
        answer: 2,
        explain: "Platon y montre des hommes qui se fient aux apparences faute d'avoir appris à s'en détacher : l'image s'applique bien à l'information et aux écrans.",
      },
      {
        q: "Quelles lois ont rendu en France l'école primaire gratuite et l'instruction obligatoire, en 1881 et 1882 ?",
        choices: ["les lois Aubry", "les lois Veil", "les lois Auroux", "les lois Ferry"],
        answer: 3,
        explain: "Les lois portées par Jules Ferry instaurent la gratuité de l'école primaire publique (1881), puis l'instruction obligatoire et la laïcité de l'enseignement public (1882).",
      },
    ],
    flashcards: [
      { q: "Quelles sont les quatre qualités d'un bon exemple ?", a: "Précis (auteur, titre, fait), exact (vérifié), pertinent (il prouve l'idée), commenté (on dit ce qu'il montre)." },
      { q: "Quels sont les trois gestes pour exploiter un exemple ?", a: "Présenter (auteur, œuvre, situation), rapporter l'essentiel en une ou deux phrases, interpréter (« cela montre que… »)." },
      { q: "Deux œuvres sur le travail ?", a: "Germinal de Zola (1885) : la condition des mineurs. Les Temps modernes de Chaplin (1936) : le travail à la chaîne." },
      { q: "Deux références sur les dangers du progrès ?", a: "Rabelais : « Science sans conscience n'est que ruine de l'âme ». Frankenstein de Mary Shelley : un savant dépassé par sa créature." },
      { q: "Deux références sur les médias et la surveillance ?", a: "1984 d'Orwell : surveillance et réécriture du passé. « J'accuse… ! » de Zola (1898) : le pouvoir de la presse dans l'affaire Dreyfus." },
      { q: "Deux références sur le regard des autres ?", a: "Huis clos de Sartre (« L'enfer, c'est les autres »). Cyrano de Bergerac de Rostand : un héros qui se croit indigne d'être aimé à cause de son apparence." },
    ],
    exercises: [
      {
        title: "Associer des exemples à des idées",
        statement: String.raw`Pour chacune des idées suivantes, propose **un exemple précis** (œuvre, fait historique ou fait de société établi) et rédige **deux ou trois phrases** qui le présentent et l'interprètent.

1. Le progrès technique peut se retourner contre ceux qui l'ont produit.
2. Le jugement des autres pèse sur l'image que nous avons de nous-mêmes.
3. La presse peut faire éclater une vérité que le pouvoir voudrait taire.
4. Le groupe pousse parfois chacun à nier ce qu'il voit.`,
        solution: String.raw`1. **Le progrès qui se retourne contre l'homme.** *Dans* Frankenstein *(1818), Mary Shelley raconte l'histoire d'un jeune savant qui parvient à donner vie à une créature, puis l'abandonne, effrayé par son œuvre. La créature, rejetée par tous, finit par détruire ceux que son créateur aime. Le roman montre qu'une découverte dont on n'assume pas les conséquences devient une menace : savoir faire ne dispense pas de se demander s'il faut faire.*

   Autre exemple possible : l'énergie nucléaire, qui soigne et produit de l'électricité, mais qui a aussi servi à détruire Hiroshima en 1945.

2. **Le poids du jugement d'autrui.** *Dans* Cyrano de Bergerac*, d'Edmond Rostand, le héros est courageux, spirituel et poète, mais il est persuadé que son nez démesuré le rend ridicule. Il renonce donc à déclarer son amour à Roxane et prête ses mots à un autre. Cyrano n'est pas prisonnier de son visage, mais du regard qu'il imagine chez les autres : la pièce montre que ce regard, même supposé, peut gouverner une vie.*

3. **Le pouvoir de la presse.** *En 1898, Émile Zola publie dans le journal* L'Aurore *une lettre ouverte au président de la République, intitulée « J'accuse… ! », où il dénonce la condamnation injuste du capitaine Dreyfus. L'article lui vaut un procès, mais il relance l'affaire et oblige le pays à en débattre. Il prouve qu'un texte publié peut contraindre les autorités à rouvrir un dossier qu'elles voulaient clos.*

4. **Le conformisme.** *Dans le conte d'Andersen « Les Habits neufs de l'empereur », des escrocs prétendent tisser une étoffe invisible aux sots. Personne n'ose avouer qu'il ne voit rien, et l'empereur défile nu devant une foule qui l'admire, jusqu'à ce qu'un enfant dise la vérité. Le conte montre que la peur d'être jugé par le groupe peut conduire chacun à nier l'évidence.*

**Ce qu'il faut retenir** : chaque exemple est présenté (auteur, titre, situation), résumé en une ou deux phrases, puis interprété par une phrase qui le relie à l'idée.`,
      },
      {
        title: "Préparer un thème",
        statement: String.raw`Sujet : **« Les réseaux sociaux rapprochent-ils vraiment les individus ? »**

1. Définis deux notions utiles pour traiter ce sujet.
2. Propose un plan en trois parties.
3. Pour chaque partie, indique un exemple sûr et dis en une phrase ce qu'il prouve.`,
        solution: String.raw`**1. Notions**

- *Réseau social* : service en ligne qui permet à ses membres de publier des contenus et d'échanger avec d'autres membres, connus ou inconnus.
- *Rapprocher* : au sens matériel, mettre en contact malgré la distance ; au sens humain, créer une relation véritable, faite d'attention et de confiance. Le mot « vraiment » invite à distinguer ces deux sens.
- On peut ajouter l'*économie de l'attention* : ces services sont conçus pour retenir l'utilisateur le plus longtemps possible, ce qui n'est pas la même chose que favoriser de bonnes relations.

**2. Plan**

1. Certes, les réseaux sociaux mettent en contact des personnes que la distance séparait.
2. Mais être en contact n'est pas être proche : ces échanges peuvent rester superficiels et nourrir la comparaison permanente.
3. Tout dépend donc de l'usage : ils rapprochent lorsqu'ils prolongent des relations réelles, ils isolent lorsqu'ils les remplacent.

**3. Exemples**

- *Partie 1* : les familles dispersées par l'émigration ou par le travail échangent chaque jour des nouvelles et des photographies, là où il fallait autrefois attendre une lettre. L'exemple prouve que l'outil supprime réellement l'obstacle de la distance.
- *Partie 2* : la réplique de Sartre dans *Huis clos*, « L'enfer, c'est les autres », rappelle que nous dépendons du jugement d'autrui ; sur un réseau où chacun s'expose et se compare, ce jugement est permanent. L'exemple montre que la multiplication des contacts peut accroître l'inquiétude plutôt que la proximité. On peut aussi évoquer le mythe de Narcisse : celui qui soigne sans cesse sa propre image ne rencontre personne.
- *Partie 3* : une association de quartier ou un groupe d'adultes en reprise d'études qui utilise une messagerie commune pour s'entraider entre deux rencontres. L'exemple montre que l'outil renforce un lien quand ce lien existe aussi hors de l'écran.

**Remarque de méthode** : aucun chiffre n'est avancé. Les formules « chaque jour », « permanent », « peut accroître » suffisent ; un pourcentage inventé affaiblirait la copie.`,
      },
    ],
  },
];
