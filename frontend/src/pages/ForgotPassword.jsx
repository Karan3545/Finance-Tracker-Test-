import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Wallet } from 'lucide-react';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/forgot-password', { email });
            setMessage(data.message || 'OTP sent to email. Check your inbox.');
        } catch (err) {
            setError(err.response?.data?.message || 'Error sending OTP');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <div className="flex justify-center mb-6">
                <Wallet className="h-12 w-12 text-blue-600" />
            </div>

            <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Reset your password</h2>
            <p className="text-sm text-gray-600 mb-6 text-center">
                Enter your email address and we'll send you an OTP to reset your password.
            </p>

            {error && <div className="bg-red-50 text-red-500 p-3 rounded mb-4 text-sm">{error}</div>}
            {message && (
                <div className="bg-green-50 text-green-600 p-3 rounded mb-4 text-sm text-center flex flex-col items-center gap-2">
                    <span>{message}</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input
                        type="email"
                        required
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
                >
                    {loading ? 'Sending...' : 'Send OTP'}
                </button>
            </form>

            <div className="mt-6 text-center text-sm flex flex-col gap-2">
                <Link to="/reset-password" className="font-medium text-blue-600 hover:text-blue-500">
                    Already have an OTP? Reset Password here
                </Link>
                <Link to="/signin" className="font-medium text-gray-500 hover:text-gray-700">
                    Back to Sign In
                </Link>
            </div>
        </div>
    );
};

export default ForgotPassword;
