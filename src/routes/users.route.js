const express = require("express");
const {
    getAll,
    getOne,
    del,
    create,
} = require("../controllers/user.controller");
const router = express.Router();
router.get("/", getAll);
router.post("/", create);
router.get("/:id", getOne);
router.delete("/:id", del);
module.exports = router;
