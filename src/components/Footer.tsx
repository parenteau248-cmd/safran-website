'use client';

import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin, Heart } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const footerSections = [
    {
      title: 'Boutique',
      links: [
        { label: 'Tous les Produits', href: '#boutique' },
        { label: 'Coffrets Cadeaux', href: '#' },
        { label: 'Promotions', href: '#' },
      ],
    },
    {
      title: 'Professionnel',
      links: [
        { label: 'Espace B2B', href: '#b2b' },
        { label: 'Tarifs Volume', href: '#' },
        { label: 'Contact Pro', href: '#' },
      ],
    },
    {
      title: 'Légal',
      links: [
        { label: 'Conditions Générales', href: '#' },
        { label: 'Politique de Confidentialité', href: '#' },
        { label: 'Mentions Légales', href: '#' },
        { label: 'CGV', href: '#' },
      ],
    },
  ];

  return (
    <footer className="bg-stone-900 text-stone-100">
      {/* Main Footer */}
      <motion.div
        className="max-w-7xl mx-auto px-6 py-20"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <motion.div className="space-y-6" variants={itemVariants}>
            <div className="text-2xl font-bold tracking-tighter">
              <div className="flex flex-col leading-tight">
                <span className="text-stone-100">HÉRITAGE</span>
                <span className="gold-gradient-text text-xs">MAROCAIN</span>
              </div>
              <span className="block text-[10px] text-stone-500">Terroir de Taliouine</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Le safran d'exception de Taliouine, cultivé à 1200m dans l'Anti-Atlas. 
              Qualité Premium Grade 1, récolte manuelle, authentique marocain.
            </p>
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#c5a059' }}
                className="text-stone-400 hover:text-amber-600 transition"
              >
                <Facebook size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#c5a059' }}
                className="text-stone-400 hover:text-amber-600 transition"
              >
                <Instagram size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#c5a059' }}
                className="text-stone-400 hover:text-amber-600 transition"
              >
                <Twitter size={20} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.2, color: '#c5a059' }}
                className="text-stone-400 hover:text-amber-600 transition"
              >
                <Linkedin size={20} />
              </motion.a>
            </div>
          </motion.div>

          {/* Links */}
          {footerSections.map((section, index) => (
            <motion.div key={index} className="space-y-4" variants={itemVariants}>
              <h3 className="font-semibold text-white text-sm uppercase tracking-widest">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-stone-400 hover:text-amber-600 transition text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

          {/* Newsletter */}
          <motion.div className="space-y-4" variants={itemVariants}>
            <h3 className="font-semibold text-white text-sm uppercase tracking-widest">
              Infolettre
            </h3>
            <p className="text-stone-400 text-sm">
              Recevez nos conseils culinaires et nouvelles collections.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 bg-stone-800 text-white px-4 py-2 text-sm placeholder-stone-600 focus:outline-none"
              />
              <motion.button
                className="px-4 py-2 gold-gradient text-white font-semibold text-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                →
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Trust Badges */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-16 p-8 bg-stone-800/50 rounded-lg"
          variants={containerVariants}
        >
          <motion.div className="text-center" variants={itemVariants}>
            <div className="text-2xl font-bold text-amber-600 mb-2">✓</div>
            <h4 className="font-semibold text-white mb-1">Livraison Sécurisée</h4>
            <p className="text-sm text-stone-400">
              Transport assuré et emballage premium
            </p>
          </motion.div>
          <motion.div className="text-center" variants={itemVariants}>
            <div className="text-2xl font-bold text-amber-600 mb-2">✓</div>
            <h4 className="font-semibold text-white mb-1">Qualité Certifiée</h4>
            <p className="text-sm text-stone-400">
              Grade 1 ISO 3632 - Premium garanti
            </p>
          </motion.div>
          <motion.div className="text-center" variants={itemVariants}>
            <div className="text-2xl font-bold text-amber-600 mb-2">✓</div>
            <h4 className="font-semibold text-white mb-1">
              Authentique Maroc
            </h4>
            <p className="text-sm text-stone-400">
              Terroir d'Agadir - Récolte traditionnelle
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom Footer */}
      <motion.div
        className="border-t border-stone-800 px-6 py-8"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-stone-400 text-sm">
          <p>
            © {currentYear} Safran Premium du Maroc. Tous droits réservés.
          </p>
          <div className="flex items-center gap-2">
            <span>Fait avec</span>
            <Heart size={16} className="text-amber-600 fill-amber-600" />
            <span>au Maroc</span>
          </div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-amber-600 transition">
              Sitemap
            </Link>
            <Link href="#" className="hover:text-amber-600 transition">
              Contact
            </Link>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
