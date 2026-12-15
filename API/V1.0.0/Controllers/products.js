const products = require('../Models/products');

module.exports={
    getAll: async (req,res) => {
        const data = await products.find();
        return res.status(200).json(data);},


    getById:(req,res)=>{
        const id = Number(req.params.id);
        const product = products.find(p => p.id === id);
        if (!product) {
            return res.status(404).json({msg: "product not found"});
        }
        return res.status(200).json(product);},

    add:(req,res)=>{
        return res.status(201).json({msg: "new product has been added"})},
    update:(req,res)=>{return res.status(200).json({msg: "the product has been updated"})},
    delete:(req,res)=>{return res.status(200).json({msg: "the product has been deleted"})}
};