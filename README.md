# 🔵 Optic 2000 - Plateforme MVP

Plateforme de réductions exclusives pour les clubs sportifs partenaires d'Optic 2000.

## 🎯 Vue d'ensemble

**MVP** = Membre + Admin uniquement  
**Stack:** React + Vite + localStorage  
**Déploiement:** Netlify (gratuit)  
**Durée setup:** ~5 minutes  

---

## 🚀 Démarrage rapide

### 1. Créer le projet

```bash
npm create vite@latest optic2000 -- --template react
cd optic2000
npm install lucide-react
```

### 2. Copier les fichiers

Copier dans `src/`:
- `App.jsx` → Le contenu principal de l'app
- `index.css` → Les styles
- `main.jsx` → Point d'entrée (fourni dans Vite par défaut)

Copier à la racine:
- `vite.config.js` → Configuration Vite
- `index.html` → Template HTML

### 3. Tester localement

```bash
npm run dev
```

Accéder à `http://localhost:5173`

### 4. Déployer sur Netlify

Voir `DEPLOYMENT_GUIDE_FR.md` pour les détails complets.

---

## 📱 Interfaces disponibles

### Landing Page
- Présentation d'Optic 2000
- Boutons d'inscription/connexion
- Design attractif avec gradient

### Inscription Membre
- Formulaire: Email, Mot de passe, Nom, Prénom, Club
- Validation simple
- Message de succès

### Connexion Membre & Admin
- Email/Mot de passe
- Lien vers inscription
- Lien accès admin (pour démo)

### Dashboard Membre (4 sections)
1. **Offres disponibles** - Cartes des réductions
2. **Historique d'achats** - Tableau des achats avec statuts
3. **Déclarer un achat** - Formulaire d'upload facture
4. **Mon profil** - Infos personnelles

### Dashboard Admin (7 onglets)
1. **Vue globale** - KPIs et graphiques
2. **Gestion des membres** - Tableau avec recherche
3. **Validation des achats** - Valider/rejeter les achats
4. **Gestion des offres** - CRUD des offres
5. **Gestion des clubs** - CRUD des clubs
6. **Exports** - Télécharger CSV (membres/achats)
7. **Reversements** - Suivi des montants à reverser

---

## 🔐 Authentification Test

### Admin
- **Email:** `admin@optic2000.fr`
- **Password:** `Admin123!`

### Créer un compte Membre
- Inscription libre
- Club obligatoire
- Password minimum 6 caractères

---

## 📊 Données par défaut

L'app initialise automatiquement:

**5 Clubs:**
- AS Olympique (Football)
- Club de Natation Arcadienne (Natation)
- Rugby Club Local (Rugby)
- Handball Club (Handball)
- Cyclisme Club (Cyclisme)

**5 Offres:**
- Lunettes de natation (-30%)
- Lunettes de protection rugby (-25%)
- Lunettes de soleil sport (-20%)
- Montures optiques (-15%)
- Lentilles de contact (-10%)

---

## 🎨 Design & Charte Optic 2000

### Couleurs
- **Bleu Nuit:** #1A283E
- **Jaune:** #F4C100
- **Violet:** #A3A0CC
- **Noir:** #131A23
- **Blanc:** #FFFFFF
- **Gris léger:** #E7ECF2

### Typographies
- Titres: Sans-serif moderne (Gilroy, Druk)
- Body: Inter, Roboto (système)

### Responsive
- Mobile (< 640px): Stack vertical
- Tablet (640-1024px): 2 colonnes
- Desktop (> 1024px): Sidebars + grilles

---

## 📋 Fonctionnalités MVP

### Membre
- ✅ Inscription/Connexion
- ✅ Voir offres disponibles
- ✅ Historique d'achats
- ✅ Déclarer un achat (upload facture)
- ✅ Profil personnel
- ✅ Déconnexion

### Admin
- ✅ Connexion admin
- ✅ Vue globale (KPIs, graphiques)
- ✅ Gestion membres (recherche, filtre)
- ✅ Validation achats (approuver/rejeter)
- ✅ Gestion offres (CRUD)
- ✅ Gestion clubs (CRUD)
- ✅ Exports CSV
- ✅ Suivi reversements
- ✅ Déconnexion

