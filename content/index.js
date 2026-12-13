// Matières, informations sur l'examen et annales réelles.
// Sources : livret Programme et Guide du stagiaire du DAEU, Université d'Artois (juillet 2026).
import francais from "./chapters/francais.js";
import mathsBases from "./chapters/maths-bases.js";
import mathsNiveau2 from "./chapters/maths-niveau2.js";
import mathsApprofondies from "./chapters/maths-approfondies.js";
import physique from "./chapters/physique.js";
import chimie from "./chapters/chimie.js";
import biologie from "./chapters/biologie.js";
import anglais from "./chapters/anglais.js";

import examsFrancais from "./exams/francais.js";
import examsMaths from "./exams/maths.js";
import examsMathsApprofondies from "./exams/maths-approfondies.js";
import examsPhysique from "./exams/physique.js";
import examsChimie from "./exams/chimie.js";
import examsBiologie from "./exams/biologie.js";
import examsAnglais from "./exams/anglais.js";

const PROGRAMME = {
  label: "Livret Programme du DAEU, Université d'Artois (juillet 2026)",
  url: "https://www.univ-artois.fr/sites/default/files/2026-07/programme_DAEU_juillet_2026_BD.pdf",
};
const A_VERIFIER = "Non précisé par l'Artois : vérifie ta convocation";

