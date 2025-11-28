const express = require('express');
const router = express.Router();
const battleController = require('../controllers/battleController');
const authMiddleware = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// @route   GET /api/battles
// @desc    Get all battles
// @access  Private
router.get('/', battleController.getAllBattles);

// @route   GET /api/battles/:id
// @desc    Get single battle
// @access  Private
router.get('/:id', battleController.getBattle);

// @route   POST /api/battles
// @desc    Create new battle
// @access  Private
router.post('/', battleController.createBattle);

// @route   PUT /api/battles/:id
// @desc    Update battle
// @access  Private
router.put('/:id', battleController.updateBattle);

// @route   DELETE /api/battles/:id
// @desc    Delete battle
// @access  Private
router.delete('/:id', battleController.deleteBattle);

// @route   POST /api/battles/:id/join
// @desc    Join a battle
// @access  Private
router.post('/:id/join', battleController.joinBattle);

// @route   GET /api/battles/stats/summary
// @desc    Get battle statistics
// @access  Private
router.get('/stats/summary', battleController.getBattleStats);

module.exports = router;