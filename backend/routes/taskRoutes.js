const express = require('express');
const router = express.Router();
const { getDailyTask, updateTaskStatus, getTasksForMonth } = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');

router.get('/daily', protect, getDailyTask);
router.put('/update', protect, updateTaskStatus);
router.get('/month', protect, getTasksForMonth);

module.exports = router;
