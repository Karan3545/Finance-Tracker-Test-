import React from 'react';
import { ArrowUpRight, ArrowDownRight, Trash2 } from 'lucide-react';
import axios from 'axios';

const TransactionList = ({ transactions, pagination, filters, setFilters, fetchTransactions }) => {
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this transaction?')) return;
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`http://localhost:5000/api/transactions/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchTransactions();
        } catch (err) {
            alert('Error deleting transaction');
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-gray-800">Recent Transactions</h3>

                {/* Sort Controls */}
                <div className="flex gap-2 text-sm">
                    <select
                        className="border rounded px-2 py-1 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        value={filters.sortBy}
                        onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                    >
                        <option value="date">Sort by Date</option>
                        <option value="amount">Sort by Amount</option>
                        <option value="type">Sort by Type</option>
                    </select>
                    <select
                        className="border rounded px-2 py-1 bg-gray-50 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        value={filters.order}
                        onChange={(e) => setFilters({ ...filters, order: e.target.value })}
                    >
                        <option value="desc">Desc</option>
                        <option value="asc">Asc</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto flex-grow">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b text-sm text-gray-500 uppercase">
                            <th className="pb-3 px-2 font-medium">Type</th>
                            <th className="pb-3 px-2 font-medium">Description</th>
                            <th className="pb-3 px-2 font-medium">Date</th>
                            <th className="pb-3 px-2 font-medium text-right">Amount</th>
                            <th className="pb-3 px-2 font-medium text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {transactions.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center py-8 text-gray-500">
                                    No transactions found
                                </td>
                            </tr>
                        ) : (
                            transactions.map((t) => (
                                <tr key={t._id} className="border-b hover:bg-gray-50 transition-colors">
                                    <td className="py-3 px-2">
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${t.type === 'Income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {t.type === 'Income' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                            {t.type}
                                        </span>
                                    </td>
                                    <td className="py-3 px-2 font-medium text-gray-800">{t.description}</td>
                                    <td className="py-3 px-2 text-gray-500">{new Date(t.date).toLocaleDateString()}</td>
                                    <td className={`py-3 px-2 text-right font-semibold ${t.type === 'Income' ? 'text-green-600' : 'text-red-600'}`}>
                                        {t.type === 'Income' ? '+' : '-'}${parseFloat(t.amount).toFixed(2)}
                                    </td>
                                    <td className="py-3 px-2 text-center">
                                        <button
                                            onClick={() => handleDelete(t._id)}
                                            className="text-gray-400 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4 inline-block" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination Controls */}
            {pagination && pagination.totalPages > 1 && (
                <div className="flex justify-between items-center mt-6 pt-4 border-t">
                    <span className="text-sm text-gray-500">
                        Page {pagination.currentPage} of {pagination.totalPages}
                    </span>
                    <div className="flex gap-2">
                        <button
                            disabled={pagination.currentPage === 1}
                            onClick={() => setFilters({ ...filters, page: pagination.currentPage - 1 })}
                            className="px-3 py-1 border rounded text-sm disabled:opacity-50 hover:bg-gray-50"
                        >
                            Previous
                        </button>
                        <button
                            disabled={pagination.currentPage === pagination.totalPages}
                            onClick={() => setFilters({ ...filters, page: pagination.currentPage + 1 })}
                            className="px-3 py-1 border rounded text-sm disabled:opacity-50 hover:bg-gray-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TransactionList;
