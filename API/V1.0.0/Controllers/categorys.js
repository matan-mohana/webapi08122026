const categorys = require('../Models/categorys');

module.exports={
    getAll:(req,res)=>{return res.status(200).json(categorys)},
    getById:(req,res)=>{
        const id = Number(req.params.id);
        const category = categorys.find(c => c.id === id);
        if (!category) {
            return res.status(404).json({msg: "category not found"});
        }
        return res.status(200).json(category);},

    add:(req,res)=>{
        return res.status(201).json({msg: "new category has been added"})},
    update:(req,res)=>{return res.status(200).json({msg: "the category has been updated"})},
    delete:(req,res)=>{return res.status(200).json({msg: "the category has been deleted"})}
};