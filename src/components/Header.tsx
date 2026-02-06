'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import Logo from './LogoFibule';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Origine', href: '/#origine' },
    { label: 'Boutique', href: '/#boutique' },
    { label: 'Hôtellerie', href: '/#b2b' },
    { label: 'Blog', href: '/blog' },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-stone-50/95 backdrop-blur-md shadow-md'
        : 'bg-transparent'
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-[1440px] mx-auto px-10 py-6 flex justify-between items-center">
        {/* Logo & Brand Identity */}
        <Link href="/" className="flex items-center gap-6 group">
          <Logo size="xl" variant={scrolled ? 'dark' : 'light'} />
          <motion.div
            className="flex flex-col"
            whileHover={{ scale: 1.02 }}
          >
            <div className={`flex flex-col leading-tight ${scrolled ? 'text-stone-900' : 'text-white'}`}>
              <span className="text-4xl font-bold tracking-[0.05em]">HÉRITAGE</span>
              <span className="text-xl tracking-[0.3em] gold-gradient-text font-bold uppercase">MAROCAIN</span>
            </div>
            <span className={`block text-sm mt-1 font-light tracking-widest ${scrolled ? 'text-stone-600' : 'text-stone-300'}`}>Terroir de Taliouine</span>
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-12">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-[13px] uppercase tracking-[0.2em] font-bold transition-all duration-300 hover:-translate-y-0.5 ${scrolled ? 'text-stone-900 hover:text-rouge' : 'text-white hover:text-or-clair'
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions Section */}
        <div className="flex items-center gap-8">
          <motion.button
            className={`transition-colors duration-300 ${scrolled ? 'text-stone-900' : 'text-white'}`}
            whileHover={{ scale: 1.2 }}
          >
            <User size={22} strokeWidth={1.5} />
          </motion.button>

          <motion.button
            className={`relative p-2 rounded-full transition-all duration-300 ${scrolled ? 'bg-stone-900 text-white shadow-lg' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={openCart}
          >
            <ShoppingBag size={22} strokeWidth={1.5} />
            {itemCount > 0 && (
              <motion.span
                className="absolute -top-1 -right-1 w-6 h-6 bg-rouge text-white text-[11px] rounded-full flex items-center justify-center font-bold border-2 border-stone-50"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                {itemCount}
              </motion.span>
            )}
          </motion.button>

          {/* Mobile Menu Trigger */}
          <button
            className={`lg:hidden p-2 transition-colors ${scrolled ? 'text-stone-900' : 'text-white'}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <motion.div
        className="lg:hidden overflow-hidden bg-stone-50 border-t border-stone-200"
        initial={false}
        animate={mobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
      >
        <div className="px-10 py-10 space-y-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block text-lg uppercase tracking-[0.2em] text-stone-900 font-bold hover:text-rouge transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </motion.div>
    </motion.header>
  );
}
