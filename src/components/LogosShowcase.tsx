'use client';

import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

/**
 * === LOGO OPTION 1 ===
 * Fibule Détaillée avec Pistils de Safran
 */
export function LogoFibuleDetaillee({ size = 'md', variant = 'light' }: LogoProps) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const primaryColor = variant === 'light' ? '#daa520' : '#d32f2f';
  const accentColor = variant === 'light' ? '#f0c560' : '#c85a17';
  const textColor = variant === 'light' ? '#ffffff' : '#1a1a1a';
  const secondaryColor = variant === 'light' ? '#003d82' : '#2d7a4a';

  return (
    <motion.div
      className={`${sizeMap[size]} flex items-center justify-center relative`}
      whileHover={{ scale: 1.15, rotate: 8 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Arc supérieur élaboré */}
        <defs>
          <linearGradient id="fibuleGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style={{ stopColor: accentColor, stopOpacity: 1 }} />
            <stop offset="50%" style={{ stopColor: primaryColor, stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: accentColor, stopOpacity: 1 }} />
          </linearGradient>
        </defs>

        {/* Arc supérieur principal avec dégradé */}
        <path
          d="M 20 45 Q 50 8 80 45"
          fill="none"
          stroke="url(#fibuleGradient)"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Losanges géométriques multi-couches */}
        <g fill={primaryColor} opacity="0.95">
          <polygon points="50,25 60,38 50,51 40,38" />
        </g>

        {/* Losange inférieur plus grand */}
        <g fill={primaryColor} opacity="0.9">
          <polygon points="50,55 70,72 50,89 30,72" />
        </g>

        {/* Détails géométriques amazighs internes */}
        <g stroke={accentColor} strokeWidth="1" fill="none" opacity="0.7">
          <line x1="50" y1="35" x2="50" y2="50" />
          <line x1="40" y1="42" x2="60" y2="42" />
        </g>

        {/* Pistils de Safran - 6 pistils */}
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 50 + 8 * Math.cos(rad);
          const y1 = 72 + 8 * Math.sin(rad);
          const x2 = 50 + 16 * Math.cos(rad);
          const y2 = 72 + 16 * Math.sin(rad);
          return (
            <g key={angle}>
              {/* Tige du pistil */}
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={secondaryColor}
                strokeWidth="1.5"
                opacity="0.8"
              />
              {/* Pointe du pistil */}
              <circle cx={x2} cy={y2} r="1.5" fill={secondaryColor} opacity="0.9" />
            </g>
          );
        })}

        {/* Cœur central du safran */}
        <circle cx="50" cy="72" r="4" fill={accentColor} opacity="0.8" />
        <circle cx="50" cy="72" r="2.5" fill={primaryColor} opacity="0.7" />

        {/* Épingle élaborée */}
        <path
          d="M 50 85 Q 48 90 50 96"
          fill="none"
          stroke={primaryColor}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <polygon points="50,96 47,90 53,90" fill={primaryColor} />

        {/* Accents latéraux */}
        <g fill={accentColor} opacity="0.7">
          <polygon points="30,55 25,50 25,60" />
          <polygon points="70,55 75,50 75,60" />
        </g>

        {/* Ornements aux coins */}
        <circle cx="25" cy="35" r="1.5" fill={accentColor} opacity="0.5" />
        <circle cx="75" cy="35" r="1.5" fill={accentColor} opacity="0.5" />

        {/* Cercle de bénédiction */}
        <circle cx="50" cy="50" r="48" fill="none" stroke={primaryColor} strokeWidth="0.8" opacity="0.2" />
      </svg>
    </motion.div>
  );
}

/**
 * === LOGO OPTION 2 ===
 * Étoile Marocaine (5 branches) avec Safran
 */
