const express = require("express");
const router = express.Router();

const { startWalk } = require("../controllers/walkController");

router.post("/start-walk", startWalk);

module.exports = router;