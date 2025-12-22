import { useEffect, useState } from 'react';
import { Package, ShoppingBag, Users, DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardStats {
    stats: {
        products: number;
        orders: number;
        customers: number;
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

// Mock chart data
const chartData = [
    { name: 'Jan', sales: 4000 },
    { name: 'Feb', sales: 3000 },
    { name: 'Mar', sales: 5000 },
    { name: 'Apr', sales: 4500 },
    { name: 'May', sales: 6000 },
    { name: 'Jun', sales: 5500 },
];

export default function Dashboard() {
    const [data, setData] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock data for demo - replace with actual API call when Supabase is configured
        setTimeout(() => {
            setData({
                stats: { products: 48, orders: 156, customers: 89, revenue: 125400 },
                recentOrders: [
                    { id: '1', order_number: 'DS-ABC123', total: 1250, status: 'pending', created_at: new Date().toISOString(), profiles: { full_name: 'John Doe' } },
                    { id: '2', order_number: 'DS-DEF456', total: 890, status: 'shipped', created_at: new Date().toISOString(), profiles: { full_name: 'Jane Smith' } },
                    { id: '3', order_number: 'DS-GHI789', total: 2100, status: 'delivered', created_at: new Date().toISOString(), profiles: { full_name: 'Bob Wilson' } },
                ]
            });
            setLoading(false);
        }, 500);
    }, []);

    const stats = [
        { label: 'Total Revenue', value: `৳${(data?.stats.revenue || 0).toLocaleString()}`, icon: DollarSign, change: '+12.5%', up: true, color: 'bg-green-500' },
        { label: 'Orders', value: data?.stats.orders || 0, icon: ShoppingBag, change: '+8.2%', up: true, color: 'bg-blue-500' },
        { label: 'Products', value: data?.stats.products || 0, icon: Package, change: '+3', up: true, color: 'bg-purple-500' },
        { label: 'Customers', value: data?.stats.customers || 0, icon: Users, change: '+15', up: true, color: 'bg-orange-500' },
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
            <div>
                <h1 className="text-2xl font-bold text-earth-800">Dashboard</h1>
                <p className="text-earth-500">Welcome back! Here's what's happening.</p>
            </div>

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
                            <span className="text-sm text-earth-400">vs last month</span>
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
                            <AreaChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#E8E4D9" />
                                <XAxis dataKey="name" stroke="#6B5644" fontSize={12} />
                                <YAxis stroke="#6B5644" fontSize={12} />
                                <Tooltip />
                                <Area type="monotone" dataKey="sales" stroke="#D4882C" fill="#FAEDD8" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white rounded-xl p-6 shadow-sm">
                    <h2 className="font-semibold text-earth-800 mb-4">Recent Orders</h2>
                    <div className="space-y-4">
                        {loading ? (
                            Array.from({ length: 3 }).map((_, i) => (
                                <div key={i} className="h-16 bg-earth-100 rounded-lg animate-pulse" />
                            ))
                        ) : (
                            data?.recentOrders.map((order) => (
                                <div key={order.id} className="flex items-center justify-between p-3 bg-earth-50 rounded-lg">
                                    <div>
                                        <p className="font-medium text-earth-800">{order.order_number}</p>
                                        <p className="text-sm text-earth-500">{order.profiles?.full_name || 'Guest'}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium text-earth-800">৳{order.total.toLocaleString()}</p>
                                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
