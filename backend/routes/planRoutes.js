const express = require('express');
const router = express.Router();
const { getMonthPlan, saveMonthPlan } = require('../controllers/monthPlanController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, getMonthPlan);
router.post('/', protect, saveMonthPlan);

module.exports = router;