export function LogoEtoileMarocaine({ size = 'md', variant = 'light' }: LogoProps) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const primaryColor = variant === 'light' ? '#d32f2f' : '#d32f2f';
  const accentColor = variant === 'light' ? '#daa520' : '#f0c560';
  const textColor = variant === 'light' ? '#ffffff' : '#1a1a1a';

  return (
    <motion.div
      className={`${sizeMap[size]} flex items-center justify-center relative`}
      whileHover={{ scale: 1.15, rotate: 360 }}
      transition={{ duration: 0.8 }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Étoile à 5 branches (symbole du drapeau marocain) */}
        {[0, 72, 144, 216, 288].map((angle) => {
          const rad1 = (angle * Math.PI) / 180;
          const rad2 = ((angle + 36) * Math.PI) / 180;
          const x1 = 50 + 40 * Math.cos(rad1);
          const y1 = 50 + 40 * Math.sin(rad1);
          const x2 = 50 + 15 * Math.cos(rad2);
          const y2 = 50 + 15 * Math.sin(rad2);
          const x3 = 50 + 40 * Math.cos((angle + 72) * Math.PI / 180);
          const y3 = 50 + 40 * Math.sin((angle + 72) * Math.PI / 180);

          return (
            <g key={angle}>
              <polygon points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`} fill={primaryColor} opacity="0.95" />
            </g>
          );
        })}

        {/* Cercle central */}
        <circle cx="50" cy="50" r="18" fill={accentColor} opacity="0.9" />

        {/* Pistils de safran dans le centre */}
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 50 + 5 * Math.cos(rad);
          const y1 = 50 + 5 * Math.sin(rad);
          const x2 = 50 + 12 * Math.cos(rad);
          const y2 = 50 + 12 * Math.sin(rad);
          return (
            <line
              key={`line-${angle}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={primaryColor}
              strokeWidth="1.5"
              opacity="0.8"
            />
          );
        })}

        {/* Centre du safran */}
        <circle cx="50" cy="50" r="3" fill={primaryColor} />
        <circle cx="50" cy="50" r="1.5" fill={textColor} opacity="0.6" />

        {/* Ceinture ornementale autour */}
        <circle cx="50" cy="50" r="45" fill="none" stroke={primaryColor} strokeWidth="1.2" opacity="0.4" />
      </svg>
    </motion.div>
  );
}

/**
 * === LOGO OPTION 3 ===
 * Fusion Fibule + Étoile Marocaine
 */
export function LogoFibuleEtoile({ size = 'md', variant = 'light' }: LogoProps) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const primaryColor = variant === 'light' ? '#d32f2f' : '#d32f2f';
  const accentColor = variant === 'light' ? '#daa520' : '#f0c560';
  const textColor = variant === 'light' ? '#ffffff' : '#1a1a1a';
  const secondaryColor = variant === 'light' ? '#003d82' : '#2d7a4a';

  return (
    <motion.div
      className={`${sizeMap[size]} flex items-center justify-center relative`}
      whileHover={{ scale: 1.15, rotate: 15 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Arc supérieur de fibule */}
        <path
          d="M 25 50 Q 50 15 75 50"
          fill="none"
          stroke={primaryColor}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Mini-étoile à 5 branches intégrée dans le corps */}
        {[0, 72, 144, 216, 288].map((angle) => {
          const rad1 = (angle * Math.PI) / 180;
          const rad2 = ((angle + 36) * Math.PI) / 180;
          const x1 = 50 + 25 * Math.cos(rad1);
          const y1 = 50 + 25 * Math.sin(rad1);
          const x2 = 50 + 10 * Math.cos(rad2);
          const y2 = 50 + 10 * Math.sin(rad2);
          const x3 = 50 + 25 * Math.cos((angle + 72) * Math.PI / 180);
          const y3 = 50 + 25 * Math.sin((angle + 72) * Math.PI / 180);

          return (
            <polygon key={angle} points={`${x1},${y1} ${x2},${y2} ${x3},${y3}`} fill={primaryColor} opacity="0.85" />
          );
        })}

        {/* Cœur central avec pistils */}
        <circle cx="50" cy="50" r="10" fill={accentColor} opacity="0.9" />

        {/* Pistils de safran */}
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 50 + 4 * Math.cos(rad);
          const y1 = 50 + 4 * Math.sin(rad);
          const x2 = 50 + 10 * Math.cos(rad);
          const y2 = 50 + 10 * Math.sin(rad);
          return (
            <g key={`stigma-${angle}`}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={secondaryColor} strokeWidth="1" opacity="0.8" />
              <circle cx={x2} cy={y2} r="0.8" fill={secondaryColor} />
            </g>
          );
        })}

        {/* Centre du safran */}
        <circle cx="50" cy="50" r="2" fill={primaryColor} />

        {/* Épingle de fibule */}
        <line x1="50" y1="80" x2="50" y2="92" stroke={primaryColor} strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="50,92 48,87 52,87" fill={primaryColor} />

        {/* Ornements latéraux */}
        <circle cx="30" cy="55" r="1.5" fill={accentColor} opacity="0.7" />
        <circle cx="70" cy="55" r="1.5" fill={accentColor} opacity="0.7" />

        {/* Cercle protecteur */}
        <circle cx="50" cy="50" r="47" fill="none" stroke={primaryColor} strokeWidth="0.8" opacity="0.2" />
      </svg>
    </motion.div>
  );
}

