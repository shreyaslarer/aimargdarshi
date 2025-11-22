const express = require('express');
const router = express.Router();
const {
  initializeLearning,
  getLearningProgress,
  getLesson,
  updateTopicProgress,
  getRecommendations,
} = require('../controllers/learningController');

// Initialize learning progress
router.post('/initialize', initializeLearning);

// Get user's learning progress
router.get('/progress/:userId', getLearningProgress);

// Get lesson content
router.get('/lesson/:topicId', getLesson);

// Update topic progress
router.put('/progress/topic', updateTopicProgress);

// Get personalized recommendations
router.get('/recommendations/:userId', getRecommendations);

module.exports = router;
