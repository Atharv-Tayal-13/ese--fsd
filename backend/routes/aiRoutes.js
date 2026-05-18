const express = require('express');
const router = express.Router();
const { getRecommendations } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

// All AI routes are protected
router.use(protect);

router.post('/recommend', getRecommendations);

module.exports = router;
