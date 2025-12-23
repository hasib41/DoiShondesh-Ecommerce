import { useEffect, useState, useCallback } from 'react';
import { Search, Plus, Edit, Trash2, Eye, Package, X, Save, Star, Upload } from 'lucide-react';
import { productsApi, categoriesApi, uploadApi } from '../services/api';
import toast from 'react-hot-toast';

interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    sale_price: number | null;
    stock: number;
    unit: string;
    weight: string;
    is_active: boolean;
    is_featured: boolean;
    images: string[];
    category_id: string;
    categories?: { name: string };
}

interface Category {
    id: string;
    name: string;
    slug: string;
}

// Modal Component
function Modal({ isOpen, onClose, title, size = 'md', children }: {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    children: React.ReactNode;
}) {
    if (!isOpen) return null;

    const sizeClasses = {
        sm: 'max-w-md',
        md: 'max-w-lg',
        lg: 'max-w-2xl',
        xl: 'max-w-4xl'
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="flex min-h-full items-center justify-center p-4">
                <div className={`relative bg-white rounded-2xl shadow-2xl w-full ${sizeClasses[size]} max-h-[90vh] overflow-hidden`}>
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-earth-100">
                        <h2 className="text-xl font-semibold text-earth-800">{title}</h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-earth-100 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5 text-earth-500" />
                        </button>
                    </div>
                    {/* Content */}
                    <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}

// View Product Modal Content
function ViewProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
    return (
        <div className="p-6 space-y-6">
            {/* Image */}
            <div className="aspect-video bg-earth-100 rounded-xl overflow-hidden">
                {product.images?.[0] ? (
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-16 h-16 text-earth-300" />
                    </div>
                )}
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-sm text-earth-500">Name</label>
                    <p className="font-medium text-earth-800">{product.name}</p>
                </div>
                <div>
                    <label className="text-sm text-earth-500">Slug</label>
                    <p className="font-medium text-earth-800">{product.slug}</p>
                </div>
                <div>
                    <label className="text-sm text-earth-500">Category</label>
                    <p className="font-medium text-earth-800">{product.categories?.name || '-'}</p>
                </div>
                <div>
                    <label className="text-sm text-earth-500">Price</label>
                    <p className="font-medium text-earth-800">
                        ৳{product.sale_price || product.price}
                        {product.sale_price && (
                            <span className="text-sm text-earth-400 line-through ml-2">৳{product.price}</span>
                        )}
                    </p>
                </div>
                <div>
                    <label className="text-sm text-earth-500">Stock</label>
                    <p className="font-medium text-earth-800">{product.stock} {product.unit}</p>
                </div>
                <div>
                    <label className="text-sm text-earth-500">Weight</label>
                    <p className="font-medium text-earth-800">{product.weight || '-'}</p>
                </div>
                <div>
                    <label className="text-sm text-earth-500">Status</label>
                    <span className={`inline-block px-2 py-1 rounded text-sm ${product.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {product.is_active ? 'Active' : 'Inactive'}
                    </span>
                </div>
                <div>
                    <label className="text-sm text-earth-500">Featured</label>
                    <span className={`inline-block px-2 py-1 rounded text-sm ${product.is_featured ? 'bg-honey-100 text-honey-700' : 'bg-earth-100 text-earth-600'}`}>
                        {product.is_featured ? '⭐ Featured' : 'Not Featured'}
                    </span>
                </div>
            </div>

            {/* Description */}
            <div>
                <label className="text-sm text-earth-500">Description</label>
                <p className="text-earth-700 mt-1">{product.description || 'No description available.'}</p>
            </div>

            {/* Actions */}
            <div className="flex justify-end pt-4 border-t border-earth-100">
                <button onClick={onClose} className="btn-secondary">Close</button>
            </div>
        </div>
    );
}

// Edit/Add Product Form Modal
function ProductFormModal({
    product,
    categories,
    onClose,
    onSave
}: {
    product: Product | null;
    categories: Category[];
    onClose: () => void;
    onSave: () => void;
}) {
    const [formData, setFormData] = useState({
        name: product?.name || '',
        description: product?.description || '',
        price: product?.price || 0,
        sale_price: product?.sale_price || '',
        stock: product?.stock || 0,
        unit: product?.unit || 'piece',
        weight: product?.weight || '',
        category_id: product?.category_id || '',
        is_active: product?.is_active ?? true,
        is_featured: product?.is_featured ?? false,
        images: product?.images || []
    });
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(formData.images[0] || null);

    // Handle file upload
    const handleFileUpload = useCallback(async (file: File) => {
        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            toast.error('Invalid file type. Please upload JPEG, PNG, GIF, or WebP images.');
            return;
        }

        // Validate file size (5MB max)
        if (file.size > 5 * 1024 * 1024) {
            toast.error('File size too large. Maximum 5MB allowed.');
            return;
        }

        try {
            setUploading(true);

            // Show local preview immediately
            const localPreview = URL.createObjectURL(file);
            setPreviewUrl(localPreview);

            // Upload to server
            const result = await uploadApi.uploadImage(file, 'products');

            // Update form with the uploaded URL
            setFormData(prev => ({ ...prev, images: [result.url] }));
            setPreviewUrl(result.url);

            toast.success('Image uploaded successfully!');
        } catch (error) {
            console.error('Upload failed:', error);
            toast.error('Failed to upload image. Please try again.');
            setPreviewUrl(formData.images[0] || null);
        } finally {
            setUploading(false);
        }
    }, [formData.images]);

    // Handle drag events
    const handleDrag = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    }, []);

    // Handle drop
    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileUpload(e.dataTransfer.files[0]);
        }
    }, [handleFileUpload]);

    // Handle file input change
    const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFileUpload(e.target.files[0]);
        }
    }, [handleFileUpload]);

    // Remove image
    const handleRemoveImage = useCallback(() => {
        setFormData(prev => ({ ...prev, images: [] }));
        setPreviewUrl(null);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.price) {
            toast.error('Name and price are required');
            return;
        }

        try {
            setSaving(true);
            const data = {
                ...formData,
                sale_price: formData.sale_price || null,
                price: Number(formData.price),
                stock: Number(formData.stock)
            };

            if (product) {
                await productsApi.update(product.id, data as any);
                toast.success('Product updated successfully');
            } else {
                await productsApi.create(data as any);
                toast.success('Product created successfully');
            }
            onSave();
            onClose();
        } catch (error) {
            toast.error('Failed to save product');
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Image Upload Section */}
            <div className="md:col-span-2">
                <label className="block text-sm font-medium text-earth-700 mb-2">
                    Product Image
                </label>

                {previewUrl ? (
                    // Image Preview
                    <div className="relative group">
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-earth-100 border-2 border-earth-200">
                            <img
                                src={previewUrl}
                                alt="Product preview"
                                className="w-full h-full object-cover"
                            />
                            {uploading && (
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                    <div className="flex flex-col items-center text-white">
                                        <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin mb-2" />
                                        <span className="text-sm">Uploading...</span>
                                    </div>
                                </div>
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                            title="Remove image"
                        >
                            <X className="w-4 h-4" />
                        </button>
                        <div className="mt-2 text-sm text-earth-500 text-center">
                            Click the X to remove and upload a new image
                        </div>
                    </div>
                ) : (
                    // Upload Area
                    <div
                        className={`relative border-2 border-dashed rounded-xl transition-colors ${dragActive
                            ? 'border-honey-500 bg-honey-50'
                            : 'border-earth-300 hover:border-honey-400 hover:bg-earth-50'
                            }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                    >
                        <input
                            type="file"
                            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            disabled={uploading}
                        />
                        <div className="flex flex-col items-center justify-center py-8 px-4">
                            {uploading ? (
                                <>
                                    <div className="w-10 h-10 border-2 border-honey-500 border-t-transparent rounded-full animate-spin mb-3" />
                                    <p className="text-sm text-earth-600">Uploading image...</p>
                                </>
                            ) : (
                                <>
                                    <div className="w-14 h-14 bg-honey-100 rounded-full flex items-center justify-center mb-3">
                                        <Upload className="w-7 h-7 text-honey-600" />
                                    </div>
                                    <p className="text-sm font-medium text-earth-700 mb-1">
                                        {dragActive ? 'Drop your image here' : 'Drag & drop or click to upload'}
                                    </p>
                                    <p className="text-xs text-earth-500">
                                        JPEG, PNG, GIF or WebP (max 5MB)
                                    </p>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-earth-700 mb-1">
                        Product Name <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 focus:border-transparent"
                        placeholder="Enter product name"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1">Category</label>
                    <select
                        value={formData.category_id}
                        onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500"
                    >
                        <option value="">Select Category</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1">
                        Price (৳) <span className="text-red-500">*</span>
                    </label>
                    <input
                        type="number"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500"
                        min="0"
                        step="0.01"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1">Sale Price (৳)</label>
                    <input
                        type="number"
                        value={formData.sale_price}
                        onChange={(e) => setFormData({ ...formData, sale_price: e.target.value ? Number(e.target.value) : '' })}
                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500"
                        min="0"
                        step="0.01"
                        placeholder="Leave empty if no sale"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1">Stock</label>
                    <input
                        type="number"
                        value={formData.stock}
                        onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500"
                        min="0"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1">Unit</label>
                    <select
                        value={formData.unit}
                        onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500"
                    >
                        <option value="piece">Piece</option>
                        <option value="kg">Kilogram (kg)</option>
                        <option value="g">Gram (g)</option>
                        <option value="jar">Jar</option>
                        <option value="pack">Pack</option>
                        <option value="box">Box</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-earth-700 mb-1">Weight</label>
                    <input
                        type="text"
                        value={formData.weight}
                        onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500"
                        placeholder="e.g., 500g, 1kg"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-earth-700 mb-1">Description</label>
                    <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full px-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 resize-none"
                        rows={3}
                        placeholder="Describe your product..."
                    />
                </div>
            </div>

            {/* Toggles */}
            <div className="flex gap-6 pt-4 border-t border-earth-100">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={formData.is_active}
                        onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                        className="w-4 h-4 text-honey-500 border-earth-300 rounded focus:ring-honey-500"
                    />
                    <span className="text-sm text-earth-700">Active (visible to customers)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                    <input
                        type="checkbox"
                        checked={formData.is_featured}
                        onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                        className="w-4 h-4 text-honey-500 border-earth-300 rounded focus:ring-honey-500"
                    />
                    <Star className="w-4 h-4 text-honey-500" />
                    <span className="text-sm text-earth-700">Featured Product</span>
                </label>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-earth-100">
                <button type="button" onClick={onClose} className="btn-secondary" disabled={saving || uploading}>
                    Cancel
                </button>
                <button type="submit" className="btn-primary flex items-center gap-2" disabled={saving || uploading}>
                    <Save className="w-4 h-4" />
                    {saving ? 'Saving...' : (product ? 'Update Product' : 'Create Product')}
                </button>
            </div>
        </form>
    );
}


export default function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    // Modal states
    const [viewProduct, setViewProduct] = useState<Product | null>(null);
    const [editProduct, setEditProduct] = useState<Product | null>(null);
    const [showAddModal, setShowAddModal] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [productsRes, categoriesRes] = await Promise.all([
                productsApi.getAll(),
                categoriesApi.getAll()
            ]);
            setProducts(productsRes.products || productsRes || []);
            setCategories(categoriesRes.categories || categoriesRes || []);
        } catch (error) {
            console.error('Failed to fetch products:', error);
            toast.error('Failed to load products');
            setProducts([]);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;
        try {
            await productsApi.delete(id);
            toast.success('Product deleted');
            fetchData();
        } catch (error) {
            toast.error('Failed to delete product');
        }
    };

    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.slug.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-earth-800">Products</h1>
                    <p className="text-earth-500">Manage your product catalog ({products.length} items)</p>
                </div>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus className="w-5 h-5" />
                    Add Product
                </button>
            </div>

            {/* Search */}
            <div className="bg-white rounded-xl p-4 shadow-sm">
                <div className="relative max-w-md">
                    <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-earth-400" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-earth-200 rounded-lg focus:ring-2 focus:ring-honey-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-earth-50">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Product</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Category</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Price</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Stock</th>
                                <th className="text-left px-6 py-4 text-sm font-semibold text-earth-700">Status</th>
                                <th className="text-right px-6 py-4 text-sm font-semibold text-earth-700">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-earth-100">
                            {loading ? (
                                Array.from({ length: 5 }).map((_, i) => (
                                    <tr key={i}>
                                        <td colSpan={6} className="px-6 py-4">
                                            <div className="h-12 bg-earth-100 rounded animate-pulse" />
                                        </td>
                                    </tr>
                                ))
                            ) : filteredProducts.length > 0 ? (
                                filteredProducts.map((product) => (
                                    <tr key={product.id} className="hover:bg-earth-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-12 h-12 bg-earth-100 rounded-lg overflow-hidden flex-shrink-0">
                                                    {product.images?.[0] ? (
                                                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center text-earth-400">
                                                            <Package className="w-6 h-6" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-earth-800">
                                                        {product.name}
                                                        {product.is_featured && <Star className="w-4 h-4 text-honey-500 inline ml-1" />}
                                                    </p>
                                                    <p className="text-sm text-earth-500">{product.slug}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-earth-600">
                                            {product.categories?.name || '-'}
                                        </td>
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
                                            <span className={`px-2 py-1 rounded text-sm ${product.stock > 10 ? 'bg-green-100 text-green-700' :
                                                product.stock > 0 ? 'bg-yellow-100 text-yellow-700' :
                                                    'bg-red-100 text-red-700'
                                                }`}>
                                                {product.stock} in stock
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-sm ${product.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {product.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => setViewProduct(product)}
                                                    className="p-2 hover:bg-earth-100 rounded-lg text-earth-500 hover:text-earth-700"
                                                    title="View Details"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => setEditProduct(product)}
                                                    className="p-2 hover:bg-blue-100 rounded-lg text-earth-500 hover:text-blue-600"
                                                    title="Edit Product"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product.id)}
                                                    className="p-2 hover:bg-red-100 rounded-lg text-earth-500 hover:text-red-600"
                                                    title="Delete Product"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-earth-400">
                                        <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                        <p className="font-medium">No products found</p>
                                        <p className="text-sm">Add products via seed.sql or create new ones.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* View Product Modal */}
            <Modal
                isOpen={!!viewProduct}
                onClose={() => setViewProduct(null)}
                title="Product Details"
                size="lg"
            >
                {viewProduct && <ViewProductModal product={viewProduct} onClose={() => setViewProduct(null)} />}
            </Modal>

            {/* Edit Product Modal */}
            <Modal
                isOpen={!!editProduct}
                onClose={() => setEditProduct(null)}
                title="Edit Product"
                size="xl"
            >
                {editProduct && (
                    <ProductFormModal
                        product={editProduct}
                        categories={categories}
                        onClose={() => setEditProduct(null)}
                        onSave={fetchData}
                    />
                )}
            </Modal>

            {/* Add Product Modal */}
            <Modal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                title="Add New Product"
                size="xl"
            >
                <ProductFormModal
                    product={null}
                    categories={categories}
                    onClose={() => setShowAddModal(false)}
                    onSave={fetchData}
                />
            </Modal>
        </div>
    );
}
