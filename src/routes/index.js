const express = require("express");
const router = express.Router();
const postsRoutes = require("./posts.route");
router.use("/posts", postsRoutes);
module.exports = router;
