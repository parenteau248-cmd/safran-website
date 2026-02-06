'use client';

import { motion } from 'framer-motion';

export function ZigzagDivider() {
  return (
    <motion.svg
      viewBox="0 0 1200 120"
      className="w-full h-auto"
      preserveAspectRatio="none"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <defs>
        <linearGradient id="zigzag-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: '#d32f2f', stopOpacity: 0.6 }} />
          <stop offset="50%" style={{ stopColor: '#daa520', stopOpacity: 0.6 }} />
          <stop offset="100%" style={{ stopColor: '#d32f2f', stopOpacity: 0.6 }} />
        </linearGradient>
      </defs>
      <polyline
        points="0,40 150,20 300,60 450,20 600,60 750,20 900,60 1050,20 1200,40"
        fill="none"
        stroke="url(#zigzag-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <polyline
        points="0,60 150,40 300,80 450,40 600,80 750,40 900,80 1050,40 1200,60"
        fill="none"
        stroke="url(#zigzag-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
      />
    </motion.svg>
  );
}

export function WaveDivider() {
  return (
    <motion.svg
      viewBox="0 0 1200 120"
      className="w-full h-auto"
      preserveAspectRatio="none"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <defs>
        <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: '#003d82', stopOpacity: 0.5 }} />
          <stop offset="50%" style={{ stopColor: '#2d7a4a', stopOpacity: 0.5 }} />
          <stop offset="100%" style={{ stopColor: '#003d82', stopOpacity: 0.5 }} />
        </linearGradient>
      </defs>
      <path
        d="M0,60 Q300,20 600,60 T1200,60"
        fill="none"
        stroke="url(#wave-gradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M0,80 Q300,40 600,80 T1200,80"
        fill="none"
        stroke="url(#wave-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </motion.svg>
  );
}

export function GeometricPattern() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Octagon (8-point star) */}
      <g opacity="0.08">
        <circle cx="100" cy="100" r="80" fill="none" stroke="#d32f2f" strokeWidth="1" />
        <circle cx="100" cy="100" r="60" fill="none" stroke="#daa520" strokeWidth="1" />
        
        {/* 8-point star */}
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const angle = (i * Math.PI) / 4;
          const x1 = 100 + 70 * Math.cos(angle);
          const y1 = 100 + 70 * Math.sin(angle);
          const x2 = 100 + 50 * Math.cos(angle);
          const y2 = 100 + 50 * Math.sin(angle);
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#d32f2f"
              strokeWidth="1"
            />
          );
        })}
      </g>
    </svg>
  );
}

export function AmazighSymbol() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-auto"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Losange/Diamond (protection & fertility) */}
      <g opacity="0.15">
        <polygon
          points="50,10 90,50 50,90 10,50"
          fill="none"
          stroke="#d32f2f"
          strokeWidth="2"
        />
        <polygon
          points="50,20 80,50 50,80 20,50"
          fill="none"
          stroke="#daa520"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
