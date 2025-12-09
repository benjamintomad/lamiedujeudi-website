# Guide de test - Chargement JSON

## 🎯 Objectif
Tester le chargement d'un fichier JSON et vérifier que tous les paramètres sont correctement appliqués.

## 📋 Étapes de test

### 1. Préparer un fichier JSON de test

Utilisez le fichier d'exemple fourni : [`example-theme.json`](example-theme.json)

Ou créez votre propre fichier en suivant la documentation : [`FORMAT-JSON.md`](FORMAT-JSON.md)

### 2. Ouvrir l'éditeur avec la console

1. Ouvrez [`editor.html`](editor.html) dans votre navigateur
2. **Ouvrez la console du navigateur :**
   - Chrome/Edge : `F12` ou `Ctrl+Shift+I`
   - Firefox : `F12` ou `Ctrl+Shift+K`
   - Safari : `Cmd+Option+I` (après avoir activé le menu Développeur)

### 3. Charger le fichier JSON

1. Cliquez sur le bouton **📄** dans la section "Actions" de l'éditeur
2. Sélectionnez votre fichier JSON

### 4. Vérifier les logs dans la console

Vous devriez voir apparaître dans l'ordre :

```
📂 Chargement du fichier: example-theme.json
📄 JSON parsé avec succès: {cssVariables: {...}, noise: {...}, ...}
🔍 Validation du snapshot...
✅ Propriétés trouvées: ["cssVariables", "backgroundImage", "backgroundSize", ...]
✅ Variables CSS: 20
✅ Paramètres noise: {enabled: true, type: "bw", ...}
Application du snapshot: {...}
CSS Variable appliquée: --desktop-bg = #008080
CSS Variable appliquée: --window-bg = #c0c0c0
... (toutes les autres variables)
Application des paramètres de noise: {...}
Application du layout des icônes: free
Application de l'espacement des icônes: 20
✅ Snapshot appliqué avec succès
```

### 5. Vérifier visuellement les changements

Après le chargement, vérifiez que :

- [ ] Les **couleurs** ont changé (bureau, fenêtres, barre des tâches)
- [ ] Le **bruit/grain** est visible (si enabled: true)
- [ ] L'**image de fond** est affichée (si définie)
- [ ] Le **layout des icônes** correspond à la valeur chargée
- [ ] Les **contrôles de l'éditeur** affichent les bonnes valeurs

### 6. Tester les contrôles de l'éditeur

Après le chargement, ouvrez les différentes sections et vérifiez que :

- [ ] Les **color pickers** affichent les bonnes couleurs
- [ ] Les **sliders** sont à la bonne position
- [ ] Les **sélecteurs** (dropdowns) ont la bonne valeur sélectionnée
- [ ] La section **Noise** reflète les paramètres chargés

## ❌ Erreurs possibles

### "Fichier JSON invalide"

**Cause** : Erreur de syntaxe dans le JSON

**Solution** :
1. Vérifiez le fichier avec un validateur JSON : https://jsonlint.com/
2. Cherchez les erreurs courantes :
   - Virgules manquantes ou en trop
   - Guillemets mal fermés
   - Accolades `{}` ou crochets `[]` mal fermés

**Console** : Vous verrez le message d'erreur exact

### "Structure JSON invalide"

**Cause** : Le JSON est valide mais la structure ne correspond pas au format attendu

**Solution** :
1. Vérifiez que la propriété `cssVariables` existe
2. Vérifiez que `cssVariables` est un objet `{}`
3. Comparez avec le fichier d'exemple : [`example-theme.json`](example-theme.json)

**Console** : Vous verrez les propriétés manquantes ou incorrectes

### Les changements ne sont pas visibles

**Cause** : Les valeurs sont chargées mais pas appliquées visuellement

**Solution** :
1. Vérifiez la console pour voir si les logs "CSS Variable appliquée" apparaissent
2. Essayez de recharger la page (F5)
3. Vérifiez que les valeurs dans le JSON sont correctes :
   - Les couleurs doivent être au format `#RRGGBB`
   - Les dimensions doivent inclure l'unité : `"2px"` pas `2`
   - Les booléens sont `true`/`false` sans guillemets

### Le bruit ne s'affiche pas

**Cause** : Le noiseManager n'est pas correctement initialisé

**Solution** :
1. Vérifiez que `noise.enabled` est `true` dans le JSON
2. Augmentez les valeurs de `density` et `opacity` (ex: 50 chacun)
3. Vérifiez dans la console si "Application des paramètres de noise" apparaît

## 🧪 Test complet - Checklist

### Avant le chargement
- [ ] L'éditeur est ouvert
- [ ] La console du navigateur est ouverte
- [ ] Vous avez un fichier JSON valide

### Pendant le chargement
- [ ] Le bouton 📄 ouvre le sélecteur de fichier
- [ ] Le fichier se charge sans erreur
- [ ] Une notification "✅ Fichier chargé avec succès !" apparaît

### Après le chargement
- [ ] Tous les logs ✅ sont présents dans la console
- [ ] Aucun message ❌ d'erreur
- [ ] Les changements visuels sont visibles
- [ ] Les contrôles de l'éditeur correspondent aux valeurs chargées

### Test de sauvegarde
- [ ] Cliquez sur "📸 Capturer"
- [ ] Un nouveau fichier JSON est téléchargé
- [ ] Rechargez ce nouveau fichier
- [ ] Tout fonctionne identiquement

## 📝 Rapport de bug

Si le chargement ne fonctionne toujours pas, préparez les informations suivantes :

1. **Fichier JSON utilisé** (copiez le contenu)
2. **Logs de la console** (screenshot ou copie du texte)
3. **Navigateur et version** (ex: Chrome 120, Firefox 121)
4. **Comportement observé** vs **comportement attendu**

## 💡 Astuces

- Utilisez d'abord [`example-theme.json`](example-theme.json) pour vérifier que le système fonctionne
- Modifiez progressivement le fichier exemple pour créer votre thème
- Gardez toujours la console ouverte pendant les tests
- Faites des sauvegardes de vos thèmes qui fonctionnent

## 📚 Documentation

- Format JSON complet : [`FORMAT-JSON.md`](FORMAT-JSON.md)
- Changelog : [`CHANGELOG.md`](CHANGELOG.md)
- Fichier d'exemple : [`example-theme.json`](example-theme.json)
