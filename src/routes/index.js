const express = require("express");
const router = express.Router();
const postsRoutes = require("./posts.route");
const usersRoutes = require("./users.route");
router.use("/posts", postsRoutes);
router.use("/users", usersRoutes);
module.exports = router;
