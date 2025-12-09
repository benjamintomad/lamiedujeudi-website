# Format du fichier JSON pour les thèmes

## 📋 Structure complète

```json
{
  "cssVariables": {
    "--desktop-bg": "#008080",
    "--window-bg": "#c0c0c0",
    "--window-content-bg": "#ffffff",
    "--window-border": "#ffffff",
    "--window-border-dark": "#808080",
    "--title-bar-active": "#000080",
    "--title-bar-text": "#ffffff",
    "--button-bg": "#c0c0c0",
    "--button-hover": "#e0e0e0",
    "--taskbar-bg": "#c0c0c0",
    "--text-color": "#000000",
    "--main-font": "Arial, sans-serif",
    "--icon-border-color": "#000000",
    "--icon-border-width": "2px",
    "--icon-text-color": "#ffffff",
    "--taskbar-border-color": "#ffffff",
    "--taskbar-border-width": "2px",
    "--taskbar-button-border-color": "#808080",
    "--taskbar-button-border-width": "1px",
    "--window-border-radius": "0px"
  },
  "backgroundImage": "",
  "backgroundSize": "cover",
  "backgroundPosition": "center",
  "backgroundRepeat": "no-repeat",
  "noise": {
    "enabled": true,
    "type": "bw",
    "size": 1,
    "density": 30,
    "opacity": 20,
    "blur": 0,
    "color": "#808080",
    "position": "desktop"
  },
  "customFont": {
    "data": null,
    "format": null,
    "name": null
  },
  "googleFont": {
    "url": null,
    "name": null
  },
  "iconLayout": "free",
  "iconSpacing": 20,
  "timestamp": "2025-12-09T12:00:00.000Z"
}
```

## 🔑 Propriétés principales

### `cssVariables` (obligatoire)
Objet contenant toutes les variables CSS personnalisées.

**Variables de couleurs :**
- `--desktop-bg` : Couleur du bureau
- `--window-bg` : Couleur de fond des fenêtres
- `--window-content-bg` : Couleur du contenu des fenêtres
- `--window-border` : Couleur de la bordure claire des fenêtres
- `--window-border-dark` : Couleur de la bordure sombre des fenêtres
- `--title-bar-active` : Couleur de la barre de titre active
- `--title-bar-text` : Couleur du texte de la barre de titre
- `--button-bg` : Couleur de fond des boutons
- `--button-hover` : Couleur des boutons au survol
- `--taskbar-bg` : Couleur de la barre des tâches
- `--text-color` : Couleur du texte principal
- `--icon-border-color` : Couleur de la bordure des icônes
- `--icon-text-color` : Couleur du texte des icônes
- `--taskbar-border-color` : Couleur de la bordure de la barre des tâches
- `--taskbar-button-border-color` : Couleur de la bordure des boutons de la barre des tâches

**Variables de dimensions :**
- `--icon-border-width` : Épaisseur de la bordure des icônes (ex: "2px")
- `--taskbar-border-width` : Épaisseur de la bordure de la barre des tâches (ex: "2px")
- `--taskbar-button-border-width` : Épaisseur de la bordure des boutons (ex: "1px")
- `--window-border-radius` : Rayon de courbure des fenêtres (ex: "0px" pour carré, "8px" pour arrondi)

**Variables de typographie :**
- `--main-font` : Police principale (ex: "Arial, sans-serif")

### `backgroundImage` (optionnel)
URL ou chemin de l'image de fond du bureau. Peut être vide `""` pour aucune image.

### `backgroundSize` (optionnel)
Taille de l'image de fond. Valeurs possibles :
- `"cover"` : Couvre tout l'écran
- `"contain"` : Contient dans l'écran
- `"auto"` : Taille originale
- Dimensions personnalisées (ex: `"100px 200px"`)

### `backgroundPosition` (optionnel)
Position de l'image de fond. Valeurs possibles :
- `"center"`, `"top"`, `"bottom"`, `"left"`, `"right"`
- Combinaisons (ex: `"center top"`)
- Pourcentages (ex: `"50% 50%"`)

### `backgroundRepeat` (optionnel)
Répétition de l'image de fond. Valeurs possibles :
- `"no-repeat"` : Pas de répétition
- `"repeat"` : Répétition horizontale et verticale
- `"repeat-x"` : Répétition horizontale uniquement
- `"repeat-y"` : Répétition verticale uniquement

