import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Star } from 'lucide-react';

export default function Hero() {
    return (
        <section className="relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-honey-50 via-primary-50 to-earth-100" />

            {/* Decorative Elements */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-honey-200/30 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-200/20 rounded-full blur-3xl" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="text-center lg:text-left animate-fade-in">
                        <span className="inline-block px-4 py-1.5 bg-honey-100 text-honey-700 
                         rounded-full text-sm font-medium mb-6">
                            🍯 100% Pure & Natural
                        </span>

                        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold 
                         text-earth-900 leading-tight mb-6">
                            Taste the Pure
                            <span className="text-honey-500 block mt-2">Sweetness of Bangladesh</span>
                        </h1>

                        <p className="text-lg text-earth-600 max-w-xl mx-auto lg:mx-0 mb-8">
                            Discover our handcrafted collection of traditional sweets, pure organic honey,
                            and authentic ghee — made with love, delivered fresh to your doorstep.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Link to="/products" className="btn-primary flex items-center justify-center gap-2">
                                Shop Now
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/about" className="btn-secondary flex items-center justify-center">
                                Our Story
                            </Link>
                        </div>

                        {/* Trust Badges */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-10">
                            <div className="flex items-center gap-2 text-earth-600">
                                <Truck className="w-5 h-5 text-honey-500" />
                                <span className="text-sm">Free Shipping 1000৳+</span>
                            </div>
                            <div className="flex items-center gap-2 text-earth-600">
                                <Shield className="w-5 h-5 text-honey-500" />
                                <span className="text-sm">100% Authentic</span>
                            </div>
                            <div className="flex items-center gap-2 text-earth-600">
                                <Star className="w-5 h-5 text-honey-500" />
                                <span className="text-sm">1000+ Reviews</span>
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative animate-slide-up hidden lg:block">
                        <div className="relative z-10">
                            {/* Placeholder for product images - replace with actual images */}
                            <div className="w-full aspect-square bg-gradient-to-br from-honey-200 to-honey-400 
                           rounded-3xl shadow-2xl flex items-center justify-center">
                                <span className="text-[200px] animate-float">🍯</span>
                            </div>

                            {/* Floating Card 1 */}
                            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-xl animate-float">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-honey-500 rounded-full flex items-center justify-center text-2xl">
                                        🥜
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-earth-800">Premium Ghee</p>
                                        <p className="text-xs text-earth-500">100% Pure Butter Ghee</p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Card 2 */}
                            <div className="absolute -top-4 -right-4 glass rounded-2xl p-4 shadow-xl animate-float"
                                style={{ animationDelay: '1s' }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-2xl">
                                        🍬
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-earth-800">Sweet Mishti</p>
                                        <p className="text-xs text-earth-500">Traditional Sweets</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
