#!/bin/bash
# 🚀 Quick Start Commands - Safran Premium Maroc

## 📦 Installation & Setup

# Clone ou extraction du projet
cd c:\Users\paren\doudou

# Installer toutes les dépendances
npm install

# Installer une package spécifique
npm install stripe @stripe/react-stripe-js


## 🏃 Développement

# Lancer le serveur de développement (http://localhost:3000)
npm run dev

# Lancer avec --turbo flag pour builds plus rapides
npm run dev -- --turbo

# Lancer serveur production (après build)
npm start


## 🔨 Build & Compilation

# Build production
npm run build

# Vérifier build après création
npm run build --verbose

# Tester le build locally
npm run build && npm start


## 🧹 Qualité Code

# Vérifier linting (ESLint)
npm run lint

# Vérifier types TypeScript
npx tsc --noEmit

# Format code (si Prettier installé)
npx prettier --write src/


## 📊 Analyse Performance

# Lighthouse score local
npm run build
npx lighthouse http://localhost:3000 --view

# Vérifier bundle size
npm run build && npm run analyze


## 🌐 Déploiement

# Vercel deployment
npm i -g vercel
vercel

# GitHub deployment (Vercel auto-syncs from GitHub)
git add .
git commit -m "Deploy Safran Premium"
git push


## 🔑 Environment Setup

# Copier template env
cp .env.example .env.local

# Générer NextAuth secret
openssl rand -base64 32

# Vérifier variables d'env
cat .env.local


## 🐛 Debugging

# Check Node version
node --version
npm --version

# Clear Next cache
rm -rf .next

# Clear node_modules et réinstaller
rm -rf node_modules package-lock.json
npm install

# Restart dev server with fresh cache
npm run dev -- --turbopack-stats

# View TypeScript errors
npx tsc --listFiles


## 📝 Fichiers Importants

# Éditer config Tailwind
nano tailwind.config.ts

# Éditer config Next.js
nano next.config.ts

# Éditer variables globales
nano src/app/globals.css

# Éditer layout
nano src/app/layout.tsx


## 📱 Testing

# Build mobile-friendly test
npm run build

# Test sur différentes résolutions
# Chrome DevTools: Ctrl+Shift+M

# Test sur device physique
# Network: http://192.168.1.X:3000


## 📚 Documentation

# Ouvrir README
cat README.md

# Ouvrir guide intégration
cat INTEGRATION_GUIDE.md

# Ouvrir design system
cat DESIGN_SYSTEM.md

# Ouvrir résumé projet
cat SUMMARY.md


## 🔄 Git Workflow

# Initialiser repo (si nécessaire)
git init
git remote add origin https://github.com/username/safran-premium.git

# Commit changes
git add .
git commit -m "feat: Add [feature name]"

# Push to GitHub
git push origin main

# View history
git log --oneline


## 🎯 Utile Raccourcis

# Depuis VS Code Terminal
Ctrl+J           # Toggle terminal
Ctrl+Shift+`     # New terminal
Ctrl+K Ctrl+W    # Close terminal

# Depuis VS Code Editor
Ctrl+Shift+F     # Search in files
Ctrl+Shift+P     # Command palette
Ctrl+/           # Toggle comment
Ctrl+L           # Select line


## 🚨 Troubleshooting

# Port 3000 déjà utilisé
lsof -i :3000            # macOS/Linux
netstat -ano | findstr :3000  # Windows
# Kill le process puis relancer npm run dev

# Module not found
npm install
npm cache clean --force

# TypeScript errors
npx tsc --noEmit

# CSS not loading
# Vérifier tailwind.config.ts est correct
npm run build

# Image not displaying
# Vérifier path image et alt-text
# Utiliser relative path: /images/...


## 📞 Resources

# Next.js Docs
https://nextjs.org/docs

# Tailwind CSS Docs
https://tailwindcss.com/docs

# Framer Motion Docs
https://www.framer.com/motion

# Stripe API Reference
https://stripe.com/docs/api

# Vercel Docs
https://vercel.com/docs


## ✅ Pre-Launch Checklist

# Build production version
npm run build

# Verify no errors
npm run lint

# Test responsive design
# Open DevTools: F12

# Check Lighthouse score
# Chrome DevTools → Lighthouse tab

# Verify all links work
# Test all navigation links

# Check forms submit
# Test contact forms

# Verify images load
# Check Network tab in DevTools

# Test on mobile device
# Use local network IP

# Backup .env.local
# Keep secure copy somewhere


## 🎉 Success Indicators

✅ Dev server starts: npm run dev
✅ No TypeScript errors
✅ No ESLint warnings
✅ All pages load
✅ Navigation works
✅ Forms interactive
✅ Animations smooth
✅ Mobile responsive
✅ Images display
✅ Colors correct
✅ Fonts loaded
✅ Ready for Stripe integration!


---

For more help, see:
- README.md           (General documentation)
- INTEGRATION_GUIDE.md (Add payments/auth)
- DESIGN_SYSTEM.md    (Design guidelines)
- LAYOUT_ARCHITECTURE.md (UI structure)

Created: January 15, 2026
Last Updated: January 15, 2026
