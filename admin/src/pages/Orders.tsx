import { useEffect, useState } from 'react';
import { Search, ShoppingBag } from 'lucide-react';
import { ordersApi } from '../services/api';
import toast from 'react-hot-toast';

interface Order {
    id: string;
    order_number: string;
    total: number;
    status: string;
    payment_status: string;
    created_at: string;
    profiles?: { full_name: string; phone: string };
    shipping_address?: { name: string; phone: string; address: string; city: string };
}

const statusOptions = ['all', 'pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function Orders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const data = await ordersApi.getAll();
            setOrders(data.orders || data || []);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
            toast.error('Failed to load orders');
            setOrders([]);
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id: string, status: string) => {
        try {
            await ordersApi.updateStatus(id, status);
            toast.success('Order status updated');
            fetchOrders();
        } catch (error) {
            toast.error('Failed to update status');
        }
    };

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            pending: 'bg-yellow-100 text-yellow-800',
            confirmed: 'bg-blue-100 text-blue-800',
            processing: 'bg-indigo-100 text-indigo-800',
            shipped: 'bg-purple-100 text-purple-800',
            delivered: 'bg-green-100 text-green-800',
            cancelled: 'bg-red-100 text-red-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const getPaymentColor = (status: string) => {
        const colors: Record<string, string> = {
            pending: 'bg-yellow-100 text-yellow-800',
            paid: 'bg-green-100 text-green-800',
            failed: 'bg-red-100 text-red-800',
            refunded: 'bg-purple-100 text-purple-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.order_number.toLowerCase().includes(search.toLowerCase()) ||
            order.profiles?.full_name?.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-earth-800">Orders</h1>
                <p className="text-earth-500">Manage customer orders ({orders.length} total)</p>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-earth-400" />
                        <input
                            type="text"
                            placeholder="Search orders..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500"
                        />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {statusOptions.map((status) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-3 py-1.5 rounded-lg text-sm capitalize transition-colors ${statusFilter === status
                                        ? 'bg-honey-500 text-white'
                                        : 'bg-earth-100 text-earth-600 hover:bg-earth-200'
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-earth-50">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Order</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Customer</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Total</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Status</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Payment</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Date</th>
                                <th className="text-right px-6 py-4 text-sm font-semibold text-earth-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-earth-100">
                            {loading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <tr key={i}>
                                        <td colSpan={7} className="px-6 py-4">
                                            <div className="h-12 bg-earth-100 rounded animate-pulse" />
                                        </td>
                                    </tr>
                                ))
                            ) : filteredOrders.length > 0 ? (
                                filteredOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-earth-50">
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-earth-800">{order.order_number}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-earth-800">{order.profiles?.full_name || order.shipping_address?.name || 'Guest'}</p>
                                            <p className="text-sm text-earth-500">{order.profiles?.phone || order.shipping_address?.phone}</p>
                                        </td>
                                        <td className="px-6 py-4 font-medium text-earth-800">
                                            ৳{order.total?.toLocaleString() || 0}
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={order.status}
                                                onChange={(e) => updateStatus(order.id, e.target.value)}
                                                className={`px-2 py-1 rounded text-sm border-0 cursor-pointer ${getStatusColor(order.status)}`}
                                            >
                                                {statusOptions.slice(1).map((s) => (
                                                    <option key={s} value={s}>{s}</option>
                                                ))}
                                            </select>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-sm ${getPaymentColor(order.payment_status)}`}>
                                                {order.payment_status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-earth-600">
                                            {new Date(order.created_at).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-honey-600 hover:text-honey-700 text-sm font-medium">
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-earth-400">
                                        <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                        <p className="font-medium">No orders yet</p>
                                        <p className="text-sm">Orders will appear here when customers place them.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
