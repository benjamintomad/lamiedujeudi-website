# La mie du jeudi - Site Web Modulaire

Site web thématique OS rétro pour la boulangerie "La mie du jeudi".

## 📁 Structure des fichiers

```
/
├── index-new.html          # Version publique du site
├── editor.html            # Version avec éditeur de personnalisation (à créer)
├── os-website-customizable.html  # Ancien fichier monolithique (à remplacer)
│
├── css/                   # Fichiers CSS modulaires
│   ├── variables.css      # Variables CSS avec hiérarchie z-index
│   ├── base.css           # Styles de base
│   ├── desktop.css        # Styles du bureau et icônes
│   ├── windows.css        # Styles des fenêtres
│   ├── taskbar.css        # Styles de la barre des tâches
│   ├── noise.css          # Effet de bruit
│   └── editor.css         # Panneau de personnalisation
│
├── js/                    # Fichiers JavaScript modulaires
│   ├── config.js          # Configuration et constantes (Z-INDEX)
│   ├── noise.js           # Gestionnaire du noise (class NoiseManager)
│   ├── windows.js         # Gestion des fenêtres (à compléter)
│   ├── desktop.js         # Gestion du bureau (à compléter)
│   ├── taskbar.js         # Gestion de la barre des tâches (à compléter)
│   ├── settings.js        # Sauvegarde/chargement (à compléter)
│   ├── editor.js          # Panneau de personnalisation (class Editor)
│   └── export.js          # Système d'export (class Exporter)
│
├── assets/                # Ressources
│   └── (images, polices, etc.)
│
└── README.md             # Ce fichier
```

## 🎯 Système de Z-Index

Le nouveau système utilise une hiérarchie claire définie dans `js/config.js` et `css/variables.css` :

```javascript
const Z_INDEX = {
    DESKTOP: 0,              // Bureau de base
    DESKTOP_ICONS: 10,       // Icônes du bureau
    NOISE_UNDER: 5,          // Noise sous les icônes
    WINDOWS_BASE: 100,       // Fenêtres (base)
    WINDOW_ACTIVE: 200,      // Fenêtre active
    TASKBAR: 1000,           // Barre des tâches
    START_MENU: 1100,        // Menu démarrer
    NOISE_OVER: 10000,       // Noise au-dessus de tout
    EDITOR_BUTTON: 99999,    // Bouton d'ouverture de l'éditeur
    EDITOR_PANEL: 100000     // Panneau de personnalisation
};
```

### Positionnement du Noise

Le noise peut être positionné à deux niveaux :
- **"under"** (z-index: 5) → Au-dessus du fond, sous les icônes
- **"over"** (z-index: 10000) → Au-dessus de TOUT (fenêtres, taskbar, etc.)

## 🛠️ Classes JavaScript

### NoiseManager (`js/noise.js`)

Gère l'effet de grain/bruit sur l'interface.

```javascript
// Utilisation
noiseManager.init();
noiseManager.updateSetting('enabled', true);
noiseManager.setPosition('over'); // ou 'under'
```

**Méthodes principales :**
- `init()` - Initialise le canvas et les événements
- `generate()` - Génère le noise selon les paramètres
- `setPosition(position)` - Change le z-index ('under' ou 'over')
- `updateSetting(key, value)` - Met à jour un paramètre
- `saveSettings()` / `loadSettings()` - Sauvegarde/charge depuis localStorage

**Types de noise disponibles :**
- `white` - Bruit blanc
- `colored` - Bruit coloré
- `monochrome` - Bruit d'une couleur spécifique
- `grain` - Grain de film

### Editor (`js/editor.js`)

Gère le panneau de personnalisation.

```javascript
// Utilisation
editor.init();
editor.open();
editor.close();
```

**Méthodes principales :**
- `init()` - Initialise tous les contrôles
- `saveSettings()` - Sauvegarde dans localStorage
- `loadSettings()` - Charge depuis localStorage
- `captureSnapshot()` - Crée un fichier JSON téléchargeable
- `exportToServer()` - Exporte vers structure serveur