/**
 * === LOGO OPTION 4 ===
 * Losange Amazigh avec Safran au Centre
 */
export function LogoLosangeAmazigh({ size = 'md', variant = 'light' }: LogoProps) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const primaryColor = variant === 'light' ? '#d32f2f' : '#d32f2f';
  const accentColor = variant === 'light' ? '#daa520' : '#f0c560';
  const textColor = variant === 'light' ? '#ffffff' : '#1a1a1a';
  const secondaryColor = variant === 'light' ? '#003d82' : '#2d7a4a';

  return (
    <motion.div
      className={`${sizeMap[size]} flex items-center justify-center relative`}
      whileHover={{ scale: 1.15, skewY: 5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Losange principal (motif amazigh protection) */}
        <polygon points="50,15 85,50 50,85 15,50" fill={primaryColor} opacity="0.9" stroke={accentColor} strokeWidth="2" />

        {/* Losange interne */}
        <polygon points="50,30 70,50 50,70 30,50" fill={accentColor} opacity="0.7" />

        {/* Fleur de safran au centre */}
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 50 + 8 * Math.cos(rad);
          const y1 = 50 + 8 * Math.sin(rad);
          const x2 = 50 + 16 * Math.cos(rad);
          const y2 = 50 + 16 * Math.sin(rad);
          return (
            <g key={angle}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={secondaryColor} strokeWidth="1.5" opacity="0.8" />
              <circle cx={x2} cy={y2} r="1" fill={secondaryColor} />
            </g>
          );
        })}

        {/* Cœur du safran */}
        <circle cx="50" cy="50" r="3" fill={accentColor} opacity="0.95" />
        <circle cx="50" cy="50" r="1.5" fill={primaryColor} opacity="0.8" />

        {/* Points ornementaux aux coins */}
        <circle cx="50" cy="15" r="1.5" fill={textColor} opacity="0.5" />
        <circle cx="85" cy="50" r="1.5" fill={textColor} opacity="0.5" />
        <circle cx="50" cy="85" r="1.5" fill={textColor} opacity="0.5" />
        <circle cx="15" cy="50" r="1.5" fill={textColor} opacity="0.5" />

        {/* Décoration interne - petits losanges */}
        <g fill={accentColor} opacity="0.4">
          <polygon points="50,35 55,40 50,45 45,40" />
          <polygon points="50,55 55,60 50,65 45,60" />
          <polygon points="35,50 40,55 35,60 30,55" />
          <polygon points="65,50 70,55 65,60 60,55" />
        </g>
      </svg>
    </motion.div>
  );
}

/**
 * === LOGO OPTION 5 ===
 * Fleur de Safran Pure avec 6 Pistils
 */
