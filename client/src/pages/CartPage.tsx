import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store';

export default function CartPage() {
    const { items, updateQuantity, removeItem, getTotal, clearCart } = useCartStore();
    const total = getTotal();
    const shippingCost = total >= 1000 ? 0 : 60;
    const grandTotal = total + shippingCost;

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
                <ShoppingBag className="w-20 h-20 text-earth-300 mb-6" />
                <h2 className="text-2xl font-semibold text-earth-700 mb-2">Your cart is empty</h2>
                <p className="text-earth-500 mb-8">Looks like you haven't added any items yet.</p>
                <Link to="/products" className="btn-primary flex items-center gap-2">
                    Start Shopping
                    <ArrowRight className="w-5 h-5" />
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-earth-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="font-display text-3xl font-bold text-earth-800 mb-8">Shopping Cart</h1>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="bg-white rounded-xl shadow-sm p-4 md:p-6">
                                <div className="flex gap-4">
                                    {/* Image */}
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden bg-earth-100 shrink-0">
                                        {item.images?.[0] ? (
                                            <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-4xl">🍯</div>
                                        )}
                                    </div>

                                    {/* Details */}
                                    <div className="flex-1 min-w-0">
                                        <Link
                                            to={`/products/${item.slug}`}
                                            className="font-semibold text-earth-800 hover:text-honey-600 line-clamp-2"
                                        >
                                            {item.name}
                                        </Link>
                                        {item.weight && (
                                            <p className="text-sm text-earth-500 mt-1">{item.weight}</p>
                                        )}

                                        <div className="flex items-center gap-2 mt-2">
                                            {item.sale_price ? (
                                                <>
                                                    <span className="font-bold text-honey-600">৳{item.sale_price.toLocaleString()}</span>
                                                    <span className="text-sm text-earth-400 line-through">৳{item.price.toLocaleString()}</span>
                                                </>
                                            ) : (
                                                <span className="font-bold text-honey-600">৳{item.price.toLocaleString()}</span>
                                            )}
                                        </div>

                                        {/* Quantity Controls - Mobile */}
                                        <div className="flex items-center justify-between mt-4 md:hidden">
                                            <div className="flex items-center border border-earth-200 rounded-lg">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="p-2 hover:bg-earth-100"
                                                >
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <span className="px-4 font-medium">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="p-2 hover:bg-earth-100"
                                                >
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Quantity Controls - Desktop */}
                                    <div className="hidden md:flex items-center gap-6">
                                        <div className="flex items-center border border-earth-200 rounded-lg">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="p-2 hover:bg-earth-100"
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <span className="px-4 font-medium">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="p-2 hover:bg-earth-100"
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>

                                        <p className="font-bold text-earth-800 w-24 text-right">
                                            ৳{((item.sale_price || item.price) * item.quantity).toLocaleString()}
                                        </p>

                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="p-2 text-earth-400 hover:text-red-500 hover:bg-red-50 rounded-lg"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={clearCart}
                            className="text-sm text-red-500 hover:text-red-600 font-medium"
                        >
                            Clear Cart
                        </button>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
                            <h2 className="font-semibold text-lg text-earth-800 mb-6">Order Summary</h2>

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-earth-600">
                                    <span>Subtotal</span>
                                    <span>৳{total.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-earth-600">
                                    <span>Shipping</span>
                                    <span>{shippingCost > 0 ? `৳${shippingCost}` : 'Free'}</span>
                                </div>
                                {shippingCost > 0 && (
                                    <p className="text-xs text-honey-600">
                                        Add ৳{(1000 - total).toLocaleString()} more for free shipping!
                                    </p>
                                )}
                                <hr className="border-earth-100" />
                                <div className="flex justify-between text-lg font-bold text-earth-800">
                                    <span>Total</span>
                                    <span>৳{grandTotal.toLocaleString()}</span>
                                </div>
                            </div>

                            <Link
                                to="/checkout"
                                className="btn-primary w-full flex items-center justify-center gap-2"
                            >
                                Proceed to Checkout
                                <ArrowRight className="w-5 h-5" />
                            </Link>

                            <Link
                                to="/products"
                                className="block text-center mt-4 text-honey-600 hover:text-honey-700 font-medium"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
