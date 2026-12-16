const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    uid: { type: Number, required: true, unique: true },
    name: { type: String, required: true, trim: true},
    email: { type: String, required: true, unique: true, lowercase: true, trim: true},
    age: { type: Number, required: true, min: 0 },
    city: { type: String, required: true },
    role: { type: String, enum: ['user', 'manager', 'admin'], default: 'user' }
});

const usersModel = mongoose.model('user', userSchema, 'user');

module.exports = usersModel;

