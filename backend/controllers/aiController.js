const Battle = require('../models/Battle');

// Simple AI recommendation engine
const generateRecommendation = (battles) => {
  const activeBattles = battles.filter(b => b.status === 'active');
  
  if (activeBattles.length === 0) {
    return {
      suggestion: "No active battles found. Consider creating a new battle to engage players.",
      nextBattle: "None",
      confidence: 95,
      priority: "low"
    };
  }

  const avgScore = activeBattles.reduce((sum, b) => sum + b.score, 0) / activeBattles.length;
  const highestScoreBattle = activeBattles.reduce((max, b) => b.score > max.score ? b : max, activeBattles[0]);
  
  let suggestion = "";
  let priority = "medium";
  let confidence = 75;

  if (avgScore > 2000) {
    suggestion = "Deploy heavy artillery and reinforcements in high-scoring battles. Focus on maintaining momentum and securing strategic positions.";
    priority = "high";
    confidence = 87;
  } else if (avgScore > 1500) {
    suggestion = "Balance offensive and defensive strategies. Scout enemy positions and prepare for counter-attacks.";
    priority = "medium";
    confidence = 78;
  } else {
    suggestion = "Focus on reconnaissance missions to gather intelligence. Build resource reserves before engaging in major conflicts.";
    priority = "medium";
    confidence = 82;
  }

  return {
    suggestion,
    nextBattle: highestScoreBattle.name,
    confidence,
    priority,
    recommendedAction: avgScore > 2000 ? "Attack" : "Defend",
    avgScore: Math.round(avgScore)
  };
};

// @desc    Get AI recommendation
exports.getRecommendation = async (req, res) => {
  try {
    const battles = await Battle.find({ status: 'active' });
    const recommendation = generateRecommendation(battles);

    res.json({
      success: true,
      recommendation,
      timestamp: new Date()
    });
  } catch (error) {
    console.error('AI Recommendation Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Analyze battle performance
exports.analyzeBattle = async (req, res) => {
  try {
    const { battleId } = req.body;

    const battle = await Battle.findById(battleId).populate('players.user', 'name');

    if (!battle) {
      return res.status(404).json({ error: 'Battle not found' });
    }

    // Calculate analysis metrics
    const totalPlayers = battle.players.length;
    const avgPlayerScore = battle.players.reduce((sum, p) => sum + p.score, 0) / totalPlayers || 0;
    const topPlayer = battle.players.reduce((max, p) => p.score > max.score ? p : max, battle.players[0]);

    const analysis = {
      battleName: battle.name,
      status: battle.status,
      totalPlayers,
      avgPlayerScore: Math.round(avgPlayerScore),
      topPlayer: {
        name: topPlayer?.user?.name || 'Unknown',
        score: topPlayer?.score || 0
      },
      performance: avgPlayerScore > 1000 ? 'Excellent' : avgPlayerScore > 500 ? 'Good' : 'Fair',
      insights: [
        `Battle has ${totalPlayers} active participants`,
        `Average performance is ${Math.round(avgPlayerScore)} points`,
        topPlayer ? `Top performer: ${topPlayer.user?.name}` : 'No top performer yet'
      ]
    };

    res.json({
      success: true,
      analysis
    });
  } catch (error) {
    console.error('Battle Analysis Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};

// @desc    Get strategy for specific battle
exports.getStrategy = async (req, res) => {
  try {
    const battle = await Battle.findById(req.params.battleId);

    if (!battle) {
      return res.status(404).json({ error: 'Battle not found' });
    }

    let strategy = {};

    switch (battle.type) {
      case 'desert':
        strategy = {
          recommended: "Use light, fast-moving units. Focus on supply line protection.",
          avoid: "Heavy armor in sandy terrain",
          keyTactic: "Flanking maneuvers"
        };
        break;
      case 'urban':
        strategy = {
          recommended: "Close-quarters combat specialists. Use building cover effectively.",
          avoid: "Open field engagements",
          keyTactic: "Building-to-building advancement"
        };
        break;
      case 'arctic':
        strategy = {
          recommended: "Cold-weather gear essential. Limited visibility tactics.",
          avoid: "Extended outdoor exposure",
          keyTactic: "Weather-dependent operations"
        };
        break;
      default:
        strategy = {
          recommended: "Balanced approach with mixed units",
          avoid: "Over-specialization",
          keyTactic: "Adaptive strategy"
        };
    }

    res.json({
      success: true,
      battleName: battle.name,
      battleType: battle.type,
      strategy
    });
  } catch (error) {
    console.error('Strategy Error:', error);
    res.status(500).json({ error: 'Server error' });
  }
};