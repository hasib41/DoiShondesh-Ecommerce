import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, FolderTree } from 'lucide-react';
import { categoriesApi } from '../services/api';
import toast from 'react-hot-toast';

interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
    image_url: string;
    is_active: boolean;
    products?: { count: number }[];
}

export default function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const data = await categoriesApi.getAll();
            setCategories(data.categories || data || []);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
            toast.error('Failed to load categories');
            setCategories([]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure? This will affect all products in this category.')) return;
        try {
            await categoriesApi.delete(id);
            toast.success('Category deleted');
            fetchCategories();
        } catch (error) {
            toast.error('Failed to delete category');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-earth-800">Categories</h1>
                    <p className="text-earth-500">Organize your products ({categories.length} categories)</p>
                </div>
                <button className="btn-primary flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Add Category
                </button>
            </div>

            {/* Categories Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {loading ? (
                    Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="bg-white rounded-xl shadow-sm h-64 animate-pulse">
                            <div className="h-32 bg-earth-100 rounded-t-xl" />
                            <div className="p-4 space-y-3">
                                <div className="h-4 bg-earth-100 rounded w-3/4" />
                                <div className="h-3 bg-earth-100 rounded w-1/2" />
                            </div>
                        </div>
                    ))
                ) : categories.length > 0 ? (
                    categories.map((category) => (
                        <div key={category.id} className="bg-white rounded-xl shadow-sm overflow-hidden group">
                            <div className="h-32 bg-gradient-to-br from-honey-100 to-earth-100 relative">
                                {category.image_url ? (
                                    <img
                                        src={category.image_url}
                                        alt={category.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <FolderTree className="w-12 h-12 text-honey-300" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                    <button className="p-2 bg-white rounded-lg hover:bg-earth-100">
                                        <Edit className="w-4 h-4 text-earth-700" />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(category.id)}
                                        className="p-2 bg-white rounded-lg hover:bg-red-50"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-500" />
                                    </button>
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="font-semibold text-earth-800">{category.name}</h3>
                                <p className="text-sm text-earth-500 mt-1 line-clamp-2">
                                    {category.description || 'No description'}
                                </p>
                                <div className="flex items-center justify-between mt-3">
                                    <span className="text-xs text-earth-400">/{category.slug}</span>
                                    <span className={`text-xs px-2 py-0.5 rounded ${category.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                        }`}>
                                        {category.is_active ? 'Active' : 'Inactive'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full text-center py-12">
                        <FolderTree className="w-16 h-16 mx-auto text-earth-300 mb-4" />
                        <h3 className="text-lg font-medium text-earth-700">No categories yet</h3>
                        <p className="text-earth-500 mt-1">Run seed.sql in Supabase to add categories, or create new ones.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
