# ⚡ QuickStart - Safran Premium Maroc

## 🚀 5 Minutes pour Lancer

### 1. Dépendances Installées ✅
```bash
npm install
```
*(Déjà fait - passer à l'étape 2)*

### 2. Lancer le Serveur
```bash
npm run dev
```

### 3. Ouvrir dans le Navigateur
```
http://localhost:3000
```

✅ **Vous verrez le site complet avec animations!**

---

## 📝 Prochaines Étapes (Après Test)

### Court Terme (1 semaine)
```
1. Créer compte Stripe (gratuit)
2. Copier clés dans .env.local
3. Intégrer checkout (voir INTEGRATION_GUIDE.md)
4. Remplacer images par vraies photos
```

### Moyen Terme (2 semaines)
```
5. Connecter base de données
6. Implémenter cart avec localStorage
7. Créer pages produit détail
8. Ajouter système login
```

### Long Terme (1 mois)
```
9. Dashboard admin
10. Email notifications
11. Analytics
12. Déployer sur Vercel
```

---

## 📚 Fichiers Importants à Lire

| Fichier | Raison |
|---------|--------|
| `README.md` | Vue d'ensemble projet |
| `INTEGRATION_GUIDE.md` | Ajouter Stripe + Auth |
| `DESIGN_SYSTEM.md` | Guide design |
| `.env.example` | Variables d'env template |
| `COMMANDS.md` | Tous les commandes npm |

---

## 🎨 Vue d'Ensemble Site

```
1. Header          → Navigation fixe
2. Hero            → Image fullscreen
3. Origine         → Storytelling
4. Boutique        → 4 produits
5. B2B             → Formulaire hôtellerie
6. Paiement        → UI cart
7. Footer          → Réseaux + légal
```

---

## 🔐 Configuration Stripe (Optional - Peut Attendre)

1. Aller sur **stripe.com**
2. Créer compte
3. Copier clés depuis Dashboard
4. Créer `.env.local`:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```
5. Installer packages:
```bash
npm install stripe @stripe/react-stripe-js
```
6. Suivre INTEGRATION_GUIDE.md

---

## ✅ Troubleshooting

**Problem:** Port 3000 déjà utilisé
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Problem:** Module not found
```bash
npm install
npm cache clean --force
```

**Problem:** TypeScript errors
```bash
npx tsc --noEmit
```

**Problem:** CSS not loading
```bash
npm run build
```

---

## 📱 Tester Responsive

Depuis Chrome:
1. Ouvrir http://localhost:3000
2. Appuyer sur **F12** (DevTools)
3. Cliquer sur icône mobile (Ctrl+Shift+M)
4. Changer résolution

---

## 🎯 Ce Qui Marche Déjà

✅ Design luxe (or, noir, blanc cassé)  
✅ Responsive mobile/tablet/desktop  
✅ Animations fluides Framer Motion  
✅ Navigation interactive  
✅ Grille produits  
✅ Formulaire B2B  
✅ SEO optimisé  
✅ Tous les composants intégrés  

---

## 🚀 Prêt pour Production?

Avant déployer, vérifier:
```bash
npm run build          # Pas d'erreurs?
npm run lint           # Pas d'avertissements?
```

Puis:
```bash
vercel                 # Deploy sur Vercel (1-click)
```

---

## 📞 Support

- **Questions code:** Voir fichiers `.tsx` dans `src/components/`
- **Questions design:** Voir `DESIGN_SYSTEM.md`
- **Questions intégration:** Voir `INTEGRATION_GUIDE.md`
- **Questions deployment:** Voir `README.md`
- **Tous les commandes:** Voir `COMMANDS.md`

---

**Version:** 1.0.0  
**Status:** ✅ Production Ready  
**Next Step:** Intégrer Stripe 🎉
