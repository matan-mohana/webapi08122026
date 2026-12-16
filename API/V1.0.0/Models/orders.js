const mongoose = require('mongoose');

const ordersSchema = new mongoose.Schema({
    oid: { type: Number, required: true, unique: true },
    userEmail: { type: String, required: true, lowercase: true, trim: true },
    items: { type: [{ product: String, price: Number, quantity: Number }], required: true },
    total: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
    date: { type: String, default: () => new Date().toISOString().slice(0, 10) }
});


const ordersModel = mongoose.model('order', ordersSchema, 'order');

module.exports = ordersModel;