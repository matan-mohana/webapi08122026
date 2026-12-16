const orders = require('../Models/orders');

module.exports = {
    getAll: async (req, res) => {
        const data = await orders.find();
        return res.status(200).json(data);
    },

    getById: async (req, res) => {
        const oid = req.params.oid;
        const data = await orders.findOne({ oid: oid });
        if (!data) {
            return res.status(404).json({ msg: "order not found" });
        }
        return res.status(200).json(data);
    },

    add: async (req, res) => {
        const data = await orders.create(req.body);
        return res.status(201).json({ msg: "order created", order: data });
    },

    update: async (req, res) => {
        const oid = req.params.oid;
        const data = await orders.updateOne({ oid: oid }, req.body, {runValidators: true});
        if (!data.matchedCount) {
            return res.status(404).json({ msg: "order not found" });
        }
        return res.status(200).json({ msg: "order updated" });
    },

    delete: async (req, res) => {
        const oid = req.params.oid;
        const data = await orders.deleteOne({oid: oid });
        if (!data.deletedCount) {
            return res.status(404).json({ msg: "order not found" });
        }
        return res.status(200).json({msg: "the order has been deleted" });
    }
};