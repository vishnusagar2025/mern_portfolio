const express = require('express');
const Contact = require('../models/Contact');

const router = express.Router();

// POST /api/contact - Save a contact form submission to MongoDB
router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'All fields (name, email, message) are required.' });
    }

    const newContact = await Contact.create({ name, email, message });
    res.status(201).json({ success: true, data: newContact });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save contact message.', details: err.message });
  }
});

// GET /api/contact - Fetch all contact messages
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, data: contacts });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch contact messages.', details: err.message });
  }
});

module.exports = router;

