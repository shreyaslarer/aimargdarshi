# AI Chatbot Feature - Aim Margdarshi

## Overview
An intelligent AI chatbot assistant integrated into the Aim Margdarshi platform to help students with career guidance, college information, scholarships, and study resources.

## Features

### 🤖 Smart Responses
- Career guidance for Science, Commerce, and Arts streams
- College and university information
- Scholarship opportunities and eligibility
- Entrance exam details (JEE, NEET, CAT, CLAT, etc.)
- Study tips and preparation strategies
- Stream selection guidance

### 💬 Conversation Features
- Natural language understanding
- Context-aware responses
- Quick suggestion chips for common queries
- Conversation history (last 10 messages)
- Real-time typing indicators

### 🎨 Modern UI
- Clean, professional chat interface
- Message bubbles with user/bot distinction
- Suggestion chips for quick actions
- Smooth animations and transitions
- Keyboard-aware layout

## Knowledge Base

The chatbot has comprehensive knowledge about:

1. **Careers** - 12+ career options across streams
2. **Educational Streams** - Science, Commerce, Arts
3. **Colleges** - IITs, NITs, IIMs, Medical colleges
4. **Scholarships** - Merit-based, need-based, government schemes
5. **Exams** - JEE, NEET, CAT, CLAT, and more
6. **Study Tips** - Effective learning strategies
7. **FAQs** - Common student questions

## Usage

### From Dashboard
1. Click on "AI Assistant" in Quick Actions
2. Start chatting immediately

### Floating Button (Optional)
Add `<FloatingChatButton />` to any screen for quick access

### Example Queries
- "What careers are available in science?"
- "Tell me about engineering colleges"
- "How can I get scholarships?"
- "What is the JEE exam?"
- "Give me study tips"
- "Which stream should I choose?"

## API Endpoints

### Send Message
```
POST /api/chatbot/message
Body: { message: "Your question here" }
Response: { success: true, response: { message, timestamp, suggestions } }
```

### Clear History
```
DELETE /api/chatbot/history
Response: { success: true, message: "Conversation history cleared" }
```

## Files Structure

```
backend/
├── data/
│   └── chatbotKnowledge.js      # Knowledge base
├── services/
│   └── chatbotService.js        # Core chatbot logic
├── controllers/
│   └── chatbotController.js     # API handlers
└── routes/
    └── chatbot.js               # API routes

app/
└── chatbot.tsx                  # Chat UI screen

components/
└── FloatingChatButton.tsx       # Optional floating button
```

## Customization

### Adding New Knowledge
Edit `backend/data/chatbotKnowledge.js`:
- Add new careers to `careers` object
- Add FAQs to `faqs` array
- Add study tips to `studyTips` array
- Add exam information to `exams` object

### Improving Responses
Edit `backend/services/chatbotService.js`:
- Add new pattern matching in `generateResponse()`
- Create new handler methods
- Enhance existing handlers

### UI Customization
Edit `app/chatbot.tsx`:
- Modify colors in StyleSheet
- Adjust message bubble styles
- Change animation timings

## Testing

Run the test script:
```bash
node backend/test-chatbot.js
```

This will test various queries and show responses.

## Future Enhancements

- [ ] Integration with ML recommendation engine
- [ ] Voice input/output support
- [ ] Multi-language support
- [ ] Save favorite responses
- [ ] Share chat history
- [ ] Advanced NLP with external AI APIs
- [ ] Personalized responses based on user profile
- [ ] Rich media responses (images, videos, links)

## Notes

- The chatbot works offline with the built-in knowledge base
- No external API calls required for basic functionality
- Conversation history is stored in memory (resets on app restart)
- Can be enhanced with OpenAI/Gemini API for more advanced responses

---

**Created for Aim Margdarshi Educational Platform**
