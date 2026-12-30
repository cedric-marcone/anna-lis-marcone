# Site d’Anna Lis Marcone

Site statique Astro. `npm run dev` pour travailler, `npm run build` pour générer `dist/`.

## Remplacer les contenus

| Quoi | Où |
|---|---|
| Une sculpture | un fichier par pièce dans `src/content/sculptures/` (le nom du fichier devient l’adresse) |
| Une collection | `src/content/collections/` |
| Une exposition | `src/content/expositions/` (dates au format `2027-03-12`) |
| Le texte « À propos » et le portrait | `src/content/pages/a-propos.md` |
| Les réglages (compte Instagram, formulaire, indexation) | `src/site.ts` |

Les photos vont dans `src/assets/`. Format conseillé pour les sculptures : vertical 4:5, 1600 px de large au moins.
Si la photo est sur fond blanc, mettre `fondBlanc: true` ; sinon retirer la ligne.

Tout ce qui se trouve dans `src/assets/provisoire/` est une image de synthèse à remplacer, tout comme les textes entre crochets.

## Avant la mise en ligne

1. Remplacer les contenus provisoires.
2. Renseigner `formulaire` dans `src/site.ts` (adresse d’un service qui reçoit les messages).
3. Copier `.env.example` en `.env` et y mettre le jeton Instagram. `npm run instagram` vérifie le jeton et le prolonge de 60 jours : à lancer au moins une fois tous les deux mois, sinon il faut en créer un nouveau.
4. Relancer un build régulièrement pour rafraîchir les posts Instagram.
5. Passer `brouillon` à `false` dans `src/site.ts` pour autoriser l’indexation.

## Expositions

Un fichier par exposition dans `src/content/expositions/`, avec `debut` et `fin` au format `2027-03-12`.

- Le lendemain de la date de `fin`, l’exposition passe d’elle-même de « À venir » à « Passées », à la prochaine génération du site.
- Pour raconter une exposition passée, ajouter des `photos:` et un texte sous les `---` : sa page est créée automatiquement. Modèle : `exposition-2.md`.
- La première photo ouvre la page. Une photo horizontale prend toute la largeur, les verticales vont par deux. `legende` est facultative.
- Sans photo ni texte, l’exposition reste une simple ligne dans la liste.

## Prix et pièces vendues

Dans le fichier de la sculpture :

- `prix: 1200` affiche « 1 200 € » (en euros, sans espace ni symbole). Sans cette ligne, aucun prix n’apparaît.
- `vendue: true` affiche « Vendue » à la place du prix. Le prix peut rester dans le fichier : il n’est plus montré.

## Français et anglais

Le français est à la racine du site, l’anglais sous `/en/`. Chaque fichier de contenu porte les deux langues :

- le français dans les champs habituels et sous les `---` ;
- l’anglais dans le bloc `en:` (`nom`, `terre`, `texte`, etc.) et dans `altEn` pour chaque photo.

Un champ sans traduction s’affiche en français. Pour un texte de plusieurs paragraphes, écrire `texte: |` puis laisser une ligne vide entre les paragraphes.
Les textes de l’interface (menus, boutons, formulaire) sont dans `src/lib/langues.ts`.

## Photos

- Les photos restent en couleur : le site est en noir et blanc, les pièces apportent la couleur.
- Convertir les fichiers HEIC de l’iPhone en JPEG avant de les placer dans `src/assets/`.
- Une collection peut avoir une `imageVerticale`, utilisée sur téléphone quand l’image principale y est trop coupée.
- La collection `iris-maris.md` est réelle ; sa sculpture, `exemple.md`, attend encore son nom et ses détails.

## Publication

Le site est hébergé par GitHub Pages sur https://anna-lis-marcone.fr. Chaque `git push` sur `main`, ou modification faite depuis GitHub, le reconstruit et le publie (`.github/workflows/publier.yml`), de même qu'une tâche chaque nuit. GitHub suspend cette tâche après 60 jours sans activité sur le dépôt : un e-mail prévient, et un bouton la relance dans l'onglet Actions.

Le jeton Instagram se range dans Settings > Secrets and variables > Actions, sous le nom `INSTAGRAM_TOKEN`.
