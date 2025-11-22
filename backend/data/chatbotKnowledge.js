// Chatbot Knowledge Base for Aim Margdarshi
// This dataset contains information about the platform and educational guidance

const chatbotKnowledge = {
  // Platform Information
  platform: {
    name: "Aim Margdarshi",
    purpose: "Career guidance and educational platform for students",
    features: [
      "Career exploration and recommendations",
      "College information and comparisons",
      "Scholarship opportunities",
      "Learning resources and courses",
      "Aptitude tests and assessments",
      "Personalized learning paths"
    ]
  },

  // Career Guidance
  careers: {
    science: [
      { name: "Doctor", description: "Medical professional treating patients", education: "MBBS, MD", skills: ["Biology", "Chemistry", "Empathy"] },
      { name: "Engineer", description: "Design and build solutions", education: "B.Tech, M.Tech", skills: ["Mathematics", "Physics", "Problem-solving"] },
      { name: "Research Scientist", description: "Conduct scientific research", education: "PhD in Science", skills: ["Research", "Analysis", "Critical thinking"] },
      { name: "Pharmacist", description: "Medication expert", education: "B.Pharm, M.Pharm", skills: ["Chemistry", "Healthcare", "Attention to detail"] }
    ],
    commerce: [
      { name: "Chartered Accountant", description: "Financial expert and auditor", education: "CA certification", skills: ["Accounting", "Finance", "Analysis"] },
      { name: "Business Analyst", description: "Analyze business data", education: "BBA, MBA", skills: ["Analytics", "Business", "Communication"] },
      { name: "Investment Banker", description: "Financial advisory", education: "MBA Finance", skills: ["Finance", "Markets", "Strategy"] },
      { name: "Entrepreneur", description: "Start and run businesses", education: "Business degree", skills: ["Leadership", "Innovation", "Risk-taking"] }
    ],
    arts: [
      { name: "Psychologist", description: "Mental health professional", education: "MA Psychology, PhD", skills: ["Empathy", "Analysis", "Communication"] },
      { name: "Journalist", description: "Report news and stories", education: "BA Journalism", skills: ["Writing", "Research", "Communication"] },
      { name: "Lawyer", description: "Legal professional", education: "LLB, LLM", skills: ["Law", "Argumentation", "Research"] },
      { name: "Social Worker", description: "Help communities", education: "MSW", skills: ["Empathy", "Organization", "Communication"] }
    ]
  },

  // Educational Streams
  streams: {
    science: {
      subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
      careers: ["Engineering", "Medicine", "Research", "Technology"],
      eligibility: "10+2 with Science subjects"
    },
    commerce: {
      subjects: ["Accountancy", "Business Studies", "Economics"],
      careers: ["CA", "MBA", "Banking", "Finance"],
      eligibility: "10+2 with Commerce subjects"
    },
    arts: {
      subjects: ["History", "Political Science", "Psychology", "Literature"],
      careers: ["Law", "Journalism", "Psychology", "Civil Services"],
      eligibility: "10+2 with Arts subjects"
    }
  },

  // Common Questions & Answers
  faqs: [
    {
      question: "How do I choose the right career?",
      answer: "Take our aptitude test to discover your strengths and interests. Explore different career options in your stream, research job prospects, and consider your passion and skills."
    },
    {
      question: "What is the difference between science and commerce streams?",
      answer: "Science stream focuses on Physics, Chemistry, Math, and Biology, leading to careers in engineering, medicine, and research. Commerce focuses on business, finance, and economics, leading to careers in CA, banking, and management."
    },
    {
      question: "How can I find scholarships?",
      answer: "Check our Scholarships section for merit-based, need-based, and government scholarships. We provide information on eligibility, deadlines, and application processes."
    },
    {
      question: "What are the best colleges in India?",
      answer: "Explore our Colleges section to find top institutions. We provide rankings, fees, placements, and admission criteria for IITs, NITs, IIMs, medical colleges, and more."
    },
    {
      question: "How do I prepare for entrance exams?",
      answer: "Use our Learning Hub for subject-wise courses, practice tests, and study materials. Follow a structured study plan and take regular mock tests."
    },
    {
      question: "What is an aptitude test?",
      answer: "An aptitude test assesses your natural abilities, interests, and personality traits to suggest suitable career paths. Take our test to get personalized recommendations."
    }
  ],

  // Study Tips
  studyTips: [
    "Create a consistent study schedule and stick to it",
    "Take regular breaks using the Pomodoro technique (25 min study, 5 min break)",
    "Practice active recall instead of passive reading",
    "Use our topic-wise courses to master concepts step by step",
    "Take mock tests regularly to track your progress",
    "Join study groups for collaborative learning",
    "Focus on understanding concepts rather than memorization",
    "Review your mistakes and learn from them"
  ],

  // Exam Information
  exams: {
    engineering: ["JEE Main", "JEE Advanced", "BITSAT", "VITEEE", "State CETs"],
    medical: ["NEET UG", "AIIMS", "JIPMER"],
    management: ["CAT", "XAT", "SNAP", "MAT", "CMAT"],
    law: ["CLAT", "AILET", "LSAT"],
    general: ["CUET", "State University Exams"]
  },

  // Greetings and Responses
  greetings: {
    hello: ["Hello! I'm your Aim Margdarshi assistant. How can I help you with your career and education today?"],
    hi: ["Hi there! Ready to explore your career options? Ask me anything!"],
    help: ["I can help you with career guidance, college information, scholarships, study resources, and exam preparation. What would you like to know?"],
    thanks: ["You're welcome! Feel free to ask if you need more help.", "Happy to help! Good luck with your studies!"]
  }
};

module.exports = chatbotKnowledge;
