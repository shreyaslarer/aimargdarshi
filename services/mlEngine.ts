/**
 * Client-Side ML Engine
 * Generates personalized learning paths directly in the app
 * No backend required - works offline!
 */

interface AptitudeScores {
  science: number;
  commerce: number;
  arts: number;
  humanities: number;
  vocational: number;
}

interface Topic {
  topicId: string;
  name: string;
  order: number;
  duration: number;
  difficulty: string;
  status: string;
  prerequisite: string | null;
  description: string;
}

interface Subject {
  subjectId: string;
  name: string;
  priority: string;
  order: number;
  reason: string;
  totalTopics: number;
  estimatedHours: number;
  topics: Topic[];
}

interface LearningPath {
  stream: string;
  confidence: number;
  learningStyle: {
    type: string;
    description: string;
    recommendation: string;
    pace: string;
    tip: string;
  };
  difficulty: string;
  subjects: Subject[];
  totalSubjects: number;
  totalTopics: number;
  estimatedTotalHours: number;
  milestones: any[];
  studyRecommendations: any;
}

// Complete topic database
const TOPIC_DATABASE: Record<string, any[]> = {
  physics: [
    { id: 'physics-1', name: 'Introduction to Physics', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'physics-2', name: 'Mechanics Fundamentals', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'physics-3', name: 'Laws of Motion', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'physics-4', name: 'Work, Energy & Power', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'physics-5', name: 'Thermodynamics', duration: 35, difficulty: 'intermediate', order: 5 },
    { id: 'physics-6', name: 'Waves and Optics', duration: 30, difficulty: 'advanced', order: 6 },
    { id: 'physics-7', name: 'Electricity & Magnetism', duration: 40, difficulty: 'advanced', order: 7 },
    { id: 'physics-8', name: 'Modern Physics', duration: 35, difficulty: 'advanced', order: 8 },
  ],
  chemistry: [
    { id: 'chemistry-1', name: 'Introduction to Chemistry', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'chemistry-2', name: 'Atomic Structure', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'chemistry-3', name: 'Chemical Bonding', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'chemistry-4', name: 'States of Matter', duration: 25, difficulty: 'intermediate', order: 4 },
    { id: 'chemistry-5', name: 'Chemical Reactions', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'chemistry-6', name: 'Organic Chemistry Basics', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'chemistry-7', name: 'Electrochemistry', duration: 30, difficulty: 'advanced', order: 7 },
    { id: 'chemistry-8', name: 'Chemical Kinetics', duration: 35, difficulty: 'advanced', order: 8 },
  ],
  mathematics: [
    { id: 'math-1', name: 'Number Systems', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'math-2', name: 'Algebra Fundamentals', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'math-3', name: 'Linear Equations', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'math-4', name: 'Quadratic Equations', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'math-5', name: 'Trigonometry', duration: 35, difficulty: 'intermediate', order: 5 },
    { id: 'math-6', name: 'Calculus Introduction', duration: 40, difficulty: 'advanced', order: 6 },
    { id: 'math-7', name: 'Differential Calculus', duration: 40, difficulty: 'advanced', order: 7 },
    { id: 'math-8', name: 'Integral Calculus', duration: 40, difficulty: 'advanced', order: 8 },
  ],
  biology: [
    { id: 'biology-1', name: 'Introduction to Biology', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'biology-2', name: 'Cell Structure', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'biology-3', name: 'Cell Division', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'biology-4', name: 'Genetics Basics', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'biology-5', name: 'Evolution', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'biology-6', name: 'Human Physiology', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'biology-7', name: 'Ecology', duration: 30, difficulty: 'advanced', order: 7 },
    { id: 'biology-8', name: 'Biotechnology', duration: 35, difficulty: 'advanced', order: 8 },
  ],
  accountancy: [
    { id: 'acc-1', name: 'Introduction to Accounting', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'acc-2', name: 'Accounting Equation', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'acc-3', name: 'Journal Entries', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'acc-4', name: 'Ledger & Trial Balance', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'acc-5', name: 'Financial Statements', duration: 35, difficulty: 'intermediate', order: 5 },
    { id: 'acc-6', name: 'Depreciation', duration: 30, difficulty: 'advanced', order: 6 },
    { id: 'acc-7', name: 'Partnership Accounts', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'acc-8', name: 'Company Accounts', duration: 40, difficulty: 'advanced', order: 8 },
  ],
  economics: [
    { id: 'econ-1', name: 'Introduction to Economics', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'econ-2', name: 'Microeconomics Basics', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'econ-3', name: 'Demand & Supply', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'econ-4', name: 'Market Structures', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'econ-5', name: 'Macroeconomics Basics', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'econ-6', name: 'National Income', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'econ-7', name: 'Money & Banking', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'econ-8', name: 'International Trade', duration: 35, difficulty: 'advanced', order: 8 },
  ],
  'business-studies': [
    { id: 'bus-1', name: 'Introduction to Business', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'bus-2', name: 'Business Environment', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'bus-3', name: 'Management Principles', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'bus-4', name: 'Marketing Basics', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'bus-5', name: 'Human Resource Management', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'bus-6', name: 'Financial Management', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'bus-7', name: 'Business Strategy', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'bus-8', name: 'Entrepreneurship', duration: 30, difficulty: 'advanced', order: 8 },
  ],
  literature: [
    { id: 'lit-1', name: 'Introduction to Literature', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'lit-2', name: 'Poetry Basics', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'lit-3', name: 'Prose & Fiction', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'lit-4', name: 'Drama & Theatre', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'lit-5', name: 'Literary Devices', duration: 25, difficulty: 'intermediate', order: 5 },
    { id: 'lit-6', name: 'World Literature', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'lit-7', name: 'Critical Analysis', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'lit-8', name: 'Creative Writing', duration: 30, difficulty: 'advanced', order: 8 },
  ],
  psychology: [
    { id: 'psy-1', name: 'Introduction to Psychology', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'psy-2', name: 'Biological Psychology', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'psy-3', name: 'Cognitive Psychology', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'psy-4', name: 'Developmental Psychology', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'psy-5', name: 'Social Psychology', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'psy-6', name: 'Abnormal Psychology', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'psy-7', name: 'Research Methods', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'psy-8', name: 'Applied Psychology', duration: 35, difficulty: 'advanced', order: 8 },
  ],
  electrical: [
    { id: 'elec-1', name: 'Electrical Safety', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'elec-2', name: 'Basic Circuits', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'elec-3', name: 'Ohms Law', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'elec-4', name: 'AC/DC Circuits', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'elec-5', name: 'Electrical Wiring', duration: 35, difficulty: 'intermediate', order: 5 },
    { id: 'elec-6', name: 'Motors & Generators', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'elec-7', name: 'Power Systems', duration: 40, difficulty: 'advanced', order: 7 },
    { id: 'elec-8', name: 'Industrial Electrical', duration: 40, difficulty: 'advanced', order: 8 },
  ],
  history: [
    { id: 'hist-1', name: 'Introduction to History', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'hist-2', name: 'Ancient Civilizations', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'hist-3', name: 'Medieval Period', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'hist-4', name: 'Renaissance Era', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'hist-5', name: 'Industrial Revolution', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'hist-6', name: 'World Wars', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'hist-7', name: 'Modern History', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'hist-8', name: 'Contemporary World', duration: 30, difficulty: 'advanced', order: 8 },
  ],
  'fine-arts': [
    { id: 'art-1', name: 'Introduction to Art', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'art-2', name: 'Drawing Basics', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'art-3', name: 'Color Theory', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'art-4', name: 'Painting Techniques', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'art-5', name: 'Composition & Design', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'art-6', name: 'Digital Art', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'art-7', name: 'Art History', duration: 30, difficulty: 'advanced', order: 7 },
    { id: 'art-8', name: 'Portfolio Development', duration: 35, difficulty: 'advanced', order: 8 },
  ],
  music: [
    { id: 'music-1', name: 'Introduction to Music', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'music-2', name: 'Music Theory Basics', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'music-3', name: 'Rhythm & Tempo', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'music-4', name: 'Melody & Harmony', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'music-5', name: 'Instrument Practice', duration: 35, difficulty: 'intermediate', order: 5 },
    { id: 'music-6', name: 'Music Composition', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'music-7', name: 'Performance Skills', duration: 40, difficulty: 'advanced', order: 7 },
    { id: 'music-8', name: 'Music Production', duration: 35, difficulty: 'advanced', order: 8 },
  ],
  sociology: [
    { id: 'soc-1', name: 'Introduction to Sociology', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'soc-2', name: 'Social Structures', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'soc-3', name: 'Culture & Society', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'soc-4', name: 'Social Institutions', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'soc-5', name: 'Social Change', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'soc-6', name: 'Research Methods', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'soc-7', name: 'Social Problems', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'soc-8', name: 'Applied Sociology', duration: 30, difficulty: 'advanced', order: 8 },
  ],
  'political-science': [
    { id: 'pol-1', name: 'Introduction to Politics', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'pol-2', name: 'Political Theory', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'pol-3', name: 'Government Systems', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'pol-4', name: 'Democracy & Rights', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'pol-5', name: 'International Relations', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'pol-6', name: 'Public Policy', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'pol-7', name: 'Political Economy', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'pol-8', name: 'Comparative Politics', duration: 35, difficulty: 'advanced', order: 8 },
  ],
  philosophy: [
    { id: 'phil-1', name: 'Introduction to Philosophy', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'phil-2', name: 'Logic & Reasoning', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'phil-3', name: 'Ethics & Morality', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'phil-4', name: 'Metaphysics', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'phil-5', name: 'Epistemology', duration: 30, difficulty: 'intermediate', order: 5 },
    { id: 'phil-6', name: 'Political Philosophy', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'phil-7', name: 'Philosophy of Mind', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'phil-8', name: 'Contemporary Philosophy', duration: 30, difficulty: 'advanced', order: 8 },
  ],
  plumbing: [
    { id: 'plumb-1', name: 'Plumbing Safety', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'plumb-2', name: 'Pipe Systems', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'plumb-3', name: 'Water Supply', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'plumb-4', name: 'Drainage Systems', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'plumb-5', name: 'Fixtures Installation', duration: 35, difficulty: 'intermediate', order: 5 },
    { id: 'plumb-6', name: 'Pipe Fitting', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'plumb-7', name: 'Advanced Plumbing', duration: 40, difficulty: 'advanced', order: 7 },
    { id: 'plumb-8', name: 'Commercial Plumbing', duration: 40, difficulty: 'advanced', order: 8 },
  ],
  carpentry: [
    { id: 'carp-1', name: 'Carpentry Safety', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'carp-2', name: 'Wood Types & Tools', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'carp-3', name: 'Basic Joinery', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'carp-4', name: 'Furniture Making', duration: 35, difficulty: 'intermediate', order: 4 },
    { id: 'carp-5', name: 'Cabinet Making', duration: 35, difficulty: 'intermediate', order: 5 },
    { id: 'carp-6', name: 'Advanced Joinery', duration: 40, difficulty: 'advanced', order: 6 },
    { id: 'carp-7', name: 'Finishing Techniques', duration: 35, difficulty: 'advanced', order: 7 },
    { id: 'carp-8', name: 'Custom Woodwork', duration: 40, difficulty: 'advanced', order: 8 },
  ],
  'computer-repair': [
    { id: 'comp-1', name: 'Computer Basics', duration: 20, difficulty: 'beginner', order: 1 },
    { id: 'comp-2', name: 'Hardware Components', duration: 25, difficulty: 'beginner', order: 2 },
    { id: 'comp-3', name: 'Operating Systems', duration: 30, difficulty: 'intermediate', order: 3 },
    { id: 'comp-4', name: 'Troubleshooting', duration: 30, difficulty: 'intermediate', order: 4 },
    { id: 'comp-5', name: 'Hardware Repair', duration: 35, difficulty: 'intermediate', order: 5 },
    { id: 'comp-6', name: 'Networking Basics', duration: 35, difficulty: 'advanced', order: 6 },
    { id: 'comp-7', name: 'Software Installation', duration: 30, difficulty: 'advanced', order: 7 },
    { id: 'comp-8', name: 'Advanced Diagnostics', duration: 40, difficulty: 'advanced', order: 8 },
  ],
};

