# Guide : Publier sur GitHub Pages via VSCode GUI

## 🎯 Méthode simple sans ligne de commande

### Étape 1 : Préparer le dossier export/

1. Dans l'éditeur, clique sur **🚀 Exporter pour GitHub Pages**
2. Télécharge `lamiedujeudi-export.zip`
3. **Extrais TOUT le contenu** dans le dossier `export/`

### Étape 2 : Initialiser Git dans VSCode

1. Ouvre VSCode
2. **File** > **Open Folder** > Sélectionne le dossier `export/`
3. Dans la barre latérale, clique sur l'icône **Source Control** (3ème icône, ressemble à une branche)
4. Clique sur **Initialize Repository**

✅ Le dossier `export/` est maintenant un dépôt Git !

### Étape 3 : Faire le premier commit

1. Dans **Source Control**, tu verras tous les fichiers en "Changes"
2. Survole **Changes** et clique sur le **+** pour tout ajouter (stage all)
3. En haut, dans la zone de texte "Message", écris :
   ```
   Initial commit - La mie du jeudi website
   ```
4. Clique sur **Commit** (✓ en haut) ou **Ctrl+Enter**

### Étape 4 : Créer un dépôt sur GitHub

#### Option A : Via VSCode (recommandé)

1. Dans **Source Control**, clique sur **Publish to GitHub**
2. Choisis **Publish to GitHub public repository**
3. Nomme le repo : `lamiedujeudi` (ou autre nom)
4. VSCode va créer le repo et pousser le code automatiquement
5. ⚠️ **IMPORTANT** : Note l'URL du repo créé

#### Option B : Via le site GitHub

