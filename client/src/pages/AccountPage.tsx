import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import { ordersApi, authApi } from '../services/api';
import { Package, User, LogOut, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

interface Order {
    id: string;
    order_number: string;
    created_at: string;
    total: number;
    status: string;
    payment_status: string;
    items: {
        product_name: string;
        quantity: number;
        price: number;
    }[];
}

export default function AccountPage() {
    const navigate = useNavigate();
    const { user, profile, logout } = useAuthStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');
    const [profileForm, setProfileForm] = useState({
        full_name: profile?.full_name || '',
        phone: profile?.phone || ''
    });

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const fetchOrders = async () => {
            try {
                const data = await ordersApi.getMyOrders();
                setOrders(data);
            } catch (error) {
                console.error('Failed to fetch orders:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user, navigate]);

    const handleLogout = () => {
        logout();
        toast.success('Logged out successfully');
        navigate('/');
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await authApi.updateProfile(profileForm);
            toast.success('Profile updated successfully');
        } catch (error) {
            console.error(error);
            toast.error('Failed to update profile');
        }
    };

    if (!user) return null;

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <aside className="w-full md:w-64 space-y-2">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-earth-100 text-center mb-6">
                        <div className="w-20 h-20 bg-honey-100 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                            {user.email?.[0].toUpperCase()}
                        </div>
                        <h2 className="font-semibold text-earth-800">{profile?.full_name || 'User'}</h2>
                        <p className="text-sm text-earth-500">{user.email}</p>
                    </div>

                    <button
                        onClick={() => setActiveTab('profile')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                            activeTab === 'profile'
                                ? 'bg-honey-500 text-white'
                                : 'bg-white hover:bg-honey-50 text-earth-600'
                        }`}
                    >
                        <User className="w-5 h-5" />
                        My Profile
                    </button>

                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                            activeTab === 'orders'
                                ? 'bg-honey-500 text-white'
                                : 'bg-white hover:bg-honey-50 text-earth-600'
                        }`}
                    >
                        <Package className="w-5 h-5" />
                        My Orders
                    </button>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors bg-white hover:bg-red-50 text-red-600 mt-4"
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </aside>

                {/* Main Content */}
                <div className="flex-1">
                    {activeTab === 'profile' ? (
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-earth-100">
                            <h2 className="text-xl font-semibold mb-6">Profile Settings</h2>
                            <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-md">
                                <div>
                                    <label className="block text-sm font-medium text-earth-700 mb-1">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 outline-none"
                                        value={profileForm.full_name}
                                        onChange={(e) => setProfileForm({ ...profileForm, full_name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-earth-700 mb-1">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 outline-none"
                                        value={profileForm.phone}
                                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-earth-700 mb-1">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        disabled
                                        className="w-full px-4 py-2 border border-earth-200 rounded-lg bg-gray-50 text-gray-500"
                                        value={user.email}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="bg-honey-500 text-white px-6 py-2 rounded-lg hover:bg-honey-600 transition-colors"
                                >
                                    Update Profile
                                </button>
                            </form>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <h2 className="text-xl font-semibold mb-2">Order History</h2>
                            {loading ? (
                                <div className="text-center py-8 text-earth-500">Loading orders...</div>
                            ) : orders.length > 0 ? (
                                orders.map((order) => (
                                    <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-earth-100">
                                        <div className="flex flex-wrap justify-between items-start gap-4 mb-4 border-b border-earth-100 pb-4">
                                            <div>
                                                <p className="font-semibold text-earth-800">Order #{order.order_number}</p>
                                                <p className="text-sm text-earth-500">
                                                    {new Date(order.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                            <div className="text-right">
                                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize
                                                    ${order.status === 'completed' ? 'bg-green-100 text-green-700' :
                                                      order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                                      'bg-yellow-100 text-yellow-700'}`}>
                                                    {order.status}
                                                </span>
                                                <p className="font-bold text-lg mt-1">৳{order.total}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            {order.items?.map((item, i) => (
                                                <div key={i} className="flex justify-between text-sm">
                                                    <span className="text-earth-700">
                                                        {item.product_name} x {item.quantity}
                                                    </span>
                                                    <span className="font-medium">
                                                        ৳{item.price * item.quantity}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-12 bg-white rounded-2xl border border-earth-100">
                                    <Package className="w-12 h-12 text-earth-300 mx-auto mb-4" />
                                    <p className="text-earth-600 mb-4">You haven't placed any orders yet.</p>
                                    <button
                                        onClick={() => navigate('/products')}
                                        className="text-honey-600 font-semibold hover:text-honey-700"
                                    >
                                        Start Shopping
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