// Subject mapping for each stream
const STREAM_SUBJECTS: Record<string, any[]> = {
  science: [
    { id: 'physics', name: 'Physics' },
    { id: 'chemistry', name: 'Chemistry' },
    { id: 'mathematics', name: 'Mathematics' },
    { id: 'biology', name: 'Biology' },
  ],
  commerce: [
    { id: 'accountancy', name: 'Accountancy' },
    { id: 'economics', name: 'Economics' },
    { id: 'business-studies', name: 'Business Studies' },
    { id: 'mathematics', name: 'Mathematics' },
  ],
  arts: [
    { id: 'literature', name: 'Literature' },
    { id: 'history', name: 'History' },
    { id: 'fine-arts', name: 'Fine Arts' },
    { id: 'music', name: 'Music' },
  ],
  humanities: [
    { id: 'psychology', name: 'Psychology' },
    { id: 'sociology', name: 'Sociology' },
    { id: 'political-science', name: 'Political Science' },
    { id: 'philosophy', name: 'Philosophy' },
  ],
  vocational: [
    { id: 'electrical', name: 'Electrical Work' },
    { id: 'plumbing', name: 'Plumbing' },
    { id: 'carpentry', name: 'Carpentry' },
    { id: 'computer-repair', name: 'Computer Repair' },
  ],
};

