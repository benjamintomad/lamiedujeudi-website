# Structure de l'export

L'export génère un fichier ZIP `lamiedujeudi-site.zip` avec la structure suivante :

```
lamiedujeudi-site/
├── index.html              # Page principale avec le contenu de vos fenêtres
├── css/
│   ├── base.css           # Styles de base
│   ├── desktop.css        # Styles du bureau
│   ├── windows.css        # Styles des fenêtres (avec animations)
│   ├── taskbar.css        # Styles de la barre des tâches
│   └── custom.css         # Vos variables CSS personnalisées + styles noise/background
├── js/
│   └── site.js            # JavaScript pour l'interactivité du site
└── assets/
    ├── noise.png          # Image de noise pré-générée (2000x2000px)
    └── background.jpg     # Votre image de fond (si configurée)
```

## Déploiement sur GitHub

1. Extrayez le contenu du ZIP
2. Initialisez un dépôt Git :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
3. Créez un dépôt sur GitHub
4. Poussez le code :
   ```bash
   git remote add origin https://github.com/VOTRE-USERNAME/VOTRE-REPO.git
   git branch -M main
   git push -u origin main
   ```
5. Activez GitHub Pages dans les paramètres du dépôt

## Avantages de cette structure

- ✅ **Fichiers séparés** : Plus facile à maintenir et à versionner
- ✅ **Taille optimisée** : Pas de limite GitHub (fichiers < 100 MB)
- ✅ **Performance** : Chargement progressif des assets
- ✅ **Mise en cache** : Le navigateur peut mettre en cache les fichiers CSS/JS
- ✅ **Contenu éditable** : Vous pouvez modifier directement le HTML exporté
