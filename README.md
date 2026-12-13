# Cap DAEU B

Application mobile de révision du **DAEU B** (option scientifique) de l'Université d'Artois : cours, fiches, quiz, cartes mémoire, exercices corrigés, examens blancs chronométrés, planning de révision et tuteur Claude.

C'est un site statique, sans serveur ni étape de build : il fonctionne tel quel sur GitHub Pages et s'installe sur l'écran d'accueil d'un iPhone.

## Mettre en ligne avec GitHub Pages

1. Sur GitHub : **Settings → Pages → Build and deployment**.
2. Source : **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
3. Après une minute, le site est disponible à l'adresse `https://<ton-compte>.github.io/TrainingDAEU/`.

## Installer sur iPhone

1. Ouvre l'adresse du site dans **Safari**.
2. Bouton **Partager** → **Sur l'écran d'accueil** → **Ajouter**.
3. L'application s'ouvre alors en plein écran, et les pages déjà consultées restent disponibles hors connexion.

Ta progression est enregistrée sur l'appareil. Réglages → « Exporter ma progression » permet de la sauvegarder ou de la transférer.

## Le tuteur Claude et la clé API

Le dépôt est public : **aucune clé ne doit y figurer, et aucune n'y figure**. La clé se saisit dans l'application, sur l'appareil :

1. Crée une clé sur [platform.claude.com](https://platform.claude.com/settings/keys), réservée à cette application, et fixe une limite de dépense mensuelle.
2. Dans l'application : **Réglages → Tuteur Claude**, colle la clé, « Enregistrer et tester ».

La clé est conservée uniquement dans le stockage local du navigateur de cet appareil. Elle n'est pas incluse dans l'export de la progression. L'application appelle l'API d'Anthropic directement depuis le navigateur. Si l'appareil est perdu ou en cas de doute, supprime la clé dans la console Anthropic : elle cesse aussitôt de fonctionner.

Sans clé, tout le reste de l'application fonctionne ; seuls le tuteur et la correction automatique des copies sont désactivés.

## D'où viennent les contenus

- Le programme suit le livret « Programme » du DAEU de l'Université d'Artois (juillet 2026).
- Les cours sont des synthèses rédigées pour l'application ; chaque chapitre renvoie vers des cours gratuits d'enseignants et d'organismes publics (onglet « Sources »).
- Les examens blancs sont des sujets d'entraînement originaux. L'Artois ne publie pas ses annales : les sujets réels proposés en lien viennent d'autres universités, du CNED et du baccalauréat.

Le format des données est décrit dans [content/README.md](content/README.md).

## Développement

```
npm install        # outils de vérification uniquement
npm start          # serveur local : http://localhost:5173
npm run check      # vérifie la structure des contenus et les formules
node scripts/check-links.mjs   # vérifie les liens externes
npm run vendor     # régénère vendor/ après une mise à jour des dépendances
```
