import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShoppingCart, Minus, Plus, Star, Truck, Shield, ArrowLeft } from 'lucide-react';
import { productsApi } from '../services/api';
import { Product } from '../types';
import { useCartStore } from '../store';
import toast from 'react-hot-toast';

export default function ProductDetailPage() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);

    const addItem = useCartStore((state) => state.addItem);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!slug) return;
            try {
                const data = await productsApi.getBySlug(slug);
                setProduct(data);
            } catch (error) {
                console.error('Failed to fetch product:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [slug]);

    const handleAddToCart = () => {
        if (!product) return;
        addItem(product, quantity);
        toast.success(`${quantity}x ${product.name} added to cart!`);
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid md:grid-cols-2 gap-12">
                    <div className="aspect-square skeleton rounded-2xl" />
                    <div className="space-y-4">
                        <div className="h-8 skeleton rounded w-3/4" />
                        <div className="h-6 skeleton rounded w-1/2" />
                        <div className="h-24 skeleton rounded" />
                        <div className="h-12 skeleton rounded w-1/3" />
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-16 text-center">
                <span className="text-6xl block mb-4">😔</span>
                <h2 className="text-2xl font-semibold text-earth-700 mb-4">Product Not Found</h2>
                <button onClick={() => navigate('/products')} className="btn-primary">
                    Browse Products
                </button>
            </div>
        );
    }

    const discountPercentage = product.sale_price
        ? Math.round(((product.price - product.sale_price) / product.price) * 100)
        : 0;

    return (
        <div className="min-h-screen bg-earth-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-earth-600 hover:text-honey-600 mb-6"
                >
                    <ArrowLeft className="w-5 h-5" />
                    Back
                </button>

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                    {/* Images */}
                    <div className="space-y-4">
                        <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-sm">
                            {product.images?.[selectedImage] ? (
                                <img
                                    src={product.images[selectedImage]}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-9xl bg-honey-50">
                                    🍯
                                </div>
                            )}
                        </div>

                        {product.images && product.images.length > 1 && (
                            <div className="flex gap-3 overflow-x-auto pb-2">
                                {product.images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedImage(i)}
                                        className={`w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-colors ${selectedImage === i ? 'border-honey-500' : 'border-transparent'
                                            }`}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div>
                        {/* Category */}
                        {product.categories && (
                            <p className="text-sm text-honey-600 font-medium uppercase tracking-wide mb-2">
                                {product.categories.name}
                            </p>
                        )}

                        {/* Name */}
                        <h1 className="font-display text-3xl md:text-4xl font-bold text-earth-800 mb-4">
                            {product.name}
                        </h1>

                        {/* Rating */}
                        {product.avgRating !== undefined && product.avgRating > 0 && (
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex items-center">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-5 h-5 ${i < Math.floor(product.avgRating!)
                                                    ? 'fill-yellow-400 text-yellow-400'
                                                    : 'text-earth-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-earth-600">({product.avgRating.toFixed(1)})</span>
                            </div>
                        )}

                        {/* Price */}
                        <div className="flex items-center gap-4 mb-6">
                            {product.sale_price ? (
                                <>
                                    <span className="text-3xl font-bold text-honey-600">
                                        ৳{product.sale_price.toLocaleString()}
                                    </span>
                                    <span className="text-xl text-earth-400 line-through">
                                        ৳{product.price.toLocaleString()}
                                    </span>
                                    <span className="px-3 py-1 bg-red-100 text-red-600 text-sm font-bold rounded-full">
                                        -{discountPercentage}%
                                    </span>
                                </>
                            ) : (
                                <span className="text-3xl font-bold text-honey-600">
                                    ৳{product.price.toLocaleString()}
                                </span>
                            )}
                        </div>

                        {/* Description */}
                        <p className="text-earth-600 leading-relaxed mb-8">
                            {product.description || 'No description available.'}
                        </p>

                        {/* Weight & Stock */}
                        <div className="flex items-center gap-6 mb-8 text-sm text-earth-500">
                            {product.weight && (
                                <span>Weight: {product.weight}</span>
                            )}
                            <span className={product.stock > 0 ? 'text-green-600' : 'text-red-500'}>
                                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                            </span>
                        </div>

                        {/* Quantity & Add to Cart */}
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <div className="flex items-center border border-earth-200 rounded-lg">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="p-3 hover:bg-earth-100 transition-colors"
                                    disabled={quantity <= 1}
                                >
                                    <Minus className="w-5 h-5" />
                                </button>
                                <span className="px-6 font-semibold text-lg">{quantity}</span>
                                <button
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="p-3 hover:bg-earth-100 transition-colors"
                                    disabled={quantity >= product.stock}
                                >
                                    <Plus className="w-5 h-5" />
                                </button>
                            </div>

                            <button
                                onClick={handleAddToCart}
                                disabled={product.stock === 0}
                                className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ShoppingCart className="w-5 h-5" />
                                Add to Cart
                            </button>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-2 gap-4 p-4 bg-earth-100 rounded-xl">
                            <div className="flex items-center gap-3">
                                <Truck className="w-6 h-6 text-honey-500" />
                                <div>
                                    <p className="font-medium text-earth-800 text-sm">Fast Delivery</p>
                                    <p className="text-xs text-earth-500">2-3 Business Days</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Shield className="w-6 h-6 text-honey-500" />
                                <div>
                                    <p className="font-medium text-earth-800 text-sm">Quality Guaranteed</p>
                                    <p className="text-xs text-earth-500">100% Authentic</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
