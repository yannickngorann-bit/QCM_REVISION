# Guide de déploiement - QCM Révision

## Option 1 : Déploiement gratuit (Recommandé pour commencer)

### Backend : Railway.app ou Render.com

#### A. Préparation du backend

1. **Créer un fichier `.env.example`** :
```
PORT=5000
DB_HOST=votre_host_mysql
DB_USER=votre_user
DB_PASS=votre_password
DB_NAME=qcm_db
JWT_SECRET=votre_secret_jwt_tres_securise
FRONTEND_URL=https://votre-frontend.vercel.app
```

2. **Ajouter `package.json` start script** (déjà fait) :
```json
"scripts": {
  "start": "node server.js"
}
```

#### B. Déploiement sur Railway.app

1. Créer un compte sur https://railway.app
2. Installer Railway CLI : `npm install -g @railway/cli`
3. Se connecter : `railway login`
4. Depuis le dossier backend :
   ```bash
   railway init
   railway add  # Ajouter MySQL
   railway up   # Déployer
   ```
5. Configurer les variables d'environnement dans le dashboard Railway
6. Exécuter les migrations SQL depuis le dashboard MySQL

#### C. Alternative : Render.com

1. Créer un compte sur https://render.com
2. Créer un nouveau "Web Service"
3. Connecter votre repo GitHub
4. Configuration :
   - Build Command: `cd backend && npm install`
   - Start Command: `cd backend && npm start`
   - Add MySQL database service
5. Ajouter les variables d'environnement

### Frontend : Vercel.com

#### A. Préparation

1. **Mettre à jour `vite.config.js`** pour la production
2. **Créer `.env.production`** :
```
VITE_API_URL=https://votre-backend.railway.app/api
```

#### B. Déploiement sur Vercel

1. Créer un compte sur https://vercel.com
2. Installer Vercel CLI : `npm install -g vercel`
3. Depuis le dossier frontend :
   ```bash
   vercel
   ```
4. Ou via GitHub :
   - Push votre code sur GitHub
   - Importer le projet depuis Vercel
   - Configurer : Root Directory = `frontend`
   - Ajouter la variable d'environnement `VITE_API_URL`

### Base de données : Options

1. **PlanetScale** (gratuit) - MySQL compatible
2. **Railway MySQL** (gratuit avec limites)
3. **Aiven** (gratuit avec limites)

## Option 2 : Hébergement partagé (avec cPanel)

### Si vous avez un hébergement web traditionnel :

1. **Backend** :
   - Vérifier que Node.js est supporté
   - Uploader les fichiers backend via FTP
   - Configurer la base de données MySQL depuis cPanel
   - Importer `database_schema.sql`

2. **Frontend** :
   - Build : `npm run build`
   - Uploader le contenu du dossier `dist` via FTP
   - Configurer le fichier `.htaccess` pour React Router

## Option 3 : VPS (DigitalOcean, Linode, etc.)

### Configuration complète sur VPS Ubuntu

```bash
# Installer Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Installer MySQL
sudo apt-get install mysql-server

# Installer Nginx
sudo apt-get install nginx

# Installer PM2 (gestionnaire de processus)
sudo npm install -g pm2

# Cloner votre projet
git clone votre-repo.git
cd QCM-Revision

# Backend
cd backend
npm install
pm2 start server.js --name qcm-backend

# Frontend
cd ../frontend
npm install
npm run build

# Configurer Nginx
sudo nano /etc/nginx/sites-available/qcm-revision
```

Configuration Nginx :
```nginx
server {
    listen 80;
    server_name votre-domaine.com;

    # Frontend
    location / {
        root /path/to/QCM-Revision/frontend/dist;
        try_files $uri /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Checklist avant déploiement

- [ ] Variables d'environnement configurées
- [ ] Base de données MySQL créée et migrée
- [ ] Compte admin créé (admin/admin123)
- [ ] CORS configuré avec la bonne URL frontend
- [ ] Frontend build sans erreurs
- [ ] Backend démarre correctement
- [ ] Tester toutes les fonctionnalités en production

## Sécurité

1. Changer le mot de passe admin par défaut
2. Utiliser des secrets JWT forts
3. Activer HTTPS (Let's Encrypt gratuit)
4. Limiter les requêtes (rate limiting)
5. Valider toutes les entrées utilisateur

## Support et maintenance

- Sauvegarder régulièrement la base de données
- Monitorer les logs d'erreur
- Mettre à jour les dépendances

## Recommandation finale

Pour un déploiement rapide et gratuit :
1. **Backend** : Railway.app (gratuit avec MySQL inclus)
2. **Frontend** : Vercel.com (gratuit, déploiement automatique)
3. **Domaine** : Utiliser les domaines gratuits fournis ou acheter un domaine (.com ~10€/an)

Temps estimé : 30-60 minutes
