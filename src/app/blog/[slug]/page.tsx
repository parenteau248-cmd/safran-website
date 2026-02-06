'use client';

import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { blogPosts } from '@/data/blogPosts';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartModal from '@/components/CartModal';
import { ChefHat, Clock, Users, ArrowLeft } from 'lucide-react';

export default function BlogPostDetail() {
    const { slug } = useParams();
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        return (
            <main className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl mb-4">Article non trouvé</h1>
                    <Link href="/blog" className="text-rouge underline">Retour au blog</Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-stone-50 moroccan-pattern">
            <Header />

            {/* Hero Header */}
            <section className="pt-40 pb-20 px-6">
                <div className="max-w-4xl mx-auto">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-stone-500 hover:text-rouge transition mb-8 uppercase text-xs tracking-widest font-bold"
                    >
                        <ArrowLeft size={16} />
                        Retour aux articles
                    </Link>

                    <div className="flex items-center gap-3 mb-6">
                        <span className="bg-rouge text-white text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full font-bold">
                            {post.category}
                        </span>
                        <span className="text- stone-400 text-xs font-light">
                            Publié le {post.date} • Par {post.author}
                        </span>
                    </div>

                    <motion.h1
                        className="text-4xl md:text-6xl font-light text-stone-900 leading-tight mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        {post.title}
                    </motion.h1>
                </div>
            </section>

            {/* Main Image */}
            <section className="px-6 mb-16">
                <div className="max-w-5xl mx-auto relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover"
                    />
                </div>
            </section>

            {/* Content */}
            <section className="px-6 pb-24">
                <div className="max-w-3xl mx-auto">
                    {/* Article Text */}
                    <div className="prose prose-stone lg:prose-xl max-w-none text-stone-700 leading-relaxed space-y-6">
                        {post.content.split('\n').map((para, i) => (
                            para.trim() && (
                                <p key={i} className="font-light">
                                    {para.startsWith('###') ? (
                                        <span className="text-2xl font-semibold text-stone-900 block mt-10 mb-4 border-l-4 border-safran pl-4">
                                            {para.replace('###', '').trim()}
                                        </span>
                                    ) : para}
                                </p>
                            )
                        ))}
                    </div>

                    {/* Recipe Card (if applicable) */}
                    {post.recipe && (
                        <motion.div
                            className="mt-16 bg-white rounded-3xl shadow-xl overflow-hidden border border-stone-200"
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <div className="bg-stone-900 text-white p-8">
                                <div className="flex items-center gap-4 mb-4">
                                    <ChefHat className="text-safran" size={32} />
                                    <h2 className="text-2xl font-light uppercase tracking-widest">La Recette du Chef</h2>
                                </div>
                                <div className="grid grid-cols-3 gap-4 text-center border-t border-stone-700 pt-6">
                                    <div>
                                        <Clock size={18} className="mx-auto mb-2 text-stone-400" />
                                        <p className="text-[10px] uppercase text-stone-400">Préparation</p>
                                        <p className="font-bold">{post.recipe.prepTime}</p>
                                    </div>
                                    <div>
                                        <Clock size={18} className="mx-auto mb-2 text-stone-400" />
                                        <p className="text-[10px] uppercase text-stone-400">Cuisson</p>
                                        <p className="font-bold">{post.recipe.cookTime}</p>
                                    </div>
                                    <div>
                                        <Users size={18} className="mx-auto mb-2 text-stone-400" />
                                        <p className="text-[10px] uppercase text-stone-400">Pour</p>
                                        <p className="font-bold">{post.recipe.servings} pers.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 grid md:grid-cols-2 gap-12">
                                <div>
                                    <h3 className="text-lg font-bold uppercase tracking-widest mb-6 text-stone-900 border-b pb-2">Ingrédients</h3>
                                    <ul className="space-y-3">
                                        {post.recipe.ingredients.map((ing, i) => (
                                            <li key={i} className="flex items-start gap-3 text-stone-700">
                                                <span className="text-rouge">◈</span> {ing}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold uppercase tracking-widest mb-6 text-stone-900 border-b pb-2">Instructions</h3>
                                    <ol className="space-y-6">
                                        {post.recipe.instructions.map((step, i) => (
                                            <li key={i} className="flex gap-4">
                                                <span className="w-6 h-6 rounded-full bg-stone-100 text-stone-900 flex items-center justify-center text-xs font-bold flex-shrink-0">
                                                    {i + 1}
                                                </span>
                                                <p className="text-stone-700 text-sm leading-relaxed">{step}</p>
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* CTA Shop */}
                    <div className="mt-20 text-center p-12 bg-safran/10 rounded-3xl border-2 border-dashed border-safran">
                        <h3 className="text-2xl font-light mb-4 text-stone-900">
                            Envie de reproduire cette recette avec le meilleur safran ?
                        </h3>
                        <p className="text-stone-600 mb-8 font-light">
                            Utilisez le même safran Grade 1 que nos chefs pour une réussite garantie.
                        </p>
                        <Link href="/#boutique">
                            <motion.button
                                className="px-10 py-4 bg-stone-900 text-white uppercase text-xs tracking-widest font-bold rounded-full hover:bg-stone-800 transition shadow-xl"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Découvrir la Sélection
                            </motion.button>
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
            <CartModal />
        </main>
    );
}
