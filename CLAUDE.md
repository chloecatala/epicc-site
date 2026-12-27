# Site epicc communication

Site vitrine statique, en français : <https://epiccommunication.fr/>. Des composants TSX sont transformés en HTML par `tools/build-site.tsx`. React ne sert qu'au build, rien n'est hydraté dans le navigateur.

## Commandes

- `npm ci` : installer (version de Node dans `.nvmrc`)
- `npm run build` : générer le site dans `dist/site`
- `npm run dev` : build puis aperçu sur <http://localhost:3100>, sans rechargement automatique (relancer après chaque modification)
- `npm run format` : mettre en forme

## Structure

- `apps/web/app/content/` : textes et liens (offres, projets de l'accueil, contact, réseaux, mentions légales)
- `apps/web/app/components/vitrine/` : sections de l'accueil et styles. `vitrine.css` pour l'accueil, `client-project.css` et un fichier CSS par client pour les fiches projets
- `apps/web/app/routes/` : une page par fichier
- `apps/web/app/site.ts` : adresse, titre, description et couverture des fiches projets, liste des pages « en préparation »
- `apps/web/app/*.ts` : petits scripts du navigateur
- `apps/web/public/` : images, vidéos et polices sources. Le build convertit les images en WebP

Une nouvelle page se déclare dans `tools/build-site.tsx` : il n'y a pas de routage automatique.

La version téléphone s'applique sous 900 px. Les pages doivent rester lisibles sans JavaScript.

## Mise en ligne

Un push sur `main` publie le site sur GitHub Pages en 2 minutes environ (`.github/workflows/ci.yml`). Aucun test ne bloque la publication : vérifier que `npm run build` passe avant de pousser, puis regarder [Actions](https://github.com/chloecatala/epicc-site/actions) et le site en ligne.

## Façon de travailler

- Faire simple et vite, avec des réponses courtes, en français.
- Pas de batterie de tests : ne pas lancer `npm run check` ni ajouter de tests sauf demande. Publier et vérifier en ligne.
- Le dépôt est public : n'y mettre ni secret, ni réglage de domaine ou de messagerie, ni information personnelle.
