'use client';

import { motion } from 'framer-motion';
import { CreditCard, Lock, Truck } from 'lucide-react';

export default function PaymentSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const features = [
    {
      icon: CreditCard,
      title: 'Paiement Sécurisé',
      description: 'Stripe & PayPal - Les meilleures garanties de sécurité',
    },
    {
      icon: Lock,
      title: 'Données Protégées',
      description: 'Chiffrage SSL - Vos données sont confidentielles',
    },
    {
      icon: Truck,
      title: 'Livraison Assurée',
      description: 'Transport sécurisé en 2-3 jours ouvré',
    },
  ];

  return (
    <section id="payment" className="py-24 px-6 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl mb-6 text-stone-900">
            Shopping <span className="gold-gradient-text">Sécurisé</span>
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Votre satisfaction et la sécurité de votre achat sont notre priorité absolue.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="text-center p-8 bg-white rounded-lg shadow-md hover:shadow-xl transition"
              variants={itemVariants}
            >
              <motion.div
                className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-6"
                whileHover={{ scale: 1.1, rotate: 10 }}
              >
                <feature.icon size={32} className="text-white" />
              </motion.div>
              <h3 className="text-2xl font-semibold text-stone-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-stone-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Call-to-Action */}
        <motion.div
          className="grid md:grid-cols-2 gap-12 items-center bg-gradient-to-r from-stone-900 to-black p-12 rounded-lg"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="text-white">
            <h3 className="text-4xl font-light mb-4">
              Créez Votre Compte Client
            </h3>
            <p className="text-stone-300 mb-6">
              Gérez vos commandes, suivez vos livraisons et accédez à des offres exclusives réservées à nos membres.
            </p>
            <motion.button
              className="px-8 py-3 gold-gradient text-white uppercase text-xs tracking-[0.3em] font-semibold hover:shadow-2xl transition"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              S'Inscrire Maintenant
            </motion.button>
          </div>

          <div className="space-y-4">
            <motion.button
              className="w-full py-4 border-2 border-white text-white uppercase text-xs tracking-[0.3em] font-semibold hover:bg-white hover:text-black transition"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Accéder à Mon Compte
            </motion.button>
            <motion.button
              className="w-full py-4 gold-gradient text-white uppercase text-xs tracking-[0.3em] font-semibold hover:shadow-2xl transition"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Voir Mon Panier
            </motion.button>
          </div>
        </motion.div>

        {/* Stripe Integration Placeholder */}
        <motion.div
          className="mt-16 p-8 bg-white border-2 border-amber-600 rounded-lg text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="text-xl font-semibold text-stone-900 mb-2">
            ✓ Intégration Stripe Prête
          </h4>
          <p className="text-stone-600">
            Le système de paiement Stripe est configuré et prêt à traiter vos commandes en toute sécurité.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
