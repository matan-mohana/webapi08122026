const mongoose = require('mongoose');


const productSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    quantity: Number
});

const productsModel = mongoose.model('product', productSchema, 'product');

module.exports = productsModel;