class MLEngine {
  /**
   * Main function: Generate complete learning path from aptitude scores
   */
  generateLearningPath(scores: AptitudeScores): LearningPath {
    console.log('🤖 ML Engine: Analyzing aptitude scores...');
    console.log('📊 Scores:', scores);

    // Calculate derived features
    const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
    const avg = total / 5;
    
    const sortedScores = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const primaryStream = sortedScores[0][0];
    const primaryScore = sortedScores[0][1];
    const secondaryStream = sortedScores[1][0];
    const secondaryScore = sortedScores[1][1];
    
    const scoreGap = primaryScore - secondaryScore;
    const percentages: Record<string, number> = {};
    Object.entries(scores).forEach(([key, value]) => {
      percentages[key] = (value / total) * 100;
    });
    
    const variance = this.calculateVariance(Object.values(percentages));
    const aptitudeStrength = Math.min(100, Math.round((primaryScore / 15) * 100));
    
    // Calculate confidence (simulating ML model)
    const confidence = this.calculateConfidence(primaryScore, scoreGap, variance);
    
    console.log(`✅ Predicted Stream: ${primaryStream.toUpperCase()}`);
    console.log(`🎯 Confidence: ${confidence}%`);
    console.log(`💪 Aptitude Strength: ${aptitudeStrength}%`);
    
    // Determine learning style
    const learningStyle = this.determineLearningStyle(variance, scoreGap, aptitudeStrength);
    
    // Determine difficulty
    const difficulty = primaryScore >= 12 ? 'advanced' : primaryScore >= 8 ? 'intermediate' : 'beginner';
    
    // Generate subjects
    const subjects = this.generateSubjects(primaryStream, secondaryStream, secondaryScore);
    
    // Calculate totals
    const totalTopics = subjects.reduce((sum, s) => sum + s.totalTopics, 0);
    const estimatedTotalHours = subjects.reduce((sum, s) => sum + s.estimatedHours, 0);
    
    // Generate milestones
    const milestones = this.generateMilestones(totalTopics);
    
    // Generate study recommendations
    const studyRecommendations = this.generateStudyRecommendations(subjects, learningStyle);
    
    console.log(`📚 Generated ${subjects.length} subjects with ${totalTopics} topics`);
    console.log(`⏱️  Estimated time: ${estimatedTotalHours.toFixed(1)} hours`);
    
    return {
      stream: primaryStream,
      confidence,
      learningStyle,
      difficulty,
      subjects,
      totalSubjects: subjects.length,
      totalTopics,
      estimatedTotalHours,
      milestones,
      studyRecommendations,
    };
  }

