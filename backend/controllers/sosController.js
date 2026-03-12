const db = require("../database/firebase");

const triggerSOS = async (req, res) => {
  const { userId, location } = req.body;

  const data = {
    userId,
    location,
    timestamp: new Date()
  };

  await db.collection("sosEvents").add(data);

  res.json({
    message: "SOS triggered"
  });
};

module.exports = { triggerSOS };