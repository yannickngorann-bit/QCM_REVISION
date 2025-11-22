# 🎓 Application QCM de Révision

Application web complète pour créer et passer des quiz de type Vrai/Faux avec interface d'administration.

## 📋 Fonctionnalités

### Interface Étudiant
- ✅ Passer des quiz par catégorie ou mode aléatoire
- ✅ Affichage du score avec code couleur (vert/orange/rouge)
- ✅ Correction détaillée avec explications
- ✅ Historique des sessions
- ✅ Statistiques globales

### Interface Admin
- ✅ Authentification sécurisée (JWT)
- ✅ CRUD complet des questions
- ✅ Gestion des catégories
- ✅ Activation/désactivation des questions
- ✅ Visualisation de l'historique des quiz

## 🛠️ Technologies

**Backend:**
- Node.js + Express
- MySQL
- JWT pour l'authentification
- bcrypt pour le hashage des mots de passe

**Frontend:**
- React 18
- React Router 6
- TailwindCSS
- Axios

## 📦 Installation

### Prérequis
- Node.js (v16 ou supérieur)
- MySQL (v8 ou supérieur)
- npm ou yarn

### Étape 1: Configuration de la base de données

1. Créez une base de données MySQL:
```sql
CREATE DATABASE qcm_revision CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. Importez le schéma:
```bash
mysql -u root -p qcm_revision < database_schema.sql
```

Cela créera les tables et insérera des données de test, y compris un compte admin par défaut:
- **Username:** admin
- **Mot de passe:** admin123

### Étape 2: Installation du Backend

1. Naviguez vers le dossier backend:
```bash
cd backend
```

2. Installez les dépendances:
```bash
npm install
```

3. Configurez le fichier `.env` (déjà présent):
```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=qcm_revision
JWT_SECRET=changez_ce_secret_en_production_qcm_2024
PORT=5000
FRONTEND_URL=http://localhost:5173
```

⚠️ **IMPORTANT:** Changez `JWT_SECRET` en production!

4. Démarrez le serveur:
```bash
npm start
```

Le backend sera accessible sur `http://localhost:5000`

### Étape 3: Installation du Frontend

1. Ouvrez un nouveau terminal et naviguez vers le dossier frontend:
```bash
cd frontend
```

2. Installez les dépendances:
```bash
npm install
```

3. Vérifiez le fichier `.env` (déjà présent):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Démarrez le serveur de développement:
```bash
npm run dev
```

Le frontend sera accessible sur `http://localhost:5173`

## 🚀 Utilisation

### Accès Étudiant
1. Ouvrez `http://localhost:5173`
2. Sélectionnez une catégorie ou cliquez sur "Quiz Aléatoire"
3. Répondez aux questions (VRAI/FAUX)
4. Consultez votre score et la correction détaillée

### Accès Admin
1. Cliquez sur "Admin" dans la navigation
2. Connectez-vous avec:
   - Username: `admin`
   - Mot de passe: `admin123`
3. Gérez les questions depuis le tableau de bord

## 📊 Structure de la Base de Données

- **categories**: Catégories de questions
- **questions**: Questions avec réponse VRAI/FAUX et explications
- **sessions_quiz**: Historique des tentatives
- **reponses_detaillees**: Détails des réponses par session
- **admins**: Comptes administrateurs

## 🔌 API Endpoints

### Authentification
- `POST /api/auth/login` - Connexion admin
- `POST /api/auth/register` - Créer un admin (protégé)

### Catégories
- `GET /api/categories` - Liste des catégories
- `POST /api/categories` - Créer une catégorie (protégé)
- `PUT /api/categories/:id` - Modifier (protégé)
- `DELETE /api/categories/:id` - Supprimer (protégé)

### Questions
- `GET /api/questions` - Liste des questions (filtres: categorie_id, active)
- `POST /api/questions` - Créer une question (protégé)
- `PUT /api/questions/:id` - Modifier (protégé)
- `DELETE /api/questions/:id` - Supprimer (protégé)
- `POST /api/questions/import` - Import en masse (protégé)

### Quiz
- `POST /api/quiz/submit` - Soumettre un quiz
- `GET /api/quiz/history` - Historique (limit, offset)
- `GET /api/quiz/stats` - Statistiques globales

## 🌐 Déploiement en Production

### Option 1: Railway (Backend)

1. Créez un compte sur [Railway.app](https://railway.app)
2. Créez un nouveau projet MySQL
3. Créez un nouveau service Node.js
4. Connectez votre dépôt GitHub
5. Configurez les variables d'environnement:
   - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
   - `JWT_SECRET` (nouveau secret sécurisé)
   - `FRONTEND_URL` (URL de votre frontend déployé)
6. Railway déploiera automatiquement

### Option 2: Render (Backend)

1. Créez un compte sur [Render.com](https://render.com)
2. Créez une base de données PostgreSQL ou MySQL
3. Créez un nouveau Web Service
4. Connectez votre dépôt
5. Configurez les variables d'environnement
6. Déployez

### Frontend (Netlify/Vercel)

1. Buildez le frontend:
```bash
cd frontend
npm run build
```

2. Le dossier `dist/` contient les fichiers statiques

3. Déployez sur Netlify ou Vercel:
   - Netlify: Glissez-déposez le dossier `dist/`
   - Vercel: `vercel --prod`

4. Configurez la variable d'environnement:
   - `VITE_API_URL`: URL de votre backend déployé

## 🔒 Sécurité

- Les mots de passe sont hashés avec bcrypt
- Les routes admin sont protégées par JWT
- CORS configuré pour votre domaine frontend
- Validation des entrées côté serveur

⚠️ **Changez le mot de passe admin par défaut après la première connexion!**

## 📝 Ajouter des Questions

### Via l'Interface Admin
1. Connectez-vous à l'interface admin
2. Cliquez sur "Gérer les Questions"
3. Cliquez sur "Nouvelle Question"
4. Remplissez le formulaire

### Via Import en Masse (API)
Endpoint: `POST /api/questions/import`

Format JSON:
```json
[
  {
    "categorie_id": 1,
    "question": "La Terre est ronde",
    "reponse_correcte": "VRAI",
    "explication": "La Terre est un géoïde",
    "active": true
  }
]
```

## 🐛 Dépannage

### Erreur de connexion à la base de données
- Vérifiez que MySQL est démarré
- Vérifiez les identifiants dans `backend/.env`
- Vérifiez que la base `qcm_revision` existe

### Le frontend ne se connecte pas au backend
- Vérifiez que le backend est démarré sur le port 5000
- Vérifiez `VITE_API_URL` dans `frontend/.env`
- Vérifiez les paramètres CORS dans `backend/server.js`

### Erreur 401 sur les routes admin
- Vérifiez que le token JWT est stocké dans localStorage
- Vérifiez que `JWT_SECRET` est identique dans `.env`

## 📄 Licence

Ce projet est libre d'utilisation pour un usage personnel et éducatif.

## 👨‍💻 Auteur

Développé pour faciliter les révisions d'examens avec des quiz Vrai/Faux.

---

**Bon courage pour vos révisions! 🎓📚**
