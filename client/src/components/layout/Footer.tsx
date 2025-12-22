import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-earth-800 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="flex items-center space-x-2 mb-4">
                            <span className="text-3xl">🍯</span>
                            <span className="font-display text-2xl font-bold text-honey-400">
                                Doi-Shondesh
                            </span>
                        </Link>
                        <p className="text-earth-300 text-sm leading-relaxed">
                            Premium sweets, pure honey, and authentic ghee from Bangladesh.
                            Taste the tradition, experience the quality.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-earth-400 hover:text-honey-400 transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-earth-400 hover:text-honey-400 transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-earth-400 hover:text-honey-400 transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/products" className="text-earth-300 hover:text-honey-400 transition-colors">
                                    All Products
                                </Link>
                            </li>
                            <li>
                                <Link to="/categories" className="text-earth-300 hover:text-honey-400 transition-colors">
                                    Categories
                                </Link>
                            </li>
                            <li>
                                <Link to="/about" className="text-earth-300 hover:text-honey-400 transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/contact" className="text-earth-300 hover:text-honey-400 transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Customer Service</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/faq" className="text-earth-300 hover:text-honey-400 transition-colors">
                                    FAQ
                                </Link>
                            </li>
                            <li>
                                <Link to="/shipping" className="text-earth-300 hover:text-honey-400 transition-colors">
                                    Shipping Policy
                                </Link>
                            </li>
                            <li>
                                <Link to="/returns" className="text-earth-300 hover:text-honey-400 transition-colors">
                                    Return Policy
                                </Link>
                            </li>
                            <li>
                                <Link to="/privacy" className="text-earth-300 hover:text-honey-400 transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start space-x-3">
                                <MapPin className="w-5 h-5 text-honey-400 mt-0.5" />
                                <span className="text-earth-300 text-sm">
                                    123 Sweet Street, Dhaka, Bangladesh
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="w-5 h-5 text-honey-400" />
                                <span className="text-earth-300 text-sm">+880 1234-567890</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="w-5 h-5 text-honey-400" />
                                <span className="text-earth-300 text-sm">info@doishondesh.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-earth-700 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-earth-400 text-sm">
                        © {new Date().getFullYear()} Doi-Shondesh. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-4 mt-4 md:mt-0">
                        <img src="/visa.svg" alt="Visa" className="h-6 opacity-70" />
                        <img src="/mastercard.svg" alt="Mastercard" className="h-6 opacity-70" />
                        <img src="/bkash.svg" alt="bKash" className="h-6 opacity-70" />
                    </div>
                </div>
            </div>
        </footer>
    );
}
