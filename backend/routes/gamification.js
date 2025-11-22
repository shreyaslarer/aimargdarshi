const express = require('express');
const router = express.Router();
const {
  getUserGamification,
  getAnalytics,
  getLeaderboard,
  getUserRank,
  updateStreak
} = require('../controllers/gamificationController');

// Public routes
router.get('/user/:userId', getUserGamification);
router.get('/analytics/:userId', getAnalytics);
router.get('/leaderboard', getLeaderboard);
router.get('/rank/:userId', getUserRank);
router.post('/streak', updateStreak);

module.exports = router;
