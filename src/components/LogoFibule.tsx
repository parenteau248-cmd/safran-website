'use client';

import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark';
}

/**
 * Logo "Sceau Royal du Maroc"
 * Concept : Fibule/Médaillon épuré sans pistils organiques.
 * Couleurs : Palette "Royal Moroccan" (Vert Émeraude, Rouge Profond, Or Antique).
 */
export default function LogoFibule({ size = 'md', variant = 'light' }: LogoProps) {
  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
  };

  const isLight = variant === 'light';

  // Palette Royale Marocco (Inspiration Drapeau + Luxe)
  const goldStart = isLight ? '#FDB931' : '#C59118';
  const goldEnd = isLight ? '#BF953F' : '#8B6508';

  // Rouge & Vert profonds (Terroir & Drapeau)
  const moroccanRed = '#C41E3A'; // Rouge cardinal/profond
  const moroccanGreen = '#006233'; // Vert "Royaume" (bouteille/émeraude)

  return (
    <motion.div
      className={`${sizeMap[size]} flex items-center justify-center relative`}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="royalGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={goldStart} />
            <stop offset="50%" stopColor="#FFFFCA" />
            <stop offset="100%" stopColor={goldEnd} />
          </linearGradient>

          {/* Glow Doré */}
          <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- CERCLE DE BASE --- */}
        <g filter="url(#goldGlow)">
          {/* Anneau Extérieur Doré */}
          <circle cx="50" cy="50" r="46" fill="none" stroke="url(#royalGold)" strokeWidth="1.5" />

          {/* Fond ornemental (suggestion de zellige par transparence) */}
          <circle cx="50" cy="50" r="45" fill={moroccanRed} fillOpacity="0.05" />

          {/* --- L'ÉTOILE (Vert Émeraude) --- */}
          {/* Pentagramme central, symbole du drapeau */}
          <path
            transform="translate(50, 48) scale(0.9)"
            d="M 0 -20 L 5.5 -6 L 20 -6 L 8 4 L 12.5 18 L 0 10 L -12.5 18 L -8 4 L -20 -6 L -5.5 -6 Z"
            fill="none"
            stroke={moroccanGreen}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* --- LA FIBULE (Or Structurel) --- */}
          {/* Triangle inversé qui cadre l'étoile */}
          <path
            d="M 22 35 L 78 35 L 50 90 Z"
            fill="none"
            stroke="url(#royalGold)"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Ornements latéraux internes (Remplissage couleur terroir) */}
          <path
            d="M 28 38 L 45 38 L 48 45 L 32 45 Z"
            fill={moroccanRed}
            fillOpacity="0.8"
            stroke="none"
          />
          <path
            d="M 72 38 L 55 38 L 52 45 L 68 45 Z"
            fill={moroccanRed}
            fillOpacity="0.8"
            stroke="none"
          />

          {/* Barre supérieure travaillée */}
          <path
            d="M 18 35 C 18 25, 82 25, 82 35"
            fill="none"
            stroke="url(#royalGold)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Tige centrale (Aiguille de la fibule) */}
          <line
            x1="50" y1="20" x2="50" y2="92"
            stroke="url(#royalGold)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Pointe dorée en bas */}
          <circle cx="50" cy="92" r="2.5" fill="url(#royalGold)" />

          {/* --- DÉTAILS RAFFINÉS --- */}
          {/* Petits points (bijouterie) sur l'anneau */}
          <circle cx="50" cy="4" r="1.5" fill={moroccanGreen} />
          <circle cx="50" cy="96" r="1.5" fill={moroccanGreen} />
          <circle cx="4" cy="50" r="1.5" fill={moroccanRed} />
          <circle cx="96" cy="50" r="1.5" fill={moroccanRed} />

        </g>
      </svg>
    </motion.div>
  );
}
