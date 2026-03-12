const db = require("../database/firebase");

const addContact = async (req, res) => {
  const { userId, name, phone } = req.body;

  try {
    await db.collection("contacts").add({
      userId,
      name,
      phone
    });

    res.json({ message: "Contact added successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getContacts = async (req, res) => {
  const userId = req.query.userId;

  try {
    const snapshot = await db
      .collection("contacts")
      .where("userId", "==", userId)
      .get();

    const contacts = [];

    snapshot.forEach(doc => {
      contacts.push(doc.data());
    });

    res.json(contacts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  addContact,
  getContacts
};