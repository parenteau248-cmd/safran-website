'use client';

import { motion } from 'framer-motion';
import { ZigzagDivider, WaveDivider, GeometricPattern, AmazighSymbol } from './Dividers';

/**
 * Showcase de la Charte Graphique Néo-Marocaine
 * Démontre tous les éléments : couleurs, gradients, motifs, typographie
 */
export default function GraphicCharterShowcase() {
  return (
    <div className="min-h-screen bg-blanc-creme text-foreground py-16">
      <div className="max-w-7xl mx-auto px-6 space-y-32">
        
        {/* === TITRE SECTION === */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-4">
            Charte Graphique <span className="rouge-gradient-text">Néo-Marocaine</span>
          </h1>
          <p className="text-xl text-gris-neutre">
            Une identité visuelle alliant tradition ancestrale et modernité épurée
          </p>
        </motion.section>

        {/* === PALETTE DE COULEURS === */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">Palette de Couleurs</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Rouge Vibrant */}
            <motion.div
              className="space-y-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-full h-32 bg-rouge rounded-lg shadow-lg"></div>
              <div>
                <h3 className="text-lg font-semibold text-rouge">Rouge Vibrant</h3>
                <p className="text-sm text-gris-neutre">#d32f2f</p>
                <p className="text-xs mt-2 text-stone-700">Puissance, chance, énergie positive</p>
              </div>
            </motion.div>

            {/* Bleu Majorelle */}
            <motion.div
              className="space-y-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-full h-32 bg-bleu rounded-lg shadow-lg"></div>
              <div>
                <h3 className="text-lg font-semibold text-bleu">Bleu Majorelle</h3>
                <p className="text-sm text-gris-neutre">#003d82</p>
                <p className="text-xs mt-2 text-stone-700">Spiritualité, protection, tranquillité</p>
              </div>
            </motion.div>

            {/* Vert Émeraude */}
            <motion.div
              className="space-y-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-full h-32 bg-vert rounded-lg shadow-lg"></div>
              <div>
                <h3 className="text-lg font-semibold text-vert">Vert Émeraude</h3>
                <p className="text-sm text-gris-neutre">#2d7a4a</p>
                <p className="text-xs mt-2 text-stone-700">Nature, vie, renouveau</p>
              </div>
            </motion.div>

            {/* Ocre */}
            <motion.div
              className="space-y-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-full h-32 bg-ocre rounded-lg shadow-lg"></div>
              <div>
                <h3 className="text-lg font-semibold text-ocre">Ocre</h3>
                <p className="text-sm text-gris-neutre">#d4a574</p>
                <p className="text-xs mt-2 text-stone-700">Terre, architecture ancestrale</p>
              </div>
            </motion.div>

            {/* Terre Cuite */}
            <motion.div
              className="space-y-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-full h-32 bg-terre-cuite rounded-lg shadow-lg"></div>
              <div>
                <h3 className="text-lg font-semibold" style={{color: '#c85a17'}}>Terre Cuite</h3>
                <p className="text-sm text-gris-neutre">#c85a17</p>
                <p className="text-xs mt-2 text-stone-700">Désert, chaleur, authenticité</p>
              </div>
            </motion.div>

            {/* Or Safran */}
            <motion.div
              className="space-y-4"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-full h-32 bg-safran rounded-lg shadow-lg"></div>
              <div>
                <h3 className="text-lg font-semibold text-safran">Or Safran</h3>
                <p className="text-sm text-gris-neutre">#daa520</p>
                <p className="text-xs mt-2 text-stone-700">Lumière, sagesse, prestige</p>
              </div>
            </motion.div>
          </div>
        </motion.section>

        <div className="h-32">
          <ZigzagDivider />
        </div>

        {/* === GRADIENTS === */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">Gradients Prédéfinis</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-4">Gradient Primaire (Action)</h3>
              <div className="w-full h-24 gradient-primary rounded-lg shadow-lg flex items-center justify-center text-white font-semibold">
                Boutons d&apos;action, Héros
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Gradient Secondaire (Contenu)</h3>
              <div className="w-full h-24 gradient-secondary rounded-lg shadow-lg flex items-center justify-center text-white font-semibold">
                Sections, Encadrés informatifs
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Gradient Accent (Délicatesse)</h3>
              <div className="w-full h-24 gradient-accent rounded-lg shadow-lg flex items-center justify-center text-white font-semibold">
                Éléments délicats, Textes dégradés
              </div>
            </div>
          </div>
        </motion.section>

        <div className="h-32">
          <WaveDivider />
        </div>

        {/* === DIVIDERS === */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">Éléments Graphiques</h2>
          
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-semibold mb-4">Zigzag Divider (Énergie & Protection)</h3>
              <div className="bg-gradient-to-r from-stone-100 to-stone-50 p-4 rounded-lg">
                <ZigzagDivider />
              </div>
              <p className="text-sm text-gris-neutre mt-4">Utilisé pour séparer le Hero de OriginSection</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Wave Divider (Flux & Spiritualité)</h3>
              <div className="bg-gradient-to-r from-stone-100 to-stone-50 p-4 rounded-lg">
                <WaveDivider />
              </div>
              <p className="text-sm text-gris-neutre mt-4">Utilisé pour séparer les sections de contenu</p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4">Motifs Géométriques</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blanc-creme to-stone-100 p-12 rounded-lg relative h-40">
                  <GeometricPattern />
                  <p className="text-sm text-gris-neutre mt-4">Étoile à 8 points - Unité & Perfection</p>
                </div>
                <div className="bg-gradient-to-br from-blanc-creme to-stone-100 p-12 rounded-lg relative h-40">
                  <AmazighSymbol />
                  <p className="text-sm text-gris-neutre mt-4">Losange - Fertilité & Protection</p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* === TYPOGRAPHIE === */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">Typographie</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-5xl font-serif font-bold mb-2">Playfair Display - Titres</h3>
              <p className="text-gris-neutre">Élégant, intemporel, luxe</p>
            </div>

            <div>
              <h3 className="text-xl font-sans mb-2">Montserrat - Corps de texte</h3>
              <p className="text-gris-neutre">Moderne, lisible, épuré. Parfait pour les descriptions et paragraphes.</p>
            </div>

            <div>
              <h3 className="text-2xl font-serif font-light mb-2 text-calli">Cormorant Garamond - Accents</h3>
              <p className="text-gris-neutre">Raffiné, cérémonial. Utilisé pour les citations spéciales.</p>
            </div>
          </div>
        </motion.section>

        {/* === AMBIANCE BARAKA === */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">Ambiance Baraka (Bénédiction Divine)</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-blanc-creme baraka-shadow rounded-lg">
              <h3 className="text-xl font-semibold mb-2">Ombre Protectrice</h3>
              <p className="text-gris-neutre text-sm">Ombre subtile qui crée une sensation de protection et de profondeur.</p>
            </div>

            <div className="p-8 bg-blanc-creme baraka-glow rounded-lg">
              <h3 className="text-xl font-semibold mb-2 text-safran">Lueur Dorée</h3>
              <p className="text-gris-neutre text-sm">Lueur divine qui illumine les éléments importants avec sagesse.</p>
            </div>
          </div>
        </motion.section>

        {/* === EXEMPLE PRODUIT === */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-12">Exemple - Carte Produit Premium</h2>
          
          <motion.div
            className="max-w-md mx-auto bg-blanc-creme p-8 rounded-lg baraka-shadow"
            whileHover={{ y: -10 }}
          >
            <h3 className="text-3xl font-serif font-bold mb-2">
              Écrin <span className="rouge-gradient-text">d&apos;Héritage</span>
            </h3>
            <p className="text-ocre font-semibold mb-6">Terroir de Taliouine • 5g</p>
            
            <div className="space-y-3 mb-8">
              <div className="flex items-center gap-2">
                <span className="text-rouge font-bold">✓</span>
                <span className="text-sm">100% Récolte Manuelle</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-bleu font-bold">✓</span>
                <span className="text-sm">Grade 1 ISO 3632</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-vert font-bold">✓</span>
                <span className="text-sm">Authentique Marocain</span>
              </div>
            </div>

            <div className="text-3xl font-bold text-rouge mb-6">129€</div>

            <motion.button
              className="w-full gradient-primary text-white py-3 uppercase text-sm tracking-widest font-semibold rounded"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ajouter au Panier
            </motion.button>
          </motion.div>
        </motion.section>

        {/* === FOOTER === */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center pt-16 border-t border-stone-300"
        >
          <p className="text-gris-neutre mb-4">
            🎨 Charte Graphique Néo-Marocaine • Héritage Marocain • Terroir de Taliouine
          </p>
          <p className="text-xs text-stone-500">
            Inspirée par l&apos;architecture des Riads, les tapis Beni Ouarain, et la symbolique Amazighe
          </p>
        </motion.section>
      </div>
    </div>
  );
}
