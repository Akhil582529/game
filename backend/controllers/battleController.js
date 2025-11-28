const Battle = require('../models/Battle');

// @desc    Get all battles
exports.getAllBattles = async (req, res) => {
  try {
    const { status, type } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (type) filter.type = type;

    const battles = await Battle.find(filter)
      .populate('createdBy', 'name email')
      .populate('players.user', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: battles.length,
      battles
    });
  } catch (error) {
    console.error('Get Battles Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get single battle
exports.getBattle = async (req, res) => {
  try {
    const battle = await Battle.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('players.user', 'name email');

    if (!battle) {
      return res.status(404).json({ error: 'Battle not found' });
    }

    res.json({
      success: true,
      battle
    });
  } catch (error) {
    console.error('Get Battle Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Create new battle
exports.createBattle = async (req, res) => {
  try {
    const { name, description, type, maxPlayers, startTime } = req.body;

    const battle = await Battle.create({
      name,
      description,
      type,
      maxPlayers,
      startTime,
      createdBy: req.user.id
    });

    res.status(201).json({
      success: true,
      battle
    });
  } catch (error) {
    console.error('Create Battle Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Update battle
exports.updateBattle = async (req, res) => {
  try {
    const battle = await Battle.findById(req.params.id);

    if (!battle) {
      return res.status(404).json({ error: 'Battle not found' });
    }

    // Check ownership
    if (battle.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to update this battle' });
    }

    const updatedBattle = await Battle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      battle: updatedBattle
    });
  } catch (error) {
    console.error('Update Battle Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Delete battle
exports.deleteBattle = async (req, res) => {
  try {
    const battle = await Battle.findById(req.params.id);

    if (!battle) {
      return res.status(404).json({ error: 'Battle not found' });
    }

    // Check ownership
    if (battle.createdBy.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this battle' });
    }

    await battle.deleteOne();

    res.json({
      success: true,
      message: 'Battle deleted successfully'
    });
  } catch (error) {
    console.error('Delete Battle Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Join a battle
exports.joinBattle = async (req, res) => {
  try {
    const battle = await Battle.findById(req.params.id);

    if (!battle) {
      return res.status(404).json({ error: 'Battle not found' });
    }

    // Check if battle is full
    if (battle.players.length >= battle.maxPlayers) {
      return res.status(400).json({ error: 'Battle is full' });
    }

    // Check if user already joined
    const alreadyJoined = battle.players.some(
      player => player.user.toString() === req.user.id
    );

    if (alreadyJoined) {
      return res.status(400).json({ error: 'Already joined this battle' });
    }

    // Add player
    battle.players.push({
      user: req.user.id,
      score: 0
    });

    await battle.save();

    res.json({
      success: true,
      battle
    });
  } catch (error) {
    console.error('Join Battle Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get battle statistics
exports.getBattleStats = async (req, res) => {
  try {
    const totalBattles = await Battle.countDocuments();
    const activeBattles = await Battle.countDocuments({ status: 'active' });
    const completedBattles = await Battle.countDocuments({ status: 'completed' });

    const battles = await Battle.find();
    const totalPlayers = battles.reduce((sum, battle) => sum + battle.players.length, 0);
    const avgScore = battles.reduce((sum, battle) => sum + battle.score, 0) / totalBattles || 0;

    res.json({
      success: true,
      stats: {
        totalBattles,
        activeBattles,
        completedBattles,
        totalPlayers,
        avgScore: Math.round(avgScore)
      }
    });
  } catch (error) {
    console.error('Get Stats Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};