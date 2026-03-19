const mongoose = require('mongoose');

const focusSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  duration: { type: Number, required: true }, // in minutes
  date: { type: Date, default: Date.now },
});

const FocusSession = mongoose.model('FocusSession', focusSessionSchema);
module.exports = FocusSession;
