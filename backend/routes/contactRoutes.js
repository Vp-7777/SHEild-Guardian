const express = require("express");
const router = express.Router();

const { addContact, getContacts } = require("../controllers/contactController");

router.post("/add-contact", addContact);
router.get("/contacts", getContacts);

module.exports = router;