const express = require("express");
const router = express.Router();

const {
  reportSafety,
  getSafetyScore
} = require("../controllers/safetyController");

router.post("/report-safety", reportSafety);
router.get("/safety-score", getSafetyScore);

module.exports = router;