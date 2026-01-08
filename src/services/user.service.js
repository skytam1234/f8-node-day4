const usersModel = require("../models/user.model");
const paginationService = require("./paginate.service");
class UserService {
    model = usersModel;
    constructor() {
        paginationService.apply(this);
    }
}
module.exports = new UserService();
