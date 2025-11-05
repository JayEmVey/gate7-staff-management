const express = require('express');
const CheckIn = require('../models/CheckIn');
const auth = require('../middleware/auth'); // We'll create this

const router = express.Router();

// Check in
router.post('/checkin', auth, async (req, res) => {
  try {
    const today = new Date().toDateString();
    const existing = await CheckIn.findOne({ user: req.user.id, date: new Date(today) });
    if (existing) return res.status(400).json({ error: 'Already checked in today' });
    const checkIn = new CheckIn({ user: req.user.id, checkInTime: new Date(), date: new Date(today) });
    await checkIn.save();
    res.json(checkIn);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check out
router.put('/checkout', auth, async (req, res) => {
  try {
    const today = new Date().toDateString();
    const checkIn = await CheckIn.findOne({ user: req.user.id, date: new Date(today) });
    if (!checkIn) return res.status(400).json({ error: 'Not checked in' });
    checkIn.checkOutTime = new Date();
    await checkIn.save();
    res.json(checkIn);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get today's check-in
router.get('/status', auth, async (req, res) => {
  try {
    const today = new Date().toDateString();
    const checkIn = await CheckIn.findOne({ user: req.user.id, date: new Date(today) });
    res.json(checkIn);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
