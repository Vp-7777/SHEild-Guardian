const db = require("../database/firebase");

const reportSafety = async (req, res) => {
  const { location, reportType } = req.body;

  const data = {
    location,
    reportType,
    timestamp: new Date()
  };

  await db.collection("safetyReports").add(data);

  res.json({ message: "Report stored successfully" });
};

const getSafetyScore = async (req, res) => {
  const location = req.query.location;

  const snapshot = await db
    .collection("safetyReports")
    .where("location", "==", location)
    .get();

  let unsafe = 0;
  let safe = 0;

  snapshot.forEach(doc => {
    if (doc.data().reportType === "safe") safe++;
    else unsafe++;
  });

  let score = 100 - unsafe * 10 + safe * 5;

  if (score < 0) score = 0;

  let risk = "Low";
  if (score < 70) risk = "Moderate";
  if (score < 40) risk = "High";

  res.json({
    safetyScore: score,
    riskLevel: risk
  });
};

module.exports = {
  reportSafety,
  getSafetyScore
};