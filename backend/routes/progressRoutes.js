const express = require('express');
const router = express.Router();
const { getAnalytics, saveFocusSession } = require('../controllers/progressController');
const { protect } = require('../middleware/authMiddleware');

router.get('/analytics', protect, getAnalytics);
router.post('/focus', protect, saveFocusSession);

module.exports = router;
