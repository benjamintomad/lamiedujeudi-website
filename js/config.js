/* ===================================
   CONFIGURATION ET CONSTANTES
   =================================== */

// Z-Index Hierarchy - Doit correspondre aux variables CSS
const Z_INDEX = {
    DESKTOP: 0,
    DESKTOP_ICONS: 10,
    WINDOWS_BASE: 100,
    WINDOW_ACTIVE: 200,
    TASKBAR: 1000,
    START_MENU: 1100,
    NOISE_UNDER: 5,
    NOISE_OVER: 10000,
    EDITOR_BUTTON: 99999,
    EDITOR_PANEL: 100000
};

// Configuration globale
const CONFIG = {
    taskbarHeight: 40,
    titleBarHeight: 30,
    windowMinWidth: 300,
    windowMinHeight: 200,
    defaultWindowWidth: 600,
    defaultWindowHeight: 400
};

// État global de l'application
const APP_STATE = {
    highestZIndex: Z_INDEX.WINDOWS_BASE,
    isDragging: false,
    isResizing: false,
    currentWindow: null,
    openWindows: new Set()
};
