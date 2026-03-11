import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';

const Home = () => {
    const [transactions, setTransactions] = useState([]);
    const [pagination, setPagination] = useState(null);
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState({
        type: '',
        startDate: '',
        endDate: '',
        minAmount: '',
        maxAmount: '',
        sortBy: 'date',
        order: 'desc',
        page: 1,
        limit: 10
    });

    const fetchTransactions = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            // Build query params
            const params = new URLSearchParams();
            Object.keys(filters).forEach(key => {
                if (filters[key]) params.append(key, filters[key]);
            });

            const { data } = await axios.get(`http://localhost:5000/api/transactions?${params.toString()}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            setTransactions(data.data);
            setPagination({
                total: data.total,
                totalPages: data.totalPages,
                currentPage: data.currentPage
            });
        } catch (error) {
            console.error('Error fetching transactions', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTransactions();
        // eslint-disable-next-line
    }, [filters.page, filters.sortBy, filters.order, filters.type, filters.startDate, filters.endDate]);

    // Used for button apply filters 
    const handleApplyFilters = () => {
        // Reset to page 1 when applying amount filters manually to avoid empty state issues
        if (filters.page !== 1) {
            setFilters({ ...filters, page: 1 });
        } else {
            fetchTransactions();
        }
    };

    const handleClearFilters = () => {
        setFilters({
            type: '',
            startDate: '',
            endDate: '',
            minAmount: '',
            maxAmount: '',
            sortBy: 'date',
            order: 'desc',
            page: 1,
            limit: 10
        });
    };

    return (
        <div className="space-y-6">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500">Manage your earnings and expenses easily.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column: Form & Filters */}
                <div className="space-y-6">
                    <TransactionForm fetchTransactions={fetchTransactions} />

                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Filters</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Type</label>
                                <select
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border bg-white"
                                    value={filters.type}
                                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                                >
                                    <option value="">All Transactions</option>
                                    <option value="Income">Income</option>
                                    <option value="Expense">Expense</option>
                                </select>
                            </div>

                            <div className="flex gap-2">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700">Start Date</label>
                                    <input
                                        type="date"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                                        value={filters.startDate}
                                        onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700">End Date</label>
                                    <input
                                        type="date"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                                        value={filters.endDate}
                                        onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700">Min Amount</label>
                                    <input
                                        type="number"
                                        placeholder="0"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                                        value={filters.minAmount}
                                        onChange={(e) => setFilters({ ...filters, minAmount: e.target.value })}
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-gray-700">Max Amount</label>
                                    <input
                                        type="number"
                                        placeholder="10000"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                                        value={filters.maxAmount}
                                        onChange={(e) => setFilters({ ...filters, maxAmount: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    onClick={handleApplyFilters}
                                    className="flex-1 bg-blue-50 text-blue-600 hover:bg-blue-100 py-2 border border-transparent rounded-md text-sm font-medium transition-colors"
                                >
                                    Apply
                                </button>
                                <button
                                    onClick={handleClearFilters}
                                    className="flex-1 bg-gray-50 text-gray-600 hover:bg-gray-100 py-2 border border-transparent rounded-md text-sm font-medium transition-colors"
                                >
                                    Clear
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Transaction List */}
                <div className="lg:col-span-2">
                    {loading && transactions.length === 0 ? (
                        <div className="flex justify-center items-center h-48 bg-white rounded-xl shadow-sm border border-gray-100">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                    ) : (
                        <TransactionList
                            transactions={transactions}
                            pagination={pagination}
                            filters={filters}
                            setFilters={setFilters}
                            fetchTransactions={fetchTransactions}
                        />
                    )}
                </div>

            </div>
        </div>
    );
};

export default Home;
