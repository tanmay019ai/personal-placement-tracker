const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true }, // Ensure this stores the date at midnight for daily lookup
  dsa: {
    topic: { type: String },
    completed: { type: Boolean, default: false }
  },
  backend: {
    topic: { type: String },
    completed: { type: Boolean, default: false }
  },
  core: {
    topic: { type: String },
    completed: { type: Boolean, default: false }
  },
  system: {
    topic: { type: String },
    completed: { type: Boolean, default: false }
  }
}, { timestamps: true });

// Ensure that a user only has one task record per day
taskSchema.index({ userId: 1, date: 1 }, { unique: true });

const Task = mongoose.model('Task', taskSchema);
module.exports = Task;
