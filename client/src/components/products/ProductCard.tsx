import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Product } from '../../types';
import { useCartStore } from '../../store';
import toast from 'react-hot-toast';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem);

    const discountPercentage = product.sale_price
        ? Math.round(((product.price - product.sale_price) / product.price) * 100)
        : 0;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product);
        toast.success(`${product.name} added to cart!`);
    };

    return (
        <Link to={`/products/${product.slug}`} className="group">
            <div className="card bg-white overflow-hidden">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden bg-earth-100">
                    {product.images?.[0] ? (
                        <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-6xl">
                            🍯
                        </div>
                    )}

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {discountPercentage > 0 && (
                            <span className="px-2 py-1 bg-red-500 text-white text-xs font-bold rounded">
                                -{discountPercentage}%
                            </span>
                        )}
                        {product.is_featured && (
                            <span className="px-2 py-1 bg-honey-500 text-white text-xs font-bold rounded">
                                Featured
                            </span>
                        )}
                    </div>

                    {/* Wishlist Button */}
                    <button
                        onClick={(e) => e.preventDefault()}
                        className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full 
                     opacity-0 group-hover:opacity-100 transition-opacity duration-300
                     hover:bg-white hover:text-red-500"
                    >
                        <Heart className="w-5 h-5" />
                    </button>

                    {/* Quick Add Button */}
                    <button
                        onClick={handleAddToCart}
                        className="absolute bottom-3 left-3 right-3 py-2.5 bg-honey-500 text-white 
                     font-semibold rounded-lg opacity-0 group-hover:opacity-100 
                     transition-all duration-300 transform translate-y-4 group-hover:translate-y-0
                     hover:bg-honey-600 flex items-center justify-center gap-2"
                    >
                        <ShoppingCart className="w-4 h-4" />
                        Add to Cart
                    </button>
                </div>

                {/* Content */}
                <div className="p-4">
                    {/* Category */}
                    {product.categories && (
                        <p className="text-xs text-honey-600 font-medium uppercase tracking-wide mb-1">
                            {product.categories.name}
                        </p>
                    )}

                    {/* Name */}
                    <h3 className="font-semibold text-earth-800 group-hover:text-honey-600 
                       transition-colors line-clamp-2 min-h-[2.5rem]">
                        {product.name}
                    </h3>

                    {/* Rating */}
                    {product.avgRating !== undefined && product.avgRating > 0 && (
                        <div className="flex items-center gap-1 mt-2">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm text-earth-600">{product.avgRating.toFixed(1)}</span>
                        </div>
                    )}

                    {/* Price */}
                    <div className="flex items-center gap-2 mt-3">
                        {product.sale_price ? (
                            <>
                                <span className="text-lg font-bold text-honey-600">
                                    ৳{product.sale_price.toLocaleString()}
                                </span>
                                <span className="text-sm text-earth-400 line-through">
                                    ৳{product.price.toLocaleString()}
                                </span>
                            </>
                        ) : (
                            <span className="text-lg font-bold text-honey-600">
                                ৳{product.price.toLocaleString()}
                            </span>
                        )}
                    </div>

                    {/* Unit */}
                    {product.weight && (
                        <p className="text-xs text-earth-400 mt-1">
                            {product.weight} / {product.unit}
                        </p>
                    )}
                </div>
            </div>
        </Link>
    );
}
