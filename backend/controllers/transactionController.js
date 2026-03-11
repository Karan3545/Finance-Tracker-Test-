const Transaction = require('../models/Transaction');

// @desc    Get all active user transactions with filtering, sorting, pagination
// @route   GET /api/transactions
// @access  Private
exports.getTransactions = async (req, res) => {
    try {
        const { type, startDate, endDate, minAmount, maxAmount, sortBy, order, page, limit } = req.query;

        // Build Query
        let query = { user: req.user._id };

        if (type) query.type = type;

        if (startDate || endDate) {
            query.date = {};
            if (startDate) query.date.$gte = new Date(startDate);
            if (endDate) query.date.$lte = new Date(endDate);
        }

        if (minAmount || maxAmount) {
            query.amount = {};
            if (minAmount) query.amount.$gte = Number(minAmount);
            if (maxAmount) query.amount.$lte = Number(maxAmount);
        }

        // Sorting
        let sortObj = {};
        const sortField = sortBy || 'date';
        const sortOrder = order === 'asc' ? 1 : -1;
        sortObj[sortField] = sortOrder;

        // Pagination
        const pageNum = parseInt(page, 10) || 1;
        const limitNum = parseInt(limit, 10) || 10;
        const skip = (pageNum - 1) * limitNum;

        const transactions = await Transaction.find(query)
            .sort(sortObj)
            .skip(skip)
            .limit(limitNum);

        const total = await Transaction.countDocuments(query);

        res.json({
            count: transactions.length,
            total,
            totalPages: Math.ceil(total / limitNum),
            currentPage: pageNum,
            data: transactions
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a transaction
// @route   POST /api/transactions
// @access  Private
exports.createTransaction = async (req, res) => {
    try {
        const { type, description, amount, date } = req.body;

        if (!type || !description || !amount) {
            return res.status(400).json({ message: 'Please provide type, description, and amount' });
        }

        const transaction = await Transaction.create({
            user: req.user._id,
            type,
            description,
            amount,
            date: date || new Date()
        });

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
exports.deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findById(req.params.id);

        if (!transaction) {
            return res.status(404).json({ message: 'Transaction not found' });
        }

        // Check if user owns the transaction
        if (transaction.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'User not authorized to delete this transaction' });
        }

        await transaction.deleteOne();

        res.json({ message: 'Transaction removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
