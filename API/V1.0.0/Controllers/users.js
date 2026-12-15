const users = require('../Models/users');

module.exports={
        getAll: async (req,res) => {
            const data = await users.find();
            return res.status(200).json(data);},


    getById:(req,res)=>{
        const id = Number(req.params.id);
        const user = users.find(u => u.id === id);
        if (!user) {
            return res.status(404).json({msg: "user not found"});
        }
        return res.status(200).json(user);},

    add:(req,res)=>{return res.status(201).json({msg: "new user was added"})},
    update:(req,res)=>{return res.status(200).json({msg: "user was updated"})},
    delete:(req,res)=>{return res.status(200).json({msg: "user was deleted"})}
}