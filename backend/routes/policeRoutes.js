const express = require("express");
const router = express.Router();

const { getPoliceStations } = require("../controllers/policeController");

router.get("/nearby-police", getPoliceStations);

module.exports = router;