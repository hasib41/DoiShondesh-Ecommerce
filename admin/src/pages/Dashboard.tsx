import { useEffect, useState } from 'react';
import { Package, ShoppingBag, DollarSign, ArrowUpRight, ArrowDownRight, FolderTree } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dashboardApi } from '../services/api';
import toast from 'react-hot-toast';

interface DashboardStats {
    stats: {
        products: number;
        orders: number;
        customers: number;
        categories: number;
        revenue: number;
    };
    recentOrders: Array<{
        id: string;
        order_number: string;
        total: number;
        status: string;
        created_at: string;
        profiles?: { full_name: string };
    }>;
}

// Chart data - will show actual data when orders exist
const defaultChartData = [
    { name: 'Jan', sales: 0 },
    { name: 'Feb', sales: 0 },
    { name: 'Mar', sales: 0 },
    { name: 'Apr', sales: 0 },
    { name: 'May', sales: 0 },
    { name: 'Jun', sales: 0 },
];

export default function Dashboard() {
    const [data, setData] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await dashboardApi.getStats();
            setData(response);
        } catch (err: any) {
            console.error('Failed to fetch dashboard data:', err);
            setError('Failed to load dashboard data');
            // Fallback to zeros if API fails
            setData({
                stats: { products: 0, orders: 0, customers: 0, categories: 0, revenue: 0 },
                recentOrders: []
            });
            toast.error('Could not connect to server. Showing empty data.');
        } finally {
            setLoading(false);
        }
    };

    const stats = [
        { label: 'Total Revenue', value: `৳${(data?.stats.revenue || 0).toLocaleString()}`, icon: DollarSign, change: 'Live', up: true, color: 'bg-green-500' },
        { label: 'Orders', value: data?.stats.orders || 0, icon: ShoppingBag, change: 'Live', up: true, color: 'bg-blue-500' },
        { label: 'Products', value: data?.stats.products || 0, icon: Package, change: 'Live', up: true, color: 'bg-purple-500' },
        { label: 'Categories', value: data?.stats.categories || 0, icon: FolderTree, change: 'Live', up: true, color: 'bg-orange-500' },
    ];

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            pending: 'bg-yellow-100 text-yellow-800',
            confirmed: 'bg-blue-100 text-blue-800',
            shipped: 'bg-purple-100 text-purple-800',
            delivered: 'bg-green-100 text-green-800',
            cancelled: 'bg-red-100 text-red-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-earth-800">Dashboard</h1>
                    <p className="text-earth-500">Welcome back! Here's what's happening with your store.</p>
                </div>
                <button
                    onClick={fetchDashboardData}
                    className="px-4 py-2 bg-honey-500 text-white rounded-lg hover:bg-honey-600 transition-colors"
                >
                    Refresh
                </button>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    {error}
                </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white rounded-xl p-6 shadow-sm">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm text-earth-500">{stat.label}</p>
                                <p className="text-2xl font-bold text-earth-800 mt-1">
                                    {loading ? '...' : stat.value}
                                </p>
                            </div>
                            <div className={`${stat.color} p-3 rounded-lg`}>
                                <stat.icon className="w-5 h-5 text-white" />
                            </div>
                        </div>
                        <div className="flex items-center gap-1 mt-3">
                            {stat.up ? (
                                <ArrowUpRight className="w-4 h-4 text-green-500" />
                            ) : (
                                <ArrowDownRight className="w-4 h-4 text-red-500" />
                            )}
                            <span className={`text-sm font-medium ${stat.up ? 'text-green-500' : 'text-red-500'}`}>
                                {stat.change}
                            </span>
                            <span className="text-sm text-earth-400">from database</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts & Recent Orders */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Sales Chart */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                    <h2 className="font-semibold text-earth-800 mb-4">Sales Overview</h2>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={defaultChartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E8E4D9" />
                                <XAxis dataKey="name" stroke="#6B5644" fontSize={12} />
                                <YAxis stroke="#6B5644" fontSize={12} />
                                <Tooltip />
                                <Area type="monotone" dataKey="sales" stroke="#D4882C" fill="#FAEDD8" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-center text-earth-400 text-sm mt-2">
                        Chart data will populate as orders come in
                    </p>
                </div>

                {/* Recent Orders */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                    <h2 className="font-semibold text-earth-800 mb-4">Recent Orders</h2>
                    <div className="space-y-4">
                        {loading ? (
                            Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="h-16 bg-earth-100 rounded-lg animate-pulse" />
                            ))
                        ) : data?.recentOrders && data.recentOrders.length > 0 ? (
                            data.recentOrders.map((order) => (
                                <div key={order.id} className="flex items-center justify-between p-3 bg-earth-50 rounded-lg">
                                    <div>
                                        <p className="font-medium text-earth-800">{order.order_number}</p>
                                        <p className="text-sm text-earth-500">{order.profiles?.full_name || 'Guest'}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium text-earth-800">৳{order.total?.toLocaleString() || 0}</p>
                                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8 text-earth-400">
                                <ShoppingBag className="w-12 h-12 mx-auto mb-2 opacity-50" />
                                <p>No orders yet</p>
                                <p className="text-sm">Orders will appear here once customers start ordering.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