export const subjects = [
  {
    id: "francais",
    name: "Français",
    short: "FR",
    color: "#b4472f",
    mandatory: true,
    tagline: "Comprendre un texte, le résumer, argumenter.",
    intro: "UC1, obligatoire. Français niveau 2 : comprendre un texte complexe et conduire une réflexion structurée (résumé, essai, dissertation).",
    exam: {
      duration: "3 h (écrit final)",
      calculator: "Sans objet",
      format:
        "**En présentiel** : 70 % de contrôle continu (3 évaluations) et 30 % pour un écrit final de 3 h, « dissertation ou résumé-essai ».\n\n**À distance** : contrôle terminal à Arras comptant pour au moins 70 % ; le contrôle continu n'est retenu que s'il est meilleur que la note du terminal.",
      tips: [
        "Le résumé se joue sur la fidélité, la reformulation et le respect du nombre de mots (tolérance habituelle de 10 %).",
        "Garde au moins 15 minutes pour te relire : l'orthographe et la syntaxe comptent dans la note.",
        "L'Artois ne précise ni le nombre de mots ni le barème : entraîne-toi sur plusieurs formats.",
      ],
      source: PROGRAMME,
    },
    chapters: francais,
  },
  {
    id: "maths",
    name: "Mathématiques",
    short: "MA",
    color: "#3b4cca",
    mandatory: true,
    tagline: "Du calcul de base à l'étude de fonctions.",
    intro: "UC2, obligatoire. Mathématiques niveau 2 : second degré, dérivation, étude de fonctions, probabilités et statistiques, après révision des bases du niveau 1.",
    exam: {
      duration: "3 h (écrit final)",
      calculator: A_VERIFIER,
      format:
        "**En présentiel** : 70 % de contrôle continu (3 évaluations) et 30 % pour un écrit final de 3 h.\n\n**À distance** : contrôle terminal à Arras comptant pour au moins 70 %.\n\nLe module optionnel « Mathématiques approfondies » (exponentielle, logarithme, primitives, nombres complexes, équations différentielles) n'est ouvert qu'à distance.",
      tips: [
        "Les bases du niveau 1 (fractions, puissances, équations) servent dans tous les exercices : consolide-les d'abord.",
        "Rédige chaque étape : une réponse juste sans justification ne rapporte pas tous les points.",
        "Commence par l'exercice que tu maîtrises le mieux, les exercices sont en général indépendants.",
      ],
      source: PROGRAMME,
    },
    chapters: [...mathsBases, ...mathsNiveau2, ...mathsApprofondies],
  },
  {
    id: "physique",
    name: "Physique",
    short: "PH",
    color: "#0f8a8a",
    tagline: "Mouvements, énergie, électricité, optique, nucléaire.",
    intro: "Option scientifique. Niveau 1 : mécanique et énergie, circuits en courant continu, électromagnétisme. Niveau 2 : dipôles RC, RL et RLC, lois de Newton, satellites, physique nucléaire, optique.",
    exam: {
      duration: "Non précisée par l'Artois",
      calculator: A_VERIFIER,
      format:
        "**En présentiel** : contrôle continu intégral, 4 évaluations par niveau.\n\n**À distance** : un contrôle terminal à Arras.\n\nLe module de physique débute 10 semaines après le début de la formation.",
      tips: [
        "Écris toujours l'expression littérale avant l'application numérique, avec l'unité au résultat.",
        "En contrôle continu, chaque évaluation compte : travaille régulièrement plutôt qu'en fin de semestre.",
      ],
      source: PROGRAMME,
    },
    chapters: physique,
  },
  {
    id: "chimie",
    name: "Chimie",
    short: "CH",
    color: "#7a4fc9",
    tagline: "Atomes, moles, réactions, acides et bases, chimie organique.",
    intro: "Option scientifique. Niveau 1 : espèces chimiques, solutions, avancement, couples acide-base et oxydoréduction, chimie organique. Niveau 2 : dosages, équilibres, pH et Ka, piles et électrolyses, estérification.",
    exam: {
      duration: "Non précisée par l'Artois",
      calculator: A_VERIFIER,
      format: "**En présentiel** : contrôle continu intégral, 4 évaluations par niveau.\n\n**À distance** : un contrôle terminal à Arras.",
      tips: [
        "Une équation de réaction se vérifie toujours : conservation des éléments et des charges.",
        "Le tableau d'avancement est l'outil central du niveau 1 : entraîne-toi à le dresser vite et sans erreur.",
      ],
      source: PROGRAMME,
    },
    chapters: chimie,
  },
  {
    id: "biologie",
    name: "Biologie (SVT)",
    short: "BIO",
    color: "#2f8f4e",
    tagline: "Génétique, enzymes, énergie, nerfs, hormones, immunité.",
    intro: "Option scientifique. Partie 1 : biologie cellulaire et moléculaire. Partie 2 : fonctionnement de l'organisme (communication nerveuse et hormonale, procréation, immunité).",
    exam: {
      duration: "Non précisée par l'Artois",
      calculator: "En général inutile",
      format: "**En présentiel** : contrôle continu intégral, 8 évaluations (4 par niveau).\n\n**À distance** : un contrôle terminal à Arras.",
      tips: [
        "Apprends le vocabulaire exact : en biologie, un mot précis vaut souvent un point.",
        "Devant un document, procède toujours en trois temps : je vois, je sais, j'en déduis.",
      ],
      source: PROGRAMME,
    },
    chapters: biologie,
  },
  {
    id: "anglais",
    name: "Anglais",
    short: "EN",
    color: "#b7791f",
    tagline: "Niveau B1 : grammaire, thèmes du programme, oral.",
    intro: "Option possible en DAEU B (Anglais niveau 2, niveau B1/B1+ visé). La formation est surtout tournée vers la communication orale.",
    exam: {
      duration: "Oral final",
      calculator: "Sans objet",
      format: "**En présentiel** : 70 % de contrôle continu (5 évaluations) et 30 % pour un oral final.\n\n**À distance** : contrôle terminal sous forme d'oral.\n\nThèmes du niveau 2 : tourisme et voyage, monde moderne, travail, arts.",
      tips: ["Entraîne-toi à parler à voix haute, en te chronométrant : l'épreuve finale est un oral.", "Prépare une présentation de toi et de ton projet de reprise d'études, tu en auras toujours besoin."],
      source: PROGRAMME,
    },
    chapters: anglais,
  },
];

export const mockExams = [...examsFrancais, ...examsMaths, ...examsMathsApprofondies, ...examsPhysique, ...examsChimie, ...examsBiologie, ...examsAnglais];

