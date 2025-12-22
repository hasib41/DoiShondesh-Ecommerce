import { useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const mockCategories = [
    { id: '1', name: 'Honey', slug: 'honey', description: 'Pure organic honey from Bangladesh', is_active: true, product_count: 12 },
    { id: '2', name: 'Ghee', slug: 'ghee', description: 'Authentic deshi ghee', is_active: true, product_count: 8 },
    { id: '3', name: 'Sweets', slug: 'sweets', description: 'Traditional Bengali sweets', is_active: true, product_count: 24 },
    { id: '4', name: 'Gift Sets', slug: 'gift-sets', description: 'Curated gift collections', is_active: false, product_count: 5 },
];

export default function Categories() {
    const [categories] = useState(mockCategories);
    const [showModal, setShowModal] = useState(false);

    const handleDelete = (id: string) => {
        toast.success('Category deleted (demo)');
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-earth-800">Categories</h1>
                    <p className="text-earth-500">Organize your products</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-honey-500 text-white rounded-lg hover:bg-honey-600 transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Add Category
                </button>
            </div>

            {/* Categories Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((category) => (
                    <div key={category.id} className="bg-white rounded-xl p-6 shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 bg-honey-100 rounded-lg flex items-center justify-center text-2xl">
                                {category.name === 'Honey' ? '🍯' :
                                    category.name === 'Ghee' ? '🥜' :
                                        category.name === 'Sweets' ? '🍬' : '🎁'}
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${category.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                {category.is_active ? 'Active' : 'Inactive'}
                            </span>
                        </div>

                        <h3 className="font-semibold text-earth-800 mb-1">{category.name}</h3>
                        <p className="text-sm text-earth-500 mb-4 line-clamp-2">{category.description}</p>

                        <div className="flex items-center justify-between pt-4 border-t border-earth-100">
                            <span className="text-sm text-earth-500">{category.product_count} products</span>
                            <div className="flex gap-1">
                                <button className="p-2 text-earth-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                                    <Edit className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => handleDelete(category.id)}
                                    className="p-2 text-earth-500 hover:text-red-600 hover:bg-red-50 rounded-lg"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Category Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl max-w-lg w-full p-6">
                        <h2 className="text-xl font-bold text-earth-800 mb-4">Add New Category</h2>
                        <p className="text-earth-500 mb-4">Category form will be available when Supabase is configured.</p>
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
