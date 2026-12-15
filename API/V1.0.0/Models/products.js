const mongoose = require('mongoose');


const productSchema = new mongoose.Schema({
    pid: { type: Number, unique: true },
    name: String,
    category: String,
    price: Number,
    quantity: Number
});

const productsModel = mongoose.model('product', productSchema, 'product');

module.exports = productsModel;