  private calculateVariance(values: number[]): number {
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
    const squaredDiffs = values.map(val => Math.pow(val - mean, 2));
    return squaredDiffs.reduce((sum, val) => sum + val, 0) / values.length;
  }

  private calculateConfidence(primaryScore: number, scoreGap: number, variance: number): number {
    let confidence = 70; // Base confidence
    
    // Higher primary score = higher confidence
    confidence += (primaryScore / 15) * 20;
    
    // Larger gap = higher confidence
    if (scoreGap >= 5) confidence += 10;
    else if (scoreGap >= 3) confidence += 5;
    
    // Higher variance = higher confidence (specialist)
    if (variance > 200) confidence += 5;
    
    return Math.min(100, Math.round(confidence));
  }

  private determineLearningStyle(variance: number, scoreGap: number, aptitudeStrength: number) {
    let style: any = {};
    
    if (variance > 200 || scoreGap >= 5) {
      style = {
        type: 'Specialist',
        description: 'You excel in one specific area with deep focus',
        recommendation: 'Deep dive into your strength for mastery',
        pace: 'Fast-paced in core subjects',
      };
    } else if (variance > 100 || scoreGap >= 3) {
      style = {
        type: 'Focused Learner',
        description: 'You have clear strengths in 2-3 areas',
        recommendation: 'Balance between primary and complementary streams',
        pace: 'Moderate with depth',
      };
    } else {
      style = {
        type: 'Versatile Learner',
        description: 'You have balanced abilities across multiple domains',
        recommendation: 'Explore diverse subjects to discover your passion',
        pace: 'Exploratory and adaptive',
      };
    }
    
    // Add personalized tip
    if (aptitudeStrength >= 80) {
      style.tip = 'Challenge yourself with advanced topics and real-world projects';
    } else if (aptitudeStrength >= 60) {
      style.tip = 'Build strong fundamentals while exploring advanced concepts';
    } else {
      style.tip = 'Focus on building confidence with foundational concepts first';
    }
    
    return style;
  }

