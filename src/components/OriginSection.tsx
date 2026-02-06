'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { WaveDivider } from './Dividers';

export default function OriginSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="origine" className="py-24 px-6 bg-stone-50 moroccan-pattern">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid md:grid-cols-2 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Texte */}
          <div>
            <motion.h2
              className="text-5xl md:text-6xl mb-8 text-stone-900 leading-tight"
              variants={itemVariants}
            >
              Taliouine : Le Cœur du Safran Marocain
            </motion.h2>

            <motion.div className="space-y-6 text-stone-700" variants={itemVariants}>
              <p className="text-lg leading-relaxed">
                Située en <strong className="text-rouge">Anti-Atlas marocain</strong> à plus de 1200 mètres d'altitude,
                <strong className="text-rouge"> Taliouine</strong> (30.5267°N, 7.9167°W) est l'une des meilleures zones de production de safran au monde.
                Notre terroir offre au <strong className="text-rouge">safran bio</strong> une intensité et une pureté inégalées.
                Chaque stigmate est cueilli à la main à l'aube par des producteurs locaux depuis des générations.
              </p>

              <p className="text-lg leading-relaxed">
                Notre <strong className="text-rouge">safran Premium Grade 1 bio</strong> est certifié conforme à la norme <em>ISO 3632</em>.
                Il se distingue par sa concentration exceptionnelle en <strong className="text-rouge">safranal</strong>,
                l'essence olfactive et gustative du safran véritable. Chaque <strong className="text-rouge">filament de safran</strong> raconte l'histoire
                du terroir marocain, du sol volcanique riche au climat méditerranéen idéal.
              </p>

              <p className="text-lg leading-relaxed">
                Idéal pour les <strong className="text-rouge">cuisines d'excellence</strong>, les <strong className="text-rouge">hôtels de luxe</strong> et les chefs en quête d'authenticité. Nous travaillons directement avec les producteurs
                locaux pour préserver la qualité, soutenir les communautés et offrir le meilleur du Maroc.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div className="grid grid-cols-3 gap-6 mt-12" variants={itemVariants}>
              <div className="border-l-4 border-rouge text-rouge pl-4">
                <div className="text-3xl font-bold text-rouge">100%</div>
                <div className="text-sm text-stone-600">Récolte Manuelle</div>
              </div>
              <div className="border-l-4 border-bleu text-bleu pl-4">
                <div className="text-3xl font-bold text-bleu">Grade 1</div>
                <div className="text-sm text-stone-600">Qualité Certifiée</div>
              </div>
              <div className="border-l-4 border-safran pl-4">
                <div className="text-3xl font-bold text-safran">ISO 3632</div>
                <div className="text-sm text-stone-600">Norme Mondiale</div>
              </div>
            </motion.div>
          </div>

          {/* Images */}
          <motion.div className="grid grid-cols-2 gap-6" variants={containerVariants}>
            <motion.div className="relative h-80 rounded-lg shadow-lg overflow-hidden" variants={imageVariants}>
              <Image
                src="/Gemini_Generated_Image_chz639chz639chz6.png"
                alt="Terroir authentique Taliouine Anti-Atlas Maroc - Paysage safran bio montagne 1200m"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
            <motion.div className="relative h-80 rounded-lg shadow-lg overflow-hidden mt-8" variants={imageVariants}>
              <Image
                src="/Gemini_Generated_Image_aa8076aa8076aa80.png"
                alt="Récolte safran bio Taliouine Maroc - Champs crocus sativus Anti-Atlas agriculture traditionnelle"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Wave Divider */}
      <div className="h-32 bg-gradient-to-b from-stone-50 to-white">
        <WaveDivider />
      </div>
    </section>
  );
}

