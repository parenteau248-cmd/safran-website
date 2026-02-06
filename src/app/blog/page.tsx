'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '@/data/blogPosts';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartModal from '@/components/CartModal';

export default function BlogListPage() {
    const [activeCategory, setActiveCategory] = useState<'All' | 'Recette' | 'Histoire' | 'Guide' | 'Bien-être'>('All');

    const categories = [
        { name: 'All', label: 'Tout' },
        { name: 'Recette', label: 'Recettes' },
        { name: 'Histoire', label: 'Histoire' },
        { name: 'Guide', label: 'Guides' },
        { name: 'Bien-être', label: 'Bien-être' }
    ];

    const filteredPosts = activeCategory === 'All'
        ? blogPosts
        : blogPosts.filter(post => post.category === activeCategory);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <main className="min-h-screen bg-stone-50 moroccan-pattern">
            <Header />

            {/* Hero Section */}
            <section className="pt-40 pb-20 px-6 bg-stone-900 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <Image
                        src="/Safran-03.jpg.webp"
                        alt="Background"
                        fill
                        className="object-cover"
                    />
                </div>
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.h1
                        className="text-5xl md:text-7xl mb-6 font-light"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        Le Journal de <span className="gold-gradient-text italic">l'Or Rouge</span>
                    </motion.h1>
                    <p className="text-xl text-stone-300 font-light">
                        Recettes, traditions et secrets du safran premium de Taliouine.
                    </p>
                </div>
            </section>

            {/* Filters */}
            <section className="py-12 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-4 mb-12">
                        {categories.map((cat) => (
                            <button
                                key={cat.name}
                                onClick={() => setActiveCategory(cat.name as any)}
                                className={`px-8 py-3 rounded-full text-xs uppercase tracking-widest font-bold transition-all duration-300 ${activeCategory === cat.name
                                        ? 'bg-rouge text-white shadow-lg'
                                        : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200 shadow-sm'
                                    }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Blog Grid */}
                    <motion.div
                        className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        key={activeCategory} // Force re-animation on category change
                    >
                        <AnimatePresence mode='popLayout'>
                            {filteredPosts.map((post) => (
                                <motion.article
                                    key={post.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
                                    variants={itemVariants}
                                >
                                    {/* Image Container */}
                                    <Link href={`/blog/${post.slug}`} className="relative h-64 overflow-hidden">
                                        <Image
                                            src={post.image}
                                            alt={post.title}
                                            fill
                                            className="object-cover group-hover:scale-110 transition duration-700"
                                        />
                                        <div className="absolute top-4 left-4 bg-rouge text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">
                                            {post.category}
                                        </div>
                                    </Link>

                                    {/* Content */}
                                    <div className="p-8 flex-1 flex flex-col">
                                        <span className="text-xs text-stone-400 uppercase tracking-widest mb-3">
                                            {post.date} • Par {post.author}
                                        </span>
                                        <Link href={`/blog/${post.slug}`}>
                                            <h2 className="text-2xl font-semibold text-stone-900 mb-4 group-hover:text-rouge transition-colors line-clamp-2">
                                                {post.title}
                                            </h2>
                                        </Link>
                                        <p className="text-stone-600 mb-6 line-clamp-3 font-light">
                                            {post.excerpt}
                                        </p>
                                        <div className="mt-auto">
                                            <Link
                                                href={`/blog/${post.slug}`}
                                                className="inline-flex items-center gap-2 text-sm font-bold text-rouge uppercase tracking-widest group/btn"
                                            >
                                                Lire la suite
                                                <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                                            </Link>
                                        </div>
                                    </div>
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {filteredPosts.length === 0 && (
                        <div className="text-center py-20">
                            <p className="text-stone-400 font-light">Aucun article trouvé dans cette catégorie.</p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
            <CartModal />
        </main>
    );
}