1. Va sur [github.com](https://github.com)
2. Clique sur **+** > **New repository**
3. Nom : `lamiedujeudi`
4. **Public** (obligatoire pour GitHub Pages gratuit)
5. **NE COCHE PAS** "Initialize with README"
6. Clique sur **Create repository**
7. **Copie l'URL** : `https://github.com/TON-USERNAME/lamiedujeudi.git`

##### Connecter VSCode au dépôt GitHub :

8. Dans VSCode, ouvre le **Terminal** : **Terminal** > **New Terminal**
9. Tape :
   ```bash
   git remote add origin https://github.com/TON-USERNAME/lamiedujeudi.git
   ```
10. Ferme le terminal

### Étape 5 : Renommer la branche en `gh-pages`

⚠️ **CRITIQUE** : GitHub Pages nécessite une branche `gh-pages`

#### Via le Terminal VSCode (le plus simple) :

1. **Terminal** > **New Terminal**
2. Tape :
   ```bash
   git branch -M gh-pages
   ```
3. Ferme le terminal

#### Via la GUI VSCode (si tu préfères) :

1. En bas à gauche de VSCode, tu vois **main** (ou **master**)
2. Clique dessus
3. **Create new branch from...**
4. Nom : `gh-pages`
5. Sélectionne `main` comme source
6. Dans **Source Control**, clique sur **...** (trois points) > **Branch** > **Delete Branch** > Sélectionne `main`

### Étape 6 : Pousser vers GitHub

#### Via le bouton (le plus simple) :

1. Dans **Source Control**, en haut à droite, clique sur **...** (trois points)
2. **Push**
3. VSCode demande confirmation → **OK**

#### Via le bouton dans la barre de status :

1. En bas de VSCode, tu verras une flèche ↑ avec un chiffre
2. Clique dessus pour push

### Étape 7 : Activer GitHub Pages

1. Va sur ton dépôt GitHub : `https://github.com/TON-USERNAME/lamiedujeudi`
2. Clique sur **Settings** (en haut à droite)
3. Dans le menu de gauche, clique sur **Pages**
4. Sous **Source** :
   - **Branch** : Sélectionne `gh-pages`
   - **Folder** : Sélectionne `/ (root)`
5. Clique sur **Save**

🎉 Ton site sera disponible dans 2-3 minutes à :
```
https://TON-USERNAME.github.io/lamiedujeudi/
```

L'URL exacte s'affiche en vert sur la page Settings > Pages.

---

## 🔄 Mises à jour futures (méthode simple)

### Quand tu modifies seulement le contenu (pas les images) :

#### 1. Export et extraction sélective

1. Clique sur **🚀** dans l'éditeur
2. **N'extrais PAS** le dossier `assets/` pour économiser du temps
3. Extrais seulement :
   - `index.html`
   - Dossier `css/`
   - Dossier `js/`
   - `README.md`
   - `DEPLOY.md`

⚠️ Remplace les fichiers existants dans `export/`

#### 2. Commit dans VSCode

1. Ouvre le dossier `export/` dans VSCode
2. **Source Control** : Tu verras les fichiers modifiés (en jaune)
3. Clique sur **+** pour stage tous les changements
4. Message :
   ```
   Update content - 2025-12-10
   ```
   (Change la date)
5. **Commit** (✓)

#### 3. Push

1. Clique sur **...** > **Push**

   **OU**

   Clique sur la flèche ↑ en bas de VSCode

2. Attends 2-3 minutes
3. Ton site est mis à jour !

### Quand tu modifies les images :

Fais la même chose mais **extrais TOUT le ZIP** (y compris `assets/`).

---

## 🆘 Problèmes fréquents et solutions

### ❌ "Push rejected" ou "Permission denied"

**Cause** : VSCode n'est pas authentifié avec GitHub

**Solution** :

1. VSCode affiche une popup : "GitHub wants to sign in"
2. Clique sur **Allow**
3. Autorise VSCode dans ton navigateur
4. Ferme le navigateur, retourne sur VSCode
5. Re-essaye le push

### ❌ "The current branch gh-pages has no upstream branch"

**Solution** :

1. Ouvre **Terminal** dans VSCode
2. Tape :
   ```bash
   git push -u origin gh-pages
   ```
3. Ferme le terminal
4. Les prochains push se feront avec le bouton ↑

### ❌ Le site n'est pas accessible après activation

**Solutions** :

1. Attends 5 minutes (GitHub peut être lent)
2. Vérifie l'URL exacte sur **Settings** > **Pages**
3. Vérifie que tu as bien sélectionné la branche `gh-pages`
4. Va dans l'onglet **Actions** sur GitHub pour voir les logs de build
5. Si erreur 404 : Vérifie que `index.html` est bien à la racine du dossier `export/`

### ❌ "Images missing" ou images cassées

**Cause** : Les chemins ne sont pas corrects

**Solution** :

1. Ouvre `export/css/custom.css`
2. Vérifie que les chemins commencent par `../assets/` :
   ```css
   background-image: url('../assets/background.jpg');
   background-image: url('../assets/noise.png');
   ```
3. Commit et push la correction

### ❌ Impossible de créer la branche `gh-pages`

**Solution alternative** : Utiliser le dossier `docs/` dans `main`

1. Ne crée PAS de branche `gh-pages`
2. Laisse la branche `main`
3. Crée un dossier `docs/` à la racine de ton projet
4. Extrais le ZIP dans `docs/` au lieu de `export/`
5. Sur GitHub Pages : **Settings** > **Pages**
   - **Branch** : `main`
   - **Folder** : `/docs`

---

## 📋 Checklist rapide

- [ ] Exporter avec 🚀
- [ ] Extraire dans `export/`
- [ ] Ouvrir `export/` dans VSCode
- [ ] Initialize Repository (si première fois)
- [ ] Commit tous les fichiers
- [ ] Publier sur GitHub (bouton ou créer le repo manuellement)
- [ ] Renommer la branche en `gh-pages` : `git branch -M gh-pages`
- [ ] Push : `git push -u origin gh-pages`
- [ ] GitHub : **Settings** > **Pages** > Branch = `gh-pages` > **Save**
- [ ] Attendre 2-3 minutes
- [ ] Visiter l'URL !

---

## 🎥 Flux visuel simplifié

```
┌─────────────────────┐
│  Éditeur (editor)   │
│  Cliquer sur 🚀     │
└──────────┬──────────┘
           │
           v
┌─────────────────────┐
│  Télécharger ZIP    │
│ lamiedujeudi-export │
└──────────┬──────────┘
           │
           v
┌─────────────────────┐
│  Extraire dans      │
│    export/          │
└──────────┬──────────┘
           │
           v
┌─────────────────────┐
│  VSCode             │
│  1. Source Control  │
│  2. Initialize Repo │
│  3. Commit          │
└──────────┬──────────┘
           │
           v
┌─────────────────────┐
│  Terminal VSCode    │
│ git branch -M       │
│   gh-pages          │
└──────────┬──────────┘
           │
           v
┌─────────────────────┐
│  Publish to GitHub  │
│  (bouton VSCode)    │
└──────────┬──────────┘
           │
           v
┌─────────────────────┐
│  GitHub.com         │
│  Settings > Pages   │
│  Branch: gh-pages   │
└──────────┬──────────┘
           │
           v
┌─────────────────────┐
│   🎉 SITE EN LIGNE  │
│  USERNAME.github.io │
│    /lamiedujeudi    │
└─────────────────────┘
```

---

## 💡 Astuces VSCode

### Raccourcis clavier utiles :

- **Ctrl+Shift+G** : Ouvrir Source Control
- **Ctrl+Enter** : Commit
- **Ctrl+`** : Ouvrir/fermer le Terminal
- **Ctrl+Shift+P** : Command Palette (pour tout)

### Extensions recommandées :

- **GitHub Pull Requests** (déjà installé si tu as VSCode récent)
- **GitLens** : Pour voir l'historique Git visuellement

### Command Palette (si tu préfères) :

1. **Ctrl+Shift+P**
2. Tape "Git: Publish Branch" → Entrée
3. Sélectionne GitHub
4. C'est fait !

---

Besoin d'aide ? Dis-moi où tu bloques exactement ! 🚀
