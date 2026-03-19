const Task = require('../models/Task');
const FocusSession = require('../models/FocusSession');

// Get overall completion %, monthly progress, streak, weekly analytics
const getAnalytics = async (req, res) => {
  try {
    const userId = req.user._id;
    
    // Overall completion (dummy logic for now - fetch all tasks and calculate % completed)
    const allTasks = await Task.find({ userId });
    let totalItems = 0;
    let completedItems = 0;

    allTasks.forEach(task => {
      if (task.dsa) { totalItems++; if (task.dsa.completed) completedItems++; }
      if (task.backend) { totalItems++; if (task.backend.completed) completedItems++; }
      if (task.core) { totalItems++; if (task.core.completed) completedItems++; }
      if (task.system) { totalItems++; if (task.system.completed) completedItems++; }
    });

    const completionPercentage = totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

    // Focus Sessions Total
    const focusSessions = await FocusSession.find({ userId });
    const totalFocusTime = focusSessions.reduce((acc, curr) => acc + curr.duration, 0);

    const analytics = {
      completionPercentage,
      totalFocusTime,
      streak: req.user.streak,
      tasksAnalyzed: totalItems,
      completedItems
    };

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const saveFocusSession = async (req, res) => {
  const { duration } = req.body; // in minutes

  try {
    const session = await FocusSession.create({
      userId: req.user._id,
      duration
    });

    req.user.totalFocusTime = (req.user.totalFocusTime || 0) + duration;
    await req.user.save();

    res.json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAnalytics, saveFocusSession };
