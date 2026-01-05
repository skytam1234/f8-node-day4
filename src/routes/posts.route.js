const express = require("express");
const { getAll, getOne, del } = require("../controllers/post.controller");
const router = express.Router();
router.get("/", getAll);
router.get("/:id", getOne);
router.delete("/:id", del);
module.exports = router;
