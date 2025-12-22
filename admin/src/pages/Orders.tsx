import { useState } from 'react';
import { Search, Eye, Truck, CheckCircle, XCircle, Clock } from 'lucide-react';

const mockOrders = [
    { id: '1', order_number: 'DS-ABC123', total: 1250, status: 'pending', payment_status: 'pending', created_at: '2024-12-22T10:30:00', profiles: { full_name: 'John Doe', phone: '01712345678' } },
    { id: '2', order_number: 'DS-DEF456', total: 890, status: 'shipped', payment_status: 'paid', created_at: '2024-12-21T14:20:00', profiles: { full_name: 'Jane Smith', phone: '01898765432' } },
    { id: '3', order_number: 'DS-GHI789', total: 2100, status: 'delivered', payment_status: 'paid', created_at: '2024-12-20T09:15:00', profiles: { full_name: 'Bob Wilson', phone: '01556781234' } },
    { id: '4', order_number: 'DS-JKL012', total: 550, status: 'cancelled', payment_status: 'refunded', created_at: '2024-12-19T16:45:00', profiles: { full_name: 'Alice Brown', phone: '01623456789' } },
];

export default function Orders() {
    const [orders] = useState(mockOrders);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredOrders = orders.filter(o =>
        (statusFilter === 'all' || o.status === statusFilter) &&
        (o.order_number.toLowerCase().includes(search.toLowerCase()) ||
            o.profiles?.full_name.toLowerCase().includes(search.toLowerCase()))
    );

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
            pending: 'text-yellow-600',
            paid: 'text-green-600',
            failed: 'text-red-600',
            refunded: 'text-purple-600',
        };
        return colors[status] || 'text-gray-600';
    };

    const getStatusIcon = (status: string) => {
        const icons: Record<string, JSX.Element> = {
            pending: <Clock className="w-4 h-4" />,
            shipped: <Truck className="w-4 h-4" />,
            delivered: <CheckCircle className="w-4 h-4" />,
            cancelled: <XCircle className="w-4 h-4" />,
        };
        return icons[status] || <Clock className="w-4 h-4" />;
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-earth-800">Orders</h1>
                <p className="text-earth-500">Manage customer orders</p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-400" />
                    <input
                        type="text"
                        placeholder="Search orders..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 focus:border-transparent"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500"
                >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="cancelled">Cancelled</option>
                </select>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-earth-50 border-b border-earth-200">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Order</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Customer</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Total</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Status</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Payment</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Date</th>
                                <th className="text-right px-6 py-4 text-sm font-semibold text-earth-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-earth-100">
                            {filteredOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-earth-50">
                                    <td className="px-6 py-4">
                                        <span className="font-mono font-medium text-earth-800">{order.order_number}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="font-medium text-earth-800">{order.profiles?.full_name}</p>
                                            <p className="text-sm text-earth-500">{order.profiles?.phone}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-medium text-earth-800">
                                        ৳{order.total.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                            {getStatusIcon(order.status)}
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`text-sm font-medium capitalize ${getPaymentColor(order.payment_status)}`}>
                                            {order.payment_status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-earth-600">
                                        {new Date(order.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-earth-500 hover:text-honey-600 hover:bg-honey-50 rounded-lg">
                                            <Eye className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
