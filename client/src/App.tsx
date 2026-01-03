import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import AccountPage from './pages/AccountPage';
import CheckoutPage from './pages/CheckoutPage';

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
