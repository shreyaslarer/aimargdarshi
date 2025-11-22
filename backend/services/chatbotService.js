const knowledge = require('../data/chatbotKnowledge');

class ChatbotService {
  constructor() {
    this.conversationHistory = new Map();
  }

  // Process user message and generate response
  async processMessage(userId, message) {
    const lowerMessage = message.toLowerCase().trim();
    
    // Store conversation history
    if (!this.conversationHistory.has(userId)) {
      this.conversationHistory.set(userId, []);
    }
    
    const history = this.conversationHistory.get(userId);
    history.push({ role: 'user', message, timestamp: new Date() });
    
    // Keep only last 10 messages
    if (history.length > 10) {
      history.shift();
    }

    let response = this.generateResponse(lowerMessage);
    
    history.push({ role: 'bot', message: response, timestamp: new Date() });
    
    return {
      message: response,
      timestamp: new Date(),
      suggestions: this.getSuggestions(lowerMessage)
    };
  }

  // Generate response based on message content
  generateResponse(message) {
    // Greetings
    if (this.matchesPattern(message, ['hello', 'hi', 'hey', 'greetings'])) {
      return this.getRandomResponse(knowledge.greetings.hello);
    }

    if (this.matchesPattern(message, ['help', 'what can you do', 'how can you help'])) {
      return this.getRandomResponse(knowledge.greetings.help);
    }

    if (this.matchesPattern(message, ['thanks', 'thank you', 'appreciate', 'thank', 'thx'])) {
      return this.getRandomResponse(knowledge.greetings.thanks);
    }

    // Career-related queries
    if (this.matchesPattern(message, ['career', 'job', 'profession', 'what should i become'])) {
      return this.handleCareerQuery(message);
    }

    // Stream selection
    if (this.matchesPattern(message, ['stream', 'science or commerce', 'which stream', 'arts or science', 'choose stream', 'select stream'])) {
      return this.handleStreamQuery(message);
    }

    // College queries
    if (this.matchesPattern(message, ['college', 'university', 'institution', 'iit', 'nit'])) {
      return this.handleCollegeQuery(message);
    }

    // Scholarship queries
    if (this.matchesPattern(message, ['scholarship', 'financial aid', 'funding', 'get scholarship'])) {
      return this.handleScholarshipQuery();
    }

    // Exam queries
    if (this.matchesPattern(message, ['exam', 'test', 'jee', 'neet', 'cat', 'entrance'])) {
      return this.handleExamQuery(message);
    }

    // Study tips
    if (this.matchesPattern(message, ['study', 'prepare', 'tips', 'how to learn'])) {
      return this.handleStudyTipsQuery();
    }

    // Aptitude test
    if (this.matchesPattern(message, ['aptitude', 'assessment', 'personality test'])) {
      return "Take our comprehensive aptitude test to discover your strengths and get personalized career recommendations! You can find it in the Aptitude Test section of the app.";
    }

    // Check FAQs
    const faqResponse = this.searchFAQs(message);
    if (faqResponse) {
      return faqResponse;
    }

    // Default response
    return "I'm here to help with career guidance, college information, scholarships, and study resources. Could you please rephrase your question or ask about:\n\n• Career options\n• College selection\n• Scholarships\n• Exam preparation\n• Study tips\n• Aptitude testing";
  }

  // Handle career-related queries
  handleCareerQuery(message) {
    if (message.includes('science')) {
      const careers = knowledge.careers.science.slice(0, 3);
      return `Great choice! Here are some popular Science careers:\n\n${careers.map(c => 
        `• ${c.name}: ${c.description}\n  Education: ${c.education}`
      ).join('\n\n')}\n\nExplore more careers in our Career Guide section!`;
    }
    
    if (message.includes('commerce') || message.includes('business')) {
      const careers = knowledge.careers.commerce.slice(0, 3);
      return `Excellent! Here are some popular Commerce careers:\n\n${careers.map(c => 
        `• ${c.name}: ${c.description}\n  Education: ${c.education}`
      ).join('\n\n')}\n\nCheck out our Career Guide for more options!`;
    }
    
    if (message.includes('arts') || message.includes('humanities')) {
      const careers = knowledge.careers.arts.slice(0, 3);
      return `Perfect! Here are some popular Arts careers:\n\n${careers.map(c => 
        `• ${c.name}: ${c.description}\n  Education: ${c.education}`
      ).join('\n\n')}\n\nVisit our Career Guide to explore more!`;
    }

    return "To help you find the right career, I need to know your stream. Are you interested in:\n\n• Science (Engineering, Medicine, Research)\n• Commerce (CA, Banking, Business)\n• Arts (Law, Psychology, Journalism)\n\nOr take our Aptitude Test for personalized recommendations!";
  }

