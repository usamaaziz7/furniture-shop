const express = require("express");
const router = express.Router();
const Contact = require("../Models/Contact");
const { sendContactEmail } = require("../utils/emailService"); 

// POST /contact - submit a new message
router.post("/", async (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !phone || !message) {
    return res
      .status(400)
      .json({ success: false, message: "Please fill in all required fields." });
  }

  try {
    const newMessage = new Contact({ name, email, phone, message });
    await newMessage.save();

    // Optional: send email notification
    if (sendContactEmail) {
      await sendContactEmail({ name, email, phone, message });
    }

    res
      .status(201)
      .json({ success: true, message: "Message submitted successfully." });
  } catch (err) {
    console.error("Error saving contact message:", err);
    res.status(500).json({ success: false, message: "Server error." });
  }
});

// GET /contact - list all messages (for admin)
router.get("/", async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, messages });
  } catch (err) {
    console.error("Error fetching contact messages:", err);
    res.status(500).json({ success: false, message: "Server error." });
  }
});

module.exports = router;
