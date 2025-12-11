/* ===================================
   SYSTÈME D'EXPORT VERS SERVEUR
   =================================== */

class Exporter {
    constructor() {
        this.settings = null;
    }

    /**
     * Exporte directement vers le dossier export/ pour GitHub Pages
     * Détecte les images existantes pour éviter les re-exports
     */
    async exportToGit() {
        try {
            console.log('🚀 Démarrage de l\'export vers Git...');

            // Récupérer tous les paramètres actuels
            this.settings = this.gatherAllSettings();

            // Générer la structure de fichiers
            const files = await this.generateSeparateFiles(true); // true = mode git

            // Télécharger tous les fichiers
            await this.downloadFilesAsZip(files, 'lamiedujeudi-export.zip');

            console.log('✅ Export terminé ! Extrayez le ZIP dans le dossier "export/"');
            console.log('📝 Ensuite, exécutez les commandes Git pour publier sur GitHub Pages');

            alert('Export réussi !\n\n' +
                  '1. Extrayez lamiedujeudi-export.zip dans le dossier "export/"\n' +
                  '2. Consultez le fichier DEPLOY.md pour les instructions de déploiement GitHub Pages');

            return true;
        } catch (error) {
            console.error('❌ Erreur lors de l\'export:', error);
            alert('Erreur lors de l\'export. Consultez la console pour plus de détails.');
            return false;
        }
    }

