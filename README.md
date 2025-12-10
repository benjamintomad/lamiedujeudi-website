# La mie du jeudi - Site Web

Site web style Windows 95 pour la boulangerie artisanale "La mie du jeudi" à Couvin.

🌐 **Site en ligne** : [Voir le site](https://VOTRE-USERNAME.github.io/lamiedujeudi/)

## Caractéristiques

- ✨ Interface style Windows 95
- 🍞 Fenêtres draggables avec animations
- 🎨 Personnalisation complète des couleurs
- 📱 Responsive (adapté mobile)
- 🖼️ Effet de bruit vintage
- ⚡ Performance optimisée

## Structure du projet

```
/
├── index.html              # Page principale
├── css/
│   ├── base.css           # Styles de base
│   ├── desktop.css        # Bureau et icônes
│   ├── windows.css        # Fenêtres et animations
│   ├── taskbar.css        # Barre des tâches
│   └── custom.css         # Variables personnalisées
├── js/
│   └── site.js            # Logique du site (fenêtres, menu, etc.)
├── assets/
│   ├── noise.png          # Texture de bruit (14 MB)
│   └── background.jpg     # Image de fond (8.8 MB)
├── DEPLOY.md              # Guide de déploiement
└── README.md              # Ce fichier
```

## Développement local

```bash
# Serveur Python simple
python3 -m http.server 8000

# Ou avec Node.js
npx serve .
```

Puis ouvrez [http://localhost:8000](http://localhost:8000)

## Déploiement

Consultez [DEPLOY.md](DEPLOY.md) pour les instructions complètes de déploiement sur GitHub Pages.

## Modification du contenu

### Texte des fenêtres

Éditez directement le HTML dans `index.html` :

```html
<div class="window-content">
    <h1>Votre titre</h1>
    <p>Votre contenu...</p>
</div>
```

### Couleurs et styles

Modifiez les variables CSS dans `css/custom.css` :

```css
:root {
    --desktop-bg: #fffafa;
    --window-bg: #c0c0c0;
    --title-bar-active: #f35959;
    /* ... */
}
```

## Licence

Généré avec l'éditeur La mie du jeudi.
