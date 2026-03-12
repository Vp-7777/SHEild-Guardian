const db = require("../database/firebase");

const startWalk = async (req, res) => {
  const { userId, startLocation } = req.body;

  await db.collection("walks").add({
    userId,
    startLocation,
    startTime: new Date()
  });

  res.json({ message: "Safety walk started" });
};

module.exports = { startWalk };