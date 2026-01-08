const postService = require("../services/post.service");
const postsModel = require("../models/post.model");
const getAll = async (req, res) => {
    const page = +req.query.page || 1;
    const { rows, pagination } = await postService.pagination(page);
    if (rows.length === 0) {
        return res.success(rows);
    }
    res.paginate({ rows, pagination });
};
const getOne = async (req, res) => {
    const id = +req.params.id;
    const post = await postsModel.findOne(id);
    if (!post) {
        return res.error({ message: "404 Not Found" }, 404);
    }
    res.success(post);
};
const getByUserId = async (req, res) => {
    const userId = +req.params.user_id;
    const post = await postsModel.findByUser_id(userId);
    res.success(post);
};
const create = async (req, res) => {
    const { title, comment, user_id } = req.body;
    if (!title || !comment || user_id === void 0) {
        return res.error({ message: "Unprocessable Entity" }, 422);
    }
    const post = await postsModel.create({ title, comment, user_id });
    res.success(post, 201);
};
const del = async (req, res) => {
    const id = +req.params.id;
    const post = await postsModel.destroy(id);
    if (!post) {
        return res.error({ message: "404 Not Found" }, 404);
    }
    res.response(post, 200);
};
module.exports = { getAll, getOne, del, create, getByUserId };
