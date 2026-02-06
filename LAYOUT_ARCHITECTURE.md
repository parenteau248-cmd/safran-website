# 🎨 Layout Architecture - Safran Premium Maroc

## Page Structure Visuelle

```
┌─────────────────────────────────────────────────────────────────────┐
│                         HEADER (Fixed)                              │
│  SAFRAN D'OR              Origine | Boutique | B2B              👤 🛒 │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                                                                      │
│                          HERO SECTION (Fullscreen)                  │
│                    [Background Image: Crocus Fields]                │
│                                                                      │
│                       L'Or Rouge du Maroc                           │
│             Un safran d'exception du pied de l'Anti-Atlas           │
│                                                                      │
│               [Acheter Safran Premium] [Découvrir]                  │
│                                                                      │
│                              ▼ Scroll ▼                             │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                                                                      │
│  SECTION ORIGINE (50/50 Layout)                                     │
│                                                                      │
│  Texte                              Images                          │
│  ├─ Le Safran le plus pur           ├─ [Image 1: Fleur]           │
│  ├─ De la région d'Agadir           └─ [Image 2: Stigmates]       │
│  ├─ Récolte manuelle                                               │
│  └─ Stats: 100% | Grade 1 | ISO     ✓ Stats encadrées            │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                       BOUTIQUE SECTION (Grid)                       │
│                                                                      │
│  Notre Sélection Rare                                               │
│                                                                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐           │
│  │ Product1 │  │ Product2 │  │ Product3 │  │ Product4 │           │
│  │ 1g 29€   │  │ 5g 129€  │  │ 10g239€  │  │ 25g599€  │           │
│  │  [+Cart] │  │  [+Cart] │  │  [+Cart] │  │  [+Cart] │           │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘           │
│                                                                      │
│  Avantages: ✓ Authentique | ✓ Grade 1 | ✓ Pour Connaisseurs      │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                  B2B SECTION (Dark - 50/50)                        │
│                                                                      │
│  [Chef Icon]                      Formulaire Devis                  │
│  Fournisseur Hôtellerie             ├─ Établissement             │
│  de Luxe & Chefs Étoilés            ├─ Email Pro                 │
│  ├─ Formats pro (25g, 50g, 100g+)   ├─ Quantité/mois             │
│  ├─ Tarifs dégressifs               └─ [Demander Devis]          │
│  ├─ Suivi personnalisé                                             │
│  └─ [Accès Espace Pro]                                             │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    PAYMENT SECTION (Sécurité)                       │
│                                                                      │
│  Shopping Sécurisé                                                  │
│                                                                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             │
│  │ [💳] Paiement │  │ [🔒] Données │  │ [🚚] Livraison│            │
│  │ Stripe/PayPal│  │ SSL Chiffré  │  │ 2-3 jours    │            │
│  └──────────────┘  └──────────────┘  └──────────────┘             │
│                                                                      │
│  [S'Inscrire Maintenant]  [Accéder Compte] [Voir Panier]          │
│                                                                      │
│  ✓ Intégration Stripe Prête                                         │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                           FOOTER                                    │
│ (Dark Background)                                                   │
│                                                                      │
│ SAFRAN D'OR  │ Boutique  │ Professionnel │ Légal  │ Infolettre     │
│ • Produit   │ • Tous    │ • Espace B2B │ • CGV │ [Email] [→]    │
│ • Réseaux   │ • Coffrets│ • Tarifs     │ • PP  │                │
│             │ • Promos  │ • Contact    │ • ML  │                │
│             │           │              │       │                │
│ f i t in    │           │              │       │                │
│                                                                      │
│ ✓ Livraison Sécurisée | ✓ Qualité Certifiée | ✓ Authentique      │
│                                                                      │
│ © 2026 Safran Premium du Maroc | Fait avec ❤️ au Maroc           │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📱 Responsive Breakpoints

### Mobile (< 640px)
```
┌──────────────────────┐
│ [≡] SAFRAN D'OR   👤 │  ← Header compact
└──────────────────────┘

┌──────────────────────┐
│  L'Or Rouge          │  ← Hero simplifié
│  du Maroc            │
│  [Acheter]  [Découv.]│
└──────────────────────┘

┌──────────────────────┐
│ Origine (Stack)      │  ← Colonne unique
│ [Image 1]            │
│ [Image 2]            │
└──────────────────────┘

