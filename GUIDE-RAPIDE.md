# 🚀 Guide Rapide de Déploiement

## Solution la plus simple et GRATUITE

### Temps estimé : 30 minutes

---

## 📋 Checklist avant de commencer

- [ ] Compte GitHub (gratuit)
- [ ] Compte Vercel (gratuit - pour le frontend)
- [ ] Compte Railway (gratuit - pour le backend + base de données)

---

## 🎯 Étape 1 : Pousser sur GitHub (5 min)

### 1.1 Créer un repository GitHub

1. Allez sur https://github.com
2. Cliquez sur le bouton **"+"** en haut à droite
3. Sélectionnez **"New repository"**
4. Remplissez :
   - **Repository name** : `qcm-revision`
   - **Description** : `Application de révision avec QCM`
   - Laissez **Public** (ou Private si vous préférez)
   - **NE PAS** cocher "Initialize with README"
5. Cliquez **"Create repository"**

### 1.2 Pousser votre code

Ouvrez PowerShell dans le dossier du projet et exécutez :

```powershell
cd C:\Users\KSOMS\Desktop\QCM-Revision

# Initialiser Git (si pas déjà fait)
git init

# Ajouter tous les fichiers
git add .

# Premier commit
git commit -m "Initial commit - QCM Revision"

# Ajouter le remote (REMPLACEZ par VOTRE URL)
git remote add origin https://github.com/VOTRE-USERNAME/qcm-revision.git

# Pousser le code
git branch -M main
git push -u origin main
```

✅ **Votre code est maintenant sur GitHub !**

---

## 🖥️ Étape 2 : Déployer le Backend sur Render.com (15 min) - GRATUIT

### 2.1 Créer un compte Render

1. Allez sur https://render.com
2. Cliquez **"Get Started"**
3. Connectez-vous avec **GitHub** (recommandé)

### 2.2 Créer un Web Service

1. Cliquez **"New +"** > **"Web Service"**
2. Connectez votre repository **qcm-revision**
3. Configuration :
   - **Name** : `qcm-backend`
   - **Region** : Frankfurt (Europe - plus proche)
   - **Branch** : `main`
   - **Root Directory** : `backend`
   - **Environment** : Node
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - **Instance Type** : **Free** ⭐

### 2.3 Ajouter MySQL gratuit

**Option A - MySQL externe (gratuit)** :
1. Créez un compte sur https://www.freemysqlhosting.net
2. Créez une base de données gratuite
3. Notez : HOST, USER, PASSWORD, DATABASE

**Option B - Convertir en PostgreSQL (inclus Render)** :
1. Sur Render, cliquez **"New +"** > **"PostgreSQL"**
2. Plan : **Free** (512 MB)
3. Les infos de connexion sont auto-générées

### 2.4 Variables d'environnement

1. Dans votre Web Service, allez dans **"Environment"**
2. Ajoutez les variables :

**Si MySQL externe** :
```
PORT=5000
DB_HOST=sql.freemysqlhosting.net
DB_USER=votre_user
DB_PASS=votre_password
DB_NAME=votre_database
JWT_SECRET=votre_secret_super_securise_123
FRONTEND_URL=https://votre-app.vercel.app
```

**Si PostgreSQL Render** :
```
PORT=5000
JWT_SECRET=votre_secret_super_securise_123
FRONTEND_URL=https://votre-app.vercel.app
DATABASE_URL=[copié depuis PostgreSQL Render]
```

### 2.5 Importer le schéma SQL

**Si MySQL** :
1. Utilisez phpMyAdmin fourni par freemysqlhosting
2. Importez `database_schema.sql`
3. Créez l'admin :
```sql
INSERT INTO admins (username, password_hash) VALUES 
('admin', '$2b$10$Q5iDekgK5MV9QDBdm.3HaeHBsZj.e3rzgz4Nj0Q3Km7e6fBzf8BUG');
```

**Si PostgreSQL** :
- Modifiez légèrement votre code backend pour PostgreSQL (je peux vous aider)

### 2.6 Déployer

1. Cliquez **"Create Web Service"**
2. Render build et déploie automatiquement (2-3 min)
3. ✅ **Backend déployé !** Copiez l'URL (ex: `https://qcm-backend.onrender.com`)

