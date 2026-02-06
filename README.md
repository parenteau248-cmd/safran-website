# 🌟 Safran Premium Maroc - Site E-Commerce de Luxe

Une boutique en ligne haut de gamme pour vendre du safran rare produit près d'Agadir. Le site cible l'excellence avec un design épuré et calme, destiné aux particuliers exigeants et à l'hôtellerie de luxe.

## 📋 Table des matières

- [Stack Technique](#stack-technique)
- [Structure du Projet](#structure-du-projet)
- [Installation](#installation)
- [Fonctionnalités](#fonctionnalités)
- [Composants](#composants)
- [Optimisation SEO](#optimisation-seo)
- [Déploiement](#déploiement)

---

## 🛠 Stack Technique

- **Framework:** Next.js 16.1.2 (App Router)
- **Styling:** Tailwind CSS avec thème personnalisé (Noir, Or, Blanc Cassé)
- **Animations:** Framer Motion pour les apparitions fluides
- **Icônes:** Lucide-React
- **Polices:** 
  - Serif: Playfair Display (titres)
  - Sans-serif: Montserrat (textes)
- **Langage:** TypeScript

---

## 📁 Structure du Projet

```
doudou/
├── src/
│   ├── app/
│   │   ├── globals.css        # Styles globaux et thème
│   │   ├── layout.tsx         # Layout racine avec métadonnées SEO
│   │   ├── page.tsx           # Page d'accueil
│   │   └── favicon.ico
│   ├── components/
│   │   ├── Header.tsx         # Navigation avec scroll transparent
│   │   ├── Hero.tsx           # Section héroïque plein écran
│   │   ├── OriginSection.tsx  # Section SEO géolocalisée
│   │   ├── ProductGrid.tsx    # Grille de produits
│   │   ├── B2BSection.tsx     # Section hôtellerie de luxe
│   │   ├── PaymentSection.tsx # Section paiement et compte
│   │   └── Footer.tsx         # Footer avec réseaux sociaux
├── public/
├── package.json
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

---

## 🚀 Installation

### Prérequis
- Node.js 18+
- npm ou yarn

### Étapes

1. **Installer les dépendances:**
```bash
npm install
```

2. **Lancer le serveur:**
```bash
npm run dev
```

3. **Accéder au site:**
[http://localhost:3000](http://localhost:3000)

---

## ✨ Fonctionnalités

✅ **Header transparent au scroll** - Logo élégant, navigation épurée  
✅ **Hero Section** - Image plein écran, texte poétique, CTA animés  
✅ **Section Origine** - Storytelling SEO géolocalisé sur Agadir/Taliouine  
✅ **Grille de Produits** - 4 produits avec prix au gramme, animations  
✅ **Section B2B** - Formulaire devis pour hôtellerie de luxe  
✅ **Payment UI** - Structure prête pour Stripe/PayPal  
✅ **Footer** - Réseaux sociaux, liens légaux, newsletter  

---

## 🧩 Composants

| Composant | Rôle |
|-----------|------|
| `Header.tsx` | Navigation fixe responsive |
| `Hero.tsx` | Section fullscreen héroïque |
| `OriginSection.tsx` | Storytelling + images |
| `ProductGrid.tsx` | Grille produits (4 items) |
| `B2BSection.tsx` | Contact pro + formulaire |
| `PaymentSection.tsx` | UI panier + sécurité |
| `Footer.tsx` | Footer complet |

---

## 🔍 Optimisation SEO

### Métadonnées
- Title: "Safran Premium Maroc | Acheter du Safran Rare d'Agadir"
- Mots-clés: Safran Maroc, Agadir, Premium Grade 1, Taliouine

### Structure Sémantique
✅ H1 unique, H2/H3 hiérarchisés  
✅ Alt-text géolocalisés  
✅ Mots-clés naturels intégrés  
✅ Open Graph configuré  

---

## 🎨 Design

### Palette
- **Or:** #c5a059
- **Blanc Cassé:** #faf7f2
- **Noir:** #1a1a1a

### Typographie
- Titres: Playfair Display (Serif)
- Corps: Montserrat (Sans-serif)

### Animations
- Apparitions fluides au scroll (Framer Motion)
- Hover effects sophistiqués
- Transitions smoothes

---

## 🔧 Prochaines Étapes

- [ ] Intégrer Stripe Checkout
- [ ] Système de cart avec localStorage
- [ ] Pages login/signup
- [ ] API produits dynamique
- [ ] Dashboard admin

---

**Version:** 1.0.0 | **Stack:** Next.js + Tailwind + Framer Motion


```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
