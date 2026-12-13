// Anglais niveau 2 : deux sujets blancs originaux (un écrit d'entraînement, un oral au format de l'Artois).
const BASED_ON =
  "Sujet d'entraînement original. À l'Université d'Artois, le contrôle final d'Anglais niveau 2 est un oral ; l'écrit proposé ici reprend le format d'examens réels d'autres universités (examen final d'Orléans 2021, test de Paris 1). L'Artois ne publie pas d'annales.";

export default [
  // ───────────────────────────── Écrit
  {
    id: "anglais-blanc-1",
    subject: "anglais",
    title: "Anglais · sujet blanc n° 1 (écrit)",
    subtitle: "Compréhension d'un article sur le télétravail, grammaire, expression écrite",
    duration: 120,
    calculator: "Non autorisée, dictionnaire interdit",
    intro:
      "Écrit d'entraînement sur 20 points, en trois parties : compréhension (8 points), grammaire (6 points), expression écrite (6 points). Lis d'abord le texte en entier, puis toutes les questions. Temps conseillé : 45 minutes pour la compréhension, 25 minutes pour la grammaire, 50 minutes pour la rédaction, relecture comprise. Le texte est rappelé dans la partie 1 ; garde-le sous les yeux pour la suite.",
    basedOn: BASED_ON,
    sections: [
      {
        title: "Part 1 · Reading comprehension",
        points: 8,
        rows: 16,
        statement: String.raw`Read the text, then answer the questions.

### Working from home: freedom or isolation?

*(Text written for practice.)*

**Paragraph 1.** Ten years ago, working from home was unusual. Most employees travelled to an office every morning, and only a few freelancers worked at their kitchen table. Today, things have changed. Thanks to fast internet connections and video calls, millions of people can do their job without leaving their home.

**Paragraph 2.** For many workers, this is good news. Sarah, a 38-year-old accountant from Leeds, has worked from home three days a week since 2021. "I used to spend two hours a day on the train," she explains. "Now I can take my children to school and start work at nine. I am less tired and I get more done." Companies are also happy: they need smaller offices, so they save money on rent and electricity.

**Paragraph 3.** However, remote work is not perfect. Some employees feel lonely because they rarely see their colleagues. Tom, a young web designer, started his first job last year. "I have never met most of my team in person," he says. "It is harder to learn when you cannot simply ask the person sitting next to you." Other workers find it difficult to switch off. When the laptop is on the living room table, it is tempting to answer emails late in the evening.

**Paragraph 4.** There is also a question of fairness. Nurses, bus drivers, builders and shop assistants cannot work from home. Their jobs must be done on site, and they do not always earn as much as office workers. If remote work becomes a privilege, the gap between these two groups could grow.

**Paragraph 5.** So what is the best solution? Many experts recommend a "hybrid" model: two or three days at home and the rest of the week in the office. In this way, employees can enjoy a quieter life without losing contact with their team. Managers should also set clear rules, for example no emails after 7 pm. Working from home is probably here to stay, but it has to be organised carefully. If it is not, the dream may quickly turn into a trap.

---

**A. Choose the best answer (1 point).**

The main purpose of the text is:

- a) to explain how to find a job that can be done from home;
- b) to show that working from home is dangerous and should be stopped;
- c) to present the advantages and the drawbacks of working from home;
- d) to tell the story of Sarah's career.

**B. Right, wrong or not mentioned? Justify "right" and "wrong" answers by quoting the text (4 points, 1 point each).**

1. Sarah works from home every day.
2. Companies spend less money when their employees work from home.
3. Tom is paid less than his colleagues.
4. Every worker can choose to work from home today.

**C. Find in the text the equivalents of the following words or expressions (2 points, 0,5 point each).**

1. not common (paragraph 1)
2. alone and unhappy (paragraph 3)
3. to stop thinking about work (paragraph 3)
4. the difference (paragraph 4)

**D. Answer in your own words, in 30 to 40 words (1 point).**

Why do many experts recommend a "hybrid" model?`,
        solution: String.raw`**A. (1 point)** Réponse **c)** : *to present the advantages and the drawbacks of working from home.* Le paragraphe 2 donne les avantages, les paragraphes 3 et 4 les inconvénients, le paragraphe 5 une solution équilibrée. Le texte ne demande pas d'arrêter le télétravail (b) et Sarah n'est qu'un exemple (d).

**B. (4 points)** Pour chaque affirmation : 0,5 point pour la réponse, 0,5 point pour la citation.

1. **Wrong.** "Sarah [...] has worked from home three days a week since 2021." Trois jours par semaine, pas tous les jours.
2. **Right.** "they need smaller offices, so they save money on rent and electricity."
3. **Not mentioned.** Le texte dit que Tom a commencé son premier emploi et qu'il n'a pas rencontré son équipe, mais il ne parle pas de son salaire. Pas de citation à donner.
4. **Wrong.** "Nurses, bus drivers, builders and shop assistants cannot work from home." (ou : "Their jobs must be done on site")

**C. (2 points)**

1. not common : **unusual**
2. alone and unhappy : **lonely**
3. to stop thinking about work : **to switch off**
4. the difference : **the gap**

**D. (1 point)** Exemple de réponse :

*Experts think that a mix of home and office is the best choice. Workers have a calmer life and waste less time on transport, but they still meet their colleagues regularly, so they do not feel alone.* (37 mots)

Barème : 0,5 point pour l'idée (garder les avantages sans perdre le contact avec l'équipe), 0,5 point pour la reformulation et la correction de la langue. Une réponse qui recopie la phrase du texte ("employees can enjoy a quieter life without losing contact with their team") ne rapporte que 0,5 point.`,
      },
      {
        title: "Part 2 · Grammar",
        points: 6,
        rows: 14,
        statement: String.raw`**A. Put the verbs in brackets into the correct tense (2 points, 0,5 point each).**

1. Sarah ___ (work) from home since 2021.
2. Last year, Tom ___ (start) his first job.
3. At the moment, the manager ___ (talk) to the new team.
4. If the company closes the office, we ___ (work) from home every day.

**B. Rewrite these sentences in the passive voice (1 point, 0,5 point each).**

1. The company closed the office in 2022.
2. Employees send hundreds of emails every day.

**C. Choose the correct modal (1 point, 0,5 point each).**

1. Nurses ___ work from home: their job is done on site. (*can't / mustn't / shouldn't*)
2. You ___ answer emails at night: it is not an obligation. (*mustn't / don't have to / can't*)

**D. Put the adjective in brackets into the comparative or the superlative (1 point, 0,5 point each).**

1. Working at home is ___ (quiet) than working in an open-plan office.
2. For many people, the journey to work is ___ (bad) part of the day.

**E. Ask the question that corresponds to the words in bold (1 point, 0,5 point each).**

1. Sarah works from home **three days a week**.
2. Tom started his first job **last year**.`,
        solution: String.raw`**A. (2 points)**

1. Sarah **has worked** from home since 2021. (*since* + point de départ, situation qui dure : present perfect. *has been working* est accepté.)
2. Last year, Tom **started** his first job. (*last year* : past simple)
3. At the moment, the manager **is talking** to the new team. (action en cours : present continuous)
4. If the company closes the office, we **will work** from home every day. (conditionnel 1 : *if* + présent, *will* + base verbale)

**B. (1 point)**

1. The office **was closed** (by the company) in 2022.
2. Hundreds of emails **are sent** (by employees) every day.

Le temps de *be* est celui du verbe actif : *closed* (past simple) donne *was closed* ; *send* (present simple) donne *are sent*. Compte 0,25 point si *be* est au bon temps mais que le participe passé est faux.

**C. (1 point)**

1. Nurses **can't** work from home. (impossibilité ; *mustn't* exprimerait une interdiction)
2. You **don't have to** answer emails at night. (absence d'obligation ; *mustn't* voudrait dire que c'est interdit)

**D. (1 point)**

1. Working at home is **quieter** than working in an open-plan office. (*more quiet* est toléré, mais *quieter* est la forme la plus courante ; *more quieter* est faux)
2. The journey to work is **the worst** part of the day. (superlatif irrégulier : bad, worse, the worst ; l'article *the* est obligatoire)

**E. (1 point)**

1. **How often does Sarah work from home?** (accepté : *How many days a week does Sarah work from home?*)
2. **When did Tom start his first job?**

Vérifie l'ordre des mots : mot interrogatif + auxiliaire (*does, did*) + sujet + base verbale. *When did Tom started* ou *How often Sarah works* ne rapportent pas de point.`,
      },
      {
        title: "Part 3 · Writing",
        points: 6,
        rows: 22,
        statement: String.raw`Choose **one** of the two subjects and write about **180 words** (between 160 and 200). Write the number of words at the end of your essay.

**Subject A.** Would you like to work from home? Explain the advantages and the disadvantages for you, and give your opinion.

**Subject B.** Describe your ideal job. Say what it is, what skills and qualifications are needed, and why it would suit you.

Advice: make a plan (introduction, two paragraphs, conclusion), use connectors, and keep five minutes to check your work.`,
        solution: String.raw`### Critères de notation (6 points)

| Critère | Points | Ce qui est attendu |
|---|---|---|
| Respect du sujet et contenu | 1,5 | Le sujet choisi est traité en entier, avec des idées et au moins un exemple ; longueur respectée (160 à 200 mots) |
| Organisation | 1,5 | Introduction, paragraphes, conclusion ; connecteurs variés (*first, however, moreover, to conclude*) |
| Correction grammaticale | 1,5 | Temps adaptés, -s de la troisième personne, ordre des mots, modaux et conditionnel corrects |
| Vocabulaire et orthographe | 1,5 | Vocabulaire du travail précis et varié, peu de mots traduits du français, orthographe soignée |

Repères : un texte compréhensible mais très court ou plein d'erreurs de base se situe vers 2 ou 3 points ; un texte clair, structuré, avec quelques erreurs, vers 4 ou 5 points.

### Exemple de rédaction, sujet A (environ 185 mots)

*Working from home is becoming more and more common, and I have often wondered if it would suit me.*

*On the one hand, there are clear advantages. First, I would save a lot of time, because I currently spend more than an hour a day in my car. I could also organise my day more freely and pick up my children after school. Moreover, I would spend less money on petrol and lunches.*

*On the other hand, I think I would miss my colleagues. I enjoy talking to them during the coffee break, and it is easier to solve a problem when we are in the same room. Besides, my flat is small, so I would have to work in the kitchen, which is not very comfortable. It might also be difficult to stop working in the evening.*

*To conclude, I would not like to work from home every day. In my opinion, the best solution would be two days at home and three days at the office. In this way, I could have a quieter life without feeling lonely.*

### Pistes pour le sujet B

- Introduction : *My ideal job would be ... I have been interested in it since ...*
- Paragraphe 1, le métier et ses exigences : *A nurse has to be patient and well organised. You need a degree, which takes three years.*
- Paragraphe 2, pourquoi il te convient : *It would suit me because I enjoy helping people. I have already worked as ...*
- Conclusion : *That is why I decided to go back to studying. If I pass the DAEU, I will apply to ...*

### Erreurs à traquer à la relecture

- *I would like **to work*** (et non *I would like work*) ; *I **agree*** (et non *I am agree*).
- *a job* (dénombrable) mais *work* (indénombrable) ; *my colleagues* avec un -s.
- Après *if* : *if I worked from home, I would ...* (pas de *would* dans la partie avec *if*).`,
      },
    ],
  },

  // ───────────────────────────── Oral
  {
    id: "anglais-blanc-2",
    subject: "anglais",
    title: "Anglais · sujet blanc n° 2 (oral)",
    subtitle: "Se présenter, commenter un document sur les réseaux sociaux, répondre aux questions de l'examinateur",
    duration: 30,
    calculator: "Non autorisée, dictionnaire interdit",
    intro:
      "Oral blanc sur 20 points, au format du contrôle final de l'Artois : présentation personnelle (5 points), présentation d'un document (8 points), interaction avec l'examinateur (7 points). Consigne : dis d'abord chaque réponse à voix haute en te chronométrant, si possible en t'enregistrant avec ton téléphone. Ensuite seulement, écris ce que tu as dit dans les cases, sans l'améliorer, pour pouvoir le faire corriger. Temps conseillé : 10 minutes de préparation du document (notes en mots clés, pas de phrases rédigées), puis environ 5 minutes par partie, et 5 minutes pour comparer avec le corrigé.",
    basedOn: BASED_ON,
    sections: [
      {
        title: "Part 1 · Introduce yourself and your project",
        points: 5,
        rows: 10,
        statement: String.raw`**Speak for about two minutes.** Do not read your notes.

Introduce yourself and talk about your decision to go back to studying. You should mention:

- who you are (name, age, where you live, family);
- your background (school, jobs you have had);
- why you decided to take the DAEU;
- what you plan to do after the DAEU;
- what you do in your free time.

Then write down what you said (about 150 words).`,
        solution: String.raw`### Réponse modèle (environ 170 mots, deux minutes à vitesse normale)

*Good morning. My name is Nadia Lemaire. I am thirty-six years old and I live in Liévin, a town near Lens. I am married and I have two children, who are eight and eleven.*

*I left school when I was seventeen, without any qualifications. After that, I worked as a waitress for three years, and then I found a job in a call centre. I have worked there for twelve years. It is a stable job, but it is quite stressful and I do not learn anything new.*

*Last year, I decided to take the DAEU because I have always been interested in science, especially biology. It is not easy to study and work at the same time, but my family supports me.*

*After the DAEU, I am going to apply for a degree in biology. I would like to become a laboratory technician.*

*In my free time, I enjoy cooking and walking in the countryside. I also watch series in English with subtitles to improve my listening skills.*

### Vocabulaire utile

| Anglais | Français |
|---|---|
| to go back to studying | reprendre ses études |
| without any qualifications | sans diplôme |
| to take the DAEU / to pass the DAEU | passer le DAEU / réussir le DAEU |
| to apply for a degree in ... | s'inscrire en licence de ... |
| a challenge | un défi |
| my family supports me | ma famille me soutient |
| to improve | améliorer |

### Notation (5 points)

| Critère | Points | Ce qui est attendu |
|---|---|---|
| Aisance | 2 | Deux minutes sans lire, peu de longs silences, les cinq points de la consigne sont abordés |
| Correction grammaticale | 1 | *I am 36* ; past simple pour le parcours daté ; present perfect avec *for* ou *since* ; *be going to* ou *would like to* pour le projet |
| Vocabulaire | 1 | Vocabulaire des études et du travail, pas de mots français |
| Prononciation | 1 | -s et -ed audibles, h soufflé, discours compréhensible |

Erreurs à éviter : *I have 36 years*, *I am work*, *I work there since twelve years*, *I want become*.`,
      },
      {
        title: "Part 2 · Present a document",
        points: 8,
        rows: 14,
        statement: String.raw`**Preparation: 10 minutes. Speaking time: about 3 minutes.**

Here is the description of a poster (document created for practice).

> **The poster.** At the top, in big white letters on a dark blue background: **"Connected to everyone. Talking to no one?"**
>
> In the centre, a drawing shows a family of four sitting at a dinner table: a mother, a father, a teenage girl and a young boy. Each of them is looking down at a smartphone. Their faces are lit by the blue light of the screens. Nobody is smiling. The plates are full and the food is getting cold. Under the table, a dog is looking up at them and is holding its lead in its mouth.
>
> At the bottom, in smaller letters: **"Put your phone down for one hour a day. Digital Balance Week, 10 to 16 March."**

Present this document in three steps:

1. **Describe** it (type of document, what you can see, what you can read).
2. **Analyse** it (the message, the aim, who it is meant for, how the picture supports the slogan).
3. **Give your opinion** (Is the poster effective? Is the situation realistic? What about you?).

Then write down what you said (about 200 words).`,
        solution: String.raw`### Réponse modèle (environ 250 mots, trois minutes)

**Describe.** *This document is a poster for an event called "Digital Balance Week", which takes place from the 10th to the 16th of March. At the top, we can read the slogan: "Connected to everyone. Talking to no one?" In the centre, there is a drawing of a family of four at a dinner table. The parents and the two children are all looking at their smartphones. Nobody is smiling or talking, and the food is getting cold. Under the table, a dog is holding its lead: it is waiting for a walk, but nobody notices it. At the bottom, there is a piece of advice: "Put your phone down for one hour a day."*

**Analyse.** *The aim of this poster is to make people think about the time they spend on their phones. The slogan is a paradox: thanks to social media, we are in contact with hundreds of people, but we forget the people who are in the same room. The cold food and the dog show that the family is missing real life. The poster is meant for everybody, parents as well as teenagers. It does not ask us to stop using phones, only to find a better balance.*

**Opinion.** *In my opinion, this poster is effective because the situation is realistic. In my family, we sometimes look at our phones during meals too, and I am not proud of it. However, I think one hour a day is not enough. Personally, I have decided to switch off my phone during dinner. To conclude, I find the message simple and useful.*

### Vocabulaire utile

| Anglais | Français |
|---|---|
| a poster, a slogan, a drawing | une affiche, un slogan, un dessin |
| at the top / at the bottom / in the centre | en haut / en bas / au centre |
| to look down at a screen | avoir les yeux baissés sur un écran |
| a lead | une laisse |
| the aim of the poster is to ... | le but de l'affiche est de ... |
| it is meant for ... | elle s'adresse à ... |
| to raise awareness | sensibiliser |
| to be addicted to | être dépendant de |
| to switch off | éteindre, décrocher |
| effective | efficace |
| a balance | un équilibre |

### Notation (8 points)

| Critère | Points | Ce qui est attendu |
|---|---|---|
| Aisance et organisation | 2 | Les trois étapes sont annoncées et distinctes ; environ trois minutes ; une conclusion |
| Correction grammaticale | 2 | Description avec *there is / there are* et le present continuous ; *the aim is to* + verbe ; phrases simples et correctes |
| Vocabulaire | 2 | Repères dans l'image, vocabulaire des réseaux sociaux, expressions de l'opinion |
| Prononciation | 2 | Mots clés bien prononcés (*poster, social media, message, family*), intonation, débit régulier |

Une présentation qui se limite à la description, sans analyse ni avis, ne peut pas dépasser 4 points sur 8.`,
      },
      {
        title: "Part 3 · Interaction with the examiner",
        points: 7,
        rows: 16,
        statement: String.raw`**About 5 minutes.** Answer each question out loud in three or four sentences: give your answer, a reason and an example. Then write your answers down.

1. *Could you live without your smartphone for a week? Why or why not?*
2. *Tell me about a trip or a holiday that you really enjoyed.*
3. *If you could visit any country in the world, where would you go?*
4. *What would be your ideal job, and what qualities does it require?*
5. *What is the last film or book that you liked? What is it about?*
6. *Do you think artificial intelligence will change the way we work?*

If you do not understand a question, practise asking the examiner to repeat or to explain.`,
        solution: String.raw`### Réponses modèles

1. *Honestly, I think it would be very difficult. I use my phone for everything: to call my family, to check my bank account and even to revise my lessons. However, I would probably sleep better and have more time to read, so it might be a good experience.*

2. *Three years ago, I spent a week in Ireland with two friends. We hired a car and drove along the west coast. The landscape was beautiful and the people were really friendly. It was the best holiday I have ever had, even though it rained almost every day.*

3. *If I could visit any country, I would go to Canada. I have always wanted to see the Rocky Mountains and the big forests. I would also be able to practise my English, and my French in Quebec!*

4. *My ideal job would be nursing. I enjoy helping people and I am not afraid of hard work. To be a good nurse, you have to be patient, well organised and able to stay calm under pressure.*

5. *The last film I liked was "Billy Elliot". It is about a boy from a mining town in England who wants to become a ballet dancer, but his father is against it at first. I found it very moving, and the music is great.*

6. *Yes, I think so. AI can already write texts and translate documents, so some office jobs will probably change. On the one hand, it will save time. On the other hand, some people might lose their jobs. I don't think it will replace nurses or teachers, because we need human contact.*

### Phrases de secours

- *Sorry, could you repeat the question, please?*
- *I'm not sure I understand. Do you mean ...?*
- *Well, let me think ...*
- *I don't know the word in English, but it is a kind of ...*

### Vocabulaire utile

| Anglais | Français |
|---|---|
| honestly, to be honest | honnêtement |
| even though | même si |
| I have always wanted to ... | j'ai toujours voulu ... |
| under pressure | sous pression |
| it is about ... | ça parle de ... |
| on the one hand ... on the other hand ... | d'un côté ... de l'autre ... |

### Notation (7 points)

| Critère | Points | Ce qui est attendu |
|---|---|---|
| Interaction | 4 | Tu comprends les questions ou tu fais répéter en anglais ; tu réponds sans long silence ; chaque réponse contient une raison ou un exemple |
| Correction grammaticale | 1 | Bon temps selon la question : past simple (question 2), *would* (questions 3 et 4), présent pour résumer (question 5), *will* ou *might* (question 6) |
| Vocabulaire | 1 | Vocabulaire des quatre thèmes du programme : voyage, monde moderne, travail, arts |
| Aisance | 1 | Débit régulier, phrases de secours utilisées à bon escient |

### Grille récapitulative de l'oral (20 points)

| Critère | Partie 1 | Partie 2 | Partie 3 | Total |
|---|---|---|---|---|
| Aisance | 2 | 2 | 1 | 5 |
| Correction grammaticale | 1 | 2 | 1 | 4 |
| Vocabulaire | 1 | 2 | 1 | 4 |
| Prononciation | 1 | 2 | 0 | 3 |
| Interaction | 0 | 0 | 4 | 4 |
| **Total** | **5** | **8** | **7** | **20** |

Pour t'évaluer : réécoute ton enregistrement, coche ce que tu as réussi dans chaque ligne, puis refais l'exercice quelques jours plus tard en visant un point de plus.`,
      },
    ],
  },
];