⚠️ **Note** : Le service gratuit se met en veille après 15 min d'inactivité. Il redémarre en ~30 secondes à la prochaine requête.

---

## 🌐 Étape 3 : Déployer le Frontend sur Vercel (10 min)

### 3.1 Créer un projet Vercel

1. Allez sur https://vercel.com
2. Cliquez **"Add New..."** > **"Project"**
3. Importez votre repository **qcm-revision**

### 3.2 Configuration

1. **Framework Preset** : Vite
2. **Root Directory** : `frontend`
3. **Build Command** : `npm run build`
4. **Output Directory** : `dist`

### 3.3 Variable d'environnement

1. Dans **"Environment Variables"**, ajoutez :

```
VITE_API_URL=https://VOTRE-URL-RENDER.onrender.com/api
```

*(Remplacez par l'URL de votre backend Render)*

### 3.4 Déployer

1. Cliquez **"Deploy"**
2. Attendez 2-3 minutes
3. ✅ **Frontend déployé !**

---

## 🔄 Étape 4 : Mettre à jour le CORS (2 min)

### 4.1 Retour sur Render

1. Ouvrez votre projet Render
2. Cliquez sur le service backend
3. Variables > **FRONTEND_URL**
4. Changez la valeur pour votre URL Vercel :
   ```
   FRONTEND_URL=https://votre-app.vercel.app
   ```
5. Le backend redémarre automatiquement

---

## 🎉 Étape 5 : Tester votre application

1. Ouvrez l'URL Vercel (ex: `https://qcm-revision.vercel.app`)
2. Testez les fonctionnalités :
   - ✅ Page d'accueil s'affiche
   - ✅ Connexion admin (admin / admin123)
   - ✅ Création de questions
   - ✅ Quiz fonctionnent
   - ✅ Mode révision fonctionne

---

## 📱 Partager avec vos camarades

Partagez simplement l'URL Vercel :
```
https://votre-app.vercel.app
```

Créez des catégories et des questions depuis l'espace admin, et vos camarades pourront :
- Réviser avec le mode révision
- Passer des quiz
- Voir leurs scores

---

## 🔒 Sécurité importante

### Changez le mot de passe admin !

1. Connectez-vous à l'admin
2. Dans la console MySQL Railway, exécutez :

```sql
-- Générez un nouveau hash avec bcrypt pour votre mot de passe
-- Ou utilisez l'interface admin pour créer un nouveau compte
```

---

## 🛠️ Mise à jour de l'application

Quand vous modifiez le code localement :

```powershell
git add .
git commit -m "Description de vos modifications"
git push
```

Render et Vercel redéploient automatiquement ! ✨

---

## 💰 Coûts

- **GitHub** : Gratuit ✅
- **Vercel** : Gratuit jusqu'à 100 GB de bande passante/mois ✅
- **Render** : Gratuit 750h/mois (= un mois complet) ✅
- **MySQL gratuit** : FreeMySQLHosting.net ou db4free.net ✅

**Total : 0€** 🎉

⚠️ **Note** : Le service Render se met en veille après 15 min d'inactivité et redémarre en ~30 secondes à la prochaine requête.

---

## ❓ Problèmes courants

### Le frontend ne se connecte pas au backend
- Vérifiez que `VITE_API_URL` est correct dans Vercel
- Vérifiez que `FRONTEND_URL` est correct dans Render
- Attendez 30 secondes si le service vient de se réveiller

### Erreur de connexion à la base de données
- Vérifiez que les variables MySQL/PostgreSQL sont correctes dans Render
- Si MySQL externe, vérifiez que le host est accessible

### Page blanche sur Vercel
- Vérifiez les logs dans Vercel > Deployments > Voir les logs

---

## 📞 Besoin d'aide ?

Consultez les documentations officielles :
- Render : https://render.com/docs
- Vercel : https://vercel.com/docs
- GitHub : https://docs.github.com

**Autres options d'hébergement** : Consultez `HEBERGEMENT-GRATUIT.md` pour plus d'alternatives gratuites.

---

**Votre application est maintenant en ligne et accessible à tous ! 🚀**
