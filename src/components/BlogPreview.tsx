'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { blogPosts } from '@/data/blogPosts';
import { ArrowRight } from 'lucide-react';

export default function BlogPreview() {
    const latestPosts = blogPosts.slice(0, 3);

    return (
        <section className="py-24 px-6 bg-stone-50 moroccan-pattern">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-4">
                            Le Journal de <span className="gold-gradient-text italic">l'Or Rouge</span>
                        </h2>
                        <p className="text-stone-600 max-w-xl">
                            Secrets culinaires, histoire et conseils d'experts sur le safran de Taliouine.
                        </p>
                    </div>
                    <Link
                        href="/blog"
                        className="hidden md:flex items-center gap-2 text-rouge uppercase text-xs tracking-widest font-bold group"
                    >
                        Voir tout le blog
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {latestPosts.map((post, i) => (
                        <motion.article
                            key={post.id}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Link href={`/blog/${post.slug}`} className="relative h-48 block overflow-hidden">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition duration-500"
                                />
                                <div className="absolute top-4 left-4 bg-rouge text-white text-[10px] uppercase tracking-widest px-2 py-1 rounded">
                                    {post.category}
                                </div>
                            </Link>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-stone-900 mb-3 group-hover:text-rouge transition-colors line-clamp-2">
                                    {post.title}
                                </h3>
                                <p className="text-sm text-stone-600 mb-6 line-clamp-2 font-light">
                                    {post.excerpt}
                                </p>
                                <Link
                                    href={`/blog/${post.slug}`}
                                    className="text-xs font-bold text-stone-900 uppercase tracking-widest hover:text-rouge transition-colors"
                                >
                                    Lire l'article
                                </Link>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-rouge uppercase text-xs tracking-widest font-bold"
                    >
                        Voir tout le blog
                        <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
