# 🎨 Charte Graphique Néo-Marocaine - Héritage Marocain

## Concept Global
Une identité visuelle "Néo-Marocaine" alliant tradition ancestrale et modernité épurée, centrée sur l'harmonie entre la nature, l'artisanat et la spiritualité.

---

## 1. Palette de Couleurs

### Couleurs Primaires (Symbolisme)

| Couleur | Code Hex | Symbolisme | Utilisation |
|---------|----------|-----------|-------------|
| **Rouge Vibrant** | `#d32f2f` | Puissance, chance, énergie positive | Boutons primaires, accents, appels à l'action |
| **Bleu Majorelle** | `#003d82` | Tranquillité, spiritualité, protection | Accents secondaires, backgrounds calmes |
| **Vert Émeraude** | `#2d7a4a` | Nature, vie, renouveau | Accents de vie, éléments naturels |

### Couleurs Secondaires

| Couleur | Code Hex | Symbolisme | Utilisation |
|---------|----------|-----------|-------------|
| **Ocre** | `#d4a574` | Terre, architecture des Igoudars | Textures subtiles, backgrounds |
| **Terre Cuite** | `#c85a17` | Désert, chaleur, authenticité | Gradients, transitions |
| **Or Safran** | `#daa520` | Lumière, sagesse, prestige | Texte d'accent, highlights |
| **Or Clair** | `#f0c560` | Illumination divine | Éléments lumineux |

### Neutres

- **Noir Profond** : `#0a0a0a` - Profondeur
- **Blanc Crème** : `#faf7f2` - Background principal
- **Gris Neutre** : `#4a4a4a` - Texte secondaire

---

## 2. Gradients Prédéfinis

### Gradient Primaire (Rouge → Terre Cuite)
```css
.gradient-primary {
  background: linear-gradient(135deg, #d32f2f 0%, #c85a17 100%);
}
```
**Utilisation** : Boutons d'action principaux, héros, bannières premium

### Gradient Secondaire (Bleu → Vert)
```css
.gradient-secondary {
  background: linear-gradient(135deg, #003d82 0%, #2d7a4a 100%);
}
```
**Utilisation** : Sections de contenu, encadrés informatifs

### Gradient Accent (Or → Ocre)
```css
.gradient-accent {
  background: linear-gradient(135deg, #daa520 0%, #d4a574 100%);
}
```
**Utilisation** : Éléments délicats, textes dégradés

---

## 3. Éléments Graphiques

### Dividers (Séparateurs)

#### Zigzag (Énergie & Protection)
- Utilisé pour séparer le Hero de OriginSection
- Gradient rouge → or
- Symbolise le flux de vie et la protection

```tsx
<ZigzagDivider />
```

#### Wave (Flux & Spiritualité)
- Utilisé pour séparer OriginSection de ProductGrid
- Gradient bleu → vert
- Symbolise l'eau et le renouveau

```tsx
<WaveDivider />
```

### Motifs Géométriques

