const gamificationService = require('../services/gamificationService');

// Get user gamification data
exports.getUserGamification = async (req, res) => {
  try {
    const userId = req.params.userId || req.user?.id;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'User ID is required'
      });
    }
    
    const gamification = await gamificationService.getUserGamification(userId);
    
    res.json({
      success: true,
      data: gamification
    });
  } catch (error) {
    console.error('Get gamification error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get gamification data',
      error: error.message
    });
  }
};

// Get performance analytics
exports.getAnalytics = async (req, res) => {
  try {
    const userId = req.params.userId || req.user?.id;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'User ID is required'
      });
    }
    
    const analytics = await gamificationService.getPerformanceAnalytics(userId);
    
    res.json({
      success: true,
      analytics
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get analytics',
      error: error.message
    });
  }
};

// Get leaderboard
exports.getLeaderboard = async (req, res) => {
  try {
    const { timeframe = 'all', limit = 10 } = req.query;
    
    const leaderboard = await gamificationService.getLeaderboard(timeframe, parseInt(limit));
    
    res.json({
      success: true,
      leaderboard
    });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get leaderboard',
      error: error.message
    });
  }
};

// Get user rank
exports.getUserRank = async (req, res) => {
  try {
    const userId = req.params.userId || req.user?.id;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'User ID is required'
      });
    }
    
    const rank = await gamificationService.getUserRank(userId);
    
    res.json({
      success: true,
      rank
    });
  } catch (error) {
    console.error('Get rank error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get rank',
      error: error.message
    });
  }
};

// Update streak (called when user opens app)
exports.updateStreak = async (req, res) => {
  try {
    const userId = req.body.userId || req.user?.id;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'User ID is required'
      });
    }
    
    const gamification = await gamificationService.updateStreak(userId);
    
    res.json({
      success: true,
      streak: gamification.currentStreak,
      data: gamification
    });
  } catch (error) {
    console.error('Update streak error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update streak',
      error: error.message
    });
  }
};
