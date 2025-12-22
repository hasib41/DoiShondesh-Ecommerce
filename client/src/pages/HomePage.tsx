import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import Hero from '../components/home/Hero';
import ProductCard from '../components/products/ProductCard';
import { productsApi, categoriesApi } from '../services/api';
import { Product, Category } from '../types';

export default function HomePage() {
    const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    productsApi.getFeatured(),
                    categoriesApi.getAll()
                ]);
                setFeaturedProducts(productsRes);
                setCategories(categoriesRes);
            } catch (error) {
                console.error('Failed to fetch data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div>
            <Hero />

            {/* Categories Section */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title">Shop by Category</h2>
                        <p className="section-subtitle">
                            Explore our carefully curated collection of traditional delicacies
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {loading ? (
                            Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="aspect-square skeleton rounded-2xl" />
                            ))
                        ) : categories.length > 0 ? (
                            categories.slice(0, 4).map((category) => (
                                <Link
                                    key={category.id}
                                    to={`/products?category=${category.slug}`}
                                    className="group relative aspect-square rounded-2xl overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-honey-400 to-honey-600" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                                        <span className="text-5xl mb-3">
                                            {category.name.includes('Honey') ? '🍯' :
                                                category.name.includes('Ghee') ? '🥜' :
                                                    category.name.includes('Sweet') ? '🍬' : '🧁'}
                                        </span>
                                        <h3 className="font-semibold text-lg text-center">{category.name}</h3>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            // Default categories when no data
                            ['Honey', 'Ghee', 'Sweets', 'Gift Sets'].map((name, i) => (
                                <Link
                                    key={i}
                                    to={`/products?category=${name.toLowerCase()}`}
                                    className="group relative aspect-square rounded-2xl overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-honey-400 to-honey-600" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-4">
                                        <span className="text-5xl mb-3">
                                            {name === 'Honey' ? '🍯' : name === 'Ghee' ? '🥜' : name === 'Sweets' ? '🍬' : '🎁'}
                                        </span>
                                        <h3 className="font-semibold text-lg text-center">{name}</h3>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="py-16 md:py-24 bg-honey-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
                        <div>
                            <div className="flex items-center gap-2 text-honey-600 mb-2">
                                <Sparkles className="w-5 h-5" />
                                <span className="text-sm font-semibold uppercase tracking-wide">Best Sellers</span>
                            </div>
                            <h2 className="section-title">Featured Products</h2>
                        </div>
                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 text-honey-600 font-semibold 
                       hover:text-honey-700 transition-colors mt-4 md:mt-0"
                        >
                            View All
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                        {loading ? (
                            Array.from({ length: 8 }).map((_, i) => (
                                <div key={i} className="card">
                                    <div className="aspect-square skeleton" />
                                    <div className="p-4 space-y-3">
                                        <div className="h-4 skeleton rounded w-1/3" />
                                        <div className="h-5 skeleton rounded w-2/3" />
                                        <div className="h-6 skeleton rounded w-1/2" />
                                    </div>
                                </div>
                            ))
                        ) : featuredProducts.length > 0 ? (
                            featuredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12 text-earth-500">
                                No featured products available yet.
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <section className="py-16 md:py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="section-title">Why Choose Doi-Shondesh?</h2>
                        <p className="section-subtitle">
                            We're committed to bringing you the finest traditional products
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { icon: '🌿', title: '100% Natural', desc: 'All our products are made from pure, natural ingredients with no additives or preservatives.' },
                            { icon: '🚚', title: 'Fast Delivery', desc: 'We deliver across Bangladesh within 2-3 business days. Free shipping on orders above ৳1000.' },
                            { icon: '✨', title: 'Premium Quality', desc: 'Handcrafted by expert artisans following traditional recipes passed down through generations.' }
                        ].map((item, i) => (
                            <div key={i} className="text-center p-8 rounded-2xl bg-earth-50 hover:bg-honey-50 transition-colors">
                                <span className="text-5xl block mb-4">{item.icon}</span>
                                <h3 className="text-xl font-semibold text-earth-800 mb-2">{item.title}</h3>
                                <p className="text-earth-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-24 gradient-honey">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                        Ready to Taste Tradition?
                    </h2>
                    <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                        Join thousands of happy customers who trust Doi-Shondesh for authentic Bengali sweets and natural products.
                    </p>
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-white text-honey-600 
                     font-semibold rounded-lg hover:bg-earth-50 transition-colors shadow-lg"
                    >
                        Start Shopping
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