### Exporter (`js/export.js`)

Gère l'export vers une structure prête pour le serveur.

```javascript
// Utilisation
await exporter.exportToServer();
```

**Fonctionnalités :**
- Rassemble tous les paramètres actuels
- Génère une structure de fichiers complète
- Crée un fichier texte avec tous les fichiers et leur contenu
- Inclut les images de fond et polices personnalisées

## 🚀 Déploiement

### Pour le développement (avec éditeur)

Utilisez `editor.html` qui inclut le panneau de personnalisation.

### Pour la production

1. Personnalisez votre site avec l'éditeur
2. Cliquez sur "Exporter vers serveur"
3. Un fichier `lamiedujeudi-export.txt` sera téléchargé
4. Le fichier contient tous les fichiers à créer sur votre serveur
5. Créez la structure de dossiers et copiez le contenu de chaque fichier

**Structure finale sur le serveur :**
```
/votre-site/
├── index.html
├── css/
│   ├── variables.css
│   ├── custom-variables.css  (généré avec vos paramètres)
│   ├── base.css
│   ├── desktop.css
│   ├── windows.css
│   ├── taskbar.css
│   └── noise.css
├── js/
│   ├── config.js
│   ├── noise.js
│   ├── windows.js
│   ├── desktop.js
│   ├── taskbar.js
│   └── settings.js  (généré avec vos paramètres)
└── assets/
    ├── background.jpg  (si vous avez uploadé une image)
    └── custom-font.*   (si vous avez uploadé une police)
```

## 📝 Variables CSS Personnalisables

Toutes les variables sont définies dans `css/variables.css` et peuvent être modifiées via l'éditeur :

### Couleurs
- `--desktop-bg` - Couleur du bureau
- `--window-bg` - Couleur des fenêtres
- `--window-content-bg` - Couleur du contenu des fenêtres
- `--title-bar-active` - Couleur de la barre de titre
- `--taskbar-bg` - Couleur de la barre des tâches
- `--button-bg` - Couleur des boutons
- etc.

### Icônes
- `--icon-border-width` - Épaisseur de bordure
- `--icon-border-color` - Couleur de bordure
- `--icon-text-color` - Couleur du texte

### Barre des tâches
- `--taskbar-border-width` - Épaisseur de bordure
- `--taskbar-border-color` - Couleur de bordure
- `--taskbar-button-border-width` - Épaisseur bordure des boutons
- `--taskbar-button-border-color` - Couleur bordure des boutons

## 🔧 Développement

### Ajouter un nouveau contrôle dans l'éditeur

1. Ajoutez le HTML du contrôle dans `editor.html`
2. Ajoutez une variable CSS dans `css/variables.css`
3. Ajoutez la logique dans `js/editor.js`
4. Sauvegardez dans localStorage

### Exemple :

```javascript
// Dans editor.js
const myControl = document.getElementById('my-control');
myControl.addEventListener('input', (e) => {
    document.documentElement.style.setProperty('--my-variable', e.target.value);
    this.saveToLocalStorage();
});
```

## 📋 TODO

- [ ] Créer le fichier `editor.html` complet avec tous les contrôles
- [ ] Compléter `js/windows.js` pour la gestion des fenêtres
- [ ] Compléter `js/desktop.js` pour la gestion du bureau
- [ ] Compléter `js/taskbar.js` pour la barre des tâches
- [ ] Améliorer l'export pour créer un vrai fichier ZIP
- [ ] Ajouter des presets de thèmes
- [ ] Ajouter un système de palette de couleurs

## 🐛 Problèmes résolus

✅ Système de z-index complètement revu avec hiérarchie claire
✅ Noise peut être positionné au-dessus ou en-dessous
✅ Code modulaire avec fichiers séparés
✅ Système d'export vers structure serveur

## 📄 License

Ce projet est sous licence MIT.
