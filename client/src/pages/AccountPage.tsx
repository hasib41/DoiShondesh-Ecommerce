import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store';
import { ordersApi } from '../services/api';
import { toast } from 'react-hot-toast';

const AccountPage = () => {
    const { user, profile, logout } = useAuthStore();
    const navigate = useNavigate();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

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

    if (!user) return null;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="md:flex md:gap-8">
                {/* Sidebar */}
                <div className="md:w-1/4 mb-8 md:mb-0">
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center space-x-4 mb-6">
                            <div className="h-12 w-12 rounded-full bg-honey-100 flex items-center justify-center text-honey-600 font-bold text-xl">
                                {profile?.full_name?.charAt(0) || user.email?.charAt(0)}
                            </div>
                            <div>
                                <h2 className="font-bold text-earth-900">{profile?.full_name}</h2>
                                <p className="text-sm text-earth-500">{user.email}</p>
                            </div>
                        </div>
                        <nav className="space-y-2">
                            <button className="w-full text-left px-4 py-2 bg-honey-50 text-honey-700 rounded-md font-medium">
                                My Orders
                            </button>
                            <button
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 text-earth-600 hover:bg-earth-50 rounded-md transition-colors"
                            >
                                Logout
                            </button>
                        </nav>
                    </div>
                </div>

                {/* Main Content */}
                <div className="md:w-3/4">
                    <h1 className="text-2xl font-bold text-earth-900 mb-6">Order History</h1>

                    {loading ? (
                        <div className="text-center py-12">Loading...</div>
                    ) : orders.length === 0 ? (
                        <div className="bg-white rounded-lg shadow p-8 text-center">
                            <p className="text-earth-600 mb-4">You haven't placed any orders yet.</p>
                            <button
                                onClick={() => navigate('/products')}
                                className="inline-block bg-honey-600 text-white px-6 py-2 rounded-lg hover:bg-honey-700 transition-colors"
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {orders.map((order) => (
                                <div key={order.id} className="bg-white rounded-lg shadow overflow-hidden">
                                    <div className="px-6 py-4 border-b border-earth-100 bg-earth-50 flex justify-between items-center">
                                        <div>
                                            <p className="text-sm text-earth-500">Order #{order.order_number}</p>
                                            <p className="text-xs text-earth-400">{new Date(order.created_at).toLocaleDateString()}</p>
                                        </div>
                                        <div className="flex items-center space-x-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize
                                                ${order.status === 'completed' ? 'bg-green-100 text-green-800' :
                                                  order.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                                                  'bg-yellow-100 text-yellow-800'}`}>
                                                {order.status}
                                            </span>
                                            <span className="font-bold text-earth-900">৳{order.total}</span>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        {/* Since order_items might not be joined or might be different structure,
                                            I'm keeping it simple. If order items are available, map them here. */}
                                        <p className="text-sm text-earth-600">
                                            {order.order_items?.length || 0} items
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AccountPage;