// Sujets réels en accès libre. L'Université d'Artois ne publie pas ses annales :
// ces sujets viennent d'autres universités, du CNED et du baccalauréat.
export const annales = [
  { subject: "francais", title: "Français DAEU B : résumé en 179 mots et paragraphe argumenté", origin: "Université de Strasbourg", year: "décembre 2024", duration: "2 h 30", url: "https://sfc.unistra.fr/wp-content/uploads/2025/07/Controle-continu-autrui1.pdf" },
  { subject: "francais", title: "Examen de français du DAEU : trois sujets au choix", origin: "Université d'Orléans", year: "juin 2019", duration: "4 h", url: "https://www.univ-orleans.fr/siteD8/default/files/2019-10/DAEU_EXAMEN%20de%20Fran%C3%A7ais%202019.pdf" },
  { subject: "francais", title: "Bac technologique : contraction de texte et essai", origin: "Ministère de l'Éducation nationale", year: "2025", duration: "4 h", note: "format très proche du résumé-essai", url: "https://www.education.gouv.fr/sites/default/files/2025-06/baccalaur-at-technologique-2025-fran-ais---preuve-anticip-e-440673.pdf" },
  { subject: "francais", title: "Test de positionnement de français DAEU B, avec corrigé", origin: "CNED", year: "2019", duration: "2 h", url: "https://www.cned.fr/sites/cned.fr/files/2022-07/test-daeuB-francais.pdf" },
  { subject: "maths", title: "Examen final de mathématiques DAEU B : 10 exercices", origin: "Université d'Orléans", year: "juin 2021", duration: "4 h", note: "niveau Maths 2 + Maths approfondies", url: "https://www.univ-orleans.fr/upload/public/2021-09/Exam%20daeu%20B-2021.pdf" },
  { subject: "maths", title: "Test de niveau de mathématiques DAEU B", origin: "Université de Strasbourg", year: "septembre 2025", note: "bases du niveau 1", url: "https://sfc.unistra.fr/wp-content/uploads/2026/03/Test-de-niveau_DAEUB_Septembre-2025.pdf" },
  { subject: "maths", title: "Annales des tests de niveau DAEU B (maths et français)", origin: "Université de Strasbourg", year: "2016 à 2018", url: "https://sfc.unistra.fr/wp-content/uploads/2021/04/test_niveau_daeu-b.pdf" },
  { subject: "maths", title: "Test de positionnement de mathématiques DAEU B, avec corrigé", origin: "CNED", year: "2019", duration: "1 h 30", url: "https://www.cned.fr/sites/cned.fr/files/2022-08/test-daeu-b-maths2.pdf" },
  { subject: "maths", title: "Contrôles corrigés du cours de maths DAEU B", origin: "Université Grenoble Alpes (J.-B. Meilhan)", year: "2018 à 2021", url: "https://www-fourier.univ-grenoble-alpes.fr/~meilhan/DAEU.html" },
  { subject: "maths", title: "Annales du bac de spécialité mathématiques", origin: "APMEP", note: "pour aller plus loin", url: "https://www.apmep.fr/Annales-Terminale-Generale" },
  { subject: "physique", title: "Test de positionnement de physique DAEU, avec corrigé", origin: "CNED", year: "2019", duration: "2 h", url: "https://www.cned.fr/sites/cned.fr/files/2022-08/test-daeu-physique.pdf" },
  { subject: "physique", title: "Exercices de bac corrigés, classés par thème", origin: "Labolycée", note: "physique-chimie, Première et Terminale", url: "https://www.labolycee.org/exercices" },
  { subject: "chimie", title: "Examen final de chimie DAEU B", origin: "Université d'Orléans", year: "juin 2018", duration: "4 h", url: "https://www.univ-orleans.fr/upload/public/2019-05/daeu_epreuve_chimie_2018.pdf" },
  { subject: "chimie", title: "Exercices de bac corrigés, classés par thème", origin: "Labolycée", note: "physique-chimie, Première et Terminale", url: "https://www.labolycee.org/exercices" },
  { subject: "biologie", title: "Annales du bac de spécialité SVT", origin: "sujetdebac.fr", note: "sujets et corrigés", url: "https://www.sujetdebac.fr/annales/specialites/spe-sciences-vie-terre/" },
  { subject: "anglais", title: "Examen final d'anglais du DAEU : compréhension, grammaire, expression", origin: "Université d'Orléans", year: "2021", url: "https://www.univ-orleans.fr/upload/public/2021-09/DAEU%20FINAL%20EXAM%202021%20.pdf" },
  { subject: "anglais", title: "Exemple de test d'anglais du DAEU", origin: "Université Paris 1 Panthéon-Sorbonne", year: "2019", duration: "1 h 30", url: "https://formation-continue.pantheonsorbonne.fr/sites/default/files/2021-03/exemple_de_test_danglais_du_daeu.pdf" },
];

