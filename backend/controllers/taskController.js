const Task = require('../models/Task');
const { getTopicForDate } = require('../utils/roadmapUtil');

const getDailyTask = async (req, res) => {
  try {
    const targetDate = req.query.date ? new Date(req.query.date) : new Date();
    targetDate.setHours(0, 0, 0, 0);

    let task = await Task.findOne({ userId: req.user._id, date: targetDate });

    if (!task) {
      const todayTopics = getTopicForDate(targetDate);
      
      task = await Task.create({
        userId: req.user._id,
        date: targetDate,
        dsa: { topic: todayTopics.dsa },
        backend: { topic: todayTopics.backend },
        core: { topic: todayTopics.core },
        system: { topic: todayTopics.system }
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