#### Losange (Fertilité & Protection)
- Motif amazigh traditionnel
- Utilisé en arrière-plan subtil (2-5% d'opacité)
- Répète le symbolisme de protection

#### Étoile à 8 Points (Unité & Perfection)
- Géométrie sacrée marocaine
- Présente dans le logo Khamsa
- Rayonnement de la Baraka (bénédiction divine)

---

## 4. Logo - Khamsa + Safran

Le logo fusion deux symboles puissants :

### Khamsa (Main de Fatima)
- **Symbolisme** : Protection divine, bénédiction, force
- **Éléments** : 5 doigts représentant les 5 piliers
- **Couleur** : Rouge vibrant (pouvoir)

### Safran (Fleur)
- **Symbolisme** : Gastronomie, authenticité, luxe
- **Éléments** : 6 pétales au centre de la paume
- **Couleur** : Or safran (prestige)

### Détails Spirituels
- Points amazighs (dots) = protection
- Cercles concentriques = unité, harmonie
- Fusion harmonieuse tradition + gastronomie

---

## 5. Typographie

### Titres - Playfair Display
- **Weight** : 500-700
- **Caractère** : Élégant, intemporel, luxe
- **Exemple** : "Héritage Marocain", "Terroir de Taliouine"

### Corps - Montserrat
- **Weight** : 300-600
- **Caractère** : Moderne, lisible, épuré
- **Exemple** : Paragraphes, descriptions produits

### Texte Calligraphique (Optional) - Cormorant Garamond
- **Weight** : 300-400
- **Caractère** : Raffiné, cérémonial
- **Utilisation** : Accents spéciaux, citations

---

## 6. Ambiance Visuelle (Baraka)

### Dualité Ombre & Lumière
- **Clair-obscur** : Inspiré des Riads marocains
- **Ombres** : `box-shadow: 0 4px 12px rgba(211, 47, 47, 0.15)`
- **Lumière** : `box-shadow: 0 0 20px rgba(218, 165, 32, 0.3)`

### Sensation de Protection
- Éléments se superposent doucement
- Dégradés fluides sans ruptures
- Couleurs harmonieuses, jamais agressives

### Fluidité & Mouvement
- Transitions fluides (Framer Motion)
- Animations douces (duration: 0.6-0.8s)
- Stagger effects pour créer du rythme

---

## 7. Classes Utilitaires CSS

### Texte Coloré
```html
<p className="text-rouge">Text rouge vibrant</p>
<p className="text-bleu">Text bleu majorelle</p>
<p className="text-vert">Text vert émeraude</p>
<p className="text-ocre">Text ocre</p>
<p className="text-safran">Text or safran</p>
```

### Backgrounds Colorés
```html
<div className="bg-rouge">...</div>
<div className="bg-bleu">...</div>
<div className="bg-vert">...</div>
<div className="bg-ocre">...</div>
<div className="bg-safran">...</div>
```

### Dégradés de Texte
```html
<h2 className="rouge-gradient-text">Héritage Marocain</h2>
<h2 className="bleu-gradient-text">Terroir Marocain</h2>
<h2 className="gold-gradient-text">Premium</h2>
```

### Ombres & Effets
```html
<div className="baraka-shadow">Ombre classique protectrice</div>
<div className="baraka-glow">Lueur dorée spirituelle</div>
```

---

## 8. Implémentation par Section

### Hero
- **Couleur primaire** : Gradient rouge → terre cuite
- **Button d'action** : `bg-rouge` avec hover shadow
- **Divider** : Zigzag rouge/or
- **Mood** : Puissance & appel à l'action

### OriginSection
- **Texte d'accent** : Bleu Majorelle, Vert Émeraude, Or Safran
- **Stats borders** : Alternance rouge/bleu/safran
- **Divider** : Wave bleu → vert
- **Mood** : Sérénité & authenticité

### ProductGrid
- **Titres** : "d'**Héritage**" en rouge dégradé
- **Boutons** : Border + text rouge, hover bg-rouge
- **Prix** : Texte rouge
- **Mood** : Luxe accessible

### B2BSection
- **Background** : Dégradé gris-noir (luxe professionnel)
- **Icon circle** : Gradient primaire rouge
- **Accents** : Flèches rouges
- **Button** : Gradient primaire
- **Mood** : Professionnalisme & prestige

### Footer
- **Brand text** : "HÉRITAGE MAROCAIN" en hiérarchie
- **Texte** : Gris neutre subtil
- **Links hovers** : Transition vers rouge
- **Mood** : Confiance & accessibilité

---

## 9. Exemple d'Utilisation - Produit Premium

```html
<div className="bg-blanc-creme p-8 rounded-lg baraka-shadow">
  <h3 className="text-5xl font-light mb-4">
    Écrin <span className="rouge-gradient-text">d'Héritage</span>
  </h3>
  
  <p className="text-ocre font-semibold mb-4">Terroir de Taliouine</p>
  
  <div className="space-y-3">
    <p className="text-bleu font-bold">✓ 100% Récolte Manuelle</p>
    <p className="text-vert font-bold">✓ Grade 1 ISO 3632</p>
    <p className="text-safran font-bold">✓ Authentique Marocain</p>
  </div>
  
  <motion.button className="mt-6 gradient-primary text-white px-8 py-3 uppercase tracking-widest font-semibold">
    Ajouter au Panier
  </motion.button>
</div>
```

---

## 10. Règles d'Harmonie

✅ **À FAIRE** :
- Mélanger les couleurs avec subtilité (gradients, overlays)
- Utiliser l'or/ocre en touches légères
- Laisser respirer l'espace blanc
- Harmoniser avec la motion (transitions fluides)

❌ **À ÉVITER** :
- Trop de couleurs primaires à la fois
- Contraste trop violent entre chauds et froids
- Éléments statiques (tout doit avoir du mouvement)
- Polices trop épaisses/réduites (lisibilité)

---

## CSS Variables (globals.css)

```css
:root {
  --rouge-vibrant: #d32f2f;
  --bleu-majorelle: #003d82;
  --vert-emeraude: #2d7a4a;
  --ocre: #d4a574;
  --terre-cuite: #c85a17;
  --or-safran: #daa520;
  --or-clair: #f0c560;
  --noir-profond: #0a0a0a;
  --blanc-creme: #faf7f2;
  --gris-neutre: #4a4a4a;
}
```

Utilisation : `color: var(--rouge-vibrant);`

---

## Ressources

- **Inspiration** : Architecture des Riads, Tapis Beni Ouarain, Zelliges
- **Symbolisme** : Khamsa, losange amazigh, étoile à 8 points
- **Saveur marocaine** : Authentique, respectueuse de la culture Amazighe
- **Modernité** : Épuré, accessible, performant
