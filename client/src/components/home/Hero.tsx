import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Star, ChevronLeft, ChevronRight } from 'lucide-react';

const heroImages = [
    { src: '/images/hero-banner.png', alt: 'Doi Shondesh Collection' },
    { src: '/images/products/shondesh.png', alt: 'Premium Shondesh' },
    { src: '/images/products/mishti-doi.png', alt: 'Mishti Doi' },
    { src: '/images/products/rosogolla.png', alt: 'Fresh Rosogolla' },
    { src: '/images/products/ghee.png', alt: 'Pure Ghee' },
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);

    // Auto-slide effect
    useEffect(() => {
        if (!isAutoPlaying) return;
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroImages.length);
        }, 4000);
        return () => clearInterval(timer);
    }, [isAutoPlaying]);

    const nextSlide = () => {
        setIsAutoPlaying(false);
        setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    };

    const prevSlide = () => {
        setIsAutoPlaying(false);
        setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
    };

    const goToSlide = (index: number) => {
        setIsAutoPlaying(false);
        setCurrentSlide(index);
    };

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

                    {/* Image Slider */}
                    <div className="relative animate-slide-up">
                        <div className="relative z-10">
                            {/* Main Image Slider */}
                            <div className="relative w-full aspect-square rounded-3xl shadow-2xl overflow-hidden bg-gradient-to-br from-honey-100 to-honey-200">
                                {heroImages.map((image, index) => (
                                    <div
                                        key={index}
                                        className={`absolute inset-0 transition-all duration-700 ease-in-out ${index === currentSlide
                                                ? 'opacity-100 scale-100'
                                                : 'opacity-0 scale-105'
                                            }`}
                                    >
                                        <img
                                            src={image.src}
                                            alt={image.alt}
                                            className="w-full h-full object-cover"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = 'https://placehold.co/600x600/FDF2E9/D4882C?text=🍯+Doi+Shondesh';
                                            }}
                                        />
                                    </div>
                                ))}

                                {/* Navigation Arrows */}
                                <button
                                    onClick={prevSlide}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-all z-20"
                                    aria-label="Previous slide"
                                >
                                    <ChevronLeft className="w-6 h-6 text-earth-700" />
                                </button>
                                <button
                                    onClick={nextSlide}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 hover:bg-white rounded-full shadow-lg transition-all z-20"
                                    aria-label="Next slide"
                                >
                                    <ChevronRight className="w-6 h-6 text-earth-700" />
                                </button>

                                {/* Dots Indicator */}
                                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                                    {heroImages.map((_, index) => (
                                        <button
                                            key={index}
                                            onClick={() => goToSlide(index)}
                                            className={`w-2.5 h-2.5 rounded-full transition-all ${index === currentSlide
                                                    ? 'bg-honey-500 w-8'
                                                    : 'bg-white/60 hover:bg-white'
                                                }`}
                                            aria-label={`Go to slide ${index + 1}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Floating Card 1 */}
                            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 shadow-xl animate-float hidden md:block">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-honey-500 rounded-full flex items-center justify-center">
                                        <img src="/images/products/ghee.png" alt="Ghee" className="w-10 h-10 rounded-full object-cover"
                                            onError={(e) => { (e.target as HTMLImageElement).src = ''; (e.target as HTMLImageElement).innerText = '🥜'; }}
                                        />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-earth-800">Premium Ghee</p>
                                        <p className="text-xs text-earth-500">100% Pure Butter Ghee</p>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Card 2 */}
                            <div className="absolute -top-4 -right-4 glass rounded-2xl p-4 shadow-xl animate-float hidden md:block"
                                style={{ animationDelay: '1s' }}>
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center overflow-hidden">
                                        <img src="/images/products/rosogolla.png" alt="Sweets" className="w-10 h-10 rounded-full object-cover"
                                            onError={(e) => { (e.target as HTMLImageElement).src = ''; (e.target as HTMLImageElement).innerText = '🍬'; }}
                                        />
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