  private generateSubjects(primaryStream: string, secondaryStream: string, secondaryScore: number): Subject[] {
    const subjects: Subject[] = [];
    const primarySubjects = STREAM_SUBJECTS[primaryStream] || STREAM_SUBJECTS.science;
    
    // Add primary subjects (all 4)
    primarySubjects.forEach((subject, index) => {
      const topics = this.generateTopics(subject.id);
      const estimatedHours = topics.reduce((sum, t) => sum + t.duration, 0) / 60;
      
      subjects.push({
        subjectId: subject.id,
        name: subject.name,
        priority: 'high',
        order: index + 1,
        reason: 'Core subject for your stream',
        totalTopics: topics.length,
        estimatedHours,
        topics,
      });
    });
    
    // Add secondary subjects if strong enough
    if (secondaryScore >= 8) {
      const secondarySubjects = STREAM_SUBJECTS[secondaryStream] || [];
      const numSecondary = secondaryScore >= 10 ? 2 : 1;
      
      secondarySubjects.slice(0, numSecondary).forEach((subject, index) => {
        const topics = this.generateTopics(subject.id, 4); // Only 4 topics for secondary
        const estimatedHours = topics.reduce((sum, t) => sum + t.duration, 0) / 60;
        
        subjects.push({
          subjectId: subject.id,
          name: subject.name,
          priority: 'medium',
          order: primarySubjects.length + index + 1,
          reason: 'Complementary skill from secondary strength',
          totalTopics: topics.length,
          estimatedHours,
          topics,
        });
      });
    }
    
    return subjects;
  }

  private generateTopics(subjectId: string, limit?: number): Topic[] {
    const topicData = TOPIC_DATABASE[subjectId] || TOPIC_DATABASE.physics;
    const topics = limit ? topicData.slice(0, limit) : topicData;
    
    return topics.map((topic, index) => ({
      topicId: topic.id,
      name: topic.name,
      order: topic.order,
      duration: topic.duration,
      difficulty: topic.difficulty,
      status: index === 0 ? 'available' : 'locked',
      prerequisite: index > 0 ? topics[index - 1].name : null,
      description: `Learn ${topic.name} - ${topic.difficulty} level`,
      hasContent: true, // All topics now have full content!
    }));
  }

  private generateMilestones(totalTopics: number) {
    return [
      {
        milestone: 'Foundation Complete',
        description: 'Complete all beginner topics',
        targetTopics: Math.round(totalTopics / 3),
        estimatedWeeks: 2,
      },
      {
        milestone: 'Intermediate Mastery',
        description: 'Complete all intermediate topics',
        targetTopics: Math.round((totalTopics * 2) / 3),
        estimatedWeeks: 4,
      },
      {
        milestone: 'Advanced Proficiency',
        description: 'Complete all advanced topics',
        targetTopics: totalTopics,
        estimatedWeeks: 6,
      },
    ];
  }

  private generateStudyRecommendations(subjects: Subject[], learningStyle: any) {
    return {
      dailyGoal: '30-45 minutes',
      weeklyGoal: '3-4 hours',
      suggestedSchedule: [
        { day: 'Monday', focus: subjects[0]?.name || 'Study', duration: 30 },
        { day: 'Tuesday', focus: subjects[1]?.name || 'Study', duration: 30 },
        { day: 'Wednesday', focus: 'Review & Practice', duration: 30 },
        { day: 'Thursday', focus: subjects[2]?.name || 'Study', duration: 30 },
        { day: 'Friday', focus: subjects[3]?.name || 'Study', duration: 30 },
        { day: 'Saturday', focus: 'Mixed Practice', duration: 45 },
        { day: 'Sunday', focus: 'Rest or Light Review', duration: 15 },
      ],
      tips: [
        `Start with ${subjects[0]?.name} as it's your strongest area`,
        'Complete topics in order - each builds on the previous',
        'Practice regularly for better retention',
        `Your learning style is ${learningStyle.type} - ${learningStyle.recommendation}`,
      ],
    };
  }
}

// Export singleton instance
export const mlEngine = new MLEngine();
export default mlEngine;
