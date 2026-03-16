import { Outlet, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import { Menu, X, User, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';

const MainLayout = () => {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <div className="flex flex-col min-h-screen dark:bg-gray-900 transition-colors duration-200">
            <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-50 transition-colors duration-200">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex">
                            <Link to="/" className="flex-shrink-0 flex items-center">
                                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">Hormuud Hotel</span>
                            </Link>
                        </div>

                        <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-8">
                            <Link to="/" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">Home</Link>
                            <Link to="/rooms" className="text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium">Rooms</Link>

                            <button onClick={() => setIsDark(!isDark)} className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                                {isDark ? <Sun size={20} /> : <Moon size={20} />}
                            </button>

                            {isAuthenticated ? (
                                <div className="flex items-center space-x-4">
                                    <span className="text-sm text-gray-700 dark:text-gray-300">Hi, {user?.username}</span>
                                    {user?.role !== 'guest' && (
                                        <Link to={user.role === 'admin' ? '/admin' : '/reception'} className="text-blue-600 dark:text-blue-400 hover:text-blue-800 text-sm font-medium">
                                            Dashboard
                                        </Link>
                                    )}
                                    <button onClick={() => dispatch(logout())} className="text-red-600 dark:text-red-400 hover:text-red-800 text-sm font-medium">Logout</button>
                                </div>
                            ) : (
                                <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                                    Login
                                </Link>
                            )}
                        </div>

                        <div className="flex items-center sm:hidden space-x-4">
                            <button onClick={() => setIsDark(!isDark)} className="text-gray-500 dark:text-gray-400">
                                {isDark ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700 dark:text-gray-200 hover:text-gray-900">
                                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        </div>
                    </div>
                </nav>

                {/* Mobile menu */}
                {isMenuOpen && (
                    <div className="sm:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            <Link to="/" className="block text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-2 rounded-md text-base font-medium">Home</Link>
                            <Link to="/rooms" className="block text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 px-3 py-2 rounded-md text-base font-medium">Rooms</Link>
                            {isAuthenticated ? (
                                <>
                                    <Link to={user.role === 'admin' ? '/admin' : '/reception'} className="block text-blue-600 dark:text-blue-400 hover:bg-blue-50 px-3 py-2 rounded-md text-base font-medium">Dashboard</Link>
                                    <button onClick={() => dispatch(logout())} className="block w-full text-left text-red-600 dark:text-red-400 hover:bg-red-50 px-3 py-2 rounded-md text-base font-medium">Logout</button>
                                </>
                            ) : (
                                <Link to="/login" className="block text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-md text-base font-medium">Login</Link>
                            )}
                        </div>
                    </div>
                )}
            </header>

            <main className="flex-grow">
                <Outlet />
            </main>

            <footer className="bg-gray-800 text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-4 md:mb-0">
                            <span className="text-xl font-bold">Hormuud Hotel</span>
                            <p className="text-gray-400 text-sm mt-2">© 2024 Hormuud Hotel. All rights reserved.</p>
                        </div>
                        <div className="flex space-x-6">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors">Terms of Service</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;
