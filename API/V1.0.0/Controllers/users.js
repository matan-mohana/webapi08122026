const users = require('../Models/users');

module.exports = {
    getAll: async (req, res) => {
        const data = await users.find();
        return res.status(200).json(data);
    },

    getById: async (req, res) => {
        const uid = req.params.uid;
        const data = await users.findOne({ uid: uid });
        if (!data) {
            return res.status(404).json({ msg: "user not found" });
        }
        return res.status(200).json(data);
    },

    add: async (req, res) => {
        const data = await users.create(req.body);
        return res.status(201).json({ msg: "user created", user: data });
    },

    update: async (req, res) => {
        const uid = req.params.uid;
        const data = await users.updateOne({uid: uid }, req.body, {runValidators: true});
        if (!data.matchedCount) {
            return res.status(404).json({ msg: "user not found" });
        }
        return res.status(200).json({msg: "user updated" });
    },

    delete: async (req, res) => {
        const uid = req.params.uid;
        const data = await users.deleteOne({uid: uid });
        if (!data.deletedCount) {
            return res.status(404).json({msg: "user not found" });
        }
        return res.status(200).json({msg: "the user has been deleted" });
    }
};