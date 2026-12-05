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

1. Créez un dépôt sur GitHub et envoyez-y tous les fichiers (à la racine du dépôt, sans sous-dossier).
2. Dans le dépôt : **Settings → Pages**.
3. Sous *Source*, choisissez **Deploy from a branch**, branche `main`, dossier `/ (root)`, puis **Save**.
4. Après une minute, le site est en ligne à `https://VOTRE-NOM.github.io/NOM-DU-DEPOT/`.

## Personnaliser

- **Textes** : modifiez directement le contenu des fichiers `.html` (chaque section est dans une balise `<section class="card">`).
- **Couleurs des cristaux** : dans chaque page, l'attribut `style="--accent:…"` de `<body>` ; sur l'accueil, `--c:…` sur chaque cristal.
- **Style et fond étoilé** : intégrés dans chaque page (balises `<style>` et `<script>`). Il n'y a aucun dossier à envoyer : tous les fichiers vont à la racine du dépôt.

## Cartographie : cartes liées

La page `cartographie.html` affiche des cartes avec des points d'intérêt cliquables (grotte, ruine, ville…). Cliquer sur un point ouvre directement sa carte. Sous la carte, la section **Les Régions** présente chaque région dans sa couleur avec la liste de ses points d'intérêt ; un clic sur un point de la liste ouvre aussi sa carte.

### Ajouter vos cartes (sans toucher au code)

1. Ouvrez `cartographie.html?edit` : le **mode éditeur** s'affiche (lien « ✎ Mode éditeur » en bas de la carte).
2. **Choisir une image sur l'ordinateur…** : importez l'image de la carte.
3. Si vos images ont déjà leurs icônes (Nortantis, Inkarnate…), cochez **« Icônes déjà dessinées sur l'image »** : les points deviennent de simples cercles lumineux posés sur vos icônes.
4. **Cliquez sur la carte** (sur l'icône du lieu) pour ajouter un point. Donnez-lui un nom, une **région** et une description.
5. **Mène vers la carte** : choisissez une carte existante, ou « + Créer une nouvelle carte… ». Cliquez ensuite sur « Ouvrir cette carte → » pour lui donner son image et ses propres points.
6. Glissez un point pour le déplacer.
7. Dans le cadre **Régions**, modifiez le nom, la couleur et la description de chaque région, ou ajoutez-en.
8. Quand c'est terminé : **⬇ Télécharger cartes.js**.

Votre travail est enregistré dans votre navigateur au fur et à mesure.

### Mettre en ligne

Envoyez à la **racine** du dépôt GitHub, à côté des pages :
- le fichier `cartes.js` téléchargé (il remplace l'ancien) ;
- toutes vos images de cartes, **avec exactement le même nom** que dans l'éditeur (la liste s'affiche dans le panneau « Publier »).

Les fichiers `carte-du-monde.svg`, `grotte-des-echos.svg` et `ruines-ashkar.svg` sont des exemples. Vous pouvez les supprimer quand vous avez vos propres cartes.
