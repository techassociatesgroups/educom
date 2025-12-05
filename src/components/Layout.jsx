import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { BookOpen, Menu, X, LogIn, UserPlus, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Layout = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/');
        } catch (error) {
            console.error("Failed to log out", error);
        }
    };

    const isAdmin = currentUser?.email === 'admin@gmail.com';

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link to="/" className="flex items-center space-x-2">
                                <BookOpen className="h-8 w-8 text-blue-600" />
                                <span className="text-xl font-bold text-gray-900">EduLib</span>
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center space-x-8">
                            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium">Home</Link>
                            <Link to="/about" className="text-gray-600 hover:text-blue-600 font-medium">About</Link>
                            <Link to="/courses" className="text-gray-600 hover:text-blue-600 font-medium">Courses</Link>
                            <Link to="/library" className="text-gray-600 hover:text-blue-600 font-medium">Library</Link>

                            {currentUser ? (
                                <div className="flex items-center space-x-4">
                                    {isAdmin && (
                                        <Link to="/admin/dashboard" className="flex items-center text-gray-600 hover:text-blue-600 font-medium">
                                            <LayoutDashboard className="h-5 w-5 mr-1" /> Dashboard
                                        </Link>
                                    )}
                                    <button onClick={handleLogout} className="flex items-center text-gray-600 hover:text-red-600 font-medium">
                                        <LogOut className="h-5 w-5 mr-1" /> Logout
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <Link to="/login" className="flex items-center text-gray-600 hover:text-blue-600 font-medium">
                                        <LogIn className="h-5 w-5 mr-1" /> Login
                                    </Link>
                                    <Link to="/signup" className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 font-medium transition-colors flex items-center">
                                        <UserPlus className="h-4 w-4 mr-1" /> Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="text-gray-600 hover:text-gray-900 focus:outline-none"
                            >
                                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden bg-white border-t">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Home</Link>
                            <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">About</Link>
                            <Link to="/courses" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Courses</Link>
                            <Link to="/library" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Library</Link>

                            {currentUser ? (
                                <>
                                    {isAdmin && (
                                        <Link to="/admin/dashboard" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Dashboard</Link>
                                    )}
                                    <button onClick={handleLogout} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">Logout</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Login</Link>
                                    <Link to="/signup" className="block px-3 py-2 rounded-md text-base font-medium text-blue-600 hover:bg-blue-50">Sign Up</Link>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </nav>

            {/* Main Content */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-4 md:mb-0">
                            <div className="flex items-center space-x-2">
                                <BookOpen className="h-6 w-6 text-blue-400" />
                                <span className="text-lg font-bold">EduLib</span>
                            </div>
                            <p className="text-gray-400 text-sm mt-2">Empowering students with knowledge.</p>
                        </div>
                        <div className="flex space-x-6 text-sm text-gray-400">
                            <Link to="/about" className="hover:text-white">About Us</Link>
                            <Link to="/contact" className="hover:text-white">Contact</Link>
                            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
                        </div>
                        <div className="mt-4 md:mt-0 text-sm text-gray-500">
                            &copy; {new Date().getFullYear()} EduLib. All rights reserved.
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
