import { useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

// Mock products data
const mockProducts = [
    { id: '1', name: 'Pure Sundarban Honey', price: 850, sale_price: 750, stock: 45, is_active: true, categories: { name: 'Honey' } },
    { id: '2', name: 'Deshi Ghee (1kg)', price: 1200, sale_price: null, stock: 30, is_active: true, categories: { name: 'Ghee' } },
    { id: '3', name: 'Mishti Doi (500g)', price: 180, sale_price: 150, stock: 100, is_active: true, categories: { name: 'Sweets' } },
    { id: '4', name: 'Rosogolla Pack (12pcs)', price: 320, sale_price: null, stock: 0, is_active: false, categories: { name: 'Sweets' } },
];

export default function Products() {
    const [products] = useState(mockProducts);
    const [search, setSearch] = useState('');
    const [showModal, setShowModal] = useState(false);

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleDelete = (id: string) => {
        toast.success('Product deleted (demo)');
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-earth-800">Products</h1>
                    <p className="text-earth-500">Manage your product catalog</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-honey-500 text-white rounded-lg hover:bg-honey-600 transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Add Product
                </button>
            </div>

            {/* Search */}
            <div className="relative max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-400" />
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 focus:border-transparent"
                />
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-earth-50 border-b border-earth-200">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Product</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Category</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Price</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Stock</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-600">Status</th>
                                <th className="text-right px-6 py-4 text-sm font-semibold text-earth-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-earth-100">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-earth-50">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-honey-100 rounded-lg flex items-center justify-center text-2xl">
                                                🍯
                                            </div>
                                            <span className="font-medium text-earth-800">{product.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-earth-600">{product.categories?.name}</td>
                                    <td className="px-6 py-4">
                                        {product.sale_price ? (
                                            <div>
                                                <span className="font-medium text-honey-600">৳{product.sale_price}</span>
                                                <span className="text-sm text-earth-400 line-through ml-2">৳{product.price}</span>
                                            </div>
                                        ) : (
                                            <span className="font-medium text-earth-800">৳{product.price}</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`${product.stock > 0 ? 'text-earth-600' : 'text-red-500 font-medium'}`}>
                                            {product.stock > 0 ? product.stock : 'Out of stock'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {product.is_active ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-earth-500 hover:text-honey-600 hover:bg-honey-50 rounded-lg">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 text-earth-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                                                <Edit className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(product.id)}
                                                className="p-2 text-earth-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Product Modal (placeholder) */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-lg w-full p-6">
                        <h2 className="text-xl font-bold text-earth-800 mb-4">Add New Product</h2>
                        <p className="text-earth-500 mb-4">Product form will be available when Supabase is configured.</p>
                        <button
                            onClick={() => setShowModal(false)}
                            className="px-4 py-2 bg-earth-200 text-earth-700 rounded-lg hover:bg-earth-300"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
