'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartModal() {
    const { items, removeItem, updateQuantity, total, itemCount, isOpen, closeCart } = useCart();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        className="fixed inset-0 bg-black/60 z-50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeCart}
                    />

                    {/* Sidebar */}
                    <motion.div
                        className="fixed right-0 top-0 h-full w-full md:w-[450px] bg-stone-50 z-50 shadow-2xl flex flex-col"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-stone-200 flex justify-between items-center bg-white">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="text-rouge" size={24} />
                                <h2 className="text-2xl font-bold text-stone-900">
                                    Votre Panier
                                </h2>
                            </div>
                            <button
                                onClick={closeCart}
                                className="p-2 hover:bg-stone-100 rounded-full transition"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6">
                            {items.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center">
                                    <ShoppingBag size={64} className="text-stone-300 mb-4" />
                                    <p className="text-stone-600 text-lg mb-2">Votre panier est vide</p>
                                    <p className="text-stone-500 text-sm">
                                        Ajoutez du safran premium pour commencer
                                    </p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {items.map((item) => (
                                        <motion.div
                                            key={item.id}
                                            className="bg-white p-4 rounded-lg shadow-sm border border-stone-200"
                                            layout
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: 100 }}
                                        >
                                            <div className="flex gap-4">
                                                {/* Image */}
                                                <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-stone-100 flex-shrink-0">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>

                                                {/* Details */}
                                                <div className="flex-1">
                                                    <h3 className="font-semibold text-stone-900 mb-1">
                                                        {item.name}
                                                    </h3>
                                                    <p className="text-sm text-stone-500 mb-2">{item.weight}</p>
                                                    <p className="text-rouge font-bold">{item.price}€</p>
                                                </div>

                                                {/* Remove */}
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-stone-400 hover:text-rouge transition self-start"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>

                                            {/* Quantity Controls */}
                                            <div className="flex items-center justify-between mt-4 pt-4 border-t border-stone-100">
                                                <span className="text-sm text-stone-600">Quantité</span>
                                                <div className="flex items-center gap-3">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="font-semibold text-stone-900 w-8 text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="w-8 h-8 rounded-full border border-stone-300 flex items-center justify-center hover:bg-stone-100 transition"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-6 border-t border-stone-200 bg-white">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-lg font-semibold text-stone-900">Total</span>
                                    <span className="text-2xl font-bold text-rouge">{total.toFixed(2)}€</span>
                                </div>
                                <Link href="/checkout" onClick={closeCart}>
                                    <motion.button
                                        className="w-full py-4 bg-rouge text-white font-semibold uppercase text-sm tracking-widest rounded-lg hover:bg-rouge/90 transition"
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        Procéder au Paiement
                                    </motion.button>
                                </Link>
                                <p className="text-xs text-stone-500 text-center mt-3">
                                    Paiement sécurisé • Livraison offerte dès 100€
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
