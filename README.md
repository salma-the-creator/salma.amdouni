# Mon portfolio

Site en HTML, CSS et JavaScript. Rien à installer, rien à compiler.

## Lancer le site

1. Décompressez le zip.
2. Dans VS Code : **Fichier > Ouvrir le dossier**, puis choisissez `portfolio`.
3. Installez l'extension **Live Server** (VS Code la propose à l'ouverture).
4. Clic droit sur `index.html`, puis **Open with Live Server**.

La page se recharge à chaque enregistrement. Un double-clic sur `index.html` marche aussi.

## Modifier

| Je veux changer | Fichier |
| --- | --- |
| Textes, projets, liens, email | `js/content.js` |
| Couleurs, tailles, polices | `css/style.css` |
| Ordre des sections | `index.html` |
| Animations, fleur 3D, badge, jeu | `js/main.js` |

Dans `js/content.js`, gardez les guillemets et les virgules. Si la page devient vide, il en manque sûrement un : VS Code le souligne en rouge.

### Sans toucher au code

Sur votre ordinateur, un bouton **Modifier** apparaît en haut à droite. Changez les textes et les photos, puis cliquez sur **Enregistrer** :

- Chrome et Edge : choisissez `js/content.js` et acceptez de le remplacer.
- Firefox et Safari : le fichier se télécharge. Mettez-le dans `js` à la place de l'ancien.

Ce bouton n'apparaît pas sur le site en ligne.

### Mettre une photo

Copiez-la dans `images`, puis dans `js/content.js` écrivez son chemin : `"photo": "images/moi.jpg"`.

### Cacher une note « Sample »

Dans `js/content.js`, tout en bas, sous `samples`, mettez `false`.

### Couleurs

Les trois couleurs principales sont au début de `css/style.css` : `--bg` (fond), `--ink` (texte) et `--band` (bandes noires). Dans `light-dark(a, b)`, `a` sert au mode clair et `b` au mode sombre.

## Mettre en ligne

Le dossier marche tel quel sur Netlify, Vercel ou GitHub Pages : aucune commande de build.

Les polices viennent de Google Fonts, il faut donc internet pour les voir.