  // Handle stream selection queries
  handleStreamQuery(message) {
    if (message.includes('science')) {
      const stream = knowledge.streams.science;
      return `Science Stream:\n\n📚 Subjects: ${stream.subjects.join(', ')}\n\n💼 Career Options: ${stream.careers.join(', ')}\n\n✅ Eligibility: ${stream.eligibility}\n\nThis stream is perfect if you enjoy problem-solving, experiments, and want to pursue technical careers!`;
    }
    
    if (message.includes('commerce')) {
      const stream = knowledge.streams.commerce;
      return `Commerce Stream:\n\n📚 Subjects: ${stream.subjects.join(', ')}\n\n💼 Career Options: ${stream.careers.join(', ')}\n\n✅ Eligibility: ${stream.eligibility}\n\nIdeal for those interested in business, finance, and entrepreneurship!`;
    }
    
    if (message.includes('arts') || message.includes('humanities')) {
      const stream = knowledge.streams.arts;
      return `Arts/Humanities Stream:\n\n📚 Subjects: ${stream.subjects.join(', ')}\n\n💼 Career Options: ${stream.careers.join(', ')}\n\n✅ Eligibility: ${stream.eligibility}\n\nGreat for creative minds interested in social sciences, law, and communication!`;
    }

    return "Each stream offers unique opportunities:\n\n• Science: Technical & Medical careers\n• Commerce: Business & Finance careers\n• Arts: Social Sciences & Creative careers\n\nWhich stream interests you? Or take our Aptitude Test to find your best fit!";
  }

  // Handle college queries
  handleCollegeQuery(message) {
    return "🎓 Finding the right college is crucial! Our Colleges section provides:\n\n• Top IITs, NITs, and IIMs\n• Medical colleges (AIIMS, JIPMER)\n• Private universities\n• Rankings and placements\n• Fees and admission criteria\n• Cutoff scores\n\nVisit the Colleges section to explore and compare institutions!";
  }

  // Handle scholarship queries
  handleScholarshipQuery() {
    return "💰 Scholarships can help fund your education! We offer information on:\n\n• Merit-based scholarships\n• Need-based financial aid\n• Government schemes\n• Private scholarships\n• Application deadlines\n• Eligibility criteria\n\nCheck our Scholarships section for current opportunities!";
  }

  // Handle exam queries
  handleExamQuery(message) {
    let examInfo = "📝 Important Entrance Exams:\n\n";
    
    if (message.includes('engineering') || message.includes('jee')) {
      examInfo += `Engineering: ${knowledge.exams.engineering.join(', ')}\n\n`;
    } else if (message.includes('medical') || message.includes('neet')) {
      examInfo += `Medical: ${knowledge.exams.medical.join(', ')}\n\n`;
    } else if (message.includes('management') || message.includes('mba') || message.includes('cat')) {
      examInfo += `Management: ${knowledge.exams.management.join(', ')}\n\n`;
    } else if (message.includes('law') || message.includes('clat')) {
      examInfo += `Law: ${knowledge.exams.law.join(', ')}\n\n`;
    } else {
      examInfo += `• Engineering: ${knowledge.exams.engineering.slice(0, 3).join(', ')}\n`;
      examInfo += `• Medical: ${knowledge.exams.medical.join(', ')}\n`;
      examInfo += `• Management: ${knowledge.exams.management.slice(0, 3).join(', ')}\n`;
      examInfo += `• Law: ${knowledge.exams.law.join(', ')}\n\n`;
    }
    
    examInfo += "Use our Learning Hub to prepare with topic-wise courses and practice tests!";
    return examInfo;
  }

  // Handle study tips queries
  handleStudyTipsQuery() {
    const tips = knowledge.studyTips.slice(0, 5);
    return `📖 Effective Study Tips:\n\n${tips.map((tip, i) => `${i + 1}. ${tip}`).join('\n\n')}\n\nExplore our Learning Hub for structured courses and resources!`;
  }

  // Search FAQs
  searchFAQs(message) {
    for (const faq of knowledge.faqs) {
      const questionWords = faq.question.toLowerCase().split(' ');
      const matchCount = questionWords.filter(word => message.includes(word)).length;
      
      if (matchCount >= 3) {
        return `${faq.answer}\n\nNeed more help? Feel free to ask!`;
      }
    }
    return null;
  }

  // Check if message matches any pattern
  matchesPattern(message, patterns) {
    return patterns.some(pattern => message.includes(pattern));
  }

  // Get random response from array
  getRandomResponse(responses) {
    return responses[Math.floor(Math.random() * responses.length)];
  }

  // Get contextual suggestions
  getSuggestions(message) {
    if (message.includes('career')) {
      return ['Tell me about Science careers', 'Commerce career options', 'Arts stream careers'];
    }
    if (message.includes('college')) {
      return ['Top engineering colleges', 'Medical colleges in India', 'MBA colleges'];
    }
    if (message.includes('exam')) {
      return ['JEE preparation tips', 'NEET exam pattern', 'CAT syllabus'];
    }
    if (message.includes('scholarship')) {
      return ['Merit scholarships', 'Government schemes', 'How to apply'];
    }
    
    return [
      'Career guidance',
      'College information',
      'Scholarship opportunities',
      'Study tips'
    ];
  }

  // Clear conversation history
  clearHistory(userId) {
    this.conversationHistory.delete(userId);
  }
}

module.exports = new ChatbotService();
