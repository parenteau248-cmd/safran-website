'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ZigzagDivider } from './Dividers';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="hero"
      className="h-screen relative flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/Safran-03.jpg.webp"
          alt="Cueillette safran bio Taliouine Maroc - Champs crocus sativus Anti-Atlas 1200m altitude"
          fill
          priority
          quality={85}
          className="object-cover brightness-110 saturate-125 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/30 to-black/50" />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl md:text-8xl font-light mb-6 tracking-tight"
          variants={itemVariants}
        >
          Safran Premium Bio du Maroc
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl font-light mb-4 italic text-stone-200"
          variants={itemVariants}
        >
          Terroir de Taliouine - Grade 1 Certifié ISO 3632
        </motion.p>

        <motion.p
          className="text-sm md:text-lg font-light mb-10 text-stone-300"
          variants={itemVariants}
        >
          Le safran bio d'exception de l'Anti-Atlas, cultivé à 1200m d'altitude.
          <br /> Safran en filaments premium, récolte manuelle, destiné aux palais les plus fins.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center"
          variants={itemVariants}
        >
          <motion.a
            href="#boutique"
            className="px-10 py-4 bg-rouge-vibrant text-white uppercase text-xs tracking-[0.3em] font-semibold hover:shadow-2xl transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Acheter le Safran Premium
          </motion.a>

          <motion.a
            href="#origine"
            className="px-10 py-4 border-2 border-white text-white uppercase text-xs tracking-[0.3em] hover:bg-white hover:text-black transition"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Découvrir Notre Histoire
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-16 z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="text-white text-sm uppercase tracking-widest mb-2">Scroll</div>
        <div className="border-l border-white h-8" />
      </motion.div>

      {/* Zigzag Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-stone-50">
        <ZigzagDivider />
      </div>
    </section>
  );
}
