const intelligentChatbot = require('../services/intelligentChatbot');

// Send message to chatbot
exports.sendMessage = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user?.id || 'guest';

    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Message is required'
      });
    }

    // Use intelligent chatbot (no API key required!)
    const response = await intelligentChatbot.generateResponse(userId, message);

    res.json({
      success: true,
      response
    });
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to process message',
      error: error.message
    });
  }
};

// Clear conversation history
exports.clearHistory = async (req, res) => {
  try {
    const userId = req.user?.id || 'guest';
    intelligentChatbot.clearHistory(userId);

    res.json({
      success: true,
      message: 'Conversation history cleared'
    });
  } catch (error) {
    console.error('Clear history error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to clear history',
      error: error.message
    });
  }
};
