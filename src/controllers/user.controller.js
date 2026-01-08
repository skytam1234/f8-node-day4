const userService = require("../services/user.service");
const usersModel = require("../models/user.model");
const getAll = async (req, res) => {
    const page = +req.query.page || 1;
    const { rows, pagination } = await userService.pagination(page);
    if (rows.length === 0) {
        return res.success(rows);
    }
    res.paginate({ rows, pagination });
};
const getOne = async (req, res) => {
    const id = +req.params.id;
    const user = await usersModel.findOne(id);
    if (!user) {
        return res.error({ message: "404 Not Found" }, 404);
    }
    res.success(user);
};

const create = async (req, res) => {
    const { user_name, password } = req.body;
    if (!user_name || !password) {
        return res.error({ message: "Unprocessable Entity" }, 422);
    }
    const user = await usersModel.create({ user_name, password });
    res.success(user, 201);
};
const del = async (req, res) => {
    const id = +req.params.id;
    const user = await usersModel.destroy(id);
    if (!user) {
        return res.error({ message: "404 Not Found" }, 404);
    }
    res.response(user, 200);
};
module.exports = { getAll, getOne, del, create };
