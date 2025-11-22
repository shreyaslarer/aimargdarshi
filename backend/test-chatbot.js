// Test chatbot service locally
const chatbotService = require('./services/chatbotService');

console.log('🤖 Testing Chatbot Service\n');
console.log('='.repeat(60));

const testMessages = [
  'Hello',
  'What careers are available in science?',
  'Tell me about engineering colleges',
  'How can I get scholarships?',
  'What is JEE exam?',
  'Give me study tips',
  'Which stream should I choose?',
  'Thanks for your help'
];

async function testChatbot() {
  const userId = 'test-user-123';
  
  for (const message of testMessages) {
    console.log(`\n👤 User: ${message}`);
    console.log('-'.repeat(60));
    
    const response = await chatbotService.processMessage(userId, message);
    console.log(`🤖 Bot: ${response.message}`);
    
    if (response.suggestions && response.suggestions.length > 0) {
      console.log(`\n💡 Suggestions: ${response.suggestions.join(', ')}`);
    }
    
    console.log('='.repeat(60));
  }
  
  console.log('\n✅ Chatbot test completed successfully!');
}

testChatbot().catch(error => {
  console.error('❌ Test failed:', error);
});
