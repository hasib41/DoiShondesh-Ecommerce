import { useState } from 'react';
import { Routes, Route, Navigate, Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingBag, FolderTree, Settings, Menu, X } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Categories from './pages/Categories';
import Login from './pages/Login';

const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/products', icon: Package, label: 'Products' },
    { path: '/orders', icon: ShoppingBag, label: 'Orders' },
    { path: '/categories', icon: FolderTree, label: 'Categories' },
];

function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const location = useLocation();

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose} />
            )}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-earth-900 transform transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between h-16 px-6 border-b border-earth-800">
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-2xl">🍯</span>
                        <span className="font-bold text-white text-lg">Admin</span>
                    </Link>
                    <button onClick={onClose} className="lg:hidden text-white">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <nav className="p-4 space-y-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path ||
                            (item.path !== '/' && location.pathname.startsWith(item.path));
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                    ? 'bg-honey-500 text-white'
                                    : 'text-earth-100 hover:bg-earth-800'
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-earth-800">
                    <a href="http://localhost:5173" target="_blank" rel="noreferrer"
                        className="flex items-center gap-3 px-4 py-3 text-earth-300 hover:text-white transition-colors">
                        <Settings className="w-5 h-5" />
                        View Store
                    </a>
                </div>
            </aside>
        </>
    );
}

function ProtectedRoute({ children }: { children: JSX.Element }) {
    const token = localStorage.getItem('admin_token');
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return children;
}

function AdminLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-earth-50">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            {/* Main Content */}
            <div className="lg:ml-64">
                {/* Header */}
                <header className="h-16 bg-white border-b border-earth-200 flex items-center px-4 lg:px-8">
                    <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 -ml-2">
                        <Menu className="w-6 h-6 text-earth-600" />
                    </button>
                    <div className="flex-1" />
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-earth-600">Admin User</span>
                        <div className="w-8 h-8 bg-honey-500 rounded-full flex items-center justify-center text-white font-semibold">
                            A
                        </div>
                        <button
                            onClick={handleLogout}
                            className="text-sm text-red-600 hover:text-red-800"
                        >
                            Logout
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-4 lg:p-8">
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="/categories" element={<Categories />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}

function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/*" element={
                <ProtectedRoute>
                    <AdminLayout />
                </ProtectedRoute>
            } />
        </Routes>
    );
}

export default App;
