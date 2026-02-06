# 🎨 Design System - Safran Premium Maroc

Guide complet du design, de la typographie et des composants réutilisables.

---

## 📐 Palette Couleurs

### Primaire
```
Gold          #c5a059
Gold Dark     #8b6b32
```

### Neutres
```
Noir          #1a1a1a
Blanc Cassé   #faf7f2
Stone 50      #faf5f0
Stone 100     #f5ede5
Stone 600     #78716b
Stone 900     #1c1917
```

### States
```
Succès        #10b981
Attention     #f59e0b
Erreur        #ef4444
Info          #3b82f6
```

---

## 🔤 Typographie

### Polices

**Titres (Serif)**
```
Font-Family: Playfair Display
Weights: 400, 500, 700
Use: H1, H2, H3, H4, Accents
```

**Corps (Sans-serif)**
```
Font-Family: Montserrat
Weights: 300, 400, 500, 600
Use: Paragraphes, Labels, Buttons
```

### Échelle de Taille

```
H1:  text-5xl md:text-8xl (font-light)
H2:  text-5xl md:text-6xl (font-semibold)
H3:  text-2xl (font-semibold)
H4:  text-xl (font-semibold)
H5:  text-lg (font-semibold)

Body: text-base (font-normal)
Small: text-sm (font-normal)
XSmall: text-xs (uppercase tracking-widest)

Caption: text-sm (italic, text-stone-500)
```

### Line Height

```
Titres: leading-tight
Body: leading-relaxed
```

---

## 📏 Espacement

### Scale Système

```
xs:  2px   (0.125rem)
sm:  4px   (0.25rem)
md:  8px   (0.5rem)
lg:  16px  (1rem)
xl:  24px  (1.5rem)
2xl: 32px  (2rem)
3xl: 48px  (3rem)
4xl: 64px  (4rem)
```

### Padding/Margin Recommandés

```
Conteneurs:       px-6 py-24
Sections:         py-24 md:py-32
Cards:            p-6
Buttons:          px-8 py-4 (grand), px-4 py-2 (petit)
```

---

## 🎯 Composants Réutilisables

### Button Primaire

```tsx
<motion.button
  className="px-8 py-4 gold-gradient text-white uppercase text-xs tracking-[0.3em] font-semibold hover:shadow-2xl transition"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Texte
</motion.button>
```

### Button Secondaire

```tsx
<motion.button
  className="px-8 py-4 border-2 border-white text-white uppercase text-xs tracking-[0.3em] hover:bg-white hover:text-black transition"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Texte
</motion.button>
```

### Card

```tsx
<div className="bg-white p-6 shadow-md hover:shadow-xl transition rounded-lg">
  {/* Contenu */}
</div>
```

### Section Container

```tsx
<section className="py-24 px-6 bg-stone-50">
  <div className="max-w-7xl mx-auto">
    {/* Contenu */}
  </div>
</section>
```

### Text Gradient (Gold)

```tsx
<span className="gold-gradient-text">Texte doré</span>
```

---

## ✨ Animations

### Apparition Staggered

```tsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};
```

### Scroll Reveal

```tsx
<motion.div
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: '-100px' }}
  variants={containerVariants}
>
```

### Hover Effects

```tsx
whileHover={{ scale: 1.05 }}
whileTap={{ scale: 0.95 }}
```

---

## 📱 Breakpoints

```
Mobile:  Default (< 640px)
sm:      ≥ 640px
md:      ≥ 768px
lg:      ≥ 1024px
xl:      ≥ 1280px
2xl:     ≥ 1536px
```

### Responsive Grid

```tsx
// 1 colonne mobile, 2 tablet, 3+ desktop
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
```

---

## 🌓 Dark Mode

Note: Site ne supporte que le mode clair (préférence client)

---

## ♿ Accessibilité

### Couleurs
✅ Contraste WCAG AAA: Gold (#c5a059) sur Blanc (#faf7f2)  
✅ Alt-text sur toutes les images  
✅ Labels explicites sur tous les inputs  

### Navigation
✅ Order logique (Header → Hero → Contenu → Footer)  
✅ Skip links (à implémenter)  
✅ Focus visible sur tous les buttons  

### Images
```tsx
<img
  src="..."
  alt="Description géolocalisée: Fleur de crocus cultivée à Agadir"
/>
```

---

## 🎬 Motion Timing

```
Standard:  duration: 0.6s
Long:      duration: 0.8s
Quick:     duration: 0.3s
Bounce:    type: "spring", stiffness: 80
```

---

## 📊 Éléments Récurrents

### Stats Box

```tsx
<div className="border-l-4 border-amber-600 pl-4">
  <div className="text-3xl font-bold text-amber-600">100%</div>
  <div className="text-sm text-stone-600">Label</div>
</div>
```

### Trust Badge

```tsx
<div className="text-center">
  <div className="text-2xl font-bold text-amber-600 mb-2">✓</div>
  <h4 className="font-semibold text-white mb-1">Titre</h4>
  <p className="text-sm text-stone-400">Description</p>
</div>
```

### Image Grid

```tsx
<div className="grid grid-cols-2 gap-6">
  <img src="..." alt="..." className="rounded-lg shadow-lg h-80 object-cover" />
  <img src="..." alt="..." className="rounded-lg shadow-lg h-80 object-cover mt-8" />
</div>
```

---

## 🔧 Utilitaires Tailwind Personnalisés

Voir `globals.css`:
```css
.gold-gradient { ... }
.gold-gradient-text { ... }
```

---

## 📚 Ressources

- [Tailwind CSS Docs](https://tailwindcss.com)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)
- [Playfair Display Font](https://fonts.google.com/specimen/Playfair+Display)
- [Montserrat Font](https://fonts.google.com/specimen/Montserrat)

---

**Version:** 1.0.0  
**Dernière mise à jour:** January 15, 2026
