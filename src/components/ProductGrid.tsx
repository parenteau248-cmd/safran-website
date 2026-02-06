'use client';

import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

interface Product {
  id: number;
  name: string;
  weight: string;
  price: number;
  image: string;
  description: string;
  alt: string;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Écrin Découverte - 1g',
    weight: '1g',
    price: 29,
    image: '/Gemini_Generated_Image_bgtxcrbgtxcrbgtx.png',
    description: 'Safran bio en filaments - Pour débuter votre voyage culinaire',
    alt: 'Safran Premium Bio 1g Taliouine Maroc - Filaments Grade 1 certifié ISO 3632',
  },
  {
    id: 2,
    name: 'Écrin Famille - 5g',
    weight: '5g',
    price: 129,
    image: '/Gemini_Generated_Image_bgtxcrbgtxcrbgtx.png',
    description: "Safran bio certifié - Parfait pour vos risottos et tajines d'exception",
    alt: 'Safran Premium Bio 5g Taliouine Maroc - Filaments Grade 1 récolte manuelle',
  },
  {
    id: 3,
    name: 'Écrin Gastronome - 10g',
    weight: '10g',
    price: 239,
    image: '/Gemini_Generated_Image_bgtxcrbgtxcrbgtx.png',
    description: "Collection d'excellence pour cuisines de prestige",
    alt: 'Fiole Safran Premium 10g sur table marocaine - Héritage Marocain Taliouine',
  },
  {
    id: 4,
    name: 'Format Professionnel - 25g',
    weight: '25g',
    price: 599,
    image: '/Gemini_Generated_Image_bgtxcrbgtxcrbgtx.png',
    description: 'Pour chefs et restaurateurs exigeants',
    alt: 'Fiole Safran Professionnel 25g sur table marocaine - Héritage Marocain Taliouine',
  },
];

export default function ProductGrid() {
  const { addItem } = useCart();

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

  return (
    <section id="boutique" className="py-24 px-6 bg-white moroccan-pattern">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl mb-6 text-stone-900">
            Notre Sélection <span className="rouge-gradient-text">d'Héritage</span>
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            Safran Premium de Taliouine. Chaque gramme est un voyage sensoriel dans l'Anti-Atlas marocain.
            Qualité Grade 1 ISO 3632 - Récolte manuelle - Tradition authentique.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="group bg-stone-50 rounded-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300"
              variants={itemVariants}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-64 bg-stone-200">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                {/* Product Schema */}
                <script
                  type="application/ld+json"
                  dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "Product",
                      "name": product.name + " - Safran Bio Taliouine",
                      "image": `https://safrandumaroc.com${product.image}`,
                      "description": product.description,
                      "brand": {
                        "@type": "Brand",
                        "name": "Héritage Marocain"
                      },
                      "offers": {
                        "@type": "Offer",
                        "price": product.price.toString(),
                        "priceCurrency": "EUR",
                        "availability": "https://schema.org/InStock",
                        "url": "https://safrandumaroc.com/#boutique"
                      },
                      "aggregateRating": {
                        "@type": "AggregateRating",
                        "ratingValue": "4.9",
                        "reviewCount": "89"
                      }
                    })
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-stone-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-stone-500 mb-4">
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-2xl font-bold text-rouge">
                    {product.price}€
                  </span>
                  <span className="text-xs text-stone-600">
                    {product.weight} net
                  </span>
                </div>

                {/* Button */}
                <motion.button
                  className="w-full py-3 border-2 border-rouge text-rouge uppercase text-xs tracking-widest font-semibold hover:bg-rouge hover:text-white transition duration-300 flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => addItem({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    weight: product.weight,
                    image: product.image,
                  })}
                >
                  <ShoppingCart size={16} />
                  Ajouter au Panier
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* SEO Keywords info */}
        <motion.div
          className="mt-20 p-8 bg-gradient-to-r from-stone-100 to-stone-50 rounded-lg"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-2xl font-semibold text-stone-900 mb-4">
            Pourquoi Choisir Notre Safran Premium ?
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-stone-700">
            <div>
              <strong>✓ Authentique Maroc</strong>
              <p className="text-sm mt-2">
                Safran cultivé près d'Agadir, dans la région légendaire de Taliouine.
              </p>
            </div>
            <div>
              <strong>✓ Grade 1 Certifié</strong>
              <p className="text-sm mt-2">
                Récolte manuelle avant l'aube, séchage artisanal, qualité Premium garantie.
              </p>
            </div>
            <div>
              <strong>✓ Pour Connaisseurs</strong>
              <p className="text-sm mt-2">
                Destiné aux hôtels de luxe, chefs étoilés et particuliers exigeants.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
