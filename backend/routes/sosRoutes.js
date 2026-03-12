const express = require("express");
const router = express.Router();

const { triggerSOS } = require("../controllers/sosController");

router.post("/sos", triggerSOS);

module.exports = router;