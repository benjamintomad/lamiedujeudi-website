/* ========== Configuration ========== */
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
    
});