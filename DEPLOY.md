# Guide de déploiement GitHub Pages

## Méthode 1 : Branche gh-pages (Recommandée)

### Première fois

```bash
# 1. Créer le dépôt sur GitHub (si pas déjà fait)
# Allez sur github.com et créez un nouveau repository

# 2. Dans le dossier export/, initialisez Git
cd export/
git init
git add .
git commit -m "Initial commit - La mie du jeudi website"

# 3. Créez la branche gh-pages
git branch -M gh-pages

# 4. Connectez au dépôt distant
git remote add origin https://github.com/VOTRE-USERNAME/lamiedujeudi.git

# 5. Poussez vers GitHub
git push -u origin gh-pages
```

### Activez GitHub Pages

1. Allez dans **Settings** > **Pages** sur votre dépôt GitHub
2. Sélectionnez la branche **gh-pages**
3. Cliquez sur **Save**
4. Votre site sera disponible à : `https://VOTRE-USERNAME.github.io/lamiedujeudi/`

### Mises à jour ultérieures

Après chaque export :

```bash
cd export/

# Si les images n'ont pas changé, supprimez-les du ZIP avant d'extraire
# pour éviter de ré-uploader 22MB à chaque fois

git add .
git commit -m "Update content - $(date +%Y-%m-%d)"
git push
```

## Méthode 2 : Branche main avec dossier docs/

Si vous préférez garder tout dans main :

```bash
# 1. Créez un dossier docs/ à la racine de votre projet
mkdir docs
cd docs/

# 2. Extrayez le contenu du ZIP ici
# ... extraction ...

# 3. Committez
git add .
git commit -m "Add website to docs/"
git push
```

Puis dans GitHub Settings > Pages, sélectionnez **main branch** / **docs folder**.

## Optimisation pour les grandes images

### Utiliser Git LFS (Large File Storage)

Si vos images sont volumineuses (>5 MB), utilisez Git LFS :

```bash
# Installez Git LFS
git lfs install

# Trackez les images
git lfs track "*.png"
git lfs track "*.jpg"

# Ajoutez .gitattributes
git add .gitattributes

# Committez normalement
git add .
git commit -m "Add LFS support for images"
git push
```

### Ne pas ré-exporter les images

Lors des exports suivants :

1. **NE PAS extraire** les fichiers du dossier `assets/` si les images n'ont pas changé
2. Extraire uniquement `index.html`, `css/` et `js/`
3. Committer uniquement les changements de contenu

Cela évite de re-uploader 22 MB à chaque modification de texte.

## Dépannage

### Le site ne s'affiche pas

- Vérifiez que GitHub Pages est activé dans Settings > Pages
- Attendez 2-3 minutes après le push
- Vérifiez les chemins dans le CSS (doivent être relatifs)

### Images manquantes

- Vérifiez que le dossier `assets/` est bien présent
- Vérifiez les chemins dans `css/custom.css`

### Erreur 404

- Assurez-vous que `index.html` est à la racine du dossier déployé
- Vérifiez le nom de la branche dans Settings > Pages
