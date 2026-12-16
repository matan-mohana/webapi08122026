const products = require('../Models/products');

module.exports = {
    getAll: async (req, res) => {
        const data = await products.find();
        return res.status(200).json(data);
    },

    getById: async (req, res) => {
        const pid = req.params.id;
        const data = await products.findOne({ pid: pid });
        if (!data) {
            return res.status(404).json({ msg: "product not found" });
        }
        return res.status(200).json(data);
    },

    add: async (req, res) => {
        const data = await products.create(req.body);
        return res.status(201).json({ msg: "product created", product: data });
    },

    update: async (req, res) => {
        const id = req.params.id;
        const data = await products.updateOne({ pid: id }, req.body, {runValidators: true});
        if (!data.matchedCount) {
            return res.status(404).json({ msg: "product not found" });
        }
        return res.status(200).json({ msg: "product updated" });
    },

    delete: async (req, res) => {
        const id = req.params.id;
        const data = await products.deleteOne({ pid: id });
        if (!data.deletedCount) {
            return res.status(404).json({ msg: "product not found" });
        }
        return res.status(200).json({ msg: "the product has been deleted" });
    }
};