export const examInfo = {
  title: "Comment s'obtient le DAEU B à l'Artois",
  body: `Le DAEU B de l'Université d'Artois fonctionne en **quatre unités capitalisables** (UC) :

| UC | Matière |
|---|---|
| UC1 | Français niveau 2 (obligatoire) |
| UC2 | Mathématiques niveau 2 (obligatoire) |
| UC3 | Une science au niveau 2 : physique, chimie ou biologie |
| UC4 | Une science au niveau 1 : physique, chimie ou biologie (ou anglais niveau 2, ou maths approfondies) |

- Il faut **au moins 10/20 à chacune des quatre UC**. Il n'y a **pas de compensation** entre les UC : un 16 en maths ne rattrape pas un 8 en français.
- Une UC validée est acquise. Tu disposes de quatre ans au plus pour obtenir les quatre.
- La moyenne générale ne sert qu'à la mention : assez bien à 12, bien à 14, très bien à 16.
- Chaque UC dure 60 à 80 heures sur 15 semaines. Deux sessions par an : septembre à janvier, février à juin.
- Une absence injustifiée à un contrôle vaut zéro.

Les **dates d'examen**, la durée des contrôles terminaux à distance et les règles sur la calculatrice ne sont pas publiées en ligne : elles sont communiquées par la coordination du DAEU (daeu@univ-artois.fr, 03 21 60 37 54).

**À propos des sujets ci-dessous.** L'Artois ne publie pas ses annales. Les « sujets d'entraînement » ont été écrits pour cette application à partir du programme de l'Artois et du format des épreuves ; ce ne sont pas des sujets officiels ni une prédiction du sujet réel. Les « sujets réels » sont des épreuves authentiques d'autres universités, du CNED ou du baccalauréat.`,
  sources: [
    { label: "Page DAEU de l'Université d'Artois", url: "https://www.univ-artois.fr/formations/la-formation-continue/luniversite-sans-le-bac-le-daeu" },
    { label: "Guide du stagiaire (juillet 2026)", url: "https://www.univ-artois.fr/sites/default/files/2026-07/Guide_DAEU_juillet26_BD.pdf" },
    PROGRAMME,
  ],
  about: `**Le programme** suit, chapitre par chapitre, le livret « Programme » du DAEU de l'Université d'Artois (juillet 2026), complété par le Guide du stagiaire pour les règles d'obtention.

**Les cours** de l'application sont des synthèses rédigées pour cette application à partir de ce programme. Ils ne remplacent pas les cours de tes enseignants (déposés sur Moodle) : en cas de différence, c'est le cours de ton enseignant qui fait foi. Chaque chapitre renvoie, dans l'onglet « Sources », vers des cours gratuits publiés par des enseignants et des organismes publics (maths-et-tiques, Lycée d'Adultes de Paris, Labolycée, Université en ligne, vivelessvt, Planet-Vie, British Council, Projet Voltaire, académies).

**Les examens blancs** sont des sujets d'entraînement originaux, construits sur le format des épreuves. Les sujets réels proposés en lien viennent d'autres universités (Orléans, Strasbourg, Paris 1, Grenoble), du CNED et du baccalauréat, car l'Artois ne publie pas ses annales.

**Le tuteur** est une intelligence artificielle (Claude, d'Anthropic). Il peut se tromper : vérifie les points importants dans ton cours.`,
};
