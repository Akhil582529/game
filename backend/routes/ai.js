const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authMiddleware = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// @route   GET /api/ai/recommendation
// @desc    Get AI-powered battle recommendation
// @access  Private
router.get('/recommendation', aiController.getRecommendation);

// @route   POST /api/ai/analyze
// @desc    Analyze battle performance
// @access  Private
router.post('/analyze', aiController.analyzeBattle);

// @route   GET /api/ai/strategy/:battleId
// @desc    Get AI strategy suggestion for specific battle
// @access  Private
router.get('/strategy/:battleId', aiController.getStrategy);

module.exports = router;