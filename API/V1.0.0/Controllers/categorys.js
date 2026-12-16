const categorys = require('../Models/categorys');

module.exports = {
    getAll: async (req, res) => {
        const data = await categorys.find();
        return res.status(200).json(data);
    },

    getById: async (req, res) => {
        const name = req.params.name;
        const data = await categorys.findOne({ name: name });

        if (!data) {
            return res.status(404).json({ msg: "category not found" });
        }
        return res.status(200).json(data);
    },


    add: async (req, res) => {
        const data = await categorys.create(req.body);
        return res.status(201).json({ msg: "category created", category: data });
    },

    update: async (req, res) => {
        const name = req.params.name;
        const data = await categorys.updateOne({ name: name }, req.body);
        if (data.matchedCount === 0) {
            return res.status(404).json({ msg: "category not found" });
        }
        return res.status(200).json({ msg: "category updated" });
    },

    delete: async (req, res) => {
        const name = req.params.name;
        const data = await categorys.deleteOne({ name: name });
        if (data.deletedCount === 0) {
            return res.status(404).json({ msg: "category not found" });
        }
        return res.status(200).json({ msg: "the category has been deleted" });
    }
};