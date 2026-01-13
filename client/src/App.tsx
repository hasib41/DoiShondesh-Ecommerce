import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CheckoutPage from './pages/CheckoutPage';
import AccountPage from './pages/AccountPage';

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/products/:slug" element={<ProductDetailPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/categories" element={<ProductsPage />} />
                    <Route path="/about" element={<AboutPlaceholder />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/account" element={<AccountPage />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

// Placeholder components
function AboutPlaceholder() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="font-display text-4xl font-bold text-earth-800 mb-6">About Doi-Shondesh</h1>
            <p className="text-earth-600 text-lg leading-relaxed">
                We are a family-owned business dedicated to bringing you the finest traditional Bengali sweets,
                pure organic honey, and authentic ghee. Our products are crafted with love, following recipes
                passed down through generations.
            </p>
        </div>
    );
}

function AuthPlaceholder() {
    return (
        <div className="max-w-md mx-auto px-4 py-16">
            <div className="bg-white rounded-2xl shadow-lg p-8">
                <h1 className="font-display text-2xl font-bold text-earth-800 mb-6 text-center">
                    Coming Soon
                </h1>
                <p className="text-earth-600 text-center">
                    Authentication will be available once Supabase is configured.
                </p>
            </div>
        </div>
    );
}

function CheckoutPlaceholder() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="font-display text-3xl font-bold text-earth-800 mb-6">Checkout</h1>
            <p className="text-earth-600">
                Checkout functionality will be available once Supabase is configured and authentication is set up.
            </p>
        </div>
    );
}

function AccountPlaceholder() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16 text-center">
            <h1 className="font-display text-3xl font-bold text-earth-800 mb-6">My Account</h1>
            <p className="text-earth-600">Please login to access your account.</p>
        </div>
    );
}

function NotFound() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
            <span className="text-8xl mb-6">😕</span>
            <h1 className="text-3xl font-bold text-earth-800 mb-2">Page Not Found</h1>
            <p className="text-earth-600">The page you're looking for doesn't exist.</p>
        </div>
    );
}

export default App;