┌──────────────────────┐
│ Produits (2 cols)    │  ← 2 colonnes
│ ┌────┐ ┌────┐       │
│ │P1  │ │P2  │       │
│ └────┘ └────┘       │
│ ┌────┐ ┌────┐       │
│ │P3  │ │P4  │       │
│ └────┘ └────┘       │
└──────────────────────┘

B2B Form (Full Width)
Payment Section (Stack)
Footer (Stack)
```

### Tablet (640px - 1024px)
```
Produits: 2 colonnes
B2B: 50/50
Footer: 3 colonnes
```

### Desktop (1024px+)
```
Produits: 4 colonnes (comme design complet)
B2B: 50/50 avec form à droite
Footer: 5 colonnes
```

---

## 🎨 Zones de Couleur

```
┌─────────────────┐
│  Header         │ → Transparent/White à scroll
└─────────────────┘
┌─────────────────┐
│  Hero           │ → Noir 50% overlay + White texte
│  [Dark Image]   │
└─────────────────┘
┌─────────────────┐
│  Origine        │ → Stone 50 (Blanc cassé)
│  Section        │
└─────────────────┘
┌─────────────────┐
│  Boutique       │ → White background
│  Section        │
└─────────────────┘
┌─────────────────┐
│  B2B            │ → Stone 900/Black gradient
│  Section        │
└─────────────────┘
┌─────────────────┐
│  Payment        │ → Stone 50
│  Section        │
└─────────────────┘
┌─────────────────┐
│  Footer         │ → Stone 900
│                 │
└─────────────────┘
```

---

## ⚡ Zones d'Interaction

### Clickable Elements
- Header nav links → #origine, #boutique, #b2b
- CTA buttons → 2 par section (Primary Gold + Secondary)
- Product cards → Hover: scale 1.02 + shadow
- Form inputs → Focus: border-amber-600
- Footer links → Hover: text-amber-600

### Animated Elements
- Hero section → Staggered children (0.2s delay)
- Product cards → Scroll reveal animation
- All buttons → whileHover scale + whileTap
- Images → Fade in on scroll

### Forms
- B2B Form → Text, email, select, textarea
- Newsletter → Email input + arrow button
- All required fields marked *

---

## 📊 Grid System

### Container Max-Width
```
max-w-7xl = 80rem = 1280px
```

### Spacing
```
Hero:           No container (fullscreen)
Sections:       max-w-7xl mx-auto px-6
Cards Grid:     grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8
Product Cards:  md:grid-cols-2 lg:grid-cols-4
B2B:            md:grid-cols-2
Footer:         grid-cols-5 (or 2 on mobile)
```

### Padding/Margin
```
Section top/bottom:    py-24 (mobile) py-32 (desktop)
Container sides:       px-6
Card padding:          p-6
Button padding:        px-8 py-4 (large), px-4 py-2 (small)
```

---

## 🎬 Animation Timeline

```
Timeline          Component          Duration
─────────────────────────────────────────────────────
0ms               Header fade in     500ms
500ms             Hero text          Staggered 200ms each
800ms             Hero buttons       300ms
1000ms+           Scroll observer    →Lazy load sections
```

---

## ♿ Semantic HTML Structure

```
<html lang="fr">
  <body>
    <Header />      ← <header> avec <nav>
    <Hero />        ← <section> avec <h1>
    <Origin />      ← <section> avec <h2> + <article>
    <Products />    ← <section> avec <h2> + <div id="boutique"> + <article>×4
    <B2B />         ← <section id="b2b"> avec <h2> + <form>
    <Payment />     ← <section id="payment"> avec <h2>
    <Footer />      ← <footer> avec <nav> + <form>
  </body>
</html>
```

---

## 🎯 User Journey

```
Landing
  ↓
  ├─ Read Hero → Intrigued
  │
  ├─ Scroll Origin → Learn story
  │   ↓
  ├─ View Products → Browse items
  │   ↓
  ├─ B2B? → No → Add to cart
  │   ↓
  ├─ Proceed Checkout → Stripe
  │
  └─ B2B? → Yes → Fill form → Contact
```

---

**Version:** 1.0.0  
**Last Updated:** January 15, 2026  
**Purpose:** Visual Reference for Development
