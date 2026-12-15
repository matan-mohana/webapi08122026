const express = require('express');
const app = express();
const morgan = require('morgan');
const mongoose = require('mongoose');
const usersRouter = require('./API/V1.0.0/Routes/users');
const productsRouter = require('./API/V1.0.0/Routes/products');
const categorysRouter = require('./API/V1.0.0/Routes/categorys');
const ordersRouter = require('./API/V1.0.0/Routes/orders');
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded());

const connectStr = `mongodb+srv://${process.env.MONGOUSER}:${process.env.MONGOPASS}@cluster0.pyiqbfj.mongodb.net/ecomm`;
mongoose.connect(connectStr)
    .then(() => console.log('MongoDB is UP'))
    .catch(err => console.log('MongoDB error:', err.message));

app.use((req,res,next) => {
    const arr = ["127.0.0.1", "::1", "::ffff:127.0.0.1", "0.0.0.0"];

        if (arr.includes(req.ip)) 
            return next();

    return res.status(403).json({msg: "Not Authorized"});
});


app.get('/',(req,res)=>{
    return res.status(200).json({msg: "Main Page"})});


app.use('/products', productsRouter);
app.use('/users', usersRouter);
app.use('/categorys', categorysRouter);
app.use('/orders', ordersRouter);
app.use((req, res) => {
    return res.status(404).json({msg: "Error 404"})});


module.exports = app;