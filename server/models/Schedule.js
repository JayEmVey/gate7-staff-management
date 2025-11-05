const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  shift: { type: String, enum: ['morning', 'afternoon', 'evening', 'off'], required: true },
  status: { type: String, enum: ['requested', 'approved', 'denied'], default: 'approved' }
});

module.exports = mongoose.model('Schedule', scheduleSchema);
