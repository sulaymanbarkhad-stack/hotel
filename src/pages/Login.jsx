import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { login } from '../features/auth/authSlice';
import { motion } from 'framer-motion';

const Login = () => {
    const [role, setRole] = useState('guest');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || '/';

    const handleLogin = (e) => {
        e.preventDefault();
        // Mock user based on role selection
        const mockUser = {
            id: Date.now(),
            username: `${role}_user`,
            role: role
        };

        dispatch(login(mockUser));

        // Redirect based on role
        if (role === 'admin') navigate('/admin');
        else if (role === 'receptionist') navigate('/reception');
        else navigate(from);
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden"
            >
                <div className="bg-blue-600 px-8 py-6">
                    <h2 className="text-3xl font-bold text-white text-center">Welcome Back</h2>
                    <p className="text-blue-100 text-center mt-2">Sign in to your account</p>
                </div>

                <form onSubmit={handleLogin} className="p-8 space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Select Role</label>
                        <div className="grid grid-cols-3 gap-3">
                            {['guest', 'receptionist', 'admin'].map((r) => (
                                <button
                                    key={r}
                                    type="button"
                                    onClick={() => setRole(r)}
                                    className={`py-2 px-3 rounded-lg text-sm font-medium capitalize transition-colors ${role === r
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                    >
                        Login as {role.charAt(0).toUpperCase() + role.slice(1)}
                    </button>

                    <p className="text-xs text-center text-gray-500 mt-4">
                        Note: This is a mock login. Select a role and click Login.
                    </p>
                </form>
            </motion.div>
        </div>
    );
};

export default Login;
