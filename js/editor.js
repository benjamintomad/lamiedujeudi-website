/* ===================================
   PANNEAU DE PERSONNALISATION
   =================================== */

class Editor {
    constructor() {
        this.panel = null;
        this.openBtn = null;
        this.closeBtn = null;
    }

    init() {
        this.panel = document.getElementById('customization-panel');
        this.openBtn = document.getElementById('open-panel-btn');
        this.closeBtn = document.getElementById('close-panel-btn');

        // Événements d'ouverture/fermeture
        this.openBtn.addEventListener('click', () => this.open());
        this.closeBtn.addEventListener('click', () => this.close());

        // Initialiser tous les contrôles
        this.initColorControls();
        this.initBackgroundControls();
        this.initNoiseControls();
        this.initIconControls();
        this.initTaskbarControls();
        this.initFontControls();
        this.initExtraControls();
        this.initActionButtons();

        // Charger les paramètres sauvegardés
        this.loadAllSettings();
        this.loadIconPositions();
    }

    open() {
        this.panel.classList.add('open');
    }

    close() {
        this.panel.classList.remove('open');
    }

    /* ===================================
       CONTRÔLES DE COULEURS
       =================================== */
    initColorControls() {
        const colorInputs = [
            'desktop-bg', 'window-bg', 'window-content-bg',
            'window-border', 'window-border-dark', 'title-bar-active',
            'title-bar-text', 'button-bg', 'button-hover',
            'taskbar-bg', 'text-color'
        ];

        colorInputs.forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                input.addEventListener('input', (e) => {
                    document.documentElement.style.setProperty(`--${id}`, e.target.value);
                    this.saveToLocalStorage();
                });
            }
        });
    }

    /* ===================================
       CONTRÔLES D'ARRIÈRE-PLAN
       =================================== */
    initBackgroundControls() {
        const bgUpload = document.getElementById('bg-upload');
        const bgSize = document.getElementById('bg-size');
        const bgPosition = document.getElementById('bg-position');
        const bgRepeat = document.getElementById('bg-repeat');
        const desktop = document.getElementById('desktop');

        if (bgUpload) {
            bgUpload.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const imageData = event.target.result;
                        desktop.style.backgroundImage = `url(${imageData})`;
                        // Stocker dans une variable globale au lieu de localStorage
                        // pour éviter de dépasser le quota avec les grosses images
                        window.currentBackgroundImage = imageData;
                    };
                    reader.readAsDataURL(file);
                }
            });
        }

        if (bgSize) {
            bgSize.addEventListener('change', (e) => {
                desktop.style.backgroundSize = e.target.value;
                localStorage.setItem('desktop-bg-size', e.target.value);
            });
        }

        if (bgPosition) {
            bgPosition.addEventListener('change', (e) => {
                desktop.style.backgroundPosition = e.target.value;
                localStorage.setItem('desktop-bg-position', e.target.value);
            });
        }

        if (bgRepeat) {
            bgRepeat.addEventListener('change', (e) => {
                desktop.style.backgroundRepeat = e.target.value;
                localStorage.setItem('desktop-bg-repeat', e.target.value);
            });
        }
    }

    /* ===================================
       CONTRÔLES DU NOISE
       =================================== */
    initNoiseControls() {
        const noiseEnabled = document.getElementById('noise-enabled');
        const noiseType = document.getElementById('noise-type');
        const noiseSize = document.getElementById('noise-size');
        const noiseDensity = document.getElementById('noise-density');
        const noiseOpacity = document.getElementById('noise-opacity');
        const noiseBlur = document.getElementById('noise-blur');
        const noiseColor = document.getElementById('noise-color');
        const noisePosition = document.getElementById('noise-position');

        if (noiseEnabled) {
            noiseEnabled.addEventListener('change', (e) => {
                noiseManager.updateSetting('enabled', e.target.value === 'true');
            });
        }

        if (noiseType) {
            noiseType.addEventListener('change', (e) => {
                noiseManager.updateSetting('type', e.target.value);
                this.updateNoiseColorVisibility(e.target.value);
            });
        }

        if (noiseSize) {
            noiseSize.addEventListener('input', (e) => {
                noiseManager.updateSetting('size', parseInt(e.target.value));
                document.getElementById('noise-size-value').textContent = e.target.value + 'px';
            });
        }

        if (noiseDensity) {
            noiseDensity.addEventListener('input', (e) => {
                noiseManager.updateSetting('density', parseInt(e.target.value));
                document.getElementById('noise-density-value').textContent = e.target.value + '%';
            });
        }

        if (noiseOpacity) {
            noiseOpacity.addEventListener('input', (e) => {
                noiseManager.updateSetting('opacity', parseInt(e.target.value));
                document.getElementById('noise-opacity-value').textContent = e.target.value + '%';
            });
        }

        if (noiseBlur) {
            noiseBlur.addEventListener('input', (e) => {
                const blurValue = parseFloat(e.target.value) / 10; // Convertir 0-100 en 0-10
                noiseManager.updateSetting('blur', blurValue);
                document.getElementById('noise-blur-value').textContent = blurValue.toFixed(1) + 'px';
            });
        }

        if (noiseColor) {
            noiseColor.addEventListener('input', (e) => {
                noiseManager.updateSetting('color', e.target.value);
            });
        }

        if (noisePosition) {
            noisePosition.addEventListener('change', (e) => {
                noiseManager.setPosition(e.target.value);
            });
        }
    }

    updateNoiseColorVisibility(type) {
        const colorContainer = document.getElementById('noise-color-container');
        if (colorContainer) {
            colorContainer.style.display = (type === 'monochrome') ? 'block' : 'none';
        }
    }

    /* ===================================
       CONTRÔLES DES ICÔNES
       =================================== */
    initIconControls() {
        const iconBgColor = document.getElementById('icon-bg-color');
        const iconBgHoverColor = document.getElementById('icon-bg-hover-color');
        const iconBorderRadius = document.getElementById('icon-border-radius');
        const iconBorderWidth = document.getElementById('icon-border-width');
        const iconBorderColor = document.getElementById('icon-border-color');
        const iconTextColor = document.getElementById('icon-text-color');
        const editPositionsBtn = document.getElementById('edit-icon-positions-btn');

        if (iconBgColor) {
            iconBgColor.addEventListener('input', (e) => {
                document.documentElement.style.setProperty('--icon-bg-color', e.target.value);
                this.saveToLocalStorage();
            });
        }

        if (iconBgHoverColor) {
            iconBgHoverColor.addEventListener('input', (e) => {
                document.documentElement.style.setProperty('--icon-bg-hover-color', e.target.value);
                this.saveToLocalStorage();
            });
        }

        if (iconBorderRadius) {
            iconBorderRadius.addEventListener('input', (e) => {
                const value = e.target.value + 'px';
                document.documentElement.style.setProperty('--icon-border-radius', value);
                document.getElementById('icon-border-radius-value').textContent = value;
                this.saveToLocalStorage();
            });
        }

        if (iconBorderWidth) {
            iconBorderWidth.addEventListener('input', (e) => {
                const value = e.target.value + 'px';
                document.documentElement.style.setProperty('--icon-border-width', value);
                document.getElementById('icon-border-width-value').textContent = value;
                this.saveToLocalStorage();
            });
        }

        if (iconBorderColor) {
            iconBorderColor.addEventListener('input', (e) => {
                document.documentElement.style.setProperty('--icon-border-color', e.target.value);
                this.saveToLocalStorage();
            });
        }

        if (iconTextColor) {
            iconTextColor.addEventListener('input', (e) => {
                document.documentElement.style.setProperty('--icon-text-color', e.target.value);
                this.saveToLocalStorage();
            });
        }

        if (editPositionsBtn) {
            editPositionsBtn.addEventListener('click', () => this.toggleIconEditMode());
        }
    }

    toggleIconEditMode() {
        const desktop = document.getElementById('desktop');
        const icons = document.querySelectorAll('.desktop-icon');
        const isEditing = desktop.classList.contains('editing-icons');

        if (isEditing) {
            // Quitter le mode édition
            desktop.classList.remove('editing-icons');
            icons.forEach(icon => {
                icon.style.cursor = 'pointer';
                icon.draggable = false;
            });
            document.getElementById('edit-icon-positions-btn').textContent = '✏️ Éditer la position des icônes';
            this.saveIconPositions();
            this.showNotification('✅ Positions sauvegardées !');
        } else {
            // Entrer en mode édition
            desktop.classList.add('editing-icons');
            icons.forEach(icon => {
                icon.style.cursor = 'move';
                this.makeIconDraggable(icon);
            });
            document.getElementById('edit-icon-positions-btn').textContent = '💾 Sauvegarder les positions';
            this.showNotification('✏️ Mode édition activé - Déplacez les icônes');
        }
    }

    makeIconDraggable(icon) {
        let isDragging = false;
        let startX, startY, initialLeft, initialTop;

        const onMouseDown = (e) => {
            if (!document.getElementById('desktop').classList.contains('editing-icons')) return;
            isDragging = true;
            startX = e.clientX;
            startY = e.clientY;
            initialLeft = icon.offsetLeft;
            initialTop = icon.offsetTop;
            e.preventDefault();
        };

        const onMouseMove = (e) => {
            if (!isDragging) return;
            const deltaX = e.clientX - startX;
            const deltaY = e.clientY - startY;
            icon.style.left = (initialLeft + deltaX) + 'px';
            icon.style.top = (initialTop + deltaY) + 'px';
        };

        const onMouseUp = () => {
            isDragging = false;
        };

        icon.addEventListener('mousedown', onMouseDown);
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);
    }

    saveIconPositions() {
        const icons = document.querySelectorAll('.desktop-icon');
        const positions = {};

        icons.forEach(icon => {
            const windowId = icon.dataset.window;
            positions[windowId] = {
                left: icon.style.left,
                top: icon.style.top
            };
        });

        localStorage.setItem('icon-positions', JSON.stringify(positions));
    }

    loadIconPositions() {
        const saved = localStorage.getItem('icon-positions');
        if (!saved) return;

        try {
            const positions = JSON.parse(saved);
            Object.entries(positions).forEach(([windowId, pos]) => {
                const icon = document.querySelector(`.desktop-icon[data-window="${windowId}"]`);
                if (icon && pos.left && pos.top) {
                    icon.style.left = pos.left;
                    icon.style.top = pos.top;
                }
            });
        } catch (e) {
            console.error('Erreur chargement positions icônes:', e);
        }
    }

    /* ===================================
       CONTRÔLES DE LA BARRE DES TÂCHES
       =================================== */
    initTaskbarControls() {
        const taskbarBorderWidth = document.getElementById('taskbar-border-width');
        const taskbarBorderColor = document.getElementById('taskbar-border-color');
        const taskbarButtonBorderWidth = document.getElementById('taskbar-button-border-width');
        const taskbarButtonBorderColor = document.getElementById('taskbar-button-border-color');
        const taskbarButtonBorderRadius = document.getElementById('taskbar-button-border-radius');

        if (taskbarBorderWidth) {
            taskbarBorderWidth.addEventListener('input', (e) => {
                const value = e.target.value + 'px';
                document.documentElement.style.setProperty('--taskbar-border-width', value);
                document.getElementById('taskbar-border-width-value').textContent = value;
                this.saveToLocalStorage();
            });
        }

        if (taskbarBorderColor) {
            taskbarBorderColor.addEventListener('input', (e) => {
                document.documentElement.style.setProperty('--taskbar-border-color', e.target.value);
                this.saveToLocalStorage();
            });
        }

        if (taskbarButtonBorderWidth) {
            taskbarButtonBorderWidth.addEventListener('input', (e) => {
                const value = e.target.value + 'px';
                document.documentElement.style.setProperty('--taskbar-button-border-width', value);
                document.getElementById('taskbar-button-border-width-value').textContent = value;
                this.saveToLocalStorage();
            });
        }

        if (taskbarButtonBorderColor) {
            taskbarButtonBorderColor.addEventListener('input', (e) => {
                document.documentElement.style.setProperty('--taskbar-button-border-color', e.target.value);
                this.saveToLocalStorage();
            });
        }

        if (taskbarButtonBorderRadius) {
            taskbarButtonBorderRadius.addEventListener('input', (e) => {
                const value = e.target.value + 'px';
                document.documentElement.style.setProperty('--taskbar-button-border-radius', value);
                document.getElementById('taskbar-button-border-radius-value').textContent = value;
                this.saveToLocalStorage();
            });
        }

        const startButtonBorderRadius = document.getElementById('start-button-border-radius');
        if (startButtonBorderRadius) {
            startButtonBorderRadius.addEventListener('input', (e) => {
                const value = e.target.value + 'px';
                document.documentElement.style.setProperty('--start-button-border-radius', value);
                document.getElementById('start-button-border-radius-value').textContent = value;
                this.saveToLocalStorage();
            });
        }
    }

    /* ===================================
       CONTRÔLES DE POLICE
       =================================== */
    initFontControls() {
        const mainFont = document.getElementById('main-font');
        const customFontUpload = document.getElementById('custom-font-upload');
        const googleFontUrl = document.getElementById('google-font-url');
        const applyGoogleFont = document.getElementById('apply-google-font');
        const customFontContainer = document.getElementById('custom-font-upload-container');
        const googleFontContainer = document.getElementById('google-font-container');

        if (mainFont) {
            mainFont.addEventListener('change', (e) => {
                const value = e.target.value;

                // Afficher/masquer les conteneurs selon le choix
                if (value === 'custom') {
                    if (customFontContainer) customFontContainer.style.display = 'block';
                    if (googleFontContainer) googleFontContainer.style.display = 'block';
                } else {
                    if (customFontContainer) customFontContainer.style.display = 'none';
                    if (googleFontContainer) googleFontContainer.style.display = 'none';
                    document.documentElement.style.setProperty('--main-font', value);
                    this.saveToLocalStorage();
                }
            });
        }

        // Upload de police personnalisée
        if (customFontUpload) {
            customFontUpload.addEventListener('change', (e) => {
                const file = e.target.files[0];
                if (file) {
                    this.handleCustomFontUpload(file);
                }
            });
        }

        // Application de Google Font
        if (applyGoogleFont && googleFontUrl) {
            applyGoogleFont.addEventListener('click', () => {
                const url = googleFontUrl.value.trim();
                if (url) {
                    this.applyGoogleFont(url);
                }
            });
        }
    }

    handleCustomFontUpload(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const fontData = e.target.result;
            const fontName = file.name.split('.')[0];
            const ext = file.name.split('.').pop();

            // Déterminer le format
            let format = 'truetype';
            if (ext === 'woff') format = 'woff';
            else if (ext === 'woff2') format = 'woff2';
            else if (ext === 'otf') format = 'opentype';

            // Créer un style @font-face
            const styleId = 'custom-font-style';
            let styleElement = document.getElementById(styleId);
            if (!styleElement) {
                styleElement = document.createElement('style');
                styleElement.id = styleId;
                document.head.appendChild(styleElement);
            }

            styleElement.textContent = `
                @font-face {
                    font-family: '${fontName}';
                    src: url('${fontData}') format('${format}');
                    font-weight: normal;
                    font-style: normal;
                }
            `;

            // Appliquer la police
            document.documentElement.style.setProperty('--main-font', `'${fontName}', sans-serif`);

            // Sauvegarder
            localStorage.setItem('custom-font-data', fontData);
            localStorage.setItem('custom-font-format', format);
            localStorage.setItem('custom-font-name', fontName);
            this.saveToLocalStorage();

            this.showNotification(`✓ Police "${fontName}" appliquée !`);
        };
        reader.readAsDataURL(file);
    }

    applyGoogleFont(url) {
        // Extraire le nom de la police de l'URL
        const match = url.match(/family=([^:&]+)/);
        if (!match) {
            this.showNotification('❌ URL Google Fonts invalide');
            return;
        }

        const fontName = match[1].replace(/\+/g, ' ');

        // Créer un lien pour charger la police
        const linkId = 'google-font-link';
        let linkElement = document.getElementById(linkId);
        if (!linkElement) {
            linkElement = document.createElement('link');
            linkElement.id = linkId;
            linkElement.rel = 'stylesheet';
            document.head.appendChild(linkElement);
        }

        linkElement.href = url;

        // Appliquer la police après un délai
        setTimeout(() => {
            document.documentElement.style.setProperty('--main-font', `'${fontName}', sans-serif`);
            localStorage.setItem('google-font-url', url);
            localStorage.setItem('google-font-name', fontName);
            this.saveToLocalStorage();
            this.showNotification(`✓ Police Google Fonts "${fontName}" appliquée !`);
        }, 500);
    }

    /* ===================================
       CONTRÔLES SUPPLÉMENTAIRES
       =================================== */
    initExtraControls() {
        // Bord arrondi des fenêtres
        const windowBorderRadius = document.getElementById('window-border-radius');
        if (windowBorderRadius) {
            windowBorderRadius.addEventListener('input', (e) => {
                const value = e.target.value + 'px';
                document.documentElement.style.setProperty('--window-border-radius', value);
                document.getElementById('window-border-radius-value').textContent = value;
                this.saveToLocalStorage();
            });
        }

        // Disposition des icônes
        const iconLayout = document.getElementById('icon-layout');
        if (iconLayout) {
            iconLayout.addEventListener('change', (e) => {
                this.applyIconLayout(e.target.value);
                localStorage.setItem('icon-layout', e.target.value);
            });
        }

        // Espacement des icônes
        const iconSpacing = document.getElementById('icon-spacing');
        if (iconSpacing) {
            iconSpacing.addEventListener('input', (e) => {
                const value = e.target.value;
                document.getElementById('icon-spacing-value').textContent = value + 'px';
                localStorage.setItem('icon-spacing', value);
                // Appliquer l'espacement si nécessaire
                this.applyIconSpacing(value);
            });
        }
    }

    applyIconLayout(layout) {
        const desktop = document.getElementById('desktop');
        if (!desktop) return;

        // Retirer toutes les classes de layout
        desktop.classList.remove('grid-layout', 'list-layout', 'free-layout');

        // Ajouter la nouvelle classe
        desktop.classList.add(layout + '-layout');
    }

    applyIconSpacing(spacing) {
        const desktop = document.getElementById('desktop');
        if (!desktop) return;

        // Appliquer l'espacement via une variable CSS
        document.documentElement.style.setProperty('--icon-spacing', spacing + 'px');
    }

    /* ===================================
       BOUTONS D'ACTION
       =================================== */
    initActionButtons() {
        const saveBtn = document.getElementById('save-settings-btn');
        const loadBtn = document.getElementById('load-settings-btn');
        const loadFileBtn = document.getElementById('load-file-btn');
        const exportBtn = document.getElementById('export-btn');
        const exportGitBtn = document.getElementById('export-git-btn');
        const captureBtn = document.getElementById('capture-btn');

        if (saveBtn) {
            saveBtn.addEventListener('click', () => this.saveSettings());
        }

        if (loadBtn) {
            loadBtn.addEventListener('click', () => this.loadSettings());
        }

        // Nouveau: Chargement depuis fichier JSON
        if (loadFileBtn) {
            loadFileBtn.addEventListener('click', () => this.triggerFileLoad());
        }

        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportToServer());
        }

        if (exportGitBtn) {
            exportGitBtn.addEventListener('click', () => this.exportToGit());
        }

        if (captureBtn) {
            captureBtn.addEventListener('click', () => this.captureSnapshot());
        }

        // Bouton toggle responsive
        const responsiveToggleBtn = document.getElementById('responsive-toggle-btn');
        if (responsiveToggleBtn) {
            responsiveToggleBtn.addEventListener('click', () => this.toggleResponsiveMode());
        }
    }

    toggleResponsiveMode() {
        const body = document.body;
        const btn = document.getElementById('responsive-toggle-btn');

        if (body.classList.contains('responsive-preview')) {
            // Retour au mode desktop
            body.classList.remove('responsive-preview');
            btn.classList.remove('mobile-mode');
            btn.classList.add('desktop-mode');
            btn.title = 'Basculer en mode mobile';
            this.showNotification('💻 Mode desktop activé');
        } else {
            // Passage en mode mobile
            body.classList.add('responsive-preview');
            btn.classList.remove('desktop-mode');
            btn.classList.add('mobile-mode');
            btn.title = 'Basculer en mode desktop';
            this.showNotification('📱 Mode mobile activé (375x667px)');
        }
    }

    /* ===================================
       SAUVEGARDE ET CHARGEMENT
       =================================== */
    saveToLocalStorage() {
        const root = document.documentElement;
        const computedStyle = getComputedStyle(root);

        const settings = {
            cssVariables: {},
            timestamp: new Date().toISOString()
        };

        // Sauvegarder toutes les variables CSS
        const cssVars = Array.from(computedStyle).filter(prop => prop.startsWith('--'));
        cssVars.forEach(varName => {
            const value = root.style.getPropertyValue(varName) || computedStyle.getPropertyValue(varName);
            if (value) {
                settings.cssVariables[varName] = value.trim();
            }
        });

        localStorage.setItem('os-theme-settings', JSON.stringify(settings));
    }

    saveSettings() {
        this.saveToLocalStorage();
        this.showNotification('✅ Paramètres sauvegardés !');
    }

    loadSettings() {
        const saved = localStorage.getItem('os-theme-settings');
        if (saved) {
            const settings = JSON.parse(saved);
            Object.entries(settings.cssVariables).forEach(([key, value]) => {
                document.documentElement.style.setProperty(key, value);
            });
            this.showNotification('✅ Paramètres chargés !');
            // Recharger la page pour appliquer tous les changements
            setTimeout(() => location.reload(), 500);
        } else {
            this.showNotification('⚠️ Aucun paramètre sauvegardé');
        }
    }

    loadAllSettings() {
        // Charger l'image de fond
        const bgImage = localStorage.getItem('desktop-bg-image');
        if (bgImage) {
            document.getElementById('desktop').style.backgroundImage = `url(${bgImage})`;
        }

        // Charger les paramètres de l'arrière-plan
        const bgSize = localStorage.getItem('desktop-bg-size');
        const bgPosition = localStorage.getItem('desktop-bg-position');
        const bgRepeat = localStorage.getItem('desktop-bg-repeat');

        if (bgSize) {
            document.getElementById('desktop').style.backgroundSize = bgSize;
            document.getElementById('bg-size').value = bgSize;
        }
        if (bgPosition) {
            document.getElementById('desktop').style.backgroundPosition = bgPosition;
            document.getElementById('bg-position').value = bgPosition;
        }
        if (bgRepeat) {
            document.getElementById('desktop').style.backgroundRepeat = bgRepeat;
            document.getElementById('bg-repeat').value = bgRepeat;
        }
    }

    triggerFileLoad() {
        // Créer un input file temporaire
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                this.loadFromFile(file);
            }
        };
        input.click();
    }

    loadFromFile(file) {
        console.log('📂 Chargement du fichier:', file.name);
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const snapshot = JSON.parse(e.target.result);
                console.log('📄 JSON parsé avec succès:', snapshot);

                // Valider la structure du JSON
                if (!this.validateSnapshot(snapshot)) {
                    console.error('❌ Structure JSON invalide');
                    this.showNotification('❌ Structure JSON invalide - voir la console');
                    return;
                }

                this.applySnapshot(snapshot);
                this.showNotification('✅ Fichier chargé avec succès !');
            } catch (error) {
                console.error('❌ Erreur de chargement:', error);
                this.showNotification('❌ Fichier JSON invalide: ' + error.message);
            }
        };
        reader.readAsText(file);
    }

    validateSnapshot(snapshot) {
        console.log('🔍 Validation du snapshot...');

        if (!snapshot || typeof snapshot !== 'object') {
            console.error('Le snapshot doit être un objet');
            return false;
        }

        // Vérifier que les propriétés principales existent
        const requiredProps = ['cssVariables'];
        const missingProps = requiredProps.filter(prop => !(prop in snapshot));

        if (missingProps.length > 0) {
            console.warn('⚠️ Propriétés manquantes (optionnel):', missingProps);
        }

        // Vérifier que cssVariables est un objet
        if (snapshot.cssVariables && typeof snapshot.cssVariables !== 'object') {
            console.error('cssVariables doit être un objet');
            return false;
        }

        // Log des propriétés trouvées
        console.log('✅ Propriétés trouvées:', Object.keys(snapshot));
        if (snapshot.cssVariables) {
            console.log('✅ Variables CSS:', Object.keys(snapshot.cssVariables).length);
        }
        if (snapshot.noise) {
            console.log('✅ Paramètres noise:', snapshot.noise);
        }

        return true;
    }

    applySnapshot(snapshot) {
        console.log('Application du snapshot:', snapshot);

        // Appliquer les variables CSS
        if (snapshot.cssVariables) {
            Object.entries(snapshot.cssVariables).forEach(([key, value]) => {
                document.documentElement.style.setProperty(key, value);
                console.log(`CSS Variable appliquée: ${key} = ${value}`);
            });
        }

        // Appliquer l'image de fond seulement si elle est présente dans le snapshot
        const desktop = document.getElementById('desktop');
        if (snapshot.backgroundImage && snapshot.backgroundImage !== 'null') {
            desktop.style.backgroundImage = `url(${snapshot.backgroundImage})`;
            localStorage.setItem('desktop-bg-image', snapshot.backgroundImage);
            console.log('Image de fond appliquée');
        }
        // Note: Ne pas supprimer l'image si elle est null, pour préserver l'image actuelle

        if (snapshot.backgroundSize !== undefined) {
            desktop.style.backgroundSize = snapshot.backgroundSize;
            localStorage.setItem('desktop-bg-size', snapshot.backgroundSize);
            const bgSizeSelect = document.getElementById('bg-size');
            if (bgSizeSelect) bgSizeSelect.value = snapshot.backgroundSize;
        }

        if (snapshot.backgroundPosition !== undefined) {
            desktop.style.backgroundPosition = snapshot.backgroundPosition;
            localStorage.setItem('desktop-bg-position', snapshot.backgroundPosition);
            const bgPosSelect = document.getElementById('bg-position');
            if (bgPosSelect) bgPosSelect.value = snapshot.backgroundPosition;
        }

        if (snapshot.backgroundRepeat !== undefined) {
            desktop.style.backgroundRepeat = snapshot.backgroundRepeat;
            localStorage.setItem('desktop-bg-repeat', snapshot.backgroundRepeat);
            const bgRepeatSelect = document.getElementById('bg-repeat');
            if (bgRepeatSelect) bgRepeatSelect.value = snapshot.backgroundRepeat;
        }

        // Appliquer les polices personnalisées
        if (snapshot.customFont && snapshot.customFont.data) {
            console.log('Application police personnalisée:', snapshot.customFont.name);
            localStorage.setItem('custom-font-data', snapshot.customFont.data);
            localStorage.setItem('custom-font-format', snapshot.customFont.format);
            localStorage.setItem('custom-font-name', snapshot.customFont.name);

            // Créer le style @font-face
            const styleId = 'custom-font-style';
            let styleElement = document.getElementById(styleId);
            if (!styleElement) {
                styleElement = document.createElement('style');
                styleElement.id = styleId;
                document.head.appendChild(styleElement);
            }

            styleElement.textContent = `
                @font-face {
                    font-family: '${snapshot.customFont.name}';
                    src: url('${snapshot.customFont.data}') format('${snapshot.customFont.format}');
                    font-weight: normal;
                    font-style: normal;
                }
            `;

            document.documentElement.style.setProperty('--main-font', `'${snapshot.customFont.name}', sans-serif`);
        }

        // Appliquer Google Font seulement si elle est présente
        if (snapshot.googleFont && snapshot.googleFont.url && snapshot.googleFont.url !== 'null') {
            console.log('Application Google Font:', snapshot.googleFont.name);
            localStorage.setItem('google-font-url', snapshot.googleFont.url);
            localStorage.setItem('google-font-name', snapshot.googleFont.name);

            const linkId = 'google-font-link';
            let linkElement = document.getElementById(linkId);
            if (!linkElement) {
                linkElement = document.createElement('link');
                linkElement.id = linkId;
                linkElement.rel = 'stylesheet';
                document.head.appendChild(linkElement);
            }
            linkElement.href = snapshot.googleFont.url;

            setTimeout(() => {
                document.documentElement.style.setProperty('--main-font', `'${snapshot.googleFont.name}', sans-serif`);
            }, 300);
        }
        // Note: Ne pas supprimer la police si elle est null, pour préserver la police actuelle

        // Appliquer les paramètres de noise
        if (snapshot.noise && typeof noiseManager !== 'undefined') {
            console.log('Application des paramètres de noise:', snapshot.noise);

            // Réinitialiser le noise manager avec les nouveaux paramètres
            noiseManager.settings = { ...noiseManager.settings, ...snapshot.noise };

            // Sauvegarder dans localStorage
            noiseManager.saveSettings();

            // Appliquer la position
            if (snapshot.noise.position) {
                noiseManager.setPosition(snapshot.noise.position);
            }

            // Mettre à jour la visibilité et régénérer
            noiseManager.updateVisibility();

            // Mettre à jour les contrôles UI
            this.updateNoiseControls(snapshot.noise);
        }

        // Appliquer le layout des icônes
        if (snapshot.iconLayout) {
            console.log('Application du layout des icônes:', snapshot.iconLayout);
            this.applyIconLayout(snapshot.iconLayout);
            const layoutSelect = document.getElementById('icon-layout');
            if (layoutSelect) layoutSelect.value = snapshot.iconLayout;
        }

        // Appliquer l'espacement des icônes
        if (snapshot.iconSpacing !== undefined) {
            console.log('Application de l\'espacement des icônes:', snapshot.iconSpacing);
            this.applyIconSpacing(snapshot.iconSpacing);
            const spacingInput = document.getElementById('icon-spacing');
            if (spacingInput) spacingInput.value = snapshot.iconSpacing;
            const spacingValue = document.getElementById('icon-spacing-value');
            if (spacingValue) spacingValue.textContent = snapshot.iconSpacing + 'px';
        }

        // Mettre à jour tous les contrôles de l'éditeur
        this.updateAllEditorControls();

        // Sauvegarder dans localStorage
        this.saveToLocalStorage();

        console.log('✅ Snapshot appliqué avec succès');
    }

    updateNoiseControls(noiseSettings) {
        if (noiseSettings.enabled !== undefined) {
            const enabledSelect = document.getElementById('noise-enabled');
            if (enabledSelect) enabledSelect.value = noiseSettings.enabled.toString();
        }
        if (noiseSettings.type) {
            const typeSelect = document.getElementById('noise-type');
            if (typeSelect) typeSelect.value = noiseSettings.type;
            this.updateNoiseColorVisibility(noiseSettings.type);
        }
        if (noiseSettings.size !== undefined) {
            const sizeInput = document.getElementById('noise-size');
            if (sizeInput) sizeInput.value = noiseSettings.size;
            const sizeValue = document.getElementById('noise-size-value');
            if (sizeValue) sizeValue.textContent = noiseSettings.size + 'px';
        }
        if (noiseSettings.density !== undefined) {
            const densityInput = document.getElementById('noise-density');
            if (densityInput) densityInput.value = noiseSettings.density;
            const densityValue = document.getElementById('noise-density-value');
            if (densityValue) densityValue.textContent = noiseSettings.density + '%';
        }
        if (noiseSettings.opacity !== undefined) {
            const opacityInput = document.getElementById('noise-opacity');
            if (opacityInput) opacityInput.value = noiseSettings.opacity;
            const opacityValue = document.getElementById('noise-opacity-value');
            if (opacityValue) opacityValue.textContent = noiseSettings.opacity + '%';
        }
        if (noiseSettings.blur !== undefined) {
            const blurInput = document.getElementById('noise-blur');
            if (blurInput) blurInput.value = Math.round(noiseSettings.blur * 10);
            const blurValue = document.getElementById('noise-blur-value');
            if (blurValue) blurValue.textContent = noiseSettings.blur.toFixed(1) + 'px';
        }
        if (noiseSettings.color) {
            const colorInput = document.getElementById('noise-color');
            if (colorInput) colorInput.value = noiseSettings.color;
        }
        if (noiseSettings.position) {
            const positionSelect = document.getElementById('noise-position');
            if (positionSelect) positionSelect.value = noiseSettings.position;
        }
    }

    updateAllEditorControls() {
        // Mettre à jour tous les color pickers avec les valeurs CSS actuelles
        const root = document.documentElement;
        const computedStyle = getComputedStyle(root);

        const colorInputs = [
            'desktop-bg', 'window-bg', 'window-content-bg',
            'window-border', 'window-border-dark', 'title-bar-active',
            'title-bar-text', 'button-bg', 'button-hover',
            'taskbar-bg', 'text-color', 'icon-border-color', 'icon-bg-color',
            'icon-bg-hover-color', 'icon-text-color', 'taskbar-border-color',
            'taskbar-button-border-color'
        ];

        colorInputs.forEach(id => {
            const input = document.getElementById(id);
            if (input) {
                const value = root.style.getPropertyValue(`--${id}`) || computedStyle.getPropertyValue(`--${id}`);
                if (value) {
                    input.value = value.trim();
                }
            }
        });

        // Mettre à jour les ranges (width et radius)
        const rangeInputs = [
            { id: 'icon-border-radius', valueId: 'icon-border-radius-value', unit: 'px' },
            { id: 'icon-border-width', valueId: 'icon-border-width-value', unit: 'px' },
            { id: 'taskbar-border-width', valueId: 'taskbar-border-width-value', unit: 'px' },
            { id: 'taskbar-button-border-width', valueId: 'taskbar-button-border-width-value', unit: 'px' },
            { id: 'taskbar-button-border-radius', valueId: 'taskbar-button-border-radius-value', unit: 'px' },
            { id: 'start-button-border-radius', valueId: 'start-button-border-radius-value', unit: 'px' },
            { id: 'window-border-radius', valueId: 'window-border-radius-value', unit: 'px' },
            { id: 'window-border-width', valueId: 'window-border-width-value', unit: 'px' },
            { id: 'button-border-radius', valueId: 'button-border-radius-value', unit: 'px' }
        ];

        rangeInputs.forEach(({ id, valueId, unit }) => {
            const input = document.getElementById(id);
            const valueSpan = document.getElementById(valueId);
            if (input) {
                const value = root.style.getPropertyValue(`--${id}`) || computedStyle.getPropertyValue(`--${id}`);
                if (value) {
                    const numValue = parseInt(value);
                    input.value = numValue;
                    if (valueSpan) valueSpan.textContent = numValue + unit;
                }
            }
        });

        // Mettre à jour les selects de layout et spacing
        const iconLayoutSelect = document.getElementById('icon-layout');
        if (iconLayoutSelect) {
            const desktop = document.getElementById('desktop');
            if (desktop.classList.contains('grid-layout')) {
                iconLayoutSelect.value = 'grid';
            } else if (desktop.classList.contains('list-layout')) {
                iconLayoutSelect.value = 'list';
            } else {
                iconLayoutSelect.value = 'free';
            }
        }

        // Mettre à jour l'espacement des icônes
        const iconSpacingInput = document.getElementById('icon-spacing');
        const iconSpacingValue = document.getElementById('icon-spacing-value');
        if (iconSpacingInput) {
            const currentSpacing = parseInt(iconSpacingInput.value) || 20;
            if (iconSpacingValue) {
                iconSpacingValue.textContent = currentSpacing + 'px';
            }
        }

        // Mettre à jour les contrôles de police
        const fontSelect = document.getElementById('main-font');
        if (fontSelect) {
            const currentFont = root.style.getPropertyValue('--main-font') || computedStyle.getPropertyValue('--main-font');
            if (currentFont) {
                fontSelect.value = currentFont.trim().replace(/['"]/g, '');
            }
        }

        // Mettre à jour les contrôles d'image de fond
        const bgSizeSelect = document.getElementById('bg-size');
        const bgSize = localStorage.getItem('desktop-bg-size');
        if (bgSizeSelect && bgSize) {
            bgSizeSelect.value = bgSize;
        }

        const bgPositionSelect = document.getElementById('bg-position');
        const bgPosition = localStorage.getItem('desktop-bg-position');
        if (bgPositionSelect && bgPosition) {
            bgPositionSelect.value = bgPosition;
        }

        const bgRepeatSelect = document.getElementById('bg-repeat');
        const bgRepeat = localStorage.getItem('desktop-bg-repeat');
        if (bgRepeatSelect && bgRepeat) {
            bgRepeatSelect.value = bgRepeat;
        }

        console.log('✅ Tous les contrôles de l\'éditeur ont été mis à jour');
    }

    captureSnapshot() {
        const snapshot = {
            cssVariables: {},
            backgroundImage: null, // Ne pas inclure l'image (trop lourd)
            backgroundSize: localStorage.getItem('desktop-bg-size'),
            backgroundPosition: localStorage.getItem('desktop-bg-position'),
            backgroundRepeat: localStorage.getItem('desktop-bg-repeat'),
            noise: noiseManager.getSettings(),
            customFont: {
                data: null, // Ne pas inclure les données de police (trop lourd)
                format: null,
                name: null
            },
            googleFont: {
                url: localStorage.getItem('google-font-url'),
                name: localStorage.getItem('google-font-name')
            },
            iconLayout: document.getElementById('icon-layout')?.value || 'free',
            iconSpacing: parseInt(document.getElementById('icon-spacing')?.value || '20'),
            timestamp: new Date().toISOString()
        };

        // Capturer toutes les variables CSS
        const root = document.documentElement;
        const computedStyle = getComputedStyle(root);

        // Liste de toutes les variables CSS à capturer
        const cssVarsToCapture = [
            '--desktop-bg', '--window-bg', '--window-content-bg',
            '--window-border', '--window-border-dark', '--title-bar-active',
            '--title-bar-text', '--button-bg', '--button-hover',
            '--taskbar-bg', '--text-color', '--icon-border-color', '--icon-bg-color',
            '--icon-bg-hover-color', '--icon-text-color', '--taskbar-border-color',
            '--taskbar-button-border-color', '--taskbar-button-border-radius',
            '--start-button-border-radius',
            '--main-font', '--icon-border-width', '--icon-border-radius', '--taskbar-border-width',
            '--taskbar-button-border-width', '--window-border-radius', '--window-border-width',
            '--button-border-radius'
        ];

        cssVarsToCapture.forEach(varName => {
            // Priorité aux styles inline, sinon utiliser les styles calculés
            const value = root.style.getPropertyValue(varName) || computedStyle.getPropertyValue(varName);
            if (value && value.trim()) {
                snapshot.cssVariables[varName] = value.trim();
            }
        });

        // Télécharger en JSON
        const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'lamiedujeudi-snapshot.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        this.showNotification('📸 Snapshot sauvegardé !');
    }

    async exportToServer() {
        try {
            await exporter.exportToServer();
            this.showNotification('📦 Export ZIP créé avec succès !');
        } catch (error) {
            console.error('Erreur d\'export:', error);
            this.showNotification('❌ Erreur lors de l\'export');
        }
    }

    async exportToGit() {
        try {
            await exporter.exportToGit();
            this.showNotification('🚀 Export GitHub Pages créé avec succès !');
        } catch (error) {
            console.error('Erreur d\'export Git:', error);
            this.showNotification('❌ Erreur lors de l\'export Git');
        }
    }

    showNotification(message) {
        let notification = document.querySelector('.notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.className = 'notification';
            document.body.appendChild(notification);
        }

        notification.textContent = message;
        notification.classList.add('show');

        setTimeout(() => {
            notification.classList.remove('show');
        }, 2000);
    }
}

// Instance globale
const editor = new Editor();
