const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    city: String,
    role: String
});

const usersModel = mongoose.model('user', userSchema, 'user');

module.exports = usersModel;

