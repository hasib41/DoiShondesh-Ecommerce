import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store';
import { ordersApi } from '../services/api';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
    const navigate = useNavigate();
    const { items, getTotal, clearCart } = useCartStore();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        city: '',
        postal_code: '',
        payment_method: 'cod', // Default to Cash on Delivery
        notes: ''
    });

    const subtotal = getTotal();
    const shippingCost = 60; // Fixed shipping cost for now
    const total = subtotal + shippingCost;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (items.length === 0) {
            toast.error('Your cart is empty');
            return;
        }

        setLoading(true);

        try {
            await ordersApi.create({
                items: items.map(item => ({
                    product_id: item.id,
                    quantity: item.quantity
                })),
                shipping_address: {
                    name: formData.name,
                    phone: formData.phone,
                    address: formData.address,
                    city: formData.city,
                    postal_code: formData.postal_code
                },
                payment_method: formData.payment_method,
                notes: formData.notes
            });

            clearCart();
            toast.success('Order placed successfully!');
            navigate('/account'); // Redirect to order history
        } catch (error: any) {
            console.error(error);
            toast.error(error.response?.data?.error || 'Order placement failed');
        } finally {
            setLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <p className="text-xl text-earth-600 mb-4">Your cart is empty</p>
                <button
                    onClick={() => navigate('/products')}
                    className="bg-honey-500 text-white px-6 py-2 rounded-lg hover:bg-honey-600"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <h1 className="font-display text-3xl font-bold text-earth-800 mb-8">Checkout</h1>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Shipping Form */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-earth-100">
                    <h2 className="text-xl font-semibold mb-6">Shipping Details</h2>
                    <form id="checkout-form" onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-earth-700 mb-1">
                                Full Name
                            </label>
                            <input
                                type="text"
                                required
                                className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 outline-none"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-earth-700 mb-1">
                                Phone Number
                            </label>
                            <input
                                type="tel"
                                required
                                className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 outline-none"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-earth-700 mb-1">
                                Address
                            </label>
                            <textarea
                                required
                                rows={3}
                                className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 outline-none"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-earth-700 mb-1">
                                    City
                                </label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 outline-none"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-earth-700 mb-1">
                                    Postal Code
                                </label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 outline-none"
                                    value={formData.postal_code}
                                    onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-earth-700 mb-1">
                                Order Notes (Optional)
                            </label>
                            <textarea
                                rows={2}
                                className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 outline-none"
                                value={formData.notes}
                                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            />
                        </div>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-earth-100">
                        <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
                        <div className="space-y-4 mb-6">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between items-start">
                                    <div>
                                        <p className="font-medium text-earth-800">{item.name}</p>
                                        <p className="text-sm text-earth-500">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-medium">৳{(item.sale_price || item.price) * item.quantity}</p>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-earth-100 pt-4 space-y-2">
                            <div className="flex justify-between text-earth-600">
                                <span>Subtotal</span>
                                <span>৳{subtotal}</span>
                            </div>
                            <div className="flex justify-between text-earth-600">
                                <span>Shipping</span>
                                <span>৳{shippingCost}</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg text-earth-900 pt-2">
                                <span>Total</span>
                                <span>৳{total}</span>
                            </div>
                        </div>

                        <div className="mt-6 space-y-3">
                             <div className="flex items-center gap-3 p-3 border border-honey-200 bg-honey-50 rounded-lg">
                                <input
                                    type="radio"
                                    name="payment"
                                    checked={formData.payment_method === 'cod'}
                                    onChange={() => setFormData({...formData, payment_method: 'cod'})}
                                    className="text-honey-600 focus:ring-honey-500"
                                />
                                <div>
                                    <p className="font-semibold text-earth-800">Cash on Delivery</p>
                                    <p className="text-sm text-earth-600">Pay when you receive your order</p>
                                </div>
                            </div>
                        </div>

                        <button
                            type="submit"
                            form="checkout-form"
                            disabled={loading}
                            className="w-full mt-6 bg-honey-500 text-white py-3 rounded-lg font-semibold hover:bg-honey-600 transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Placing Order...' : `Place Order (৳${total})`}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
