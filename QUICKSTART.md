# ⚡ QUICKSTART - Optic 2000 en 5 minutes

## 1️⃣ Créer le projet (1 min)

```bash
npm create vite@latest optic2000 -- --template react
cd optic2000
npm install lucide-react
```

## 2️⃣ Copier les fichiers (1 min)

### Fichiers dans `src/` (créer si besoin)
```
src/
├── App.jsx        ← Copier le contenu de App.jsx
├── index.css      ← Copier le contenu de index.css
└── main.jsx       ← Déjà créé par Vite
```

### Fichiers à la racine
```
optic2000/
├── index.html         ← Copier
├── vite.config.js     ← Copier
├── netlify.toml       ← Copier
├── package.json       ← Remplacer (ou merger)
└── .gitignore         ← Copier
```

## 3️⃣ Tester localement (1 min)

```bash
npm run dev
```

Accéder à: `http://localhost:5173`

### Comptes de test:
- **Admin:** admin@optic2000.fr / Admin123!
- **Membre:** Créer via "S'inscrire"

## 4️⃣ Créer repo GitHub (1 min)

```bash
git init
git add .
git commit -m "Initial commit - Optic 2000 MVP"
git remote add origin https://github.com/USERNAME/optic2000.git
git branch -M main
git push -u origin main
```

## 5️⃣ Déployer sur Netlify (1 min)

### Méthode 1: Via UI (Plus simple)
1. Aller sur https://app.netlify.com
2. Cliquer "Add new site" → "Import an existing project"
3. Sélectionner GitHub + autoriser
4. Choisir le repo `optic2000`
5. Laisser les paramètres par défaut
6. Cliquer "Deploy site" ✅

### Méthode 2: Via CLI (Plus rapide)
```bash
npm install -g netlify-cli
netlify deploy --prod
```

---

## ✅ Vérifier le déploiement

- [ ] Build réussi sur Netlify
- [ ] Site accessible à `https://xxxx-xxxxx.netlify.app`
- [ ] Landing page s'affiche
- [ ] Inscription fonctionne
- [ ] Connexion fonctionne
- [ ] Dashboard fonctionne

---

## 🎨 Customisation rapide

### Changer le titre
`index.html` ligne 8:
```html
<title>🔵 Optic 2000 - Réductions Exclusives</title>
```

### Changer les couleurs (optionnel)
`src/index.css` à la racine:
```css
:root {
  --primary: #1A283E;        /* Bleu nuit */
  --accent: #F4C100;         /* Jaune */
  --secondary: #A3A0CC;      /* Violet */
}
```

### Ajouter un domaine personnalisé
Après déploiement → Netlify Settings → Domain management → Add custom domain

---

## 🐛 Dépannage rapide

**Port 5173 déjà utilisé?**
```bash
npm run dev -- --port 3000
```

**Module lucide-react not found?**
```bash
npm install lucide-react
```

**Build error?**
```bash
npm cache clean --force
npm install
npm run build
```

**Netlify build error?**
- Aller dans "Deploys" tab
- Cliquer sur la dernière build
- Voir les logs pour détails

---

## 📋 Structure finale

```
optic2000/
├── src/
│   ├── App.jsx         (Contenu principal)
│   ├── index.css       (Styles)
│   └── main.jsx        (Créé par Vite)
├── dist/               (Généré au build)
├── node_modules/       (Généré après npm install)
├── index.html
├── vite.config.js
├── package.json
├── netlify.toml
├── .gitignore
└── README.md
```

---

## 🚀 C'est tout!

Votre app est maintenant:
- ✅ Fonctionnelle localement
- ✅ Déployée sur Netlify
- ✅ Accessible au monde entier
- ✅ Avec domaine auto (gratuit)

Prochaines étapes:
1. Tester toutes les fonctionnalités
2. Ajouter votre domaine (optionnel)
3. Documenter pour clients/utilisateurs
4. Planifier phase 2 (Firebase integration)

---

## 💡 Tips

- Netlify déploie **automatiquement** à chaque `git push`
- Les données se sauvegardent dans le **navigateur** (localStorage)
- Videz le cache navigateur pour réinitialiser
- Phase 2: Remplacer localStorage par Firebase

---

**Bonne chance! 🎉**

Pour aide: Voir `DEPLOYMENT_GUIDE_FR.md` ou `README.md`
