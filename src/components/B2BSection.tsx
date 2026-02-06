'use client';

import { motion } from 'framer-motion';
import { ChefHat, Mail, ArrowRight } from 'lucide-react';

export default function B2BSection() {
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
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="b2b" className="py-32 px-6 bg-gradient-to-b from-stone-900 to-black text-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid md:grid-cols-2 gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {/* Texte */}
          <motion.div className="space-y-8" variants={itemVariants}>
            <div className="flex items-center gap-4">
              <motion.div
                className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
              >
                <ChefHat size={32} className="text-white" />
              </motion.div>
              <h2 className="text-4xl font-light">
                Hôtellerie de Luxe & Chefs Étoilés
              </h2>
            </div>

            <p className="text-xl text-stone-300 leading-relaxed">
              Nous accompagnons les plus grands établissements gastronomiques dans la création de saveurs inoubliables. Notre safran Premium Grade 1 est sélectionné par les chefs les plus exigeants pour sublimer leurs créations culinaires.
            </p>

            <div className="space-y-4 text-stone-400">
              <div className="flex gap-4">
                <span className="text-rouge font-bold">→</span>
                <p>Formats professionnels : 25g, 50g, 100g et plus</p>
              </div>
              <div className="flex gap-4">
                <span className="text-rouge font-bold">→</span>
                <p>Tarifs volume dégressifs pour volumes réguliers</p>
              </div>
              <div className="flex gap-4">
                <span className="text-rouge font-bold">→</span>
                <p>Suivi personnalisé et conseils de chefs</p>
              </div>
              <div className="flex gap-4">
                <span className="text-rouge font-bold">→</span>
                <p>Livraison sécurisée et discrète</p>
              </div>
            </div>

            <motion.a
              href="#contact-b2b"
              className="inline-flex items-center gap-4 px-8 py-4 gradient-primary text-white uppercase text-sm tracking-[0.3em] font-semibold hover:shadow-2xl transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Accédez à l'Espace Pro
              <ArrowRight size={20} />
            </motion.a>
          </motion.div>

          {/* Formulaire */}
          <motion.div
            className="bg-stone-800/50 backdrop-blur-md p-6 rounded-lg border border-stone-700"
            variants={itemVariants}
          >
            <h3 className="text-xl font-semibold mb-4">Demander un Devis</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-stone-300 mb-2">
                  Nom de l'établissement *
                </label>
                <input
                  type="text"
                  placeholder="Hôtel / Restaurant"
                  className="w-full bg-stone-700/50 border border-stone-600 rounded text-white placeholder-stone-500 px-4 py-2 focus:outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="block text-sm text-stone-300 mb-2">
                  Email professionnel *
                </label>
                <input
                  type="email"
                  placeholder="contact@restaurant.com"
                  className="w-full bg-stone-700/50 border border-stone-600 rounded text-white placeholder-stone-500 px-4 py-2 focus:outline-none focus:border-amber-600"
                />
              </div>

              <div>
                <label className="block text-sm text-stone-300 mb-2">
                  Quantité estimée par mois (grammes)
                </label>
                <select className="w-full bg-stone-700/50 border border-stone-600 rounded text-white px-4 py-2 focus:outline-none focus:border-amber-600">
                  <option>25-50g</option>
                  <option>50-100g</option>
                  <option>100-250g</option>
                  <option>250g+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-stone-300 mb-2">
                  Message
                </label>
                <textarea
                  placeholder="Parlez-nous de votre établissement..."
                  rows={3}
                  className="w-full bg-stone-700/50 border border-stone-600 rounded text-white placeholder-stone-500 px-4 py-2 focus:outline-none focus:border-amber-600 resize-none"
                />
              </div>

              <motion.button
                type="submit"
                className="w-full py-3 gold-gradient text-white uppercase text-sm tracking-[0.3em] font-semibold hover:shadow-2xl transition flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Mail size={18} />
                Demander un Devis
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
