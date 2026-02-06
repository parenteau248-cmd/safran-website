'use client';

import { motion } from 'framer-motion';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export default function Logo({ size = 'md', variant = 'light' }: LogoProps) {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const textColor = variant === 'light' ? '#ffffff' : '#1a1a1a';
  const primaryColor = variant === 'light' ? '#daa520' : '#d32f2f';
  const secondaryColor = variant === 'light' ? '#f0c560' : '#003d82';

  return (
    <motion.div
      className={`${sizeMap[size]} flex items-center justify-center relative`}
      whileHover={{ scale: 1.1 }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Khamsa (Hand of Fatima) - Protection Symbol */}
        {/* Thumb */}
        <ellipse cx="20" cy="50" rx="8" ry="18" fill={primaryColor} opacity="0.9" />
        
        {/* Index & Middle finger */}
        <ellipse cx="35" cy="25" rx="8" ry="22" fill={primaryColor} opacity="0.85" />
        <ellipse cx="50" cy="15" rx="8" ry="24" fill={primaryColor} opacity="0.9" />
        
        {/* Ring & Pinky */}
        <ellipse cx="65" cy="25" rx="8" ry="22" fill={primaryColor} opacity="0.85" />
        <ellipse cx="80" cy="50" rx="8" ry="18" fill={primaryColor} opacity="0.9" />
        
        {/* Palm base */}
        <ellipse cx="50" cy="60" rx="28" ry="18" fill={primaryColor} opacity="0.95" />
        
        {/* Inner circles (spiritual protection) */}
        <circle cx="50" cy="55" r="8" fill={secondaryColor} opacity="0.7" />
        <circle cx="50" cy="55" r="5" fill={textColor} opacity="0.4" />
        
        {/* Safran flower - Center of palm */}
        {/* Petals (6 petals) */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const angle = (i * Math.PI) / 3;
          const x = 50 + 8 * Math.cos(angle);
          const y = 55 + 8 * Math.sin(angle);
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="3"
              ry="5"
              fill={primaryColor}
              opacity="0.8"
              transform={`rotate(${(i * 60)} ${x} ${y})`}
            />
          );
        })}
        
        {/* Safran center stigma */}
        <circle cx="50" cy="55" r="2.5" fill={textColor} opacity="0.6" />
        
        {/* Decorative dots (Amazigh dots) */}
        <circle cx="30" cy="45" r="1.5" fill={secondaryColor} opacity="0.5" />
        <circle cx="70" cy="45" r="1.5" fill={secondaryColor} opacity="0.5" />
        <circle cx="45" cy="75" r="1.5" fill={secondaryColor} opacity="0.5" />
        <circle cx="55" cy="75" r="1.5" fill={secondaryColor} opacity="0.5" />
      </svg>
    </motion.div>
  );
}
