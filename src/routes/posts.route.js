const express = require("express");
const {
    getAll,
    getOne,
    del,
    create,
    getByUserId,
} = require("../controllers/post.controller");
const router = express.Router();
router.get("/", getAll);
router.post("/", create);
router.get("/:id", getOne);
router.get("/:user_id/user", getByUserId);
router.delete("/:id", del);
module.exports = router;
