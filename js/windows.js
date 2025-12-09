/* ===================================
   GESTION DES FENÊTRES
   =================================== */

class WindowManager {
    constructor() {
        this.windows = new Map();
    }

    init() {
        // Initialiser toutes les fenêtres
        document.querySelectorAll('.window').forEach(win => {
            this.setupWindow(win);
        });

        // Initialiser les icônes du bureau
        this.initDesktopIcons();

        // Initialiser le menu démarrer
        this.initStartMenu();

        // Initialiser l'horloge
        this.initClock();
    }

    setupWindow(win) {
        this.makeWindowDraggable(win);
        this.makeWindowResizable(win);
        this.setupWindowControls(win);

        // Stocker la fenêtre
        this.windows.set(win.id, win);
    }

    initDesktopIcons() {
        document.querySelectorAll('.desktop-icon').forEach(icon => {
            icon.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const windowId = icon.dataset.window + '-window';
                this.openWindow(windowId);
            });
        });
    }

    initStartMenu() {
        const startButton = document.getElementById('start-button');
        const startMenu = document.getElementById('start-menu');

        if (startButton && startMenu) {
            startButton.addEventListener('click', (e) => {
                e.stopPropagation();
                startMenu.classList.toggle('open');
            });

            document.querySelectorAll('.start-menu-item').forEach(item => {
                item.addEventListener('click', () => {
                    const windowId = item.dataset.window + '-window';
                    this.openWindow(windowId);
                    startMenu.classList.remove('open');
                });
            });

            // Fermer le menu si on clique ailleurs
            document.addEventListener('click', (e) => {
                if (!startButton.contains(e.target) && !startMenu.contains(e.target)) {
                    startMenu.classList.remove('open');
                }
            });
        }
    }

    initClock() {
        const clock = document.getElementById('clock');
        if (clock) {
            const updateClock = () => {
                const now = new Date();
                clock.textContent = now.toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
            };
            updateClock();
            setInterval(updateClock, 1000);
        }
    }

    openWindow(windowId) {
        const win = document.getElementById(windowId);
        if (!win) {
            console.error('Window not found:', windowId);
            return;
        }

        win.style.display = 'flex';
        this.focusWindow(win);
        this.updateTaskbar();
    }

    closeWindow(win) {
        win.style.display = 'none';
        this.updateTaskbar();
    }

    focusWindow(win) {
        document.querySelectorAll('.window').forEach(w => w.classList.remove('active'));
        win.classList.add('active');
        APP_STATE.highestZIndex += 10;
        win.style.zIndex = APP_STATE.highestZIndex;
    }

    updateTaskbar() {
        const taskbarItems = document.getElementById('taskbar-items');
        if (!taskbarItems) return;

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
                button.addEventListener('click', () => this.focusWindow(win));
                taskbarItems.appendChild(button);
            }
        });
    }

    setupWindowControls(win) {
        const closeBtn = win.querySelector('.close-btn');

        if (closeBtn) {
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.closeWindow(win);
            });
        }

        win.addEventListener('mousedown', () => this.focusWindow(win));
    }

    makeWindowDraggable(win) {
        const titleBar = win.querySelector('.title-bar');
        if (!titleBar) return;

        let isDragging = false;
        let offsetX, offsetY;

        titleBar.addEventListener('mousedown', (e) => {
            // Ne pas démarrer le drag si on clique sur un bouton
            if (e.target.classList.contains('title-bar-button')) {
                return;
            }

            isDragging = true;
            offsetX = e.clientX - win.offsetLeft;
            offsetY = e.clientY - win.offsetTop;
            this.focusWindow(win);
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

    makeWindowResizable(win) {
        const handle = win.querySelector('.resize-handle');
        if (!handle) return;

        let isResizing = false;
        let startX, startY, startWidth, startHeight;

        handle.addEventListener('mousedown', (e) => {
            isResizing = true;
            startX = e.clientX;
            startY = e.clientY;
            startWidth = parseInt(win.style.width) || win.offsetWidth;
            startHeight = parseInt(win.style.height) || win.offsetHeight;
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
}

// Instance globale
const windowManager = new WindowManager();
