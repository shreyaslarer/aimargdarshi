const express = require('express');
const router = express.Router();
const { sendMessage, clearHistory } = require('../controllers/chatbotController');

// Public routes - anyone can use the chatbot
router.post('/message', sendMessage);
router.delete('/history', clearHistory);

module.exports = router;
