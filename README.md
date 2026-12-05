# Les Sept Cristaux

Site statique de 8 pages au thème solaire et stellaire.

| Page | Fichier |
|---|---|
| 1. Accueil — les 7 cristaux | `index.html` |
| 2. Prière et Invocation | `priere.html` |
| 3. Maîtrise Énergétique | `maitrise-energetique.html` |
| 4. Bestiaire et Entités | `bestiaire.html` |
| 5. Cartographie | `cartographie.html` |
| 6. Malédiction et Affliction | `malediction.html` |
| 7. Divination Runique | `divination-runique.html` |
| 8. Magie et Technique de Scellage | `scellage.html` |

## Publier sur GitHub Pages

1. Créez un dépôt sur GitHub et envoyez-y tous les fichiers (à la racine du dépôt).
2. Dans le dépôt : **Settings → Pages**.
3. Sous *Source*, choisissez **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Après une minute, le site est en ligne à `https://VOTRE-NOM.github.io/NOM-DU-DEPOT/`.

## Personnaliser

- **Textes** : modifiez directement le contenu des fichiers `.html` (chaque section est dans une balise `<section class="card">`).
- **Couleurs des cristaux** : dans chaque page, l'attribut `style="--accent:…"` de `<body>` ; sur l'accueil, `--c:…` sur chaque cristal.
- **Style et fond étoilé** : intégrés dans chaque page (balises `<style>` et `<script>`). Il n'y a aucun dossier à envoyer, seulement les 8 fichiers `.html`.
