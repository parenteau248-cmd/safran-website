import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        /* Néo-Marocain Primary Colors */
        'rouge': '#d32f2f',
        'bleu': '#003d82',
        'vert': '#2d7a4a',
        
        /* Secondary Colors */
        'ocre': '#d4a574',
        'terre-cuite': '#c85a17',
        'safran': '#daa520',
        'or-clair': '#f0c560',
        
        /* Neutrals */
        'noir-profond': '#0a0a0a',
        'blanc-creme': '#f8f5f0',
        'gris-neutre': '#4a4a4a',
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Montserrat', 'sans-serif'],
        calli: ['Cormorant Garamond', 'serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #d32f2f 0%, #c85a17 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #003d82 0%, #2d7a4a 100%)',
        'gradient-accent': 'linear-gradient(135deg, #daa520 0%, #d4a574 100%)',
      },
      boxShadow: {
        'baraka': '0 4px 12px rgba(211, 47, 47, 0.15), 0 1px 3px rgba(0, 0, 0, 0.1)',
        'baraka-glow': '0 0 20px rgba(218, 165, 32, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
      },
    },
  },
  plugins: [],
};

export default config;
