import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, User, LogOut, Search } from 'lucide-react';
import { useCartStore, useAuthStore } from '../../store';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const { getItemCount } = useCartStore();
    const { user, profile, logout } = useAuthStore();
    const itemCount = getItemCount();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
            setSearchQuery('');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <span className="text-3xl">🍯</span>
                        <span className="font-display text-xl md:text-2xl font-bold text-honey-600">
                            Doi-Shondesh
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-earth-700 hover:text-honey-600 transition-colors font-medium">
                            Home
                        </Link>
                        <Link to="/products" className="text-earth-700 hover:text-honey-600 transition-colors font-medium">
                            Products
                        </Link>
                        <Link to="/categories" className="text-earth-700 hover:text-honey-600 transition-colors font-medium">
                            Categories
                        </Link>
                        <Link to="/about" className="text-earth-700 hover:text-honey-600 transition-colors font-medium">
                            About
                        </Link>
                    </div>

                    {/* Search Bar */}
                    <form onSubmit={handleSearch} className="hidden md:flex items-center">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-64 pl-10 pr-4 py-2 rounded-full border border-earth-200 
                         focus:outline-none focus:ring-2 focus:ring-honey-400 focus:border-transparent
                         bg-earth-50"
                            />
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-400" />
                        </div>
                    </form>

                    {/* Right Section */}
                    <div className="flex items-center space-x-4">
                        {/* Cart */}
                        <Link
                            to="/cart"
                            className="relative p-2 text-earth-700 hover:text-honey-600 transition-colors"
                        >
                            <ShoppingCart className="w-6 h-6" />
                            {itemCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-honey-500 text-white 
                               text-xs font-bold rounded-full flex items-center justify-center">
                                    {itemCount}
                                </span>
                            )}
                        </Link>

                        {/* User Menu */}
                        {user ? (
                            <div className="hidden md:flex items-center space-x-3">
                                <Link
                                    to="/account"
                                    className="flex items-center space-x-2 text-earth-700 hover:text-honey-600"
                                >
                                    <User className="w-5 h-5" />
                                    <span className="font-medium">{profile?.full_name || 'Account'}</span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 text-earth-500 hover:text-red-500 transition-colors"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="hidden md:inline-flex btn-primary text-sm"
                            >
                                Login
                            </Link>
                        )}

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden p-2 text-earth-700"
                        >
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden py-4 border-t border-earth-100 animate-fade-in">
                        <form onSubmit={handleSearch} className="mb-4">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-10 pr-4 py-2 rounded-full border border-earth-200 
                           focus:outline-none focus:ring-2 focus:ring-honey-400"
                                />
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-earth-400" />
                            </div>
                        </form>

                        <div className="space-y-3">
                            <Link to="/" className="block py-2 text-earth-700 font-medium" onClick={() => setIsOpen(false)}>
                                Home
                            </Link>
                            <Link to="/products" className="block py-2 text-earth-700 font-medium" onClick={() => setIsOpen(false)}>
                                Products
                            </Link>
                            <Link to="/categories" className="block py-2 text-earth-700 font-medium" onClick={() => setIsOpen(false)}>
                                Categories
                            </Link>
                            <Link to="/about" className="block py-2 text-earth-700 font-medium" onClick={() => setIsOpen(false)}>
                                About
                            </Link>

                            {user ? (
                                <>
                                    <Link to="/account" className="block py-2 text-earth-700 font-medium" onClick={() => setIsOpen(false)}>
                                        My Account
                                    </Link>
                                    <button
                                        onClick={() => { handleLogout(); setIsOpen(false); }}
                                        className="block py-2 text-red-500 font-medium"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link to="/login" className="block py-2 text-honey-600 font-semibold" onClick={() => setIsOpen(false)}>
                                    Login / Register
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
