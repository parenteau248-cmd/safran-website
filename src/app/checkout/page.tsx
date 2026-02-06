'use client';

import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CreditCard, ShieldCheck } from 'lucide-react';

export default function CheckoutPage() {
    const { items, total, itemCount } = useCart();

    if (itemCount === 0) {
        return (
            <main className="min-h-screen bg-stone-50 moroccan-pattern">
                <Header />
                <div className="pt-40 pb-20 px-6 text-center">
                    <h1 className="text-4xl font-light mb-8">Votre panier est vide</h1>
                    <Link href="/#boutique" className="inline-block bg-stone-900 text-white px-8 py-4 rounded-full uppercase text-xs tracking-widest font-bold">
                        Retour à la boutique
                    </Link>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-stone-50 moroccan-pattern">
            <Header />

            <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
                <Link href="/" className="inline-flex items-center gap-2 text-stone-500 hover:text-rouge transition mb-8 uppercase text-[10px] tracking-widest font-bold">
                    <ArrowLeft size={16} /> Retour à l'accueil
                </Link>

                <h1 className="text-4xl md:text-5xl font-light mb-12">Finaliser ma <span className="gold-gradient-text italic">Commande</span></h1>

                <div className="grid lg:grid-cols-3 gap-12">
                    {/* Formulaire et Paiement */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Étape 1 : Coordonnées */}
                        <section className="bg-white rounded-3xl p-8 shadow-sm border border-stone-200">
                            <h2 className="text-xl font-semibold mb-6 flex items-center gap-4">
                                <span className="w-8 h-8 rounded-full bg-stone-900 text-white flex items-center justify-center text-sm">1</span>
                                Informations de Livraison
                            </h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Prénom *</label>
                                    <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rouge transition" placeholder="Jean" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Nom *</label>
                                    <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rouge transition" placeholder="Dupont" />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Email *</label>
                                    <input type="email" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rouge transition" placeholder="jean.dupont@email.com" />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Adresse complète *</label>
                                    <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rouge transition" placeholder="123 Rue de la Paix" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Ville *</label>
                                    <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rouge transition" placeholder="Paris" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs uppercase tracking-widest text-stone-500 font-bold">Code Postal *</label>
                                    <input type="text" className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 focus:outline-none focus:border-rouge transition" placeholder="75001" />
                                </div>
                            </div>
                        </section>

                        {/* Étape 2 : Paiement */}
                        <section className="bg-white rounded-3xl p-8 shadow-sm border border-stone-200">
                            <h2 className="text-xl font-semibold mb-6 flex items-center gap-4">
                                <span className="w-8 h-8 rounded-full bg-stone-900 text-white flex items-center justify-center text-sm">2</span>
                                Mode de Paiement
                            </h2>

                            <div className="space-y-4">
                                {/* Stripe Placeholder */}
                                <div className="p-6 border-2 border-stone-900 rounded-2xl bg-stone-50 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <CreditCard className="text-stone-900" />
                                        <div>
                                            <p className="font-bold">Carte Bancaire</p>
                                            <p className="text-sm text-stone-500">Stripe : Sécurisé & Chiffré</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="w-10 h-6 bg-stone-200 rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
                                        <div className="w-10 h-6 bg-stone-200 rounded flex items-center justify-center text-[8px] font-bold">MC</div>
                                    </div>
                                </div>

                                {/* PayPal Placeholder */}
                                <div className="p-6 border border-stone-200 rounded-2xl hover:bg-stone-50 transition cursor-pointer flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-6 h-6 bg-[#003087] rounded-full flex items-center justify-center text-white text-[10px] font-bold italic">P</div>
                                        <div>
                                            <p className="font-bold">PayPal</p>
                                            <p className="text-sm text-stone-500">Rapide & Mondial</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-8 pt-8 border-t border-stone-100">
                                <div className="flex items-center gap-3 text-vert-emeraude mb-6">
                                    <ShieldCheck size={20} />
                                    <p className="text-sm font-medium">Vos données sont chiffrées par protocole SSL/TLS.</p>
                                </div>

                                <motion.button
                                    className="w-full py-5 bg-stone-900 text-white rounded-full uppercase text-sm tracking-[0.3em] font-bold shadow-xl hover:bg-stone-800 transition"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                >
                                    Confirmer le Paiement ({total}€)
                                </motion.button>
                            </div>
                        </section>
                    </div>

                    {/* Récapitulatif */}
                    <div className="lg:col-start-3">
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-200 sticky top-32">
                            <h2 className="text-xl font-semibold mb-8">Votre Panier</h2>
                            <div className="space-y-6 mb-8 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                {items.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-bold text-stone-900 leading-tight mb-1">{item.name}</p>
                                            <p className="text-xs text-stone-400">{item.weight} x {item.quantity}</p>
                                        </div>
                                        <p className="text-sm font-bold">{item.price * item.quantity}€</p>
                                    </div>
                                ))}
                            </div>

                            <div className="space-y-4 pt-8 border-t border-stone-100">
                                <div className="flex justify-between text-stone-500">
                                    <span className="text-sm">Sous-total</span>
                                    <span>{total}€</span>
                                </div>
                                <div className="flex justify-between text-stone-500">
                                    <span className="text-sm">Livraison</span>
                                    <span className="text-vert-emeraude font-medium">Offert</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold text-stone-900 pt-4 border-t border-stone-200">
                                    <span>Total</span>
                                    <span className="text-2xl">{total}€</span>
                                </div>
                            </div>

                            <p className="text-[10px] text-stone-400 mt-8 text-center uppercase tracking-widest leading-relaxed">
                                TVA de 20% incluse dans le prix total.<br />
                                Livraison DHL Express monde entier.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
