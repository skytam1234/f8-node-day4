const postsModel = require("../models/post.model");
const paginationService = require("./paginate.service");
class PostService {
    model = postsModel;
    constructor() {
        paginationService.apply(this);
    }
}
module.exports = new PostService();
