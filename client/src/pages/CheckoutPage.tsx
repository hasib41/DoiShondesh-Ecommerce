import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore, useAuthStore } from '../store';
import { ordersApi } from '../services/api';
import { toast } from 'react-hot-toast';

const CheckoutPage = () => {
    const navigate = useNavigate();
    const { items, getTotal, clearCart } = useCartStore();
    const { user, profile } = useAuthStore();

    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: profile?.full_name || '',
        phone: profile?.phone || '',
        address: '',
        city: '',
        postal_code: '',
        notes: ''
    });

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-earth-800 mb-4">Your cart is empty</h2>
                <button
                    onClick={() => navigate('/products')}
                    className="text-honey-600 hover:text-honey-700 font-medium"
                >
                    Continue Shopping
                </button>
            </div>
        );
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!user) {
            toast.error('Please login to place an order');
            navigate('/login', { state: { from: { pathname: '/checkout' } } });
            return;
        }

        setIsLoading(true);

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
                payment_method: 'cod',
                notes: formData.notes
            });

            clearCart();
            toast.success('Order placed successfully!');
            navigate('/account');
        } catch (error: any) {
            toast.error(error.response?.data?.error || 'Failed to place order');
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const subtotal = getTotal();
    const shipping = 60; // Fixed shipping cost for now
    const total = subtotal + shipping;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-earth-900 mb-8">Checkout</h1>

            <div className="lg:grid lg:grid-cols-2 lg:gap-12">
                {/* Shipping Form */}
                <div>
                    <h2 className="text-xl font-semibold text-earth-800 mb-6">Shipping Information</h2>
                    <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <label htmlFor="name" className="block text-sm font-medium text-earth-700">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    className="mt-1 block w-full rounded-md border-earth-300 shadow-sm focus:border-honey-500 focus:ring-honey-500 sm:text-sm px-3 py-2 border"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="phone" className="block text-sm font-medium text-earth-700">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    required
                                    className="mt-1 block w-full rounded-md border-earth-300 shadow-sm focus:border-honey-500 focus:ring-honey-500 sm:text-sm px-3 py-2 border"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="address" className="block text-sm font-medium text-earth-700">
                                    Address
                                </label>
                                <textarea
                                    id="address"
                                    rows={3}
                                    required
                                    className="mt-1 block w-full rounded-md border-earth-300 shadow-sm focus:border-honey-500 focus:ring-honey-500 sm:text-sm px-3 py-2 border"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                />
                            </div>

                            <div>
                                <label htmlFor="city" className="block text-sm font-medium text-earth-700">
                                    City
                                </label>
                                <input
                                    type="text"
                                    id="city"
                                    required
                                    className="mt-1 block w-full rounded-md border-earth-300 shadow-sm focus:border-honey-500 focus:ring-honey-500 sm:text-sm px-3 py-2 border"
                                    value={formData.city}
                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                />
                            </div>

                            <div>
                                <label htmlFor="postal_code" className="block text-sm font-medium text-earth-700">
                                    Postal Code
                                </label>
                                <input
                                    type="text"
                                    id="postal_code"
                                    required
                                    className="mt-1 block w-full rounded-md border-earth-300 shadow-sm focus:border-honey-500 focus:ring-honey-500 sm:text-sm px-3 py-2 border"
                                    value={formData.postal_code}
                                    onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="notes" className="block text-sm font-medium text-earth-700">
                                    Order Notes (Optional)
                                </label>
                                <textarea
                                    id="notes"
                                    rows={2}
                                    className="mt-1 block w-full rounded-md border-earth-300 shadow-sm focus:border-honey-500 focus:ring-honey-500 sm:text-sm px-3 py-2 border"
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                />
                            </div>
                        </div>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="mt-10 lg:mt-0">
                    <h2 className="text-xl font-semibold text-earth-800 mb-6">Order Summary</h2>
                    <div className="bg-earth-50 rounded-lg p-6 space-y-4">
                        <div className="flow-root">
                            <ul className="-my-4 divide-y divide-earth-200">
                                {items.map((item) => (
                                    <li key={item.id} className="flex py-4">
                                        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-earth-200">
                                            {item.images?.[0] ? (
                                                <img
                                                    src={item.images[0]}
                                                    alt={item.name}
                                                    className="h-full w-full object-cover object-center"
                                                />
                                            ) : (
                                                <div className="h-full w-full bg-earth-200 flex items-center justify-center text-xs">
                                                    No Img
                                                </div>
                                            )}
                                        </div>
                                        <div className="ml-4 flex flex-1 flex-col">
                                            <div>
                                                <div className="flex justify-between text-base font-medium text-earth-900">
                                                    <h3>{item.name}</h3>
                                                    <p className="ml-4">৳{item.sale_price || item.price}</p>
                                                </div>
                                            </div>
                                            <div className="flex flex-1 items-end justify-between text-sm">
                                                <p className="text-earth-500">Qty {item.quantity}</p>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="border-t border-earth-200 pt-4 space-y-2">
                            <div className="flex justify-between text-base text-earth-600">
                                <p>Subtotal</p>
                                <p>৳{subtotal}</p>
                            </div>
                            <div className="flex justify-between text-base text-earth-600">
                                <p>Shipping</p>
                                <p>৳{shipping}</p>
                            </div>
                            <div className="flex justify-between text-base font-medium text-earth-900 border-t border-earth-200 pt-2">
                                <p>Total</p>
                                <p>৳{total}</p>
                            </div>
                        </div>

                        <div className="border-t border-earth-200 pt-4">
                            <h3 className="text-sm font-medium text-earth-900 mb-2">Payment Method</h3>
                            <div className="flex items-center">
                                <input
                                    id="cod"
                                    name="payment_method"
                                    type="radio"
                                    defaultChecked
                                    className="h-4 w-4 border-earth-300 text-honey-600 focus:ring-honey-500"
                                />
                                <label htmlFor="cod" className="ml-3 block text-sm font-medium text-earth-700">
                                    Cash on Delivery
                                </label>
                            </div>
                        </div>

                        <button
                            type="submit"
                            form="checkout-form"
                            disabled={isLoading}
                            className={`w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-honey-600 hover:bg-honey-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-honey-500 transition-colors ${
                                isLoading ? 'opacity-75 cursor-not-allowed' : ''
                            }`}
                        >
                            {isLoading ? 'Processing...' : 'Place Order'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
