const mongoose = require('mongoose');


const productSchema = new mongoose.Schema({
    pid: { type: Number, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, default: 0, min: 0 }
});

const productsModel = mongoose.model('product', productSchema, 'product');

module.exports = productsModel;

