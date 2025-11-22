# 🆓 Solutions d'hébergement 100% GRATUITES (Alternative à Railway)

## 🌟 Option 1 : Render.com (RECOMMANDÉ) - 750h gratuit/mois

### Avantages
- ✅ 750 heures gratuites par mois (= 31 jours)
- ✅ Déploiement automatique depuis GitHub
- ✅ Base de données PostgreSQL gratuite (95 jours)
- ✅ Certificat SSL gratuit
- ✅ Très simple à utiliser

### Inconvénients
- ⚠️ Le service se met en veille après 15 min d'inactivité (redémarre en ~30s)

### Étapes de déploiement

#### A. Backend sur Render

1. **Créer un compte** : https://render.com (gratuit avec GitHub)

2. **Créer un Web Service** :
   - Cliquez "New +" > "Web Service"
   - Connectez votre repository GitHub `qcm-revision`
   - Configuration :
     - **Name** : `qcm-backend`
     - **Region** : Frankfurt (Europe)
     - **Branch** : `main`
     - **Root Directory** : `backend`
     - **Environment** : Node
     - **Build Command** : `npm install`
     - **Start Command** : `npm start`
     - **Plan** : Free

3. **Ajouter PostgreSQL gratuit** :
   - Dans le dashboard Render, cliquez "New +" > "PostgreSQL"
   - Plan : Free
   - Nom : `qcm-db`

4. **Variables d'environnement** (dans le Web Service) :
   ```
   PORT=5000
   JWT_SECRET=votre_secret_super_securise_123
   FRONTEND_URL=https://votre-app.vercel.app
   ```

5. **Connecter PostgreSQL** :
   - Ajouter les variables depuis la base PostgreSQL
   - Ou modifier votre code pour utiliser PostgreSQL au lieu de MySQL

⏱️ **Temps : 15 minutes**

---

## 🌐 Option 2 : Hébergement Web Gratuit (000webhost, InfinityFree)

### Pour un backend PHP pur (pas Node.js)

#### 000webhost.com - GRATUIT à vie
- ✅ 300 MB d'espace disque
- ✅ 3 GB de bande passante
- ✅ MySQL gratuit
- ✅ PHP, cPanel
- ✅ Certificat SSL gratuit
- ⚠️ Publicité sur le site

#### InfinityFree.net - GRATUIT à vie
- ✅ Espace disque illimité
- ✅ Bande passante illimitée
- ✅ MySQL gratuit (400 bases)
- ✅ PHP, cPanel
- ✅ Sans publicité
- ⚠️ Limitations sur les requêtes (50k hits/jour)

### Étapes

1. **S'inscrire** sur https://www.000webhost.com ou https://infinityfree.net
2. **Créer un site web**
3. **Uploader les fichiers** :
   - Via le File Manager ou FTP
   - Uploader le dossier `php-version` (si converti en PHP)
4. **Créer la base MySQL** :
   - Via le panneau de contrôle
   - Importer `database_schema.sql`
5. **Configurer** :
   - Éditer le fichier de config avec les infos MySQL

⏱️ **Temps : 20 minutes**

---

## 💻 Option 3 : Hébergement Mutualisé Pas Cher

### o2switch.fr - 5€/mois (recommandé France)
- ✅ Domaine .fr gratuit
- ✅ MySQL illimité
- ✅ PHP, Node.js supporté
- ✅ SSL gratuit
- ✅ Support français
- ✅ Espace et bande passante illimités
- 💰 **~60€/an** mais vraiment stable

### Hostinger - 1.99€/mois
- ✅ Bon rapport qualité/prix
- ✅ MySQL, PHP
- ✅ SSL gratuit
- 💰 **~24€/an**

### PlanetHoster - Plan gratuit
- ✅ World Lite gratuit
- ✅ 750 MB d'espace
- ✅ 10 GB de bande passante
- ✅ MySQL gratuit

---

## 🚀 Option 4 : Render + MongoDB Atlas (100% gratuit)

Si vous pouvez changer de MySQL à MongoDB :

1. **Backend** : Render.com (gratuit)
2. **Base de données** : MongoDB Atlas (512 MB gratuit)

### Avantages
- ✅ Complètement gratuit
- ✅ Pas de limite de temps (juste 512 MB)
- ✅ Facile à configurer

---

## 🏠 Option 5 : Hébergement Local + Ngrok (Gratuit pour tester)

Pour partager temporairement avec vos camarades :

### Étapes

1. **Installer Ngrok** : https://ngrok.com (gratuit)

2. **Lancer votre backend localement** :
   ```bash
   cd backend
   npm start
   ```

3. **Exposer avec Ngrok** :
   ```bash
   ngrok http 5000
   ```

4. **Copier l'URL** (ex: `https://abc123.ngrok.io`)

5. **Configurer le frontend Vercel** avec cette URL

### Avantages
- ✅ Gratuit
- ✅ Rapide à mettre en place

### Inconvénients
- ⚠️ Votre PC doit rester allumé
- ⚠️ L'URL change à chaque redémarrage (version gratuite)

---

## 🎯 Ma recommandation selon votre situation

### Situation 1 : Déploiement rapide, gratuit, fiable
**→ Render.com (Option 1)**
- Gardez Node.js + MySQL
- Acceptez les 30 secondes de démarrage après inactivité
- Alternative PostgreSQL si besoin

### Situation 2 : Hébergement permanent, pas de conversion
**→ Hébergement mutualisé pas cher (Option 3)**
- o2switch (5€/mois) ou Hostinger (2€/mois)
- Stable, rapide, pas de veille
- Support inclus

### Situation 3 : 100% gratuit à vie, pas de Node.js
**→ InfinityFree + conversion PHP (Option 2)**
- Je peux convertir votre backend en PHP
- MySQL inclus
- Hébergement permanent

### Situation 4 : Test avec vos camarades immédiatement
**→ Ngrok + hébergement local (Option 5)**
- Le temps de trouver une solution permanente
- 0€, disponible maintenant

---

## 📊 Tableau comparatif

| Solution | Coût | Temps setup | Stabilité | Veille |
|----------|------|-------------|-----------|--------|
| Render.com | 0€ | 15 min | ⭐⭐⭐⭐ | Oui (15 min) |
| 000webhost | 0€ | 20 min | ⭐⭐⭐ | Non |
| InfinityFree | 0€ | 20 min | ⭐⭐⭐⭐ | Non |
| o2switch | 60€/an | 30 min | ⭐⭐⭐⭐⭐ | Non |
| Hostinger | 24€/an | 30 min | ⭐⭐⭐⭐ | Non |
| Ngrok local | 0€ | 5 min | ⭐⭐ | Non (si PC allumé) |

---

## 🛠️ Ce que je peux faire pour vous

1. **Vous guider sur Render.com** (gratuit, 15 min)
2. **Convertir votre app en PHP** pour hébergement gratuit (000webhost/InfinityFree)
3. **Vous aider avec Ngrok** pour test immédiat
4. **Créer guide détaillé** pour o2switch ou Hostinger

**Quelle option préférez-vous ?** 🎯
