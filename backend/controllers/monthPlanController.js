const MonthPlan = require('../models/MonthPlan');

const getMonthPlan = async (req, res) => {
  const { yearMonth } = req.query; // e.g., '2026-03'

  try {
    const plan = await MonthPlan.findOne({ userId: req.user._id, yearMonth });
    if (plan) {
      res.json(plan);
    } else {
      res.status(404).json({ message: 'No plan found for this month' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const saveMonthPlan = async (req, res) => {
  const { yearMonth, dsaTopics, backendTopics, coreTopics, systemTopics } = req.body;

  try {
    let plan = await MonthPlan.findOne({ userId: req.user._id, yearMonth });

    if (plan) {
      plan.dsaTopics = dsaTopics;
      plan.backendTopics = backendTopics;
      plan.coreTopics = coreTopics;
      plan.systemTopics = systemTopics;
      await plan.save();
    } else {
      plan = await MonthPlan.create({
        userId: req.user._id,
        yearMonth,
        dsaTopics,
        backendTopics,
        coreTopics,
        systemTopics
      });
    }

    res.status(200).json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMonthPlan, saveMonthPlan };
