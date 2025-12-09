/* ===================================
   SYSTÈME D'EXPORT VERS SERVEUR
   =================================== */

class Exporter {
    constructor() {
        this.settings = null;
    }

    /**
     * Exporte tout le site vers un fichier HTML autonome
     * Génère un index.html avec tout le CSS et JS inline, prêt à l'emploi
     */
    async exportToServer() {
        try {
            // Récupérer tous les paramètres actuels
            this.settings = this.gatherAllSettings();

            // Générer le HTML autonome complet
            const htmlContent = await this.generateStandaloneHTML();

            // Télécharger le fichier index.html
            const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'index.html';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            console.log('✅ Export réussi : index.html téléchargé');
            return true;
        } catch (error) {
            console.error('❌ Erreur lors de l\'export:', error);
            alert('Erreur lors de l\'export. Consultez la console pour plus de détails.');
            return false;
        }
    }

    /**
     * Rassemble tous les paramètres depuis localStorage et l'état actuel
     */
    gatherAllSettings() {
        const settings = {
            cssVariables: {},
            backgroundImage: localStorage.getItem('desktop-bg-image'),
            backgroundSize: localStorage.getItem('desktop-bg-size'),
            backgroundPosition: localStorage.getItem('desktop-bg-position'),
            backgroundRepeat: localStorage.getItem('desktop-bg-repeat'),
            noise: JSON.parse(localStorage.getItem('noise-settings') || '{}'),
            noisePosition: localStorage.getItem('noise-z-index'),
            customFont: {
                data: localStorage.getItem('custom-font-data'),
                format: localStorage.getItem('custom-font-format'),
                name: localStorage.getItem('custom-font-name')
            },
            googleFont: {
                url: localStorage.getItem('google-font-url'),
                name: localStorage.getItem('google-font-name')
            }
        };

        // Récupérer toutes les variables CSS personnalisées
        const root = document.documentElement;
        const computedStyle = getComputedStyle(root);
        const cssVars = [
            '--desktop-bg', '--window-bg', '--window-content-bg',
            '--window-border', '--window-border-dark', '--title-bar-active',
            '--title-bar-text', '--button-bg', '--button-hover',
            '--taskbar-bg', '--text-color', '--main-font',
            '--icon-border-width', '--icon-border-color', '--icon-text-color',
            '--taskbar-border-width', '--taskbar-border-color',
            '--taskbar-button-border-width', '--taskbar-button-border-color'
        ];

        cssVars.forEach(varName => {
            const value = root.style.getPropertyValue(varName) || computedStyle.getPropertyValue(varName);
            if (value) {
                settings.cssVariables[varName] = value.trim();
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
            files['assets/background.jpg'] = this.settings.backgroundImage;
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
            css += `    background-image: url('../assets/background.jpg');\n`;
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
    async generateInlineCSS(cssFiles) {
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

        // 3. Styles pour l'image de fond
        if (this.settings.backgroundImage) {
            inlineCSS += '/* ========== Image de fond ========== */\n';
            inlineCSS += `#desktop {\n`;
            // L'image sera déjà en data URL depuis gatherAllSettings()
            inlineCSS += `    background-image: url('${this.settings.backgroundImage}');\n`;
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

        // 4. Police personnalisée
        if (this.settings.customFont && this.settings.customFont.data && this.settings.customFont.name) {
            inlineCSS += '/* ========== Police personnalisée ========== */\n';
            inlineCSS += `@font-face {\n`;
            inlineCSS += `    font-family: '${this.settings.customFont.name}';\n`;
            inlineCSS += `    src: url('${this.settings.customFont.data}') format('${this.settings.customFont.format}');\n`;
            inlineCSS += `    font-weight: normal;\n`;
            inlineCSS += `    font-style: normal;\n`;
            inlineCSS += '}\n`;
        }

        return inlineCSS;
    }

    /**
     * Génère le JavaScript inline avec NoiseManager et mini système de fenêtres
     */
    async generateInlineJS() {
        // 1. Charger NoiseManager complet
        const noiseJS = await this.readLocalFile('js/noise.js');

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
    win.style.display = 'flex';
    focusWindow(win);
    updateTaskbar();
}

function closeWindow(win) {
    win.style.display = 'none';
    updateTaskbar();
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

        // 4. Code d'initialisation avec paramètres noise sauvegardés
        const initJS = `
// ========== INITIALISATION ==========
document.addEventListener('DOMContentLoaded', function() {
    // Initialiser le noise avec les paramètres sauvegardés
    if (typeof noiseManager !== 'undefined') {
        noiseManager.init();

        const noiseSettings = ${JSON.stringify(this.settings.noise, null, 8)};
        if (noiseSettings && Object.keys(noiseSettings).length > 0) {
            Object.entries(noiseSettings).forEach(([key, value]) => {
                noiseManager.updateSetting(key, value);
            });
        }
    }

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

    if (startButton && startMenu) {
        startButton.addEventListener('click', function() {
            startMenu.classList.toggle('open');
        });

        document.querySelectorAll('.start-menu-item').forEach(item => {
            item.addEventListener('click', function() {
                const windowId = this.dataset.window + '-window';
                openWindow(windowId);
                startMenu.classList.remove('open');
            });
        });

        document.addEventListener('click', function(e) {
            if (!startButton.contains(e.target) && !startMenu.contains(e.target)) {
                startMenu.classList.remove('open');
            }
        });
    }

    // Initialiser les fenêtres
    document.querySelectorAll('.window').forEach(win => {
        makeWindowDraggable(win);
        makeWindowResizable(win);
        setupWindowControls(win);
    });
});
`;

        // Assembler tout le JavaScript
        return configJS + '\n' + noiseJS + '\n' + miniWindowsJS + '\n' + initJS;
    }

    /**
     * Génère le HTML autonome complet avec CSS et JS inline
     */
    async generateStandaloneHTML() {
        // 1. Charger tous les fichiers CSS
        const cssFiles = await this.readAllCSSFiles();

        // 2. Générer le CSS inline avec toutes les personnalisations
        const inlineCSS = await this.generateInlineCSS(cssFiles);

        // 3. Générer le JavaScript inline
        const inlineJS = await this.generateInlineJS();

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
    <!-- Canvas pour le bruit -->
    <canvas id="noise-layer"></canvas>

    <!-- Bureau -->
    <div id="desktop">
        <!-- Icônes du bureau -->
        <div class="desktop-icon" data-app="portfolio">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='80' font-size='80'%3E📁%3C/text%3E%3C/svg%3E" alt="Portfolio">
            <span>Portfolio</span>
        </div>

        <div class="desktop-icon" data-app="about">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='80' font-size='80'%3E📋%3C/text%3E%3C/svg%3E" alt="À propos">
            <span>À propos</span>
        </div>

        <div class="desktop-icon" data-app="contact">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='80' font-size='80'%3E✉️%3C/text%3E%3C/svg%3E" alt="Contact">
            <span>Contact</span>
        </div>
    </div>

    <!-- Barre des tâches -->
    <div id="taskbar">
        <button id="start-button">Démarrer</button>
        <div id="taskbar-items"></div>
        <div id="clock">00:00</div>
    </div>

    <!-- Menu Démarrer -->
    <div id="start-menu">
        <div id="start-menu-header">Menu</div>
        <div id="start-menu-items">
            <div class="start-menu-item" data-app="portfolio">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='80' font-size='80'%3E📁%3C/text%3E%3C/svg%3E" alt="">
                <span>Portfolio</span>
            </div>
            <div class="start-menu-item" data-app="about">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='80' font-size='80'%3E📋%3C/text%3E%3C/svg%3E" alt="">
                <span>À propos</span>
            </div>
            <div class="start-menu-item" data-app="contact">
                <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='80' font-size='80'%3E✉️%3C/text%3E%3C/svg%3E" alt="">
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
     * Crée un fichier ZIP contenant tous les fichiers
     */
    async createZipFile(files) {
        // Créer le contenu textuel pour téléchargement
        let exportData = "# EXPORT DU SITE - LA MIE DU JEUDI\n\n";
        exportData += "## INSTRUCTIONS\n\n";
        exportData += "1. Créez ces fichiers et dossiers sur votre serveur\n";
        exportData += "2. Copiez le contenu de chaque section dans le fichier correspondant\n";
        exportData += "3. Respectez la structure des dossiers\n\n";
        exportData += "---\n\n";

        for (const [path, content] of Object.entries(files)) {
            exportData += `## FICHIER: ${path}\n\n`;
            exportData += "```\n";
            exportData += content;
            exportData += "\n```\n\n";
            exportData += "---\n\n";
        }

        // Créer un blob et télécharger
        const blob = new Blob([exportData], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'lamiedujeudi-export.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        return true;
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
