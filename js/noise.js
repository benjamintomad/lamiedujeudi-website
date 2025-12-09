/* ===================================
   GESTION DU BRUIT (NOISE)
   =================================== */

class NoiseManager {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.cachedImageData = null; // Cache pour le noise généré
        this.cachedSettings = null; // Paramètres du cache
        this.settings = {
            enabled: false,
            type: 'white',
            size: 1,
            density: 50,
            opacity: 30,
            blur: 0,
            color: '#000000',
            position: 'under' // 'under' ou 'over'
        };
    }

    init() {
        this.canvas = document.getElementById('noise-layer');
        if (!this.canvas) {
            console.error('Noise layer canvas not found');
            return;
        }

        this.ctx = this.canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.loadSettings();
    }

    resize() {
        if (!this.canvas) return;

        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        if (this.settings.enabled) {
            // Utiliser le cache si disponible, sinon regénérer
            if (this.cachedImageData && this.isCacheValid()) {
                this.applyCache();
            } else {
                this.generate();
            }
        }
    }

    setPosition(position) {
        this.settings.position = position;
        const zIndex = position === 'over' ? Z_INDEX.NOISE_OVER : Z_INDEX.NOISE_UNDER;
        document.documentElement.style.setProperty('--noise-z-index', zIndex);
        this.saveSettings();
    }

    updateVisibility() {
        if (!this.canvas) return;

        if (this.settings.enabled) {
            this.canvas.style.display = 'block';
            this.generate();
        } else {
            this.canvas.style.display = 'none';
        }
    }

    generate() {
        if (!this.settings.enabled || !this.canvas || !this.ctx) return;

        const width = this.canvas.width;
        const height = this.canvas.height;
        const size = this.settings.size;
        const density = this.settings.density / 100;

        // Effacer le canvas
        this.ctx.clearRect(0, 0, width, height);

        // Générer le bruit selon le type
        switch (this.settings.type) {
            case 'white':
                this.generateWhiteNoise(width, height, size, density);
                break;
            case 'colored':
                this.generateColoredNoise(width, height, size, density);
                break;
            case 'monochrome':
                this.generateMonochromeNoise(width, height, size, density);
                break;
            case 'grain':
                this.generateGrainNoise(width, height, size, density);
                break;
        }

        // Appliquer l'opacité et le flou
        this.canvas.style.opacity = this.settings.opacity / 100;
        this.canvas.style.filter = `blur(${this.settings.blur}px)`;

        // Mettre en cache le résultat
        this.cacheNoise();
    }

    isCacheValid() {
        if (!this.cachedSettings) return false;

        // Vérifier que les paramètres n'ont pas changé
        return (
            this.cachedSettings.type === this.settings.type &&
            this.cachedSettings.size === this.settings.size &&
            this.cachedSettings.density === this.settings.density &&
            this.cachedSettings.color === this.settings.color &&
            this.cachedSettings.width === this.canvas.width &&
            this.cachedSettings.height === this.canvas.height
        );
    }

    cacheNoise() {
        if (!this.canvas || !this.ctx) return;

        // Sauvegarder l'image du canvas
        this.cachedImageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);

        // Sauvegarder les paramètres utilisés
        this.cachedSettings = {
            type: this.settings.type,
            size: this.settings.size,
            density: this.settings.density,
            color: this.settings.color,
            width: this.canvas.width,
            height: this.canvas.height
        };

        console.log('✅ Noise mis en cache');
    }

    applyCache() {
        if (!this.cachedImageData || !this.ctx) return;

        // Restaurer l'image depuis le cache
        this.ctx.putImageData(this.cachedImageData, 0, 0);

        // Appliquer l'opacité et le flou (qui peuvent avoir changé)
        this.canvas.style.opacity = this.settings.opacity / 100;
        this.canvas.style.filter = `blur(${this.settings.blur}px)`;

        console.log('✅ Noise restauré depuis le cache');
    }

    invalidateCache() {
        this.cachedImageData = null;
        this.cachedSettings = null;
    }

    generateWhiteNoise(width, height, size, density) {
        for (let x = 0; x < width; x += size) {
            for (let y = 0; y < height; y += size) {
                if (Math.random() < density) {
                    const brightness = Math.floor(Math.random() * 256);
                    this.ctx.fillStyle = `rgb(${brightness}, ${brightness}, ${brightness})`;
                    this.ctx.fillRect(x, y, size, size);
                }
            }
        }
    }

    generateColoredNoise(width, height, size, density) {
        for (let x = 0; x < width; x += size) {
            for (let y = 0; y < height; y += size) {
                if (Math.random() < density) {
                    const r = Math.floor(Math.random() * 256);
                    const g = Math.floor(Math.random() * 256);
                    const b = Math.floor(Math.random() * 256);
                    this.ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
                    this.ctx.fillRect(x, y, size, size);
                }
            }
        }
    }

    generateMonochromeNoise(width, height, size, density) {
        const r = parseInt(this.settings.color.slice(1, 3), 16);
        const g = parseInt(this.settings.color.slice(3, 5), 16);
        const b = parseInt(this.settings.color.slice(5, 7), 16);

        for (let x = 0; x < width; x += size) {
            for (let y = 0; y < height; y += size) {
                if (Math.random() < density) {
                    const alpha = Math.random();
                    this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
                    this.ctx.fillRect(x, y, size, size);
                }
            }
        }
    }

    generateGrainNoise(width, height, size, density) {
        for (let x = 0; x < width; x += size) {
            for (let y = 0; y < height; y += size) {
                if (Math.random() < density) {
                    const base = 128;
                    const variation = 50;
                    const gray = base + Math.floor((Math.random() - 0.5) * variation);
                    const alpha = 0.3 + Math.random() * 0.4;
                    this.ctx.fillStyle = `rgba(${gray}, ${gray}, ${gray}, ${alpha})`;
                    this.ctx.fillRect(x, y, size, size);
                }
            }
        }
    }

    updateSetting(key, value) {
        this.settings[key] = value;

        if (key === 'enabled') {
            this.updateVisibility();
        } else if (key === 'position') {
            this.setPosition(value);
        } else if (key === 'opacity' || key === 'blur') {
            // Opacité et blur n'affectent pas le cache
            this.canvas.style.opacity = this.settings.opacity / 100;
            this.canvas.style.filter = `blur(${this.settings.blur}px)`;
        } else {
            // Pour les autres paramètres, invalider le cache et regénérer
            this.invalidateCache();
            this.generate();
        }

        this.saveSettings();
    }

    saveSettings() {
        localStorage.setItem('noise-settings', JSON.stringify(this.settings));
    }

    loadSettings() {
        const saved = localStorage.getItem('noise-settings');
        if (saved) {
            this.settings = { ...this.settings, ...JSON.parse(saved) };
            this.updateVisibility();
            this.setPosition(this.settings.position);
        }
    }

    getSettings() {
        return { ...this.settings };
    }
}

// Instance globale
const noiseManager = new NoiseManager();
