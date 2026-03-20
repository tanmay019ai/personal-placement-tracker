const mongoose = require('mongoose');

const monthPlanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  yearMonth: { type: String, required: true }, // Format: 'YYYY-MM'
  dsaTopics: [{ type: String }],
  backendTopics: [{ type: String }],
  coreTopics: [{ type: String }],
  systemTopics: [{ type: String }]
}, { timestamps: true });

monthPlanSchema.index({ userId: 1, yearMonth: 1 }, { unique: true });

const MonthPlan = mongoose.model('MonthPlan', monthPlanSchema);
module.exports = MonthPlan;
