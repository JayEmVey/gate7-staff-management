const mongoose = require('mongoose');

const checkInSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  checkInTime: { type: Date, required: true },
  checkOutTime: { type: Date },
  date: { type: Date, required: true }
});

module.exports = mongoose.model('CheckIn', checkInSchema);
