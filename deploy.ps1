# Script de déploiement rapide - Windows PowerShell

Write-Host "🚀 Déploiement QCM Révision" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""

# Vérifier si Git est installé
$gitInstalled = Get-Command git -ErrorAction SilentlyContinue
if (-not $gitInstalled) {
    Write-Host "❌ Git n'est pas installé. Installez-le depuis https://git-scm.com/" -ForegroundColor Red
    exit 1
}

Write-Host "📝 Étape 1: Initialisation du dépôt Git" -ForegroundColor Cyan
if (-not (Test-Path ".git")) {
    git init
    Write-Host "✅ Dépôt Git initialisé" -ForegroundColor Green
} else {
    Write-Host "✅ Dépôt Git déjà existant" -ForegroundColor Green
}

Write-Host ""
Write-Host "📦 Étape 2: Ajout des fichiers" -ForegroundColor Cyan
git add .
Write-Host "✅ Fichiers ajoutés" -ForegroundColor Green

Write-Host ""
Write-Host "💾 Étape 3: Commit initial" -ForegroundColor Cyan
git commit -m "Initial commit - QCM Révision app" -ErrorAction SilentlyContinue
Write-Host "✅ Commit créé" -ForegroundColor Green

Write-Host ""
Write-Host "🌐 Étape 4: Options de déploiement" -ForegroundColor Yellow
Write-Host ""
Write-Host "Choisissez votre méthode de déploiement :" -ForegroundColor White
Write-Host "1. GitHub + Vercel (Frontend) + Railway (Backend) - GRATUIT ⭐ Recommandé" -ForegroundColor Green
Write-Host "2. Je le ferai manuellement plus tard" -ForegroundColor Gray
Write-Host ""

$choice = Read-Host "Votre choix (1 ou 2)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "📋 Instructions pour déploiement GitHub + Vercel + Railway:" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "ÉTAPE A - GitHub:" -ForegroundColor Yellow
        Write-Host "1. Créez un compte sur https://github.com" -ForegroundColor White
        Write-Host "2. Créez un nouveau repository (bouton '+' > New repository)" -ForegroundColor White
        Write-Host "3. Nommez-le 'qcm-revision'" -ForegroundColor White
        Write-Host "4. Copiez l'URL du repository" -ForegroundColor White
        Write-Host ""
        
        $repoUrl = Read-Host "Collez l'URL de votre repository GitHub (ex: https://github.com/username/qcm-revision.git)"
        
        if ($repoUrl) {
            git remote add origin $repoUrl
            Write-Host "✅ Remote ajouté" -ForegroundColor Green
            
            $push = Read-Host "Voulez-vous pousser le code maintenant? (o/n)"
            if ($push -eq "o") {
                git branch -M main
                git push -u origin main
                Write-Host "✅ Code poussé sur GitHub!" -ForegroundColor Green
            }
        }
        
        Write-Host ""
        Write-Host "ÉTAPE B - Vercel (Frontend):" -ForegroundColor Yellow
        Write-Host "1. Allez sur https://vercel.com" -ForegroundColor White
        Write-Host "2. Cliquez 'Sign Up' et connectez-vous avec GitHub" -ForegroundColor White
        Write-Host "3. Cliquez 'New Project'" -ForegroundColor White
        Write-Host "4. Importez votre repository 'qcm-revision'" -ForegroundColor White
        Write-Host "5. Configuration:" -ForegroundColor White
        Write-Host "   - Framework Preset: Vite" -ForegroundColor Gray
        Write-Host "   - Root Directory: frontend" -ForegroundColor Gray
        Write-Host "   - Build Command: npm run build" -ForegroundColor Gray
        Write-Host "   - Output Directory: dist" -ForegroundColor Gray
        Write-Host "6. Variables d'environnement:" -ForegroundColor White
        Write-Host "   - VITE_API_URL = (on la mettra après)" -ForegroundColor Gray
        Write-Host "7. Cliquez 'Deploy'" -ForegroundColor White
        Write-Host ""
        
        Write-Host "ÉTAPE C - Railway (Backend + MySQL):" -ForegroundColor Yellow
        Write-Host "1. Allez sur https://railway.app" -ForegroundColor White
        Write-Host "2. Cliquez 'Start a New Project'" -ForegroundColor White
        Write-Host "3. Choisissez 'Deploy from GitHub repo'" -ForegroundColor White
        Write-Host "4. Sélectionnez votre repository" -ForegroundColor White
        Write-Host "5. Configuration:" -ForegroundColor White
        Write-Host "   - Root Directory: backend" -ForegroundColor Gray
        Write-Host "   - Start Command: npm start" -ForegroundColor Gray
        Write-Host "6. Ajoutez un service MySQL:" -ForegroundColor White
        Write-Host "   - Cliquez '+ New' > Database > Add MySQL" -ForegroundColor Gray
        Write-Host "7. Variables d'environnement (depuis MySQL connecté):" -ForegroundColor White
        Write-Host "   - PORT = 5000" -ForegroundColor Gray
        Write-Host "   - DB_HOST = (auto depuis MySQL)" -ForegroundColor Gray
        Write-Host "   - DB_USER = (auto depuis MySQL)" -ForegroundColor Gray
        Write-Host "   - DB_PASS = (auto depuis MySQL)" -ForegroundColor Gray
        Write-Host "   - DB_NAME = (auto depuis MySQL)" -ForegroundColor Gray
        Write-Host "   - JWT_SECRET = (générez un secret fort)" -ForegroundColor Gray
        Write-Host "   - FRONTEND_URL = (URL Vercel de l'étape B)" -ForegroundColor Gray
        Write-Host "8. Importez le schéma SQL dans MySQL Railway" -ForegroundColor White
        Write-Host ""
        
        Write-Host "ÉTAPE D - Finalisation:" -ForegroundColor Yellow
        Write-Host "1. Copiez l'URL Railway (ex: https://xxx.railway.app)" -ForegroundColor White
        Write-Host "2. Retournez sur Vercel > Settings > Environment Variables" -ForegroundColor White
        Write-Host "3. Ajoutez VITE_API_URL = https://xxx.railway.app/api" -ForegroundColor White
        Write-Host "4. Redéployez le frontend (Deployments > ... > Redeploy)" -ForegroundColor White
        Write-Host ""
        Write-Host "✅ Votre application est maintenant en ligne!" -ForegroundColor Green
    }
    "2" {
        Write-Host ""
        Write-Host "✅ Code prêt pour le déploiement" -ForegroundColor Green
        Write-Host "📖 Consultez DEPLOIEMENT.md pour les instructions" -ForegroundColor Cyan
    }
    default {
        Write-Host "❌ Choix invalide" -ForegroundColor Red
    }
}

Write-Host ""
Write-Host "📚 Documentation disponible:" -ForegroundColor Cyan
Write-Host "- README.md : Guide d'installation et utilisation" -ForegroundColor White
Write-Host "- DEPLOIEMENT.md : Guide de déploiement détaillé" -ForegroundColor White
Write-Host ""
Write-Host "✨ Bonne chance pour votre projet!" -ForegroundColor Green
