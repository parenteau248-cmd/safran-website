# 📋 Guide d'Intégration - Safran Premium Maroc

Ce document contient les instructions détaillées pour intégrer et finaliser le site e-commerce.

---

## 🔐 1. Intégration Stripe

### Installation
```bash
npm install stripe @stripe/react-stripe-js @stripe/stripe-js
```

### Configuration Variables d'Environnement

Créer fichier `.env.local`:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_... (de Stripe Dashboard)
STRIPE_SECRET_KEY=sk_test_... (de Stripe Dashboard)
NEXT_PUBLIC_SITE_URL=http://localhost:3000 (dev) ou votre domaine (prod)
```

### Composant Checkout

Créer `src/components/StripeCheckout.tsx`:
```tsx
'use client';

import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export function CheckoutForm() {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!stripe || !elements) return;
    
    const cardElement = elements.getElement(CardElement);
    const { token } = await stripe.createToken(cardElement);
    
    // Envoyer token au backend
    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: token?.id, amount: 2900 }), // 29€ en centimes
    });
    
    // Gérer réponse
  };

  return (
    <form onSubmit={handleSubmit}>
      <CardElement />
      <button type="submit">Payer Maintenant</button>
    </form>
  );
}

export default function StripeCheckout() {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm />
    </Elements>
  );
}
```

### Route API Backend

Créer `src/app/api/checkout/route.ts`:
```typescript
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  const { token, amount } = await request.json();

  try {
    const charge = await stripe.charges.create({
      amount,
      currency: 'eur',
      source: token,
      description: 'Achat Safran Premium Maroc',
    });

    return Response.json({ success: true, charge });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : 'Payment failed' }, { status: 400 });
  }
}
```

---

## 🛒 2. Système de Cart

### État Global avec Context API

Créer `src/context/CartContext.tsx`:
```tsx
'use client';

import { createContext, useState, useContext, ReactNode } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  weight: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, qty: number) => void;
  total: number;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  const addItem = (item: CartItem) => {
    setItems(prev => {
      const exists = prev.find(p => p.id === item.id);
      if (exists) {
        return prev.map(p => p.id === item.id ? { ...p, quantity: p.quantity + item.quantity } : p);
      }
      return [...prev, item];
    });
  };

  const removeItem = (id: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: number, qty: number) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, quantity: qty } : item));
  };

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const clearCart = () => setItems([]);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, total, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
```

### Intégrer dans layout.tsx:
```tsx
import { CartProvider } from '@/context/CartContext';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
```

---

## 👤 3. Authentification Utilisateur

### Utiliser NextAuth.js

```bash
npm install next-auth
npm install @auth/core @auth/nextjs
```

Créer `src/app/api/auth/[...nextauth]/route.ts`:
```typescript
import NextAuth from 'next-auth';
import EmailProvider from 'next-auth/providers/email';

export const { handlers, auth } = NextAuth({
  providers: [
    EmailProvider({
      server: {
        host: process.env.EMAIL_SERVER_HOST,
        port: process.env.EMAIL_SERVER_PORT,
        auth: {
          user: process.env.EMAIL_SERVER_USER,
          pass: process.env.EMAIL_SERVER_PASSWORD,
        },
      },
      from: process.env.EMAIL_FROM,
    }),
  ],
});

export const { GET, POST } = handlers;
```

---

## 📦 4. Gestion Produits Dynamique

### API Route pour Produits

Créer `src/app/api/products/route.ts`:
```typescript
export async function GET() {
  const products = [
    {
      id: 1,
      name: 'Safran Pur - Écrin 1g',
      weight: '1g',
      price: 2900, // en centimes
      image: 'url...',
      description: 'Qualité Grade 1 ISO 3632',
    },
    // ... autres produits
  ];

  return Response.json(products);
}
```

### Utiliser dans ProductGrid.tsx:
```tsx
import { useEffect, useState } from 'react';

export default function ProductGrid() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    // ... rendu avec products
  );
}
```

---

## 📊 5. Analytics & SEO

### Ajouter Google Analytics

Dans `layout.tsx`:
```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout() {
  return (
    <>
      {/* ... */}
      <GoogleAnalytics gaId="G-XXXXXXXXXX" />
    </>
  )
}
```

### Sitemap dynamique

Créer `src/app/sitemap.ts`:
```typescript
export default function sitemap() {
  return [
    {
      url: 'https://safrandumaroc.com',
      lastModified: new Date(),
      changeFrequency: 'weekly',
    },
    {
      url: 'https://safrandumaroc.com/#boutique',
      lastModified: new Date(),
      changeFrequency: 'daily',
    },
  ];
}
```

---

## 🎨 6. Pages Supplémentaires à Créer

### Page Produit Détail
`src/app/products/[id]/page.tsx`

### Page Panier
`src/app/cart/page.tsx`

### Page Checkout
`src/app/checkout/page.tsx`

### Page Confirmation Commande
`src/app/order/[id]/page.tsx`

### Page Compte
`src/app/account/page.tsx`

---

## 🚀 7. Checklist Déploiement

- [ ] Variables d'env Stripe configurées
- [ ] Base de données produits
- [ ] Email service configuré
- [ ] SSL/HTTPS actif
- [ ] Images optimisées (WebP)
- [ ] Lighthouse score > 90
- [ ] Mobile responsive testé
- [ ] Tests unitaires
- [ ] SEO audit terminé
- [ ] Backup système en place

---

## 📞 Support Intégration

Pour plus d'aide:
- Stripe: https://stripe.com/docs
- Next.js: https://nextjs.org/docs
- Framer Motion: https://www.framer.com/motion/
- Tailwind: https://tailwindcss.com/docs
