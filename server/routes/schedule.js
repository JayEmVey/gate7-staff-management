const express = require('express');
const Schedule = require('../models/Schedule');
const auth = require('../middleware/auth');

const router = express.Router();

// Get schedules
router.get('/', auth, async (req, res) => {
  try {
    const schedules = await Schedule.find({ user: req.user.id });
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Register shift
router.post('/', auth, async (req, res) => {
  const { date, shift } = req.body;
  try {
    const schedule = new Schedule({ user: req.user.id, date, shift });
    await schedule.save();
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Request day off
router.post('/dayoff', auth, async (req, res) => {
  const { date } = req.body;
  try {
    const schedule = new Schedule({ user: req.user.id, date, shift: 'off', status: 'requested' });
    await schedule.save();
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
