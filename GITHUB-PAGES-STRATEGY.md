# Stratégie GitHub Pages pour La mie du jeudi

## Vue d'ensemble

Ce document explique la stratégie d'export optimisée pour GitHub Pages.

## 🎯 Objectifs

1. **Séparation des concerns** : Code source (main) vs Site public (gh-pages)
2. **Optimisation des commits** : Ne pas re-uploader les images volumineuses à chaque modification
3. **Workflow simple** : Un clic pour exporter, quelques commandes pour publier

## 📦 Deux modes d'export disponibles

### Mode 1 : Export ZIP classique (bouton 📦)
- Génère `lamiedujeudi-site.zip`
- Contient tous les fichiers (HTML, CSS, JS, images)
- Pour déploiement sur n'importe quel serveur web

### Mode 2 : Export GitHub Pages (bouton 🚀) **RECOMMANDÉ**
- Génère `lamiedujeudi-export.zip` avec fichiers Git additionnels :
  - `.gitignore` : Ignore les fichiers temporaires
  - `DEPLOY.md` : Guide complet de déploiement
  - `README.md` : Documentation du projet
- Optimisé pour GitHub Pages

## 🚀 Workflow recommandé

### Première publication

```bash
# 1. Dans l'éditeur, cliquez sur le bouton 🚀 "Exporter pour GitHub Pages"
# 2. Extrayez lamiedujeudi-export.zip dans le dossier export/

cd export/

# 3. Initialisez Git et créez la branche gh-pages
git init
git add .
git commit -m "Initial commit - La mie du jeudi website"
git branch -M gh-pages

# 4. Créez un dépôt sur GitHub et connectez-le
git remote add origin https://github.com/VOTRE-USERNAME/lamiedujeudi.git

# 5. Poussez vers GitHub
git push -u origin gh-pages

# 6. Sur GitHub : Settings > Pages > Sélectionnez "gh-pages" branch > Save
```

Votre site sera disponible à : `https://VOTRE-USERNAME.github.io/lamiedujeudi/`

### Mises à jour ultérieures

#### Si vous modifiez SEULEMENT le contenu (texte, couleurs, layout)

```bash
# 1. Cliquez sur 🚀 dans l'éditeur
# 2. Extrayez SEULEMENT ces fichiers (PAS assets/) :
#    - index.html
#    - css/*
#    - js/*
#    - README.md
#    - DEPLOY.md

cd export/

git add index.html css/ js/ README.md DEPLOY.md
git commit -m "Update content - $(date +%Y-%m-%d)"
git push
```

**Économie : 22 MB non uploadés !**

#### Si vous modifiez les images

```bash
# 1. Cliquez sur 🚀 dans l'éditeur
# 2. Extrayez TOUT le ZIP (y compris assets/)

cd export/

git add .
git commit -m "Update images and content - $(date +%Y-%m-%d)"
git push
```

## 💡 Optimisations avancées

### Git LFS (Large File Storage)

Pour les très gros fichiers (>50 MB), utilisez Git LFS :

```bash
cd export/

# Installez Git LFS (une seule fois)
git lfs install

# Trackez les fichiers volumineux
git lfs track "*.png"
git lfs track "*.jpg"

# Committez les règles LFS
git add .gitattributes
git commit -m "Add Git LFS support"

# Les futurs commits utiliseront automatiquement LFS
git add .
git commit -m "Update with LFS"
git push
```

### Utilisation de `docs/` dans main

Alternative : garder le site dans le dossier `docs/` de la branche `main` :

```bash
# Structure du projet
/
├── editor.html          # Éditeur (non publié)
├── css/                # CSS de l'éditeur
├── js/                 # JS de l'éditeur
└── docs/               # Site public (publié sur GitHub Pages)
    ├── index.html
    ├── css/
    ├── js/
    └── assets/
```

Configuration GitHub Pages : **main branch** / **docs folder**

## 📊 Comparaison des méthodes

| Méthode | Avantages | Inconvénients |
|---------|-----------|---------------|
| **Branche `gh-pages`** | ✅ Séparation claire<br>✅ Historique indépendant<br>✅ Pas de pollution du code source | ⚠️ Deux branches à gérer |
| **Dossier `docs/` dans `main`** | ✅ Tout dans une branche<br>✅ Plus simple | ⚠️ Mélange code source et site<br>⚠️ Historique Git plus gros |
| **Serveur classique** | ✅ Contrôle total<br>✅ Pas de limites GitHub | ⚠️ Coût hébergement<br>⚠️ Configuration serveur |

## 🔍 Détection des images existantes

L'export en mode Git détecte automatiquement si les images ont déjà été exportées :

```
🖼️ Génération du noise (2000x2000px)...
✓ Noise ajouté au ZIP

🖼️ Export de l'image de fond...
✓ Image de fond ajoutée au ZIP
```

**Note** : En mode navigateur, on ne peut pas vérifier l'existence de fichiers locaux.
La détection se fait manuellement : ne pas extraire `assets/` si les images n'ont pas changé.

## 📝 Structure du ZIP exporté (mode Git)

```
lamiedujeudi-export.zip
├── .gitignore              # Ignore les fichiers temporaires
├── README.md              # Documentation du projet
├── DEPLOY.md              # Guide de déploiement complet
├── index.html
├── css/
│   ├── base.css
│   ├── desktop.css
│   ├── windows.css
│   ├── taskbar.css
│   └── custom.css
├── js/
│   └── site.js
└── assets/
    ├── noise.png          # 14 MB
    └── background.jpg     # 8.8 MB
```

## ✅ Bonnes pratiques

1. **Messages de commit descriptifs** :
   ```bash
   git commit -m "Update about window content"
   git commit -m "Change color scheme to red theme"
   git commit -m "Add new product window"
   ```

2. **Ne pas committer les images si inchangées** :
   - Gain de temps de push
   - Historique Git plus léger
   - Bande passante préservée

3. **Utiliser des tags pour les versions majeures** :
   ```bash
   git tag -a v1.0 -m "Version 1.0 - Launch"
   git push origin v1.0
   ```

4. **Branch protection** :
   - Sur GitHub, protégez la branche `gh-pages` pour éviter les suppressions accidentelles

## 🆘 Dépannage

### Le site ne se charge pas

1. Vérifiez que GitHub Pages est activé : **Settings > Pages**
2. Attendez 2-3 minutes après le push
3. Vérifiez l'URL : `https://USERNAME.github.io/REPO-NAME/`
4. Consultez les logs de build : **Actions** tab sur GitHub

### Images manquantes

1. Vérifiez que `assets/` est bien dans le commit : `git ls-files | grep assets`
2. Vérifiez les chemins dans `css/custom.css` (doivent être relatifs : `../assets/`)
3. Vérifiez la casse des noms de fichiers (Linux/GitHub est sensible à la casse)

### Site trop lent

1. Activez la compression Gzip dans GitHub Pages (automatique)
2. Utilisez Git LFS pour les très gros fichiers
3. Optimisez les images avant l'upload (déjà fait pour le noise)

## 📚 Ressources

- [Documentation GitHub Pages](https://docs.github.com/en/pages)
- [Git LFS Documentation](https://git-lfs.github.com/)
- [Guide Markdown GitHub](https://guides.github.com/features/mastering-markdown/)

---

💡 **Conseil** : Pour des modifications fréquentes du contenu, envisagez d'ajouter un fichier de configuration JSON que vous pouvez éditer sans re-générer tout le site.
