const postService = require("../services/post.service");
const postsModel = require("../models/post.model");
const getAll = async (req, res) => {
    const page = +req.query.page || 1;
    const { rows, pagination } = await postService.pagination(page);
    res.paginate({ rows, pagination });
};
const getOne = async (req, res) => {
    const id = +req.params.id;
    const post = await postsModel.getOne(id);
    if (!post) {
        return res.error({ message: "404 Not Found" }, 404);
    }
    res.success(post);
};
const del = async (req, res) => {
    const id = +req.params.id;
    const post = await postsModel.del(id);
    if (!post) {
        return res.error({ message: "404 Not Found" }, 404);
    }
    res.response(post, 200);
};
module.exports = { getAll, getOne, del };
