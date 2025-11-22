const express = require('express');
const router = express.Router();
const {
  generateLearningPath,
} = require('../controllers/aiController');

// Generate learning path based on stream
router.post('/generate-learning-path', generateLearningPath);

module.exports = router;
