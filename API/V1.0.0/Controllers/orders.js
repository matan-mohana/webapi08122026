const orders = require('../Models/orders');

module.exports={
    getAll: async (req,res) => {
        const data = await orders.find();
        return res.status(200).json(data);},

    getById:(req,res)=>{
        const id = Number(req.params.id);
        const order = orders.find(o => o.id === id);
        if (!order) {
            return res.status(404).json({msg: "order not found"});
        }
        return res.status(200).json(order);},

    add:(req,res)=>{
        return res.status(201).json({msg: "new order has been added"})},
    update:(req,res)=>{return res.status(200).json({msg: "the order has been updated"})},
    delete:(req,res)=>{return res.status(200).json({msg: "the order has been deleted"})}
};