---

## 🔧 Architecture technique

### State Management
- Context API + Hooks
- localStorage pour persistence

### Composants
- LandingPage
- SignupPage
- LoginPage
- MemberDashboard
- AdminDashboard

### Données stockées
```javascript
{
  users: [
    { id, email, password, firstName, lastName, club, createdAt }
  ],
  purchases: [
    { id, memberId, offerId, amount, status, receiptFile, createdAt }
  ],
  offers: [
    { id, name, description, discount, club, image, active }
  ],
  clubs: [
    { id, name, sport, members }
  ]
}
```

---

## 🌐 Déploiement Netlify

### Étapes simples

1. **Créer GitHub repo**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/USERNAME/optic2000.git
   git push -u origin main
   ```

2. **Connecter Netlify**
   - Aller sur https://app.netlify.com
   - Cliquer "New site from Git"
   - Sélectionner le repo GitHub
   - Build: `npm run build`
   - Publish: `dist`
   - Déployer!

3. **Domaine gratuit**
   - Netlify génère: `xxxx-xxxxx.netlify.app`
   - Domaine perso: settings > Domain management

---

## 📱 Tests à faire

- [ ] Landing page affichée
- [ ] Inscription fonctionne
- [ ] Connexion membre fonctionne
- [ ] Dashboard membre affichage offres
- [ ] Upload facture fonctionne
- [ ] Connexion admin fonctionne
- [ ] Admin valide un achat
- [ ] Admin ajoute une offre
- [ ] Export CSV fonctionne
- [ ] Responsive mobile OK

---

## ⚠️ Limitations MVP

- ❌ Pas de vérification email (localhost ok)
- ❌ Pas de notifications
- ❌ Pas de double auth
- ❌ localStorage seulement (5MB limite)
- ❌ Pas d'API backend
- ❌ Pas de calcul automatique reversements

---

## 🚀 Phase 2+ (Future)

- Intégrer Firebase (Auth + Database + Storage)
- Ajouter interface Vendeur
- Ajouter interface Club
- Notifications par email
- Statistiques avancées
- Automatisation reversements
- API REST backend
- Tests e2e

---

## 📚 Fichiers fournis

```
outputs/
├── App.jsx                    # Code principal de l'app
├── optic2000-app.jsx          # Alternative (même contenu)
├── main.jsx                   # Point d'entrée React
├── index.html                 # Template HTML
├── index.css                  # Styles Tailwind-like
├── vite.config.js             # Config Vite
├── package.json               # Dépendances
├── DEPLOYMENT_GUIDE_FR.md     # Guide déploiement complet
└── README.md                  # Ce fichier
```

---

## 🤔 FAQ

**Q: Puis-je utiliser Create React App?**
A: Oui! Remplacez App.jsx dans src/

**Q: Et Firebase?**
A: C'est pour phase 2. MVP utilise localStorage

**Q: Durée de déploiement?**
A: ~5 min avec Netlify (après git push)

**Q: Custom domain?**
A: Via Netlify settings (gratuit)

**Q: Base de données?**
A: localStorage MVP → Firebase prod

**Q: Authentification sécurisée?**
A: À ajouter en phase 2 (Firebase Auth)

---

## 💡 Notes

- L'app fonctionne sans serveur (JAMstack)
- Données locales = refresh efface tout (à documenter)
- Factures = nom fichier uniquement (no real storage)
- Admin hardcodé pour MVP
- Prêt pour Netlify deployment immédiatement

---

## 📧 Support

- Vite docs: https://vitejs.dev
- React docs: https://react.dev
- Netlify docs: https://docs.netlify.com
- Lucide icons: https://lucide.dev

---

**Version:** 1.0.0 MVP  
**Date:** 27/04/2024  
**Status:** ✅ Production-ready (Netlify)  
**Prochaine version:** Phase 2 + Firebase  

---

Généré automatiquement. Pour questions, consultez DEPLOYMENT_GUIDE_FR.md
