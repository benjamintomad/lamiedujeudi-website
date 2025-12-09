# Changelog - Corrections de l'éditeur

## 🆕 Dernières modifications

### Amélioration du chargement JSON
**Amélioré** : Le système de chargement de fichier JSON a été renforcé avec validation et débogage détaillé.

**Nouvelles fonctionnalités** :
- ✅ Validation automatique de la structure JSON
- ✅ Messages d'erreur détaillés dans la console
- ✅ Logs de débogage pour chaque étape du chargement
- ✅ Support complet des layouts d'icônes (free/grid/list)
- ✅ Support complet de l'espacement des icônes

**Fichiers modifiés** :
- ✅ [`js/editor.js`](js/editor.js) - Ajout de `validateSnapshot()`, amélioration de `loadFromFile()` et `applySnapshot()`

**Fichiers créés** :
- ✅ [`example-theme.json`](example-theme.json) - Fichier d'exemple de thème
- ✅ [`FORMAT-JSON.md`](FORMAT-JSON.md) - Documentation complète du format JSON

**Comment déboguer** :
1. Ouvrez la console du navigateur (F12)
2. Chargez votre fichier JSON
3. Suivez les messages de log :
   - 📂 → Fichier en lecture
   - 📄 → JSON parsé
   - 🔍 → Validation en cours
   - ✅ → Propriétés appliquées
   - ❌ → Erreur détectée

---

### Simple clic sur les icônes
**Changé** : Les icônes du bureau s'ouvrent maintenant avec un **simple clic** au lieu d'un double-clic.

**Fichiers modifiés** :
- ✅ [`js/windows.js`](js/windows.js) - `addEventListener('click')` au lieu de `dblclick`

### Un seul bouton fermer
**Simplifié** : Les fenêtres n'ont plus qu'un **seul bouton fermer (×)** au lieu de trois boutons (minimiser, maximiser, fermer).

**Fichiers modifiés** :
- ✅ [`editor.html`](editor.html) - Suppression des boutons minimize et maximize
- ✅ [`index-new.html`](index-new.html) - Suppression des boutons minimize et maximize
- ✅ [`js/windows.js`](js/windows.js) - Suppression de la gestion des boutons minimize et maximize

---

## ✅ Problèmes corrigés

### 1. Ouverture des fenêtres au clic sur icône
**Problème** : Les fenêtres ne s'ouvraient pas après avoir double-cliqué sur une icône.

**Solution** :
- Créé `js/windows.js` avec une classe `WindowManager` dédiée
- Gestion complète des événements de fenêtres (drag, resize, focus)
- Initialisation correcte des icônes du bureau avec double-clic
- Gestion du menu démarrer et de la barre des tâches

**Fichiers modifiés** :
- ✅ Créé [`js/windows.js`](js/windows.js)
- ✅ Modifié [`editor.html`](editor.html) - Import du fichier windows.js

---

### 2. Chargement de fichier JSON
**Problème** : Pas de possibilité de charger un fichier JSON comme avant.

**Solution** :
- Ajouté un bouton "📄 Charger depuis fichier" dans les actions
- Implémenté `triggerFileLoad()` qui ouvre un sélecteur de fichier
- Implémenté `loadFromFile()` qui lit le fichier JSON
- Implémenté `applySnapshot()` qui applique tous les paramètres
- Mise à jour automatique de tous les contrôles de l'éditeur

**Nouvelles fonctions dans `js/editor.js`** :
- `triggerFileLoad()` - Ouvre le sélecteur de fichier
- `loadFromFile(file)` - Charge et parse le JSON
- `applySnapshot(snapshot)` - Applique tous les paramètres
- `updateNoiseControls(noiseSettings)` - Met à jour les contrôles du noise
- `updateAllEditorControls()` - Met à jour tous les contrôles

**Fichiers modifiés** :
- ✅ Modifié [`js/editor.js`](js/editor.js) - Ajout des fonctions de chargement
- ✅ Modifié [`editor.html`](editor.html) - Ajout du bouton load-file-btn

---

### 3. Contrôles manquants