export function LogoSafranFleur({ size = 'md', variant = 'light' }: LogoProps) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const primaryColor = variant === 'light' ? '#d32f2f' : '#d32f2f';
  const accentColor = variant === 'light' ? '#daa520' : '#f0c560';
  const textColor = variant === 'light' ? '#ffffff' : '#1a1a1a';
  const secondaryColor = variant === 'light' ? '#003d82' : '#2d7a4a';

  return (
    <motion.div
      className={`${sizeMap[size]} flex items-center justify-center relative`}
      whileHover={{ scale: 1.15, rotate: 20 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {/* Pétales pourpres (crocus) */}
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x = 50 + 22 * Math.cos(rad);
          const y = 50 + 22 * Math.sin(rad);
          return (
            <ellipse
              key={`petal-${angle}`}
              cx={x}
              cy={y}
              rx="8"
              ry="14"
              fill={primaryColor}
              opacity="0.85"
              transform={`rotate(${angle} ${x} ${y})`}
            />
          );
        })}

        {/* Cœur jaune-or */}
        <circle cx="50" cy="50" r="14" fill={accentColor} opacity="0.95" />

        {/* Pistils de safran détaillés */}
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 50 + 6 * Math.cos(rad);
          const y1 = 50 + 6 * Math.sin(rad);
          const x2 = 50 + 18 * Math.cos(rad);
          const y2 = 50 + 18 * Math.sin(rad);
          const controlX = 50 + 11 * Math.cos(rad + 0.3);
          const controlY = 50 + 11 * Math.sin(rad + 0.3);

          return (
            <g key={`stigma-${angle}`}>
              {/* Tige courbe du pistil */}
              <path
                d={`M ${x1} ${y1} Q ${controlX} ${controlY} ${x2} ${y2}`}
                stroke={secondaryColor}
                strokeWidth="1.5"
                fill="none"
                opacity="0.9"
              />
              {/* Pointe du pistil */}
              <circle cx={x2} cy={y2} r="1.2" fill={secondaryColor} opacity="0.95" />
            </g>
          );
        })}

        {/* Centre du stigma */}
        <circle cx="50" cy="50" r="2.5" fill={primaryColor} opacity="0.8" />
        <circle cx="50" cy="50" r="1" fill={textColor} opacity="0.5" />

        {/* Ceinture ornementale */}
        <circle cx="50" cy="50" r="44" fill="none" stroke={primaryColor} strokeWidth="0.8" opacity="0.3" />
      </svg>
    </motion.div>
  );
}

/**
 * === SHOWCASE COMPONENT ===
 */
export default function LogosShowcase() {
  const logos = [
    { Component: LogoFibuleDetaillee, name: 'Fibule Détaillée + Safran', desc: 'Broche avec 6 pistils' },
    { Component: LogoEtoileMarocaine, name: 'Étoile Marocaine', desc: 'Drapeau marocain stylisé' },
    { Component: LogoFibuleEtoile, name: 'Fibule Étoile Fusion', desc: 'Combinaison élégante' },
    { Component: LogoLosangeAmazigh, name: 'Losange Amazigh', desc: 'Motif de protection' },
    { Component: LogoSafranFleur, name: 'Fleur de Safran', desc: 'Crocus stylisé avec pistils' },
  ];

  return (
    <div className="min-h-screen bg-blanc-creme py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-4">
            Propositions de Logos
          </h1>
          <p className="text-xl text-gris-neutre">
            5 variations autour de la fibule marocaine et du safran
          </p>
        </motion.div>

        {/* Grille des logos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 mb-20">
          {logos.map((logo, idx) => (
            <motion.div
              key={idx}
              className="bg-white p-8 rounded-lg shadow-lg text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="mb-6 flex justify-center">
                {/* Affichage en 3 tailles */}
                <div className="flex gap-4">
                  <logo.Component size="sm" variant="light" />
                  <logo.Component size="md" variant="light" />
                  <logo.Component size="lg" variant="light" />
                </div>
              </div>

              <h2 className="text-xl font-bold text-stone-900 mb-2">{logo.name}</h2>
              <p className="text-sm text-gris-neutre mb-4">{logo.desc}</p>

              {/* Variante dark */}
              <div className="p-4 bg-stone-900 rounded-lg mt-4 flex justify-center">
                <logo.Component size="md" variant="dark" />
              </div>

              <p className="text-xs text-stone-500 mt-2">Version dark</p>
            </motion.div>
          ))}
        </div>

        {/* Notes */}
        <motion.div
          className="bg-gradient-to-r from-rouge to-terre-cuite p-8 rounded-lg text-white"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold mb-4">Notes sur les logos</h3>
          <ul className="space-y-2 text-sm">
            <li>✅ <strong>Option 1 (Fibule Détaillée)</strong> : Plus détaillée, 6 pistils de safran, effet haut de gamme</li>
            <li>✅ <strong>Option 2 (Étoile)</strong> : Référence au drapeau marocain, moderne, reconnaissable</li>
            <li>✅ <strong>Option 3 (Fusion)</strong> : Équilibre entre fibule et étoile, harmonieux</li>
            <li>✅ <strong>Option 4 (Losange)</strong> : Minimaliste, motif amazigh pur, protection</li>
            <li>✅ <strong>Option 5 (Fleur)</strong> : Crocus stylisé, très représentatif du safran</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
