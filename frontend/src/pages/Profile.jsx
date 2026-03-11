import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { User, KeyRound, Mail, Calendar } from 'lucide-react';

const Profile = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleChangePasswordRequest = async () => {
        setLoading(true);
        setMessage('');
        setError('');
        try {
            // Trigger the same forgot password OTP email
            const { data } = await axios.post('http://localhost:5000/api/auth/forgot-password', { email: user.email });
            setMessage(data.message || 'OTP sent for changing password. Check your email.');
            // Redirect to reset password page after 2 seconds
            setTimeout(() => {
                navigate('/reset-password');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Error initiating password change');
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
            </header>

            {error && <div className="bg-red-50 text-red-500 p-4 rounded-xl border border-red-100">{error}</div>}
            {message && <div className="bg-green-50 text-green-600 p-4 rounded-xl border border-green-100">{message}</div>}

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-8">
                    <div className="flex items-center gap-6 mb-8">
                        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                            <User className="h-12 w-12" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">{user.username}</h2>
                            <p className="text-gray-500 flex items-center gap-2 mt-1">
                                <Mail className="w-4 h-4" /> {user.email}
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-gray-100">
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-medium text-gray-500 mb-1">Account details</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <User className="w-5 h-5 text-gray-400" />
                                            <span>Username</span>
                                        </div>
                                        <span className="font-medium">{user.username}</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <Mail className="w-5 h-5 text-gray-400" />
                                            <span>Email Address</span>
                                        </div>
                                        <span className="font-medium">{user.email}</span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <Calendar className="w-5 h-5 text-gray-400" />
                                            <span>Member Since</span>
                                        </div>
                                        <span className="font-medium">
                                            {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <KeyRound className="w-5 h-5 text-gray-400" />
                                            <span>Password</span>
                                        </div>
                                        <span className="font-medium text-lg tracking-widest mt-1">**********</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-sm font-medium text-gray-500 mb-3">Security & Actions</h3>
                                <div className="space-y-3">
                                    <button
                                        onClick={handleChangePasswordRequest}
                                        disabled={loading}
                                        className="w-full text-left p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-colors flex items-center justify-between group"
                                    >
                                        <div className="flex items-center gap-3 text-gray-800">
                                            <KeyRound className="w-5 h-5 text-blue-500" />
                                            <span className="font-medium">Change Password via OTP</span>
                                        </div>
                                        {loading ? <span className="text-sm text-gray-400 animate-pulse">Sending OTP...</span> : <span className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">→</span>}
                                    </button>

                                    <button
                                        onClick={logout}
                                        className="w-full text-left p-4 rounded-lg border border-red-100 bg-red-50 hover:bg-red-100 transition-colors flex items-center gap-3 text-red-600 font-medium mt-auto"
                                    >
                                        Logout of all devices
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
