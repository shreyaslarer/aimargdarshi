// Intelligent Chatbot Service - No API Keys Required
// Uses advanced pattern matching, NLP techniques, and comprehensive knowledge base

class IntelligentChatbot {
  constructor() {
    this.conversationHistory = new Map();
    this.knowledgeBase = this.buildKnowledgeBase();
  }

  buildKnowledgeBase() {
    return {
      // Greetings and basic interactions
      greetings: {
        patterns: ['hello', 'hi', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening', 'namaste'],
        responses: [
          "Hello! I'm your Aim Margdarshi AI assistant. I'm here to help you with career guidance, college information, study tips, and much more. What would you like to know?",
          "Hi there! Welcome to Aim Margdarshi. I can help you explore careers, find colleges, get study tips, and answer your questions. How can I assist you today?",
          "Namaste! I'm here to guide you on your educational journey. Ask me anything about careers, colleges, exams, or studies!"
        ]
      },

      // Career-related comprehensive knowledge
      careers: {
        science: {
          patterns: ['science career', 'pcm', 'pcb', 'engineering', 'medical', 'doctor', 'engineer', 'scientist', 'research'],
          careers: [
            {
              name: 'Software Engineer',
              description: 'Design and develop software applications, websites, and systems. High demand, excellent salary prospects.',
              education: 'B.Tech/B.E. in Computer Science, BCA, MCA',
              skills: ['Programming', 'Problem-solving', 'Logical thinking'],
              salary: '₹4-15 LPA (starting)',
              scope: 'Excellent job opportunities in India and abroad'
            },
            {
              name: 'Doctor (MBBS)',
              description: 'Diagnose and treat patients, save lives, work in hospitals or private practice.',
              education: 'MBBS (5.5 years), MD/MS specialization',
              skills: ['Biology', 'Chemistry', 'Empathy', 'Decision-making'],
              salary: '₹6-20 LPA',
              scope: 'Always in demand, respected profession'
            },
            {
              name: 'Data Scientist',
              description: 'Analyze data, build AI models, help companies make data-driven decisions.',
              education: 'B.Tech, M.Tech, or specialized courses',
              skills: ['Mathematics', 'Statistics', 'Python', 'Machine Learning'],
              salary: '₹6-25 LPA',
              scope: 'Fastest growing field, high demand'
            },
            {
              name: 'Mechanical Engineer',
              description: 'Design machines, engines, and mechanical systems.',
              education: 'B.Tech/B.E. in Mechanical Engineering',
              skills: ['Physics', 'Mathematics', 'CAD software'],
              salary: '₹3-10 LPA',
              scope: 'Core engineering, manufacturing, automotive'
            },
            {
              name: 'Pharmacist',
              description: 'Dispense medications, advise on drug usage, work in hospitals or pharmacies.',
              education: 'B.Pharm (4 years), M.Pharm',
              skills: ['Chemistry', 'Biology', 'Attention to detail'],
              salary: '₹3-8 LPA',
              scope: 'Healthcare sector, pharmaceutical companies'
            }
          ]
        },
        commerce: {
          patterns: ['commerce career', 'business', 'ca', 'chartered accountant', 'mba', 'finance', 'accounting', 'banking'],
          careers: [
            {
              name: 'Chartered Accountant (CA)',
              description: 'Handle financial audits, taxation, accounting for companies.',
              education: 'CA Foundation, Intermediate, Final (3-5 years)',
              skills: ['Accounting', 'Taxation', 'Financial analysis'],
              salary: '₹6-20 LPA',
              scope: 'Highly respected, excellent career growth'
            },
            {
              name: 'Investment Banker',
              description: 'Help companies raise capital, manage investments, financial advisory.',
              education: 'MBA in Finance, BBA',
              skills: ['Finance', 'Analysis', 'Communication'],
              salary: '₹8-30 LPA',
              scope: 'High-paying, challenging, growth opportunities'
            },
            {
              name: 'Business Analyst',
              description: 'Analyze business data, identify opportunities, improve processes.',
              education: 'BBA, MBA, B.Com with analytics',
              skills: ['Data analysis', 'Business acumen', 'Excel'],
              salary: '₹4-12 LPA',
              scope: 'Every industry needs business analysts'
            },
            {
              name: 'Company Secretary (CS)',
              description: 'Ensure company compliance with laws, handle legal matters.',
              education: 'CS Foundation, Executive, Professional',
              skills: ['Law', 'Compliance', 'Documentation'],
              salary: '₹5-15 LPA',
              scope: 'Corporate sector, legal compliance'
            },
            {
              name: 'Entrepreneur',
              description: 'Start and run your own business, be your own boss.',
              education: 'BBA, MBA (helpful but not mandatory)',
              skills: ['Leadership', 'Risk-taking', 'Innovation'],
              salary: 'Unlimited potential',
              scope: 'Create your own opportunities'
            }
          ]
        },
        arts: {
          patterns: ['arts career', 'humanities', 'psychology', 'law', 'journalism', 'social work', 'teaching'],
          careers: [
            {
              name: 'Lawyer',
              description: 'Represent clients in court, provide legal advice, fight for justice.',
              education: 'LLB (3 years after graduation) or 5-year integrated LLB',
              skills: ['Argumentation', 'Research', 'Communication'],
              salary: '₹3-20 LPA (varies widely)',
              scope: 'Courts, corporate law, legal firms'
            },
            {
              name: 'Psychologist',
              description: 'Help people with mental health, counseling, therapy.',
              education: 'BA/BSc Psychology, MA, M.Phil, PhD',
              skills: ['Empathy', 'Listening', 'Analysis'],
              salary: '₹3-10 LPA',
              scope: 'Growing field, hospitals, schools, private practice'
            },
            {
              name: 'Journalist',
              description: 'Report news, investigate stories, work in media.',
              education: 'BA Journalism, Mass Communication',
              skills: ['Writing', 'Research', 'Communication'],
              salary: '₹3-12 LPA',
              scope: 'News channels, newspapers, digital media'
            },
            {
              name: 'Civil Services (IAS/IPS)',
              description: 'Serve the nation, become district collector, police officer, diplomat.',
              education: 'Any graduation + UPSC exam',
              skills: ['General knowledge', 'Leadership', 'Decision-making'],
              salary: '₹56,000-2.5 lakh/month',
              scope: 'Most prestigious career in India'
            },
            {
              name: 'Content Writer',
              description: 'Write articles, blogs, marketing content for websites and companies.',
              education: 'BA English, Journalism, or any degree',
              skills: ['Writing', 'Creativity', 'SEO knowledge'],
              salary: '₹2-8 LPA',
              scope: 'Digital marketing, freelancing, companies'
            }
          ]
        }
      },

      // College information
      colleges: {
        patterns: ['college', 'university', 'iit', 'nit', 'aiims', 'iim', 'admission', 'best college'],
        info: {
          engineering: [
            'IIT Bombay, Delhi, Madras, Kanpur, Kharagpur - Top 5 IITs',
            'NIT Trichy, Surathkal, Warangal - Premier NITs',
            'BITS Pilani - Excellent private engineering college',
            'VIT Vellore, Manipal - Good private options',
            'Admission through JEE Main, JEE Advanced, BITSAT'
          ],
          medical: [
            'AIIMS Delhi - Best medical college in India',
            'JIPMER Puducherry - Premier medical institute',
            'CMC Vellore - Top private medical college',
            'AFMC Pune - Armed Forces Medical College',
            'Admission through NEET UG exam'
          ],
          management: [
            'IIM Ahmedabad, Bangalore, Calcutta - Top IIMs',
            'FMS Delhi, XLRI Jamshedpur - Excellent B-schools',
            'ISB Hyderabad - Top for experienced professionals',
            'Admission through CAT, XAT, GMAT exams'
          ],
          law: [
            'NLSIU Bangalore - Best law school',
            'NALSAR Hyderabad, NUJS Kolkata - Top NLUs',
            'Admission through CLAT exam'
          ]
        }
      },

      // Exam preparation
      exams: {
        patterns: ['exam', 'jee', 'neet', 'cat', 'upsc', 'preparation', 'how to prepare', 'study'],
        info: {
          jee: {
            name: 'JEE Main & Advanced',
            for: 'Engineering admissions (IITs, NITs, IIITs)',
            subjects: 'Physics, Chemistry, Mathematics',
            tips: [
              'Start preparation from Class 11',
              'Focus on NCERT thoroughly',
              'Practice previous year papers',
              'Take regular mock tests',
              'Understand concepts, don\'t just memorize',
              'Time management is crucial'
            ]
          },
          neet: {
            name: 'NEET UG',
            for: 'Medical admissions (MBBS, BDS)',
            subjects: 'Physics, Chemistry, Biology',
            tips: [
              'NCERT is the bible for NEET',
              'Biology needs thorough reading',
              'Practice MCQs daily',
              'Revise regularly',
              'Focus on weak areas',
              'Stay healthy and stress-free'
            ]
          },
          cat: {
            name: 'CAT (Common Admission Test)',
            for: 'MBA admissions (IIMs, top B-schools)',
            sections: 'Verbal Ability, Data Interpretation, Quantitative Aptitude',
            tips: [
              'Read newspapers daily',
              'Practice mental math',
              'Take sectional tests',
              'Improve reading speed',
              'Learn shortcuts and tricks'
            ]
          }
        }
      },

      // Study tips and techniques
      studyTips: {
        patterns: ['study tips', 'how to study', 'concentration', 'focus', 'time management', 'memory'],
        tips: [
          {
            title: 'Pomodoro Technique',
            description: 'Study for 25 minutes, take 5-minute break. After 4 sessions, take 15-30 minute break. Improves focus and prevents burnout.'
          },
          {
            title: 'Active Recall',
            description: 'Instead of re-reading, try to recall information from memory. Much more effective for long-term retention.'
          },
          {
            title: 'Spaced Repetition',
            description: 'Review material at increasing intervals (1 day, 3 days, 1 week, 1 month). Helps move information to long-term memory.'
          },
          {
            title: 'Feynman Technique',
            description: 'Explain concepts in simple language as if teaching someone. Identifies gaps in understanding.'
          },
          {
            title: 'Mind Mapping',
            description: 'Create visual diagrams connecting related concepts. Great for subjects with lots of interconnected information.'
          },
          {
            title: 'Practice Testing',
            description: 'Regularly test yourself with practice questions. Identifies weak areas and improves exam performance.'
          }
        ]
      },

      // Scholarships
      scholarships: {
        patterns: ['scholarship', 'financial aid', 'funding', 'money', 'fees'],
        info: [
          {
            name: 'National Scholarship Portal',
            description: 'Central government scholarships for SC/ST/OBC/Minorities',
            website: 'scholarships.gov.in',
            eligibility: 'Based on category and income'
          },
          {
            name: 'Merit-cum-Means Scholarship',
            description: 'For students with good marks and low family income',
            amount: '₹20,000-1,00,000 per year',
            eligibility: 'Above 80% marks, family income < ₹6 lakh'
          },
          {
            name: 'INSPIRE Scholarship',
            description: 'For top 1% students in Class 12 pursuing science',
            amount: '₹80,000 per year',
            eligibility: 'Top 1% in Class 12 boards'
          },
          {
            name: 'Post-Matric Scholarship',
            description: 'For SC/ST students after Class 10',
            amount: 'Varies by course',
            eligibility: 'SC/ST category, family income < ₹2.5 lakh'
          }
        ]
      },

      // General knowledge and subjects
      subjects: {
        physics: {
          patterns: ['physics', 'newton', 'mechanics', 'thermodynamics', 'optics'],
          topics: {
            'Newton\'s Laws': 'First Law: Object at rest stays at rest. Second Law: F=ma. Third Law: Every action has equal and opposite reaction.',
            'Thermodynamics': 'Study of heat and energy. Laws govern energy conservation and entropy.',
            'Optics': 'Study of light. Reflection, refraction, lenses, mirrors.',
            'Electricity': 'Flow of electric charge. Ohm\'s Law: V=IR. Power: P=VI.'
          }
        },
        chemistry: {
          patterns: ['chemistry', 'periodic table', 'organic', 'inorganic', 'chemical'],
          topics: {
            'Periodic Table': '118 elements organized by atomic number. Groups have similar properties.',
            'Organic Chemistry': 'Study of carbon compounds. Hydrocarbons, functional groups, reactions.',
            'Acids and Bases': 'Acids donate H+, bases accept H+. pH scale measures acidity (0-14).',
            'Chemical Bonding': 'Ionic (transfer electrons), Covalent (share electrons), Metallic.'
          }
        },
        mathematics: {
          patterns: ['math', 'algebra', 'calculus', 'geometry', 'trigonometry'],
          topics: {
            'Algebra': 'Study of mathematical symbols and rules. Equations, polynomials, functions.',
            'Calculus': 'Study of change. Differentiation (rate of change), Integration (area under curve).',
            'Geometry': 'Study of shapes. Triangles, circles, polygons, theorems.',
            'Trigonometry': 'Study of triangles. Sin, Cos, Tan ratios. Used in physics and engineering.'
          }
        }
      },

      // Motivational and personal guidance
      motivation: {
        patterns: ['confused', 'stressed', 'worried', 'anxious', 'pressure', 'motivation', 'inspire'],
        responses: [
          "It's completely normal to feel confused about your future. Take it one step at a time. Explore different options, talk to people in various fields, and remember - there's no single 'right' path. Your journey is unique!",
          "Feeling stressed about exams? Remember: Your worth is not defined by marks. Do your best, stay consistent, and take care of your mental health. Success comes to those who persevere!",
          "Every successful person has faced doubts and failures. What matters is getting back up. Believe in yourself, work hard, and stay focused on your goals. You've got this!",
          "Pressure from family and society is real, but remember - it's YOUR life. Choose a path that excites you, not just what others expect. Passion + Hard work = Success!"
        ]
      }
    };
  }

  // Advanced text processing
  processText(text) {
    return text
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ') // Remove punctuation
      .replace(/\s+/g, ' ') // Normalize spaces
      .trim();
  }

  // Calculate similarity between two texts
  calculateSimilarity(text1, text2) {
    const words1 = new Set(text1.split(' '));
    const words2 = new Set(text2.split(' '));
    const intersection = new Set([...words1].filter(x => words2.has(x)));
    const union = new Set([...words1, ...words2]);
    return intersection.size / union.size;
  }

  // Find best matching pattern
  findBestMatch(userMessage, patterns) {
    const processed = this.processText(userMessage);
    let bestMatch = { score: 0, pattern: null };

    for (const pattern of patterns) {
      const score = this.calculateSimilarity(processed, pattern);
      if (score > bestMatch.score) {
        bestMatch = { score, pattern };
      }
      
      // Also check if pattern is contained in message
      if (processed.includes(pattern)) {
        bestMatch.score = Math.max(bestMatch.score, 0.8);
        bestMatch.pattern = pattern;
      }
    }

    return bestMatch;
  }

  // Generate intelligent response
  async generateResponse(userId, userMessage) {
    const processed = this.processText(userMessage);
    
    // Store conversation
    if (!this.conversationHistory.has(userId)) {
      this.conversationHistory.set(userId, []);
    }
    const history = this.conversationHistory.get(userId);
    history.push({ role: 'user', message: userMessage, timestamp: new Date() });

    let response = null;
    let suggestions = [];

    // Check greetings
    const greetingMatch = this.findBestMatch(processed, this.knowledgeBase.greetings.patterns);
    if (greetingMatch.score > 0.3) {
      response = this.knowledgeBase.greetings.responses[Math.floor(Math.random() * this.knowledgeBase.greetings.responses.length)];
      suggestions = ['Career guidance', 'College information', 'Study tips', 'Exam preparation'];
    }

    // Check career queries
    if (!response) {
      for (const [stream, data] of Object.entries(this.knowledgeBase.careers)) {
        const match = this.findBestMatch(processed, data.patterns);
        if (match.score > 0.2) {
          response = this.formatCareerResponse(stream, data.careers);
          suggestions = [`More ${stream} careers`, 'College options', 'Exam requirements'];
          break;
        }
      }
    }

    // Check college queries
    if (!response && this.findBestMatch(processed, this.knowledgeBase.colleges.patterns).score > 0.2) {
      response = this.formatCollegeResponse();
      suggestions = ['Engineering colleges', 'Medical colleges', 'Admission process'];
    }

    // Check exam queries
    if (!response && this.findBestMatch(processed, this.knowledgeBase.exams.patterns).score > 0.2) {
      response = this.formatExamResponse(processed);
      suggestions = ['JEE preparation', 'NEET tips', 'Study schedule'];
    }

    // Check study tips
    if (!response && this.findBestMatch(processed, this.knowledgeBase.studyTips.patterns).score > 0.2) {
      response = this.formatStudyTipsResponse();
      suggestions = ['Time management', 'Memory techniques', 'Exam strategies'];
    }

    // Check scholarships
    if (!response && this.findBestMatch(processed, this.knowledgeBase.scholarships.patterns).score > 0.2) {
      response = this.formatScholarshipResponse();
      suggestions = ['Merit scholarships', 'Government schemes', 'Eligibility criteria'];
    }

    // Check subject queries
    if (!response) {
      for (const [subject, data] of Object.entries(this.knowledgeBase.subjects)) {
        const match = this.findBestMatch(processed, data.patterns);
        if (match.score > 0.2) {
          response = this.formatSubjectResponse(subject, data.topics);
          suggestions = [`More about ${subject}`, 'Study resources', 'Practice questions'];
          break;
        }
      }
    }

    // Check motivation/personal guidance
    if (!response && this.findBestMatch(processed, this.knowledgeBase.motivation.patterns).score > 0.2) {
      response = this.knowledgeBase.motivation.responses[Math.floor(Math.random() * this.knowledgeBase.motivation.responses.length)];
      suggestions = ['Career counseling', 'Study tips', 'Talk to mentor'];
    }

    // Default response if no match
    if (!response) {
      response = this.generateDefaultResponse(processed);
      suggestions = ['Career options', 'College information', 'Study guidance', 'Exam preparation'];
    }

    // Store response
    history.push({ role: 'assistant', message: response, timestamp: new Date() });
    
    // Keep only last 10 messages
    if (history.length > 10) {
      history.splice(0, history.length - 10);
    }

    return {
      message: response,
      timestamp: new Date(),
      suggestions
    };
  }

  formatCareerResponse(stream, careers) {
    const selectedCareers = careers.slice(0, 3);
    let response = `Great question! Here are some excellent ${stream} career options:\n\n`;
    
    selectedCareers.forEach((career, index) => {
      response += `${index + 1}. **${career.name}**\n`;
      response += `   ${career.description}\n`;
      response += `   📚 Education: ${career.education}\n`;
      response += `   💰 Salary: ${career.salary}\n`;
      response += `   🎯 Scope: ${career.scope}\n\n`;
    });
    
    response += `Want to know more about any specific career? Just ask! You can also explore our Career Guide section for detailed information.`;
    return response;
  }

  formatCollegeResponse() {
    const kb = this.knowledgeBase.colleges.info;
    return `🎓 **Top Colleges in India:**\n\n` +
      `**Engineering:**\n${kb.engineering.join('\n')}\n\n` +
      `**Medical:**\n${kb.medical.join('\n')}\n\n` +
      `**Management:**\n${kb.management.join('\n')}\n\n` +
      `**Law:**\n${kb.law.join('\n')}\n\n` +
      `Visit our Colleges section for detailed information, rankings, and admission criteria!`;
  }

  formatExamResponse(query) {
    const kb = this.knowledgeBase.exams.info;
    let exam = null;
    
    if (query.includes('jee')) exam = kb.jee;
    else if (query.includes('neet')) exam = kb.neet;
    else if (query.includes('cat')) exam = kb.cat;
    
    if (exam) {
      return `📝 **${exam.name}**\n\n` +
        `**Purpose:** ${exam.for}\n` +
        `**Subjects:** ${exam.subjects || exam.sections}\n\n` +
        `**Preparation Tips:**\n${exam.tips.map((tip, i) => `${i + 1}. ${tip}`).join('\n')}\n\n` +
        `Stay consistent, practice regularly, and believe in yourself! 💪`;
    }
    
    return `📝 **Major Entrance Exams in India:**\n\n` +
      `• **JEE Main/Advanced** - Engineering (IITs, NITs)\n` +
      `• **NEET UG** - Medical (MBBS, BDS)\n` +
      `• **CAT** - MBA (IIMs)\n` +
      `• **CLAT** - Law (NLUs)\n` +
      `• **UPSC CSE** - Civil Services\n\n` +
      `Ask me about any specific exam for detailed preparation tips!`;
  }

  formatStudyTipsResponse() {
    const tips = this.knowledgeBase.studyTips.tips.slice(0, 4);
    let response = `📚 **Effective Study Techniques:**\n\n`;
    
    tips.forEach((tip, index) => {
      response += `${index + 1}. **${tip.title}**\n   ${tip.description}\n\n`;
    });
    
    response += `Remember: Consistency beats intensity. Study smart, not just hard! 🎯`;
    return response;
  }

  formatScholarshipResponse() {
    const scholarships = this.knowledgeBase.scholarships.info.slice(0, 3);
    let response = `💰 **Scholarship Opportunities:**\n\n`;
    
    scholarships.forEach((sch, index) => {
      response += `${index + 1}. **${sch.name}**\n`;
      response += `   ${sch.description}\n`;
      if (sch.amount) response += `   Amount: ${sch.amount}\n`;
      response += `   Eligibility: ${sch.eligibility}\n\n`;
    });
    
    response += `Check our Scholarships section for more opportunities and application details!`;
    return response;
  }

  formatSubjectResponse(subject, topics) {
    const topicEntries = Object.entries(topics).slice(0, 3);
    let response = `📖 **${subject.charAt(0).toUpperCase() + subject.slice(1)} - Key Topics:**\n\n`;
    
    topicEntries.forEach(([topic, explanation]) => {
      response += `**${topic}:**\n${explanation}\n\n`;
    });
    
    response += `Need more help with ${subject}? Check out our Learning Hub for detailed lessons and practice questions!`;
    return response;
  }

  generateDefaultResponse(query) {
    const responses = [
      `That's an interesting question! While I may not have specific information about "${query}", I can help you with:\n\n• Career guidance and exploration\n• College and university information\n• Study tips and exam preparation\n• Scholarships and financial aid\n• Subject explanations\n\nWhat would you like to know more about?`,
      
      `I'm here to help with educational guidance! I can assist you with:\n\n✓ Choosing the right career path\n✓ Finding best colleges\n✓ Exam preparation strategies\n✓ Study techniques\n✓ Scholarship opportunities\n\nFeel free to ask me anything related to education and careers!`,
      
      `Great question! I specialize in educational guidance. I can help you with:\n\n📚 Career options in Science, Commerce, Arts\n🎓 Top colleges and universities\n📝 Entrance exam preparation\n💡 Study tips and techniques\n💰 Scholarships and funding\n\nWhat specific area would you like to explore?`
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  }

  clearHistory(userId) {
    this.conversationHistory.delete(userId);
  }
}

module.exports = new IntelligentChatbot();
