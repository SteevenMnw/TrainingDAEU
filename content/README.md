# Contenus pédagogiques

Les contenus suivent le livret « Programme » du DAEU de l'Université d'Artois (juillet 2026) :
https://www.univ-artois.fr/sites/default/files/2026-07/programme_DAEU_juillet_2026_BD.pdf

- `index.js` : liste des matières, informations sur l'examen, annales réelles.
- `chapters/<nom>.js` : `export default [ ...chapitres ]`.
- `exams/<matiere>.js` : `export default [ ...examens blancs ]`.
- Vérification : `npm run check` (structure) et `node scripts/check-links.mjs` (liens).

## Règles d'écriture

- Tout texte long est du Markdown. Les formules sont en LaTeX : `$...$` dans une phrase, `$$...$$` centrée (KaTeX).
- **Toute chaîne contenant une barre oblique inverse s'écrit avec `String.raw` et des accents graves** :
  `lesson: String.raw` + "`...`". Dans ces chaînes, pas d'accent grave ni de `${`.
- Un signe dollar ne sert qu'aux formules. Les nombres décimaux s'écrivent à la française dans le texte (`2,5`) et avec `{,}` dans les formules (`$2{,}5$`).
- Les sources sont des pages réelles, vérifiées. Ne jamais inventer d'URL.

## Chapitre

```js
{
  id: "second-degre",            // minuscules, chiffres, tirets ; unique dans la matière
  part: "Niveau 2",              // titre du groupe affiché dans la liste
  title: "Équations du second degré",
  summary: "Une phrase : ce que le chapitre apprend à faire.",
  minutes: 30,                   // temps de lecture et d'étude du cours
  objectives: ["…", "…"],        // 3 à 5 savoir-faire
  lesson: String.raw`…`,         // le cours : titres ## et ###, exemples résolus, tableaux
  keyPoints: ["…"],              // 4 à 6 points à retenir
  pitfalls: ["…"],               // 2 à 4 erreurs fréquentes
  sources: [{ label: "Second degré (cours)", site: "maths-et-tiques.fr", url: "https://…" }],
  quiz: [
    { q: "Énoncé", choices: ["A", "B", "C", "D"], answer: 2, explain: "Pourquoi." },   // answer = indice (0 = premier)
    { type: "input", q: "Énoncé", answer: 3.5, tolerance: 0.01, unit: "m", explain: "…" }, // réponse numérique
    { type: "input", q: "Énoncé", answer: "went", accept: ["has gone"], explain: "…" },   // réponse texte courte
  ],
  flashcards: [{ q: "Recto", a: "Verso" }],
  exercises: [{ title: "Titre court", statement: String.raw`…`, solution: String.raw`…` }],
}
```

## Examen blanc

```js
{
  id: "maths-blanc-1",
  subject: "maths",              // id de la matière
  title: "Mathématiques · sujet blanc n° 1",
  subtitle: "Second degré, dérivation, étude de fonction, probabilités",
  duration: 180,                 // minutes
  calculator: "Autorisée",
  intro: "Consignes générales du sujet.",
  basedOn: "Ce que le sujet imite (format, source).",
  sections: [{ title: "Exercice 1 · Second degré", points: 5, rows: 8, statement: String.raw`…`, solution: String.raw`…` }],
}
```
