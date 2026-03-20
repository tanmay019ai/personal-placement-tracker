const Task = require('../models/Task');
const MonthPlan = require('../models/MonthPlan');
const { getTopicForDate } = require('../utils/roadmapUtil');

const getDailyTask = async (req, res) => {
  try {
    const targetDate = req.query.date ? new Date(req.query.date) : new Date();
    targetDate.setHours(0, 0, 0, 0);

    let task = await Task.findOne({ userId: req.user._id, date: targetDate });

    if (!task) {
      // Get exact 'YYYY-MM' matching the targetDate
      const yearMonth = `${targetDate.getFullYear()}-${String(targetDate.getMonth() + 1).padStart(2, '0')}`;
      const plan = await MonthPlan.findOne({ userId: req.user._id, yearMonth });

      const defaultTopics = getTopicForDate(targetDate);
      let dayOfMonth = targetDate.getDate() - 1; // 0-indexed day for arrays

      // Override if plan exists and arrays have items
      const getTopic = (planArr, defaultTopic) => {
        if (planArr && planArr.length > 0) {
          return planArr[dayOfMonth % planArr.length];
        }
        return defaultTopic;
      };

      task = await Task.create({
        userId: req.user._id,
        date: targetDate,
        dsa: { topic: plan ? getTopic(plan.dsaTopics, defaultTopics.dsa) : defaultTopics.dsa },
        backend: { topic: plan ? getTopic(plan.backendTopics, defaultTopics.backend) : defaultTopics.backend },
        core: { topic: plan ? getTopic(plan.coreTopics, defaultTopics.core) : defaultTopics.core },
        system: { topic: plan ? getTopic(plan.systemTopics, defaultTopics.system) : defaultTopics.system }
      });
    }

    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTaskStatus = async (req, res) => {
  const { taskId, category, completed } = req.body;
  // category could be 'dsa', 'backend', 'core', 'system'

  try {
    const task = await Task.findOne({ _id: taskId, userId: req.user._id });
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task[category]) {
      task[category].completed = completed;
      await task.save();
      res.json(task);
    } else {
      res.status(400).json({ message: 'Invalid category' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTasksForMonth = async (req, res) => {
  const { year, month } = req.query; // 0-indexed month

  try {
    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, parseInt(month) + 1, 0);

    const tasks = await Task.find({
      userId: req.user._id,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: 1 });

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getDailyTask, updateTaskStatus, getTasksForMonth };
