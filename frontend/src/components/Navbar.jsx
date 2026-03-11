import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { Wallet, User, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/signin');
    };

    return (
        <nav className="bg-white shadow">
            <div className="container mx-auto px-4">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                            <Wallet className="h-8 w-8 text-blue-600" />
                            <span className="font-bold text-xl text-gray-900">Finance Tracker</span>
                        </Link>
                    </div>
                    {user && (
                        <div className="flex items-center gap-4">
                            <span className="text-gray-700 hidden md:block">Welcome, {user.username}</span>
                            <Link to="/profile" className="text-gray-500 hover:text-gray-900 p-2 rounded-md transition-colors">
                                <User className="h-5 w-5" />
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="text-red-500 hover:text-red-700 p-2 rounded-md transition-colors"
                            >
                                <LogOut className="h-5 w-5" />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