    /**
     * Export ZIP (ancienne méthode, toujours disponible)
     */
    async exportToServer() {
        try {
            // Récupérer tous les paramètres actuels
            this.settings = this.gatherAllSettings();

            // Générer la structure de fichiers avec le noise pré-généré
            const files = await this.generateSeparateFiles(false);

            // Créer un ZIP
            const zipBlob = await this.createZipFile(files);

            // Télécharger le ZIP
            const url = URL.createObjectURL(zipBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'lamiedujeudi-site.zip';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            console.log('✅ Export réussi : lamiedujeudi-site.zip téléchargé');
            return true;
        } catch (error) {
            console.error('❌ Erreur lors de l\'export:', error);
            alert('Erreur lors de l\'export. Consultez la console pour plus de détails.');
            return false;
        }
    }

    /**
     * Télécharge les fichiers comme ZIP
     */
    async downloadFilesAsZip(files, filename) {
        const zipBlob = await this.createZipFile(files);
        const url = URL.createObjectURL(zipBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    /**
     * Génère la structure de fichiers séparés (HTML, CSS, JS, assets)
     * @param {boolean} gitMode - Si true, ajoute des fichiers Git (.gitignore, DEPLOY.md)
     */
    async generateSeparateFiles(gitMode = false) {
        const files = {};

        // 1. Générer le fichier HTML principal avec le contenu réel des fenêtres
        files['index.html'] = this.generateSeparateIndexHTML();

        // 2. Générer le CSS custom avec les variables et l'image de fond
        files['css/custom.css'] = await this.generateCustomCSS();

        // 3. Copier les fichiers CSS de base
        files['css/base.css'] = await this.readCSSFile('css/base.css');
        files['css/desktop.css'] = await this.readCSSFile('css/desktop.css');
        files['css/windows.css'] = await this.readCSSFile('css/windows.css');
        files['css/taskbar.css'] = await this.readCSSFile('css/taskbar.css');
        files['css/responsive.css'] = await this.readCSSFile('css/responsive.css');

        // 4. Générer le fichier JS avec le code nécessaire
        files['js/site.js'] = this.generateSiteJS();

        // 5. Ajouter l'image de noise pré-générée (seulement si elle n'existe pas déjà en mode git)
        const shouldExportNoise = gitMode ? await this.shouldExportImage('assets/noise.png') : true;
        if (shouldExportNoise) {
            console.log('🖼️ Génération du noise (2000x2000px)...');
            const noiseImage = await this.generateNoiseImage(2000, 2000);
            if (noiseImage) {
                files['assets/noise.png'] = noiseImage;
            }
        } else {
            console.log('✓ Noise déjà existant, skip export');
        }

        // 6. Ajouter l'image de fond si présente (seulement si elle n'existe pas déjà en mode git)
        if (this.settings.backgroundImage) {
            const shouldExportBg = gitMode ? await this.shouldExportImage('assets/background.png') : true;
            if (shouldExportBg) {
                console.log('🖼️ Export de l\'image de fond...');
                files['assets/background.png'] = this.settings.backgroundImage;
            } else {
                console.log('✓ Image de fond déjà existante, skip export');
            }
        }

        // 7. Fichiers spécifiques au mode Git
        if (gitMode) {
            files['.gitignore'] = this.generateGitignore();
            files['DEPLOY.md'] = this.generateDeployGuide();
            files['README.md'] = this.generateGitReadme();
        }

        return files;
    }

    /**
     * Vérifie si une image doit être exportée (détection d'existence dans export/)
     */
    async shouldExportImage(_path) {
        // En mode navigateur, on ne peut pas vérifier l'existence de fichiers
        // On exporte toujours, mais on informe l'utilisateur qu'il peut garder les anciennes images
        // Cette méthode est un placeholder pour une future amélioration
        return true;
    }

    /**
     * Génère le fichier .gitignore
     */
    generateGitignore() {
        return `# Fichiers éditeur
.DS_Store
Thumbs.db
*.log

# Fichiers temporaires
*.tmp
*.bak
*~

# Node modules (si vous ajoutez un build process)
node_modules/

# Fichiers IDE
.vscode/
.idea/
`;
    }

    /**
     * Génère le guide de déploiement GitHub Pages
     */
    generateDeployGuide() {
        return `# Guide de déploiement GitHub Pages

## Méthode 1 : Branche gh-pages (Recommandée)

### Première fois

\`\`\`bash
# 1. Créer le dépôt sur GitHub (si pas déjà fait)
# Allez sur github.com et créez un nouveau repository

# 2. Dans le dossier export/, initialisez Git
cd export/
git init
git add .
git commit -m "Initial commit - La mie du jeudi website"

# 3. Créez la branche gh-pages
git branch -M gh-pages

# 4. Connectez au dépôt distant
git remote add origin https://github.com/VOTRE-USERNAME/lamiedujeudi.git

# 5. Poussez vers GitHub
git push -u origin gh-pages
\`\`\`

### Activez GitHub Pages

1. Allez dans **Settings** > **Pages** sur votre dépôt GitHub
2. Sélectionnez la branche **gh-pages**
3. Cliquez sur **Save**
4. Votre site sera disponible à : \`https://VOTRE-USERNAME.github.io/lamiedujeudi/\`

### Mises à jour ultérieures

Après chaque export :

\`\`\`bash
cd export/

# Si les images n'ont pas changé, supprimez-les du ZIP avant d'extraire
# pour éviter de ré-uploader 22MB à chaque fois

git add .
git commit -m "Update content - $(date +%Y-%m-%d)"
git push
\`\`\`

## Méthode 2 : Branche main avec dossier docs/

Si vous préférez garder tout dans main :

\`\`\`bash
# 1. Créez un dossier docs/ à la racine de votre projet
mkdir docs
cd docs/

# 2. Extrayez le contenu du ZIP ici
# ... extraction ...

# 3. Committez
git add .
git commit -m "Add website to docs/"
git push
\`\`\`

Puis dans GitHub Settings > Pages, sélectionnez **main branch** / **docs folder**.

## Optimisation pour les grandes images

### Utiliser Git LFS (Large File Storage)

Si vos images sont volumineuses (>5 MB), utilisez Git LFS :

\`\`\`bash
# Installez Git LFS
git lfs install

# Trackez les images
git lfs track "*.png"
git lfs track "*.jpg"

# Ajoutez .gitattributes
git add .gitattributes

# Committez normalement
git add .
git commit -m "Add LFS support for images"
git push
\`\`\`

### Ne pas ré-exporter les images

Lors des exports suivants :

1. **NE PAS extraire** les fichiers du dossier \`assets/\` si les images n'ont pas changé
2. Extraire uniquement \`index.html\`, \`css/\` et \`js/\`
3. Committer uniquement les changements de contenu

Cela évite de re-uploader 22 MB à chaque modification de texte.

## Dépannage

### Le site ne s'affiche pas

- Vérifiez que GitHub Pages est activé dans Settings > Pages
- Attendez 2-3 minutes après le push
- Vérifiez les chemins dans le CSS (doivent être relatifs)

### Images manquantes

- Vérifiez que le dossier \`assets/\` est bien présent
- Vérifiez les chemins dans \`css/custom.css\`

### Erreur 404

- Assurez-vous que \`index.html\` est à la racine du dossier déployé
- Vérifiez le nom de la branche dans Settings > Pages
`;
    }

    /**
     * Génère le README pour le mode Git
     */
    generateGitReadme() {
        return `# La mie du jeudi - Site Web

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

\`\`\`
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
\`\`\`

## Développement local

\`\`\`bash
# Serveur Python simple
python3 -m http.server 8000

# Ou avec Node.js
npx serve .
\`\`\`

Puis ouvrez [http://localhost:8000](http://localhost:8000)

## Déploiement

Consultez [DEPLOY.md](DEPLOY.md) pour les instructions complètes de déploiement sur GitHub Pages.

## Modification du contenu

### Texte des fenêtres

Éditez directement le HTML dans \`index.html\` :

\`\`\`html
<div class="window-content">
    <h1>Votre titre</h1>
    <p>Votre contenu...</p>
</div>
\`\`\`

### Couleurs et styles

Modifiez les variables CSS dans \`css/custom.css\` :

\`\`\`css
:root {
    --desktop-bg: #fffafa;
    --window-bg: #c0c0c0;
    --title-bar-active: #f35959;
    /* ... */
}
\`\`\`

## Licence

Généré avec l'éditeur La mie du jeudi.
`;
    }

    /**
     * Rassemble tous les paramètres depuis localStorage et l'état actuel
     */
    /**
     * Collecte le contenu HTML réel de toutes les fenêtres depuis le DOM
     */
    collectWindowsContent() {
        const windows = {};

        // Sélectionner toutes les fenêtres dans le DOM
        document.querySelectorAll('.window').forEach(win => {
            const windowId = win.id;
            if (!windowId) return;

            // Extraire les informations de la fenêtre
            const titleElement = win.querySelector('.title-bar-title');
            const contentElement = win.querySelector('.window-content');

            windows[windowId] = {
                id: windowId,
                title: titleElement ? titleElement.innerHTML : '',
                content: contentElement ? contentElement.innerHTML : '',
                // Conserver aussi les styles inline (position, taille)
                style: {
                    top: win.style.top || '100px',
                    left: win.style.left || '200px',
                    width: win.style.width || '500px',
                    height: win.style.height || '300px'
                }
            };
        });

        return windows;
    }

    gatherAllSettings() {
        const settings = {
            cssVariables: {},
            // Récupérer depuis la variable globale en priorité, sinon depuis localStorage
            backgroundImage: window.currentBackgroundImage || localStorage.getItem('desktop-bg-image'),
            backgroundSize: localStorage.getItem('desktop-bg-size'),
            backgroundPosition: localStorage.getItem('desktop-bg-position'),
            backgroundRepeat: localStorage.getItem('desktop-bg-repeat'),
            noise: JSON.parse(localStorage.getItem('noise-settings') || '{}'),
            noisePosition: localStorage.getItem('noise-z-index'),
            // Positions et layout des icônes
            iconPositions: JSON.parse(localStorage.getItem('icon-positions') || '{}'),
            iconLayout: localStorage.getItem('icon-layout') || 'free',
            iconSpacing: parseInt(localStorage.getItem('icon-spacing') || '10'),
            customFont: {
                data: localStorage.getItem('custom-font-data'),
                format: localStorage.getItem('custom-font-format'),
                name: localStorage.getItem('custom-font-name')
            },
            googleFont: {
                url: localStorage.getItem('google-font-url'),
                name: localStorage.getItem('google-font-name')
            },
            // Collecter le contenu réel des fenêtres depuis le DOM
            windows: this.collectWindowsContent()
        };

        // Collecter TOUTES les variables CSS depuis :root de manière dynamique
        const rootStyles = getComputedStyle(document.documentElement);

        // Récupérer toutes les propriétés CSS custom depuis les stylesheets
        const allProperties = Array.from(document.styleSheets)
            .reduce((props, sheet) => {
                try {
                    return props.concat(Array.from(sheet.cssRules || []));
                } catch(e) {
                    // Ignorer les erreurs CORS pour les feuilles de style externes
                    return props;
                }
            }, [])
            .filter(rule => rule.selectorText === ':root')
            .reduce((props, rule) => {
                return props.concat(Array.from(rule.style));
            }, [])
            .filter(prop => prop.startsWith('--'));

        // Ajouter chaque variable CSS trouvée
        allProperties.forEach(varName => {
            const value = rootStyles.getPropertyValue(varName).trim();
            if (value) {
                settings.cssVariables[varName] = value;
            }
        });

        return settings;
    }

    /**
     * Génère la structure de fichiers complète
     */
    generateFileStructure() {
        const files = {};

        // 1. Générer le fichier CSS de variables personnalisées
        files['css/custom-variables.css'] = this.generateCustomVariablesCSS();

        // 2. Générer le fichier HTML principal
        files['index.html'] = this.generateIndexHTML();

        // 3. Copier les fichiers CSS de base
        files['css/variables.css'] = this.readLocalFile('css/variables.css');
        files['css/base.css'] = this.readLocalFile('css/base.css');
        files['css/desktop.css'] = this.readLocalFile('css/desktop.css');
        files['css/windows.css'] = this.readLocalFile('css/windows.css');
        files['css/taskbar.css'] = this.readLocalFile('css/taskbar.css');
        files['css/noise.css'] = this.readLocalFile('css/noise.css');

        // 4. Copier les fichiers JS nécessaires (sans l'éditeur)
        files['js/config.js'] = this.readLocalFile('js/config.js');
        files['js/noise.js'] = this.readLocalFile('js/noise.js');
        files['js/windows.js'] = this.readLocalFile('js/windows.js');
        files['js/desktop.js'] = this.readLocalFile('js/desktop.js');
        files['js/taskbar.js'] = this.readLocalFile('js/taskbar.js');
        files['js/settings.js'] = this.generateSettingsJS();

        // 5. Générer le README
        files['README.md'] = this.generateREADME();

        // 6. Si il y a une image de fond, l'inclure
        if (this.settings.backgroundImage) {
            files['assets/background.png'] = this.settings.backgroundImage;
        }

        // 7. Si il y a une police personnalisée, l'inclure
        if (this.settings.customFont.data) {
            const ext = this.getFileExtension(this.settings.customFont.format);
            files[`assets/${this.settings.customFont.name}.${ext}`] = this.settings.customFont.data;
        }

        return files;
    }

    /**
     * Génère le fichier CSS avec les variables personnalisées
     */
    generateCustomVariablesCSS() {
        let css = '/* Variables personnalisées générées par l\'éditeur */\n:root {\n';

        // Variables CSS
        for (const [key, value] of Object.entries(this.settings.cssVariables)) {
            css += `    ${key}: ${value};\n`;
        }

        // Position du noise
        if (this.settings.noisePosition) {
            css += `    --noise-z-index: ${this.settings.noisePosition};\n`;
        }

        css += '}\n\n';

        // Styles pour l'image de fond
        if (this.settings.backgroundImage) {
            css += `#desktop {\n`;
            css += `    background-image: url('../assets/background.png');\n`;
            if (this.settings.backgroundSize) {
                css += `    background-size: ${this.settings.backgroundSize};\n`;
            }
            if (this.settings.backgroundPosition) {
                css += `    background-position: ${this.settings.backgroundPosition};\n`;
            }
            if (this.settings.backgroundRepeat) {
                css += `    background-repeat: ${this.settings.backgroundRepeat};\n`;
            }
            css += `}\n\n`;
        }

        // Police personnalisée
        if (this.settings.customFont.data && this.settings.customFont.name) {
            const ext = this.getFileExtension(this.settings.customFont.format);
            css += `@font-face {\n`;
            css += `    font-family: '${this.settings.customFont.name}';\n`;
            css += `    src: url('../assets/${this.settings.customFont.name}.${ext}') format('${this.settings.customFont.format}');\n`;
            css += `    font-weight: normal;\n`;
            css += `    font-style: normal;\n`;
            css += `}\n`;
        }

        return css;
    }

    /**
     * Génère le fichier HTML principal
     */
    generateIndexHTML() {
        return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>La mie du jeudi - boulangerie artisanale</title>

    <!-- Styles de base -->
    <link rel="stylesheet" href="css/variables.css">
    <link rel="stylesheet" href="css/base.css">
    <link rel="stylesheet" href="css/desktop.css">
    <link rel="stylesheet" href="css/windows.css">
    <link rel="stylesheet" href="css/taskbar.css">
    <link rel="stylesheet" href="css/noise.css">
    <link rel="stylesheet" href="css/custom-variables.css">
    ${this.settings.googleFont.url ? `\n    <link rel="stylesheet" href="${this.settings.googleFont.url}">` : ''}
</head>
<body>
    <!-- Bureau -->
    <div id="desktop"></div>

    <!-- Calque de bruit -->
    <canvas id="noise-layer"></canvas>

    <!-- Fenêtres (à personnaliser selon vos besoins) -->
    <div id="windows-container"></div>

    <!-- Barre des tâches -->
    <div id="taskbar">
        <button id="start-button">🍞 Démarrer</button>
        <div id="taskbar-items"></div>
        <div id="clock"></div>
    </div>

    <!-- Menu Démarrer -->
    <div id="start-menu">
        <div id="start-menu-header">La mie du jeudi</div>
        <div id="start-menu-items"></div>
    </div>

    <!-- Scripts -->
    <script src="js/config.js"></script>
    <script src="js/noise.js"></script>
    <script src="js/windows.js"></script>
    <script src="js/desktop.js"></script>
    <script src="js/taskbar.js"></script>
    <script src="js/settings.js"></script>
</body>
</html>`;
    }

    /**
     * Génère le fichier settings.js avec les paramètres embarqués
     */
    generateSettingsJS() {
        return `/* Paramètres sauvegardés */
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser les composants
    if (typeof noiseManager !== 'undefined') {
        noiseManager.init();

        // Appliquer les paramètres de noise sauvegardés
        const noiseSettings = ${JSON.stringify(this.settings.noise, null, 4)};
        if (noiseSettings && Object.keys(noiseSettings).length > 0) {
            Object.entries(noiseSettings).forEach(([key, value]) => {
                noiseManager.updateSetting(key, value);
            });
        }
    }

    // Initialiser les autres composants
    // TODO: À compléter selon vos besoins
});
`;
    }

    /**
     * Génère le fichier README
     */
    generateREADME() {
        return `# La mie du jeudi - Site Web

Site web généré automatiquement par l'éditeur.

## Structure des fichiers

\`\`\`
/
├── index.html              # Page principale
├── css/
│   ├── variables.css       # Variables CSS de base
│   ├── custom-variables.css # Variables personnalisées
│   ├── base.css           # Styles de base
│   ├── desktop.css        # Styles du bureau
│   ├── windows.css        # Styles des fenêtres
│   ├── taskbar.css        # Styles de la barre des tâches
│   └── noise.css          # Styles de l'effet de bruit
├── js/
│   ├── config.js          # Configuration
│   ├── noise.js           # Gestion du bruit
│   ├── windows.js         # Gestion des fenêtres
│   ├── desktop.js         # Gestion du bureau
│   ├── taskbar.js         # Gestion de la barre des tâches
│   └── settings.js        # Paramètres sauvegardés
└── assets/
    └── (images, polices personnalisées)
\`\`\`

## Déploiement

1. Uploadez tous les fichiers sur votre serveur
2. Assurez-vous que la structure des dossiers est respectée
3. Pointez votre domaine vers le fichier \`index.html\`

## Modification

Pour modifier le contenu :
- Éditez \`index.html\` pour changer la structure
- Modifiez \`css/custom-variables.css\` pour les couleurs et styles
- Ajoutez vos propres images dans \`assets/\`

## Support

Pour toute question, consultez la documentation de l'éditeur.
`;
    }

    /**
     * Lit un fichier local (simulation)
     */
    async readLocalFile(path) {
        try {
            const response = await fetch(path);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.text();
        } catch (error) {
            console.error(`Erreur lors de la lecture de ${path}:`, error);
            return `/* Erreur: impossible de lire ${path} */`;
        }
    }

    /**
     * Charge tous les fichiers CSS nécessaires
     */
    async readAllCSSFiles() {
        const cssFiles = [
            'css/variables.css',
            'css/base.css',
            'css/desktop.css',
            'css/windows.css',
            'css/taskbar.css',
            'css/noise.css'
        ];

        const contents = {};
        for (const file of cssFiles) {
            contents[file] = await this.readLocalFile(file);
        }
        return contents;
    }

    /**
     * Génère le CSS inline avec toutes les personnalisations
     */
    async generateInlineCSS(cssFiles, lowResImage = null, noiseImage = null) {
        let inlineCSS = '';

        // 1. Ajouter tous les CSS de base
        for (const [file, content] of Object.entries(cssFiles)) {
            inlineCSS += `/* ========== ${file} ========== */\n`;
            inlineCSS += content + '\n\n';
        }

        // 2. Ajouter les variables personnalisées
        inlineCSS += '/* ========== Variables personnalisées ========== */\n';
        inlineCSS += ':root {\n';

        for (const [key, value] of Object.entries(this.settings.cssVariables)) {
            inlineCSS += `    ${key}: ${value};\n`;
        }

        if (this.settings.noisePosition) {
            inlineCSS += `    --noise-z-index: ${this.settings.noisePosition};\n`;
        }

        inlineCSS += '}\n\n';

        // 3. Styles pour l'image de fond (low-res d'abord pour progressive loading)
        if (this.settings.backgroundImage) {
            inlineCSS += '/* ========== Image de fond (progressive loading) ========== */\n';
            inlineCSS += `#desktop {\n`;
            // Utiliser l'image low-res si disponible, sinon l'image complète
            const imageToUse = lowResImage || this.settings.backgroundImage;
            inlineCSS += `    background-image: url('${imageToUse}');\n`;
            if (this.settings.backgroundSize) {
                inlineCSS += `    background-size: ${this.settings.backgroundSize};\n`;
            }
            if (this.settings.backgroundPosition) {
                inlineCSS += `    background-position: ${this.settings.backgroundPosition};\n`;
            }
            if (this.settings.backgroundRepeat) {
                inlineCSS += `    background-repeat: ${this.settings.backgroundRepeat};\n`;
            }
            inlineCSS += '}\n\n';
        }

        // 4. Styles pour le noise layer (SANS l'image, chargée en async par JS)
        if (this.settings.noise && this.settings.noise.enabled) {
            const opacity = (this.settings.noise.opacity || 30) / 100;
            const blur = this.settings.noise.blur || 0;
            const position = this.settings.noise.position || 'under';
            const zIndex = position === 'over' ? 'var(--z-noise-over)' : 'var(--z-noise-under)';

            inlineCSS += '/* ========== Noise layer (image chargée en async) ========== */\n';
            inlineCSS += `#noise-layer {\n`;
            inlineCSS += `    display: block !important; /* Override du display: none de noise.css */\n`;
            inlineCSS += `    position: fixed;\n`;
            inlineCSS += `    top: 0;\n`;
            inlineCSS += `    left: 0;\n`;
            inlineCSS += `    width: 100%;\n`;
            inlineCSS += `    height: 100%;\n`;
            inlineCSS += `    pointer-events: none;\n`;
            inlineCSS += `    z-index: ${zIndex};\n`;
            inlineCSS += `    opacity: ${opacity};\n`;
            if (blur > 0) {
                inlineCSS += `    filter: blur(${blur}px);\n`;
            }
            inlineCSS += `    /* background-image sera définie par JavaScript en async */\n`;
            inlineCSS += '}\n\n';
        }

        // 5. Police personnalisée
        if (this.settings.customFont && this.settings.customFont.data && this.settings.customFont.name) {
            inlineCSS += '/* ========== Police personnalisée ========== */\n';
            inlineCSS += `@font-face {\n`;
            inlineCSS += `    font-family: '${this.settings.customFont.name}';\n`;
            inlineCSS += `    src: url('${this.settings.customFont.data}') format('${this.settings.customFont.format}');\n`;
            inlineCSS += `    font-weight: normal;\n`;
            inlineCSS += `    font-style: normal;\n`;
            inlineCSS += '}\n';
        }

        return inlineCSS;
    }

    /**
     * Génère le JavaScript inline avec mini système de fenêtres (SANS NoiseManager)
     * @param {boolean} skipNoise - Si true, ne charge pas NoiseManager (pour export avec noise pré-généré)
     * @param {string} noiseImage - Data URL de l'image de noise pré-générée (pour lazy loading)
     */
    async generateInlineJS(skipNoise = false, noiseImage = null) {
        // 1. Charger NoiseManager seulement si nécessaire (pas pour l'export)
        const noiseJS = skipNoise ? '' : await this.readLocalFile('js/noise.js');

        // 2. Constantes de configuration
        const configJS = `
// ========== CONFIGURATION ==========
const CONFIG = {
    taskbarHeight: 40,
    titleBarHeight: 30,
    windowMinWidth: 300,
    windowMinHeight: 200,
    defaultWindowWidth: 600,
    defaultWindowHeight: 400
};

const Z_INDEX = {
    DESKTOP: 0,
    DESKTOP_ICONS: 10,
    WINDOWS: 100,
    WINDOW_ACTIVE: 200,
    TASKBAR: 1000,
    START_MENU: 1100,
    NOISE_UNDER: 5,
    NOISE_OVER: 10000
};

const APP_STATE = {
    highestZIndex: 100,
    isDragging: false,
    isResizing: false,
    currentWindow: null,
    openWindows: new Set()
};
`;

        // 3. Mini système de gestion des fenêtres (inspiré de index-new.html)
        const miniWindowsJS = `
// ========== SYSTÈME DE GESTION DES FENÊTRES ==========
function openWindow(windowId) {
    const win = document.getElementById(windowId);
    if (!win) return;

    // Afficher la fenêtre et lancer l'animation d'ouverture
    win.style.display = 'flex';

    // Positionner et dimensionner la fenêtre intelligemment
    repositionWindow(win);

    win.classList.add('opening');

    // Retirer la classe d'animation après qu'elle soit terminée
    setTimeout(() => {
        win.classList.remove('opening');
    }, 150);

    focusWindow(win);
    updateTaskbar();
}

function repositionWindow(win) {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const taskbarHeight = CONFIG.taskbarHeight || 40;

    // Récupérer les dimensions actuelles ou par défaut
    let width = parseInt(win.style.width) || CONFIG.defaultWindowWidth || 600;
    let height = parseInt(win.style.height) || CONFIG.defaultWindowHeight || 400;

    // Limiter la largeur à 90% de la largeur du viewport
    const maxWidth = viewportWidth * 0.9;
    if (width > maxWidth) {
        width = maxWidth;
    }

    // Limiter la hauteur à la hauteur disponible (viewport - taskbar)
    const maxHeight = viewportHeight - taskbarHeight - 50; // 50px de marge
    if (height > maxHeight) {
        height = maxHeight;
    }

    // Positionner la fenêtre de manière centrée horizontalement et légèrement en haut
    const left = Math.max(20, (viewportWidth - width) / 2);
    const top = Math.max(20, Math.min(100, (viewportHeight - height - taskbarHeight) / 4));

    // Appliquer les dimensions et positions
    win.style.width = width + 'px';
    win.style.height = height + 'px';
    win.style.left = left + 'px';
    win.style.top = top + 'px';
}

function closeWindow(win) {
    // Lancer l'animation de fermeture
    win.classList.add('closing');

    // Cacher la fenêtre après l'animation
    setTimeout(() => {
        win.style.display = 'none';
        win.classList.remove('closing');
        updateTaskbar();
    }, 150);
}

function focusWindow(win) {
    document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));
    win.classList.add('active');
    APP_STATE.highestZIndex += 10;
    win.style.zIndex = APP_STATE.highestZIndex;
}

function updateTaskbar() {
    const taskbarItems = document.getElementById('taskbar-items');
    taskbarItems.innerHTML = '';

    document.querySelectorAll('.window').forEach(win => {
        if (win.style.display !== 'none') {
            const title = win.querySelector('.title-bar-title').textContent;
            const button = document.createElement('button');
            button.className = 'taskbar-item';
            button.textContent = title;
            if (win.classList.contains('active')) {
                button.classList.add('active');
            }
            button.addEventListener('click', () => focusWindow(win));
            taskbarItems.appendChild(button);
        }
    });
}

function updateClock() {
    const clock = document.getElementById('clock');
    const now = new Date();
    clock.textContent = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

function setupWindowControls(win) {
    const closeBtn = win.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeWindow(win));
    }
    win.addEventListener('mousedown', () => focusWindow(win));
}

function makeWindowDraggable(win) {
    const titleBar = win.querySelector('.title-bar');
    if (!titleBar) return;

    let isDragging = false;
    let offsetX, offsetY;

    titleBar.addEventListener('mousedown', (e) => {
        if (e.target.classList.contains('title-bar-button')) return;
        isDragging = true;
        offsetX = e.clientX - win.offsetLeft;
        offsetY = e.clientY - win.offsetTop;
        focusWindow(win);
    });

    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            win.style.left = (e.clientX - offsetX) + 'px';
            win.style.top = (e.clientY - offsetY) + 'px';
        }
    });

    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
}

function makeWindowResizable(win) {
    const handle = win.querySelector('.resize-handle');
    if (!handle) return;

    let isResizing = false;
    let startX, startY, startWidth, startHeight;

    handle.addEventListener('mousedown', (e) => {
        isResizing = true;
        startX = e.clientX;
        startY = e.clientY;
        startWidth = parseInt(win.style.width);
        startHeight = parseInt(win.style.height);
        e.stopPropagation();
    });

    document.addEventListener('mousemove', (e) => {
        if (isResizing) {
            const newWidth = startWidth + (e.clientX - startX);
            const newHeight = startHeight + (e.clientY - startY);
            win.style.width = Math.max(CONFIG.windowMinWidth, newWidth) + 'px';
            win.style.height = Math.max(CONFIG.windowMinHeight, newHeight) + 'px';
        }
    });

    document.addEventListener('mouseup', () => {
        isResizing = false;
    });
}
`;

        // 4. Code d'initialisation avec stratégie de chargement par étapes
        const initJS = `
// ========== INITIALISATION ==========
document.addEventListener('DOMContentLoaded', function() {
    // ✅ ÉTAPE 1 : Site fonctionnel IMMÉDIATEMENT (sans attendre les images)

    // Appliquer les positions d'icônes sauvegardées
    const iconPositions = ${JSON.stringify(this.settings.iconPositions)};
    Object.entries(iconPositions).forEach(([windowId, pos]) => {
        const icon = document.querySelector('.desktop-icon[data-window="' + windowId + '"]');
        if (icon && pos.left && pos.top) {
            icon.style.left = pos.left;
            icon.style.top = pos.top;
        }
    });

    // Initialiser l'horloge
    updateClock();
    setInterval(updateClock, 1000);

    // Gestion des icônes du bureau
    document.querySelectorAll('.desktop-icon').forEach(icon => {
        icon.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const windowId = this.dataset.window + '-window';
            openWindow(windowId);
        });
    });

    // Gestion du menu démarrer
    const startButton = document.getElementById('start-button');
    const startMenu = document.getElementById('start-menu');

    function toggleStartMenu() {
        if (startMenu.classList.contains('open')) {
            closeStartMenu();
        } else {
            openStartMenu();
        }
    }

    function openStartMenu() {
        startMenu.classList.remove('closing');
        startMenu.classList.add('open');
    }

    function closeStartMenu() {
        if (!startMenu.classList.contains('open')) return;

        startMenu.classList.add('closing');

        setTimeout(function() {
            startMenu.classList.remove('open', 'closing');
        }, 150);
    }

    if (startButton && startMenu) {
        startButton.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleStartMenu();
        });

        document.querySelectorAll('.start-menu-item').forEach(item => {
            item.addEventListener('click', function() {
                const windowId = this.dataset.window + '-window';
                openWindow(windowId);
                closeStartMenu();
            });
        });

        document.addEventListener('click', function(e) {
            if (!startButton.contains(e.target) && !startMenu.contains(e.target)) {
                closeStartMenu();
            }
        });
    }

    // Initialiser les fenêtres
    document.querySelectorAll('.window').forEach(win => {
        makeWindowDraggable(win);
        makeWindowResizable(win);
        setupWindowControls(win);
    });

    // ✅ ÉTAPE 2 : Charger l'image de fond (APRÈS que le site soit fonctionnel)
    ${this.settings.backgroundImage ? `
    setTimeout(function() {
        const bgImage = new Image();
        bgImage.onload = function() {
            const desktop = document.getElementById('desktop');
            if (desktop) {
                desktop.style.backgroundImage = 'url(' + this.src + ')';
                console.log('✅ Image de fond chargée');
            }
        };
        bgImage.onerror = function() {
            console.warn('⚠️ Erreur lors du chargement de l\\'image de fond');
        };
        bgImage.src = '${this.settings.backgroundImage}';
    }, 100);
    ` : ''}

    // ✅ ÉTAPE 3 : Charger le noise (EN DERNIER, après l'image de fond)
    ${noiseImage ? `
    setTimeout(function() {
        const noiseImg = new Image();
        noiseImg.onload = function() {
            const noiseLayer = document.getElementById('noise-layer');
            if (noiseLayer) {
                noiseLayer.style.backgroundImage = 'url(' + this.src + ')';
                noiseLayer.style.backgroundRepeat = 'repeat';
                noiseLayer.style.backgroundSize = '2000px 2000px';
                console.log('✅ Noise chargé');
            }
        };
        noiseImg.onerror = function() {
            console.warn('⚠️ Erreur lors du chargement du noise');
        };
        noiseImg.src = '${noiseImage}';
    }, 500);
    ` : ''}
});
`;

        // Assembler tout le JavaScript
        return configJS + '\n' + noiseJS + '\n' + miniWindowsJS + '\n' + initJS;
    }

    /**
     * Génère une image de noise pré-calculée pour l'export
     * @param {number} width - Largeur de l'image (default: 2000px)
     * @param {number} height - Hauteur de l'image (default: 2000px)
     * @returns {Promise<string>} - Data URL de l'image de noise
     */
    async generateNoiseImage(width = 2000, height = 2000) {
        return new Promise((resolve) => {
            if (!this.settings.noise || !this.settings.noise.enabled) {
                resolve(null);
                return;
            }

            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');

            const noiseSettings = this.settings.noise;
            const size = noiseSettings.size || 1;
            const density = (noiseSettings.density || 50) / 100;

            // Générer le noise selon le type
            switch (noiseSettings.type) {
                case 'white':
                    this.generateWhiteNoise(ctx, width, height, size, density);
                    break;
                case 'colored':
                    this.generateColoredNoise(ctx, width, height, size, density);
                    break;
                case 'monochrome':
                    this.generateMonochromeNoise(ctx, width, height, size, density, noiseSettings.color || '#000000');
                    break;
                case 'grain':
                    this.generateGrainNoise(ctx, width, height, size, density);
                    break;
                default:
                    this.generateWhiteNoise(ctx, width, height, size, density);
            }

            // Convertir en data URL
            const noiseDataUrl = canvas.toDataURL('image/png');
            resolve(noiseDataUrl);
        });
    }

    // Méthodes de génération de noise (copiées depuis NoiseManager)
    generateWhiteNoise(ctx, width, height, size, density) {
        for (let x = 0; x < width; x += size) {
            for (let y = 0; y < height; y += size) {
                if (Math.random() < density) {
                    const brightness = Math.floor(Math.random() * 256);
                    ctx.fillStyle = `rgb(${brightness}, ${brightness}, ${brightness})`;
                    ctx.fillRect(x, y, size, size);
                }
            }
        }
    }

    generateColoredNoise(ctx, width, height, size, density) {
        for (let x = 0; x < width; x += size) {
            for (let y = 0; y < height; y += size) {
                if (Math.random() < density) {
                    const r = Math.floor(Math.random() * 256);
                    const g = Math.floor(Math.random() * 256);
                    const b = Math.floor(Math.random() * 256);
                    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
                    ctx.fillRect(x, y, size, size);
                }
            }
        }
    }

    generateMonochromeNoise(ctx, width, height, size, density, color) {
        const r = parseInt(color.slice(1, 3), 16);
        const g = parseInt(color.slice(3, 5), 16);
        const b = parseInt(color.slice(5, 7), 16);

        for (let x = 0; x < width; x += size) {
            for (let y = 0; y < height; y += size) {
                if (Math.random() < density) {
                    const alpha = Math.random();
                    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
                    ctx.fillRect(x, y, size, size);
                }
            }
        }
    }

    generateGrainNoise(ctx, width, height, size, density) {
        for (let x = 0; x < width; x += size) {
            for (let y = 0; y < height; y += size) {
                if (Math.random() < density) {
                    const base = 128;
                    const variation = 50;
                    const gray = base + Math.floor((Math.random() - 0.5) * variation);
                    const alpha = 0.3 + Math.random() * 0.4;
                    ctx.fillStyle = `rgba(${gray}, ${gray}, ${gray}, ${alpha})`;
                    ctx.fillRect(x, y, size, size);
                }
            }
        }
    }

    /**
     * Génère une version basse résolution d'une image pour le progressive loading
     * @param {string} imageDataUrl - Data URL de l'image originale
     * @param {number} maxWidth - Largeur maximale de l'image low-res (default: 100px)
     * @returns {Promise<string>} - Data URL de l'image compressée
     */
    async generateLowResImage(imageDataUrl, maxWidth = 100) {
        return new Promise((resolve, reject) => {
            if (!imageDataUrl) {
                resolve(null);
                return;
            }

            const img = new Image();
            img.onload = function() {
                // Calculer les nouvelles dimensions
                const aspectRatio = img.height / img.width;
                const newWidth = maxWidth;
                const newHeight = Math.round(newWidth * aspectRatio);

                // Créer un canvas pour redimensionner
                const canvas = document.createElement('canvas');
                canvas.width = newWidth;
                canvas.height = newHeight;
                const ctx = canvas.getContext('2d');

                // Dessiner l'image redimensionnée
                ctx.drawImage(img, 0, 0, newWidth, newHeight);

                // Convertir en data URL avec forte compression JPEG
                const lowResDataUrl = canvas.toDataURL('image/jpeg', 0.5);
                resolve(lowResDataUrl);
            };
            img.onerror = function() {
                console.error('Erreur lors du chargement de l\'image pour compression');
                resolve(null);
            };
            img.src = imageDataUrl;
        });
    }

    /**
     * Génère le HTML des fenêtres à partir du contenu collecté
     */
    generateWindowsHTML() {
        if (!this.settings.windows || Object.keys(this.settings.windows).length === 0) {
            return '<!-- Aucune fenêtre à générer -->';
        }

        let windowsHTML = '';

        Object.values(this.settings.windows).forEach(win => {
            windowsHTML += `
    <!-- Fenêtre ${win.id} -->
    <div id="${win.id}" class="window" style="display: none; top: ${win.style.top}; left: ${win.style.left}; width: ${win.style.width}; height: ${win.style.height};">
        <div class="title-bar">
            <div class="title-bar-title">${win.title}</div>
            <div class="title-bar-controls">
                <button class="title-bar-button close-btn">×</button>
            </div>
        </div>
        <div class="window-content">
${win.content}
        </div>
        <div class="resize-handle"></div>
    </div>
`;
        });

        return windowsHTML;
    }

    /**
     * Génère le HTML autonome complet avec CSS et JS inline
     */
    async generateStandaloneHTML() {
        // 1. Charger tous les fichiers CSS
        const cssFiles = await this.readAllCSSFiles();

        // 2. PAS de génération d'image low-res automatique
        // L'utilisateur fournira sa propre image low-res
        const lowResImage = null;

        // 3. Générer l'image de noise pré-calculée (2000x2000px) - sera chargée en async
        const noiseImage = await this.generateNoiseImage(2000, 2000);

        // 4. Générer le CSS inline SANS images (pour chargement ultra-rapide)
        const inlineCSS = await this.generateInlineCSS(cssFiles, null, null);

        // 5. Générer le JavaScript inline avec lazy loading (SANS NoiseManager)
        const inlineJS = await this.generateInlineJS(true, noiseImage);

        // 4. Lien Google Fonts si utilisé
        const googleFontsLink = this.settings.googleFont?.url
            ? `    <link rel="stylesheet" href="${this.settings.googleFont.url}">`
            : '';

        // 5. Structure HTML complète
        const htmlStructure = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>La mie du jeudi</title>
${googleFontsLink}
    <style>
${inlineCSS}
    </style>
</head>
<body>
    <!-- Calque de bruit (div avec background-image au lieu de canvas) -->
    <div id="noise-layer"></div>

    <!-- Bureau -->
    <div id="desktop">
        <!-- Icônes du bureau -->
        <div class="desktop-icon" style="top: 20px; left: 20px;" data-window="about">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Ctext x='24' y='30' text-anchor='middle' font-size='32'%3E🍞%3C/text%3E%3C/svg%3E" alt="À propos">
            <span>À propos</span>
        </div>

        <div class="desktop-icon" style="top: 120px; left: 20px;" data-window="products">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Ctext x='24' y='30' text-anchor='middle' font-size='32'%3E🥖%3C/text%3E%3C/svg%3E" alt="Produits">
            <span>Produits</span>
        </div>

        <div class="desktop-icon" style="top: 220px; left: 20px;" data-window="contact">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Ctext x='24' y='30' text-anchor='middle' font-size='32'%3E📧%3C/text%3E%3C/svg%3E" alt="Contact">
            <span>Contact</span>
        </div>
    </div>
${this.generateWindowsHTML()}
    <!-- Barre des tâches -->
    <div id="taskbar">
        <button id="start-button">MENU</button>
        <div id="taskbar-items"></div>
        <div id="clock"></div>
    </div>

    <!-- Menu Démarrer -->
    <div id="start-menu">
        <div id="start-menu-header">La mie du jeudi</div>
        <div id="start-menu-items">
            <div class="start-menu-item" data-window="about">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ctext y='20' font-size='20'%3E🍞%3C/text%3E%3C/svg%3E" alt="">
                <span>À propos</span>
            </div>
            <div class="start-menu-item" data-window="products">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ctext y='20' font-size='20'%3E🥖%3C/text%3E%3C/svg%3E" alt="">
                <span>Produits</span>
            </div>
            <div class="start-menu-item" data-window="contact">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ctext y='20' font-size='20'%3E📧%3C/text%3E%3C/svg%3E" alt="">
                <span>Contact</span>
            </div>
        </div>
    </div>

    <script>
${inlineJS}
    </script>
</body>
</html>`;

        return htmlStructure;
    }

    /**
     * Lit un fichier CSS depuis le serveur
     */
    async readCSSFile(path) {
        try {
            const response = await fetch(path);
            return await response.text();
        } catch (error) {
            console.error(`Erreur lors de la lecture de ${path}:`, error);
            return `/* Erreur lors de la lecture de ${path} */`;
        }
    }

    /**
     * Génère le CSS custom avec variables et styles personnalisés
     */
    async generateCustomCSS() {
        let css = '/* ========== Variables personnalisées ========== */\n:root {\n';

        // Variables CSS
        for (const [key, value] of Object.entries(this.settings.cssVariables)) {
            css += `    ${key}: ${value};\n`;
        }

        css += '}\n\n';

        // Styles pour l'image de fond
        if (this.settings.backgroundImage) {
            css += '/* ========== Image de fond ========== */\n';
            css += `#desktop {\n`;
            css += `    background-image: url('../assets/background.png');\n`;
            if (this.settings.backgroundSize) {
                css += `    background-size: ${this.settings.backgroundSize};\n`;
            }
            if (this.settings.backgroundPosition) {
                css += `    background-position: ${this.settings.backgroundPosition};\n`;
            }
            if (this.settings.backgroundRepeat) {
                css += `    background-repeat: ${this.settings.backgroundRepeat};\n`;
            }
            css += `}\n\n`;
        }

        // Styles pour le noise
        if (this.settings.noise && this.settings.noise.enabled) {
            const opacity = (this.settings.noise.opacity || 30) / 100;
            const blur = this.settings.noise.blur || 0;
            const position = this.settings.noise.position || 'under';
            const zIndex = position === 'over' ? '10000' : '1';

            css += '/* ========== Noise layer ========== */\n';
            css += `#noise-layer {\n`;
            css += `    position: fixed;\n`;
            css += `    top: 0;\n`;
            css += `    left: 0;\n`;
            css += `    width: 100%;\n`;
            css += `    height: 100%;\n`;
            css += `    pointer-events: none;\n`;
            css += `    z-index: ${zIndex};\n`;
            css += `    opacity: ${opacity};\n`;
            css += `    background-image: url('../assets/noise.png');\n`;
            css += `    background-repeat: repeat;\n`;
            css += `    background-size: 2000px 2000px;\n`;
            if (blur > 0) {
                css += `    filter: blur(${blur}px);\n`;
            }
            css += `}\n\n`;
        }

        return css;
    }

    /**
     * Génère le HTML principal avec fichiers séparés
     */
    generateSeparateIndexHTML() {
        const googleFontsLink = this.settings.googleFont?.url
            ? `    <link rel="stylesheet" href="${this.settings.googleFont.url}">`
            : '';

        const iconsHTML = this.generateIconsHTML();
        const windowsHTML = this.generateWindowsHTML();
        const menuItemsHTML = this.generateMenuItemsHTML();

        return `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>La mie du jeudi</title>
${googleFontsLink}
    <link rel="stylesheet" href="css/base.css">
    <link rel="stylesheet" href="css/desktop.css">
    <link rel="stylesheet" href="css/windows.css">
    <link rel="stylesheet" href="css/taskbar.css">
    <link rel="stylesheet" href="css/responsive.css">
    <link rel="stylesheet" href="css/custom.css">
</head>
<body>
    <!-- Calque de bruit -->
    <div id="noise-layer"></div>

    <!-- Bureau -->
    <div id="desktop">
        <!-- Icônes du bureau -->
${iconsHTML}
    </div>
${windowsHTML}
    <!-- Barre des tâches -->
    <div id="taskbar">
        <button id="start-button">MENU</button>
        <div id="taskbar-items"></div>
        <div id="clock"></div>
    </div>

    <!-- Menu Démarrer -->
    <div id="start-menu">
        <div id="start-menu-header">La mie du jeudi</div>
        <div id="start-menu-items">
${menuItemsHTML}
        </div>
    </div>

    <script src="js/site.js"></script>
</body>
</html>`;
    }

    /**
     * Génère le HTML des icônes du bureau
     */
    generateIconsHTML() {
        if (!this.settings.windows || Object.keys(this.settings.windows).length === 0) {
            return '        <!-- Aucune icône -->';
        }

        let iconsHTML = '';
        const iconPositions = this.settings.iconPositions || {};

        Object.values(this.settings.windows).forEach((win, index) => {
            const windowId = win.id;
            const iconId = windowId.replace('-window', '');
            const position = iconPositions[iconId] || { top: 20 + (index * 100), left: 20 };

            // Extraire l'emoji du titre
            const emojiMatch = win.title.match(/[\p{Emoji}]/u);
            const emoji = emojiMatch ? emojiMatch[0] : '📄';
            const title = win.title.replace(/[\p{Emoji}]/gu, '').trim() || iconId;

            // S'assurer que les positions sont des nombres
            const top = typeof position.top === 'number' ? position.top : parseInt(position.top) || 20;
            const left = typeof position.left === 'number' ? position.left : parseInt(position.left) || 20;

            iconsHTML += `        <div class="desktop-icon" style="top: ${top}px; left: ${left}px;" data-window="${windowId}">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Ctext x='24' y='30' text-anchor='middle' font-size='32'%3E${emoji}%3C/text%3E%3C/svg%3E" alt="${title}">
            <span>${title}</span>
        </div>
`;
        });

        return iconsHTML;
    }

    /**
     * Génère le HTML des items du menu démarrer
     */
    generateMenuItemsHTML() {
        if (!this.settings.windows || Object.keys(this.settings.windows).length === 0) {
            return '            <!-- Aucun item -->';
        }

        let menuHTML = '';

        Object.values(this.settings.windows).forEach(win => {
            const windowId = win.id;

            // Extraire l'emoji du titre
            const emojiMatch = win.title.match(/[\p{Emoji}]/u);
            const emoji = emojiMatch ? emojiMatch[0] : '📄';
            const title = win.title.replace(/[\p{Emoji}]/gu, '').trim() || windowId;

            menuHTML += `            <div class="start-menu-item" data-window="${windowId}">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Ctext y='20' font-size='20'%3E${emoji}%3C/text%3E%3C/svg%3E" alt="">
                <span>${title}</span>
            </div>
`;
        });

        return menuHTML;
    }

    /**
     * Génère le JavaScript du site
     */
    generateSiteJS() {
        return `/* ========== Configuration ========== */
const CONFIG = {
    taskbarHeight: 40,
    defaultWindowWidth: 600,
    defaultWindowHeight: 400
};

/* ========== Gestion des fenêtres ========== */
let zIndexCounter = 100;

function openWindow(windowId) {
    const win = document.getElementById(windowId);
    if (!win) return;

    win.style.display = 'flex';
    repositionWindow(win);
    win.classList.add('opening');

    setTimeout(() => {
        win.classList.remove('opening');
    }, 150);

    focusWindow(win);
    updateTaskbar();
}

function closeWindow(windowId) {
    const win = document.getElementById(windowId);
    if (!win) return;

    win.classList.add('closing');

    setTimeout(() => {
        win.style.display = 'none';
        win.classList.remove('closing');
        updateTaskbar();
    }, 150);
}

function focusWindow(win) {
    document.querySelectorAll('.window').forEach(w => w.classList.remove('focused'));
    win.classList.add('focused');
    win.style.zIndex = ++zIndexCounter;
}

function repositionWindow(win) {
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const taskbarHeight = CONFIG.taskbarHeight || 40;

    let width = parseInt(win.style.width) || CONFIG.defaultWindowWidth || 600;
    let height = parseInt(win.style.height) || CONFIG.defaultWindowHeight || 400;

    const maxWidth = viewportWidth * 0.9;
    if (width > maxWidth) {
        width = maxWidth;
    }

    const maxHeight = viewportHeight - taskbarHeight - 50;
    if (height > maxHeight) {
        height = maxHeight;
    }

    const left = Math.max(20, (viewportWidth - width) / 2);
    const top = Math.max(20, Math.min(100, (viewportHeight - height - taskbarHeight) / 4));

    win.style.width = width + 'px';
    win.style.height = height + 'px';
    win.style.left = left + 'px';
    win.style.top = top + 'px';
}

/* ========== Drag & Drop des fenêtres ========== */
let isDragging = false;
let currentWindow = null;
let offsetX = 0;
let offsetY = 0;

function initDragAndDrop() {
    document.querySelectorAll('.window').forEach(win => {
        const titleBar = win.querySelector('.title-bar');
        if (!titleBar) return;

        titleBar.addEventListener('mousedown', function(e) {
            // Ne pas commencer le drag si on clique sur un bouton
            if (e.target.classList.contains('title-bar-button')) return;

            isDragging = true;
            currentWindow = win;

            const rect = win.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;

            focusWindow(win);
            e.preventDefault();
        });
    });

    document.addEventListener('mousemove', function(e) {
        if (!isDragging || !currentWindow) return;

        const x = e.clientX - offsetX;
        const y = e.clientY - offsetY;

        currentWindow.style.left = Math.max(0, x) + 'px';
        currentWindow.style.top = Math.max(0, y) + 'px';
    });

    document.addEventListener('mouseup', function() {
        isDragging = false;
        currentWindow = null;
    });
}

/* ========== Resize des fenêtres ========== */
function initWindowResize() {
    document.querySelectorAll('.window').forEach(win => {
        const handle = win.querySelector('.resize-handle');
        if (!handle) return;

        let isResizing = false;
        let startX, startY, startWidth, startHeight;

        handle.addEventListener('mousedown', function(e) {
            isResizing = true;
            startX = e.clientX;
            startY = e.clientY;
            startWidth = parseInt(win.style.width) || win.offsetWidth;
            startHeight = parseInt(win.style.height) || win.offsetHeight;
            e.stopPropagation();
            e.preventDefault();
        });

        document.addEventListener('mousemove', function(e) {
            if (!isResizing) return;
            const newWidth = startWidth + (e.clientX - startX);
            const newHeight = startHeight + (e.clientY - startY);
            win.style.width = Math.max(300, newWidth) + 'px';
            win.style.height = Math.max(200, newHeight) + 'px';
        });

        document.addEventListener('mouseup', function() {
            isResizing = false;
        });
    });
}

/* ========== Menu démarrer ========== */
const startButton = document.getElementById('start-button');
const startMenu = document.getElementById('start-menu');

function toggleStartMenu() {
    if (startMenu.classList.contains('open')) {
        closeStartMenu();
    } else {
        openStartMenu();
    }
}

function openStartMenu() {
    startMenu.classList.remove('closing');
    startMenu.classList.add('open');
}

function closeStartMenu() {
    if (!startMenu.classList.contains('open')) return;
    startMenu.classList.add('closing');
    setTimeout(function() {
        startMenu.classList.remove('open', 'closing');
    }, 150);
}

/* ========== Taskbar ========== */
function updateTaskbar() {
    const taskbarItems = document.getElementById('taskbar-items');
    taskbarItems.innerHTML = '';

    document.querySelectorAll('.window').forEach(win => {
        if (win.style.display !== 'none') {
            const title = win.querySelector('.title-bar-title').textContent;
            const item = document.createElement('div');
            item.className = 'taskbar-item';
            if (win.classList.contains('focused')) {
                item.classList.add('active');
            }
            item.textContent = title;
            item.addEventListener('click', () => {
                if (win.style.display === 'none') {
                    openWindow(win.id);
                } else {
                    focusWindow(win);
                }
            });
            taskbarItems.appendChild(item);
        }
    });
}

function updateClock() {
    const clock = document.getElementById('clock');
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    clock.textContent = hours + ':' + minutes;
}

/* ========== Initialisation ========== */
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser le drag & drop
    initDragAndDrop();

    // Initialiser le resize des fenêtres
    initWindowResize();

    // Bouton démarrer
    startButton.addEventListener('click', toggleStartMenu);

    // Items du menu démarrer
    document.querySelectorAll('.start-menu-item').forEach(item => {
        item.addEventListener('click', function() {
            const windowId = this.getAttribute('data-window');
            openWindow(windowId);
            closeStartMenu();
        });
    });

    // Icônes du bureau - double-clic ET simple clic
    document.querySelectorAll('.desktop-icon').forEach(icon => {
        icon.addEventListener('dblclick', function() {
            const windowId = this.getAttribute('data-window');
            openWindow(windowId);
        });
        icon.addEventListener('click', function() {
            const windowId = this.getAttribute('data-window');
            openWindow(windowId);
        });
    });

    // Boutons de fermeture des fenêtres
    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const win = this.closest('.window');
            closeWindow(win.id);
        });
    });

    // Focus sur les fenêtres au clic
    document.querySelectorAll('.window').forEach(win => {
        win.addEventListener('mousedown', function() {
            focusWindow(this);
        });
    });

    // Fermer le menu démarrer en cliquant ailleurs
    document.addEventListener('click', function(e) {
        if (!startButton.contains(e.target) && !startMenu.contains(e.target)) {
            closeStartMenu();
        }
    });

    // Horloge
    updateClock();
    setInterval(updateClock, 1000);

    // Chargement asynchrone de l'image de fond
    ${this.settings.backgroundImage ? `
    setTimeout(function() {
        const bgImage = new Image();
        bgImage.onload = function() {
            const desktop = document.getElementById('desktop');
            if (desktop) {
                desktop.style.backgroundImage = 'url(../assets/background.png)';
            }
        };
        bgImage.src = '../assets/background.png';
    }, 100);
    ` : ''}
});`;
    }

    /**
     * Crée un fichier ZIP contenant tous les fichiers
     */
    async createZipFile(files) {
        const zip = new JSZip();

        // Ajouter chaque fichier au ZIP
        for (const [path, content] of Object.entries(files)) {
            if (content.startsWith('data:image')) {
                // C'est une data URL, extraire les données binaires
                const base64Data = content.split(',')[1];
                zip.file(path, base64Data, { base64: true });
            } else {
                // C'est du texte
                zip.file(path, content);
            }
        }

        // Générer le ZIP
        const blob = await zip.generateAsync({ type: 'blob' });
        return blob;
    }

    /**
     * Obtient l'extension de fichier depuis le format
     */
    getFileExtension(format) {
        const extensions = {
            'woff': 'woff',
            'woff2': 'woff2',
            'truetype': 'ttf',
            'opentype': 'otf'
        };
        return extensions[format] || 'ttf';
    }
}

// Instance globale
const exporter = new Exporter();
