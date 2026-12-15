# Joyeux Anniversaire — Dr Mbath Eyock Sara Frida

Expérience web d’anniversaire en React (Vite) avec une direction artistique **Romantic Luxury**.

## Personnalisation

Tout le contenu modifiable est centralisé dans `src/config.js` :
- nom, date, textes, signature ;
- messages aléatoires du bouton « Encore ! » ;
- photos de la galerie (`GALLERY.items`) ;
- lettre de l’enveloppe (`LETTER.body`) ;
- musique (`MUSIC.src`).

### Photos
1. Ajoute tes images dans `public/photos/` (ex. `public/photos/souvenir-1.jpg`).
2. Dans `src/config.js`, renseigne `src: "/photos/souvenir-1.jpg"` et la légende.

### Musique
1. Ajoute un fichier audio dans `public/` (ex. `public/musique.mp3`).
2. Dans `src/config.js`, mets `MUSIC.src = "/musique.mp3"`.

## Lancer en local

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Déploiement sur Render (Static Site)

1. Pousse ce dossier sur un dépôt GitHub.
2. Sur [Render](https://render.com), crée un nouveau **Static Site**.
3. Règle les paramètres :
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Déploie.