#### A) Bord arrondi des fenêtres
**Ajouté** : Slider pour contrôler le `--window-border-radius` (0-20px)

**Emplacement dans l'éditeur** : Section "🪟 Fenêtres"

#### B) Disposition des icônes
**Ajouté** :
- Sélecteur de layout : Libre / Grille / Liste
- Slider d'espacement entre icônes (5-50px)

**Emplacement dans l'éditeur** : Section "📐 Disposition des icônes"

**Fonctions** :
- `applyIconLayout(layout)` - Change la classe CSS du desktop
- `applyIconSpacing(spacing)` - Applique l'espacement via variable CSS

#### C) Police personnalisée
**Ajouté** :
- Option "Police personnalisée" dans le sélecteur
- Upload de fichier de police (.woff, .woff2, .ttf, .otf)
- Champ pour URL Google Fonts
- Bouton "Appliquer" pour Google Fonts

**Emplacement dans l'éditeur** : Section "🔤 Typographie"

**Fonctions** :
- `handleCustomFontUpload(file)` - Charge et applique une police locale
- `applyGoogleFont(url)` - Charge et applique une Google Font
- Génération automatique de `@font-face`
- Sauvegarde dans localStorage

**Fichiers modifiés** :
- ✅ Modifié [`js/editor.js`](js/editor.js) - Ajout de `initExtraControls()`
- ✅ Modifié [`editor.html`](editor.html) - Ajout des nouveaux contrôles

---

## 📋 Récapitulatif des fichiers

### Nouveaux fichiers
- [`js/windows.js`](js/windows.js) - Gestionnaire de fenêtres

### Fichiers modifiés
- [`editor.html`](editor.html)
  - Import de `windows.js`
  - Ajout bouton "Charger depuis fichier"
  - Ajout section "Fenêtres" (bord arrondi)
  - Ajout section "Disposition des icônes"
  - Expansion section "Typographie" (police perso)
  - Script simplifié avec initialisation propre

- [`js/editor.js`](js/editor.js)
  - Ajout `triggerFileLoad()`, `loadFromFile()`, `applySnapshot()`
  - Ajout `updateNoiseControls()`, `updateAllEditorControls()`
  - Ajout `handleCustomFontUpload()`, `applyGoogleFont()`
  - Ajout `initExtraControls()`, `applyIconLayout()`, `applyIconSpacing()`
  - Expansion de `captureSnapshot()` pour inclure les polices

---

## 🧪 Tests à effectuer

1. ✅ Double-cliquer sur une icône → La fenêtre s'ouvre
2. ✅ Cliquer sur le bouton 📄 → Sélectionner un fichier JSON → Tous les paramètres sont appliqués
3. ✅ Modifier le bord arrondi des fenêtres → Les fenêtres changent
4. ✅ Changer le layout des icônes → Le bureau se réorganise
5. ✅ Uploader une police → La police change
6. ✅ Entrer une URL Google Fonts → La police change

---

## 🚀 Utilisation

### Pour ouvrir l'éditeur :
1. Ouvrez [`editor.html`](editor.html) dans votre navigateur
2. Cliquez sur le bouton ⚙️ en haut à droite

### Pour charger un look depuis JSON :
1. Cliquez sur le bouton 📄 dans les actions
2. Sélectionnez votre fichier JSON
3. Tous les paramètres sont appliqués automatiquement

### Pour uploader une police personnalisée :
1. Sélectionnez "Police personnalisée" dans le menu déroulant
2. Cliquez sur "Choisir un fichier" et sélectionnez votre fichier de police
3. La police est automatiquement appliquée

### Pour utiliser une Google Font :
1. Sélectionnez "Police personnalisée" dans le menu déroulant
2. Collez l'URL de Google Fonts dans le champ
3. Cliquez sur "Appliquer"

---

## 📝 Notes techniques

- Tous les paramètres sont sauvegardés dans `localStorage`
- Le chargement JSON fusionne les nouveaux paramètres avec l'existant
- Les polices personnalisées sont converties en base64 et stockées
- Le système de z-index est maintenu via les variables CSS
- Les logs de débogage sont dans la console (`console.log`)
