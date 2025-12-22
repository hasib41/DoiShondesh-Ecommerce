import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, X } from 'lucide-react';
import ProductCard from '../components/products/ProductCard';
import { productsApi, categoriesApi } from '../services/api';
import { Product, Category } from '../types';

export default function ProductsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);
    const [pagination, setPagination] = useState({ total: 0, page: 1, totalPages: 1 });

    const category = searchParams.get('category') || '';
    const search = searchParams.get('search') || '';
    const page = parseInt(searchParams.get('page') || '1');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    productsApi.getAll({ category, search, page, limit: 12 }),
                    categoriesApi.getAll()
                ]);
                setProducts(productsRes.products);
                setPagination(productsRes.pagination);
                setCategories(categoriesRes);
            } catch (error) {
                console.error('Failed to fetch products:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [category, search, page]);

    const handleCategoryChange = (slug: string) => {
        if (slug === category) {
            searchParams.delete('category');
        } else {
            searchParams.set('category', slug);
        }
        searchParams.delete('page');
        setSearchParams(searchParams);
    };

    const clearFilters = () => {
        setSearchParams({});
    };

    return (
        <div className="min-h-screen bg-earth-50">
            {/* Header */}
            <div className="bg-gradient-to-r from-honey-500 to-honey-600 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="font-display text-3xl md:text-4xl font-bold text-white text-center">
                        {search ? `Search: "${search}"` : category ? categories.find(c => c.slug === category)?.name || 'Products' : 'All Products'}
                    </h1>
                    <p className="text-white/80 text-center mt-2">
                        {pagination.total} products found
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar - Desktop */}
                    <aside className="hidden lg:block w-64 shrink-0">
                        <div className="bg-white rounded-2xl shadow-sm p-6 sticky top-24">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-semibold text-earth-800">Filters</h3>
                                {(category || search) && (
                                    <button
                                        onClick={clearFilters}
                                        className="text-sm text-honey-600 hover:text-honey-700"
                                    >
                                        Clear All
                                    </button>
                                )}
                            </div>

                            {/* Categories */}
                            <div className="mb-6">
                                <h4 className="font-medium text-earth-700 mb-3">Categories</h4>
                                <div className="space-y-2">
                                    {categories.map((cat) => (
                                        <button
                                            key={cat.id}
                                            onClick={() => handleCategoryChange(cat.slug)}
                                            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${category === cat.slug
                                                    ? 'bg-honey-100 text-honey-700 font-medium'
                                                    : 'text-earth-600 hover:bg-earth-100'
                                                }`}
                                        >
                                            {cat.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Mobile Filter Button */}
                    <div className="lg:hidden flex items-center justify-between mb-4">
                        <button
                            onClick={() => setShowFilters(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm"
                        >
                            <Filter className="w-5 h-5" />
                            Filters
                        </button>
                        <div className="flex items-center gap-2">
                            <span className="text-earth-600 text-sm">{pagination.total} Products</span>
                        </div>
                    </div>

                    {/* Mobile Filters Modal */}
                    {showFilters && (
                        <div className="fixed inset-0 z-50 lg:hidden">
                            <div className="absolute inset-0 bg-black/50" onClick={() => setShowFilters(false)} />
                            <div className="absolute right-0 top-0 bottom-0 w-80 bg-white p-6 overflow-y-auto">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="font-semibold text-earth-800">Filters</h3>
                                    <button onClick={() => setShowFilters(false)}>
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>

                                <div className="space-y-2">
                                    {categories.map((cat) => (
                                        <button
                                            key={cat.id}
                                            onClick={() => { handleCategoryChange(cat.slug); setShowFilters(false); }}
                                            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${category === cat.slug
                                                    ? 'bg-honey-100 text-honey-700 font-medium'
                                                    : 'text-earth-600 hover:bg-earth-100'
                                                }`}
                                        >
                                            {cat.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Products Grid */}
                    <div className="flex-1">
                        {loading ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                                {Array.from({ length: 12 }).map((_, i) => (
                                    <div key={i} className="card">
                                        <div className="aspect-square skeleton" />
                                        <div className="p-4 space-y-3">
                                            <div className="h-4 skeleton rounded w-1/3" />
                                            <div className="h-5 skeleton rounded w-2/3" />
                                            <div className="h-6 skeleton rounded w-1/2" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : products.length > 0 ? (
                            <>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                                    {products.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                {pagination.totalPages > 1 && (
                                    <div className="flex justify-center gap-2 mt-8">
                                        {Array.from({ length: pagination.totalPages }).map((_, i) => (
                                            <button
                                                key={i}
                                                onClick={() => {
                                                    searchParams.set('page', String(i + 1));
                                                    setSearchParams(searchParams);
                                                }}
                                                className={`w-10 h-10 rounded-lg font-medium transition-colors ${pagination.page === i + 1
                                                        ? 'bg-honey-500 text-white'
                                                        : 'bg-white text-earth-600 hover:bg-honey-100'
                                                    }`}
                                            >
                                                {i + 1}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-16">
                                <span className="text-6xl block mb-4">🔍</span>
                                <h3 className="text-xl font-semibold text-earth-700 mb-2">No products found</h3>
                                <p className="text-earth-500 mb-6">Try adjusting your filters or search terms</p>
                                <button onClick={clearFilters} className="btn-primary">
                                    Clear Filters
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
