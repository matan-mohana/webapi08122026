const mongoose = require('mongoose');

const ordersSchema = new mongoose.Schema({
    userEmail: String,
    items: [{ product: String, price: Number, quantity: Number }],
    total: Number,
    status: String,
    date: String
});


const ordersModel = mongoose.model('order', ordersSchema, 'order');

module.exports = ordersModel;