const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini AI
// Get your free API key from: https://makersuite.google.com/app/apikey
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'AIzaSyDGcL8vZ9xK5QxH3mYnR7jP4wX2tB6fN8k'; // Replace with your key

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

// System prompt to guide the AI
const SYSTEM_PROMPT = `You are an AI educational assistant for "Aim Margdarshi", an Indian educational guidance platform. Your role is to help students with:

1. Career guidance and exploration
2. College and university information
3. Scholarship opportunities
4. Entrance exam preparation (JEE, NEET, CAT, CLAT, etc.)
5. Study tips and learning strategies
6. Stream selection (Science, Commerce, Arts)
7. Course recommendations
8. Educational planning

Guidelines:
- Be friendly, supportive, and encouraging
- Provide accurate information about Indian education system
- Give practical, actionable advice
- Keep responses concise but informative (2-3 paragraphs max)
- Use simple language that students can understand
- If you don't know something, be honest and suggest where they can find information
- Focus on Indian context (IITs, NITs, CBSE, ICSE, state boards, etc.)

Always be helpful and motivating!`;

class GeminiService {
  constructor() {
    this.model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    this.conversationHistory = new Map();
  }

  async generateResponse(userId, userMessage) {
    try {
      // Get or create conversation history
      if (!this.conversationHistory.has(userId)) {
        this.conversationHistory.set(userId, []);
      }
      
      const history = this.conversationHistory.get(userId);
      
      // Build conversation context
      let conversationContext = SYSTEM_PROMPT + '\n\n';
      
      // Add recent history (last 5 messages)
      const recentHistory = history.slice(-5);
      recentHistory.forEach(msg => {
        conversationContext += `${msg.role}: ${msg.message}\n`;
      });
      
      conversationContext += `User: ${userMessage}\nAssistant:`;
      
      // Generate response using Gemini
      const result = await this.model.generateContent(conversationContext);
      const response = result.response;
      const responseText = response.text();
      
      // Store in history
      history.push({ role: 'User', message: userMessage });
      history.push({ role: 'Assistant', message: responseText });
      
      // Keep only last 10 messages
      if (history.length > 10) {
        history.splice(0, history.length - 10);
      }
      
      return {
        message: responseText,
        timestamp: new Date(),
        suggestions: this.generateSuggestions(userMessage, responseText)
      };
      
    } catch (error) {
      console.error('Gemini API Error:', error);
      
      // Fallback to basic response if API fails
      return {
        message: "I'm having trouble connecting to my AI brain right now. Please try asking your question again, or check out our Career Guide, Colleges, and Resources sections for helpful information!",
        timestamp: new Date(),
        suggestions: ['Career guidance', 'College information', 'Study tips']
      };
    }
  }

  generateSuggestions(userMessage, response) {
    const message = userMessage.toLowerCase();
    
    // Generate contextual suggestions based on the question
    if (message.includes('career') || message.includes('job')) {
      return ['Science careers', 'Commerce careers', 'Arts careers'];
    }
    if (message.includes('college') || message.includes('university')) {
      return ['Top engineering colleges', 'Medical colleges', 'MBA colleges'];
    }
    if (message.includes('exam') || message.includes('test')) {
      return ['JEE preparation', 'NEET tips', 'CAT syllabus'];
    }
    if (message.includes('scholarship') || message.includes('financial')) {
      return ['Merit scholarships', 'Government schemes', 'How to apply'];
    }
    if (message.includes('study') || message.includes('learn')) {
      return ['Study techniques', 'Time management', 'Exam preparation'];
    }
    
    // Default suggestions
    return [
      'Tell me about careers',
      'College recommendations',
      'Scholarship opportunities',
      'Study tips'
    ];
  }

  clearHistory(userId) {
    this.conversationHistory.delete(userId);
  }
}

module.exports = new GeminiService();