### `noise` (optionnel)
Paramètres de l'effet de grain/bruit :
- `enabled` : Activer le bruit (true/false)
- `type` : Type de bruit
  - `"bw"` : Noir et blanc
  - `"color"` : Couleur personnalisée
- `size` : Taille des pixels de bruit (1-10)
- `density` : Densité du bruit (0-100)
- `opacity` : Opacité du calque de bruit (0-100)
- `blur` : Flou appliqué (0-10)
- `color` : Couleur du bruit (uniquement si type = "color")
- `position` : Position du calque
  - `"desktop"` : Derrière les fenêtres
  - `"top"` : Au-dessus de tout

### `customFont` (optionnel)
Police personnalisée uploadée :
- `data` : Données de la police en base64
- `format` : Format de la police ("woff", "woff2", "truetype", "opentype")
- `name` : Nom de la police

**Note :** Si vous n'avez pas de police personnalisée, laissez tous les champs à `null`.

### `googleFont` (optionnel)
Police Google Fonts :
- `url` : URL de la Google Font (ex: "https://fonts.googleapis.com/css2?family=Roboto")
- `name` : Nom de la police (ex: "Roboto")

**Note :** Si vous n'utilisez pas de Google Font, laissez les champs à `null`.

### `iconLayout` (optionnel)
Disposition des icônes sur le bureau :
- `"free"` : Positionnement libre
- `"grid"` : Grille automatique
- `"list"` : Liste verticale

### `iconSpacing` (optionnel)
Espacement entre les icônes en pixels (nombre entre 5 et 50).

### `timestamp` (optionnel)
Date et heure de création du thème au format ISO 8601.

## 💾 Comment créer un fichier JSON

### Méthode 1 : Export depuis l'éditeur
1. Ouvrez [editor.html](editor.html)
2. Configurez votre thème dans l'éditeur
3. Cliquez sur le bouton "📸 Capturer" pour créer un snapshot
4. Le fichier JSON sera généré et téléchargé automatiquement

### Méthode 2 : Créer manuellement
1. Copiez la structure d'exemple ci-dessus
2. Modifiez les valeurs selon vos besoins
3. Sauvegardez dans un fichier avec l'extension `.json`
4. Assurez-vous que le JSON est valide (utilisez un validateur JSON en ligne si besoin)

## 📂 Comment charger un fichier JSON

1. Ouvrez [editor.html](editor.html)
2. Cliquez sur le bouton "📄" (Charger depuis fichier)
3. Sélectionnez votre fichier `.json`
4. Le thème sera automatiquement appliqué

## 🐛 Débogage

Si le chargement ne fonctionne pas :

1. **Ouvrez la console du navigateur** (F12)
2. Regardez les messages de log :
   - `📂 Chargement du fichier:` → Fichier en cours de lecture
   - `📄 JSON parsé avec succès:` → JSON valide
   - `🔍 Validation du snapshot...` → Vérification de la structure
   - `✅ Propriétés trouvées:` → Liste des propriétés détectées
   - `❌ Structure JSON invalide` → Problème de structure
   - `❌ Fichier JSON invalide` → Erreur de syntaxe

3. **Erreurs courantes :**
   - Virgule manquante ou en trop
   - Guillemets mal fermés
   - Accolades ou crochets mal fermés
   - Propriété `cssVariables` manquante ou vide

4. **Validation JSON :**
   - Utilisez un validateur en ligne comme [JSONLint](https://jsonlint.com/)
   - Vérifiez que votre fichier respecte la structure ci-dessus

## 📋 Exemple minimal

Voici la structure minimale pour un fichier JSON valide :

```json
{
  "cssVariables": {
    "--desktop-bg": "#008080",
    "--window-bg": "#c0c0c0"
  }
}
```

Toutes les autres propriétés sont optionnelles et peuvent être omises.

## 📝 Notes importantes

- Les couleurs doivent être au format hexadécimal (`#RRGGBB`)
- Les dimensions doivent inclure l'unité (ex: `"2px"`, pas juste `2`)
- Les valeurs booléennes sont `true` ou `false` (sans guillemets)
- Les valeurs `null` doivent être écrites sans guillemets
- Le fichier doit être encodé en UTF-8

## 🔗 Fichier d'exemple

Un fichier d'exemple complet est disponible : [example-theme.json](example-theme.json)
