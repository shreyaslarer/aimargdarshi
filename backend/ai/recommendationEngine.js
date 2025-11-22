/**
 * Learning Path Generator
 * Generates personalized learning paths based on student's stream
 */

class RecommendationEngine {
  constructor() {
    // Subject mapping for each stream
    this.streamSubjects = {
      science: [
        { id: 'physics', name: 'Physics', topics: ['physics-mechanics', 'physics-thermodynamics'] },
        { id: 'chemistry', name: 'Chemistry', topics: ['chemistry-basics', 'chemistry-organic'] },
        { id: 'mathematics', name: 'Mathematics', topics: ['math-algebra', 'math-calculus'] },
        { id: 'biology', name: 'Biology', topics: ['biology-cells', 'biology-genetics'] },
      ],
      commerce: [
        { id: 'accountancy', name: 'Accountancy', topics: ['accountancy-basics', 'accountancy-advanced'] },
        { id: 'economics', name: 'Economics', topics: ['economics-micro', 'economics-macro'] },
        { id: 'business-studies', name: 'Business Studies', topics: ['business-management', 'business-marketing'] },
        { id: 'mathematics', name: 'Mathematics', topics: ['math-statistics', 'math-finance'] },
      ],
      arts: [
        { id: 'literature', name: 'Literature', topics: ['literature-poetry', 'literature-prose'] },
        { id: 'history', name: 'History', topics: ['history-ancient', 'history-modern'] },
        { id: 'fine-arts', name: 'Fine Arts', topics: ['art-drawing', 'art-painting'] },
        { id: 'music', name: 'Music', topics: ['music-theory', 'music-practice'] },
      ],
      humanities: [
        { id: 'psychology', name: 'Psychology', topics: ['psychology-intro', 'psychology-social'] },
        { id: 'sociology', name: 'Sociology', topics: ['sociology-basics', 'sociology-research'] },
        { id: 'political-science', name: 'Political Science', topics: ['politics-theory', 'politics-systems'] },
        { id: 'philosophy', name: 'Philosophy', topics: ['philosophy-ethics', 'philosophy-logic'] },
      ],
      vocational: [
        { id: 'electrical', name: 'Electrical Work', topics: ['electrical-basics', 'electrical-wiring'] },
        { id: 'plumbing', name: 'Plumbing', topics: ['plumbing-basics', 'plumbing-advanced'] },
        { id: 'carpentry', name: 'Carpentry', topics: ['carpentry-basics', 'carpentry-furniture'] },
        { id: 'computer-repair', name: 'Computer Repair', topics: ['computer-hardware', 'computer-software'] },
      ],
    };
  }

  /**
   * MAIN FUNCTION: Generate learning path for a stream
   * @param {string} stream - The stream name (science, commerce, arts, humanities, vocational)
   * @returns {object} Complete learning path with subjects and topics
   */
  generateLearningPath(stream) {
    const subjects = this.streamSubjects[stream.toLowerCase()] || this.streamSubjects.science;

    const learningPath = {
      stream: stream,
      subjects: subjects.map((subject) => ({
        subjectId: subject.id,
        name: subject.name,
        totalTopics: subject.topics.length,
        completedTopics: 0,
        overallScore: 0,
        topics: subject.topics.map((topicId, index) => ({
          topicId: topicId,
          name: this.getTopicName(topicId),
          status: index === 0 ? 'available' : 'locked',
          score: 0,
          attempts: 0,
          lastAttempt: null,
          timeSpent: 0,
        })),
      })),
      totalSubjects: subjects.length,
      totalTopics: subjects.reduce((sum, s) => sum + s.topics.length, 0),
      estimatedHours: subjects.reduce((sum, s) => sum + s.topics.length, 0) * 0.5, // 30 min per topic
    };

    return learningPath;
  }

  /**
   * Get human-readable topic name from topicId
   */
  getTopicName(topicId) {
    const topicNames = {
      'physics-mechanics': 'Mechanics Fundamentals',
      'physics-thermodynamics': 'Thermodynamics Basics',
      'chemistry-basics': 'Chemistry Fundamentals',
      'chemistry-organic': 'Organic Chemistry',
      'math-algebra': 'Algebra Basics',
      'math-calculus': 'Introduction to Calculus',
      'biology-cells': 'Cell Biology',
      'biology-genetics': 'Genetics Basics',
      'accountancy-basics': 'Introduction to Accounting',
      'accountancy-advanced': 'Advanced Accounting',
      'economics-micro': 'Microeconomics',
      'economics-macro': 'Macroeconomics',
      'business-management': 'Business Management',
      'business-marketing': 'Marketing Fundamentals',
      'math-statistics': 'Statistics',
      'math-finance': 'Financial Mathematics',
      'literature-poetry': 'Introduction to Poetry',
      'literature-prose': 'Prose and Fiction',
      'history-ancient': 'Ancient History',
      'history-modern': 'Modern History',
      'art-drawing': 'Drawing Basics',
      'art-painting': 'Painting Techniques',
      'music-theory': 'Music Theory',
      'music-practice': 'Music Practice',
      'psychology-intro': 'Introduction to Psychology',
      'psychology-social': 'Social Psychology',
      'sociology-basics': 'Sociology Fundamentals',
      'sociology-research': 'Research Methods',
      'politics-theory': 'Political Theory',
      'politics-systems': 'Political Systems',
      'philosophy-ethics': 'Ethics',
      'philosophy-logic': 'Logic',
      'electrical-basics': 'Electrical Fundamentals',
      'electrical-wiring': 'Electrical Wiring',
      'plumbing-basics': 'Plumbing Basics',
      'plumbing-advanced': 'Advanced Plumbing',
      'carpentry-basics': 'Carpentry Basics',
      'carpentry-furniture': 'Furniture Making',
      'computer-hardware': 'Computer Hardware',
      'computer-software': 'Software Troubleshooting',
    };

    return topicNames[topicId] || topicId;
  }

  /**
   * Calculate variance for learning style detection
   */
  calculateVariance(values) {
    const mean = values.reduce((sum, val) => sum + val, 0) / values.length;
    const squaredDiffs = values.map((val) => Math.pow(val - mean, 2));
    return squaredDiffs.reduce((sum, val) => sum + val, 0) / values.length;
  }

  /**
   * Recommend next topics based on current progress
   */
  recommendNextTopics(progress, limit = 5) {
    const recommendations = [];

    progress.subjects.forEach((subject) => {
      subject.topics.forEach((topic, index) => {
        // Recommend in-progress topics first
        if (topic.status === 'in-progress') {
          recommendations.push({
            subjectId: subject.subjectId,
            subjectName: subject.name,
            topicId: topic.topicId,
            topicName: topic.name,
            reason: 'Continue your current learning',
            priority: 'high',
            difficulty: this.estimateDifficulty(topic, subject),
            estimatedTime: 20,
          });
        }

        // Recommend next locked topic if previous is completed
        if (topic.status === 'locked' && index > 0) {
          const previousTopic = subject.topics[index - 1];
          if (previousTopic.status === 'completed' && previousTopic.score >= 70) {
            recommendations.push({
              subjectId: subject.subjectId,
              subjectName: subject.name,
              topicId: topic.topicId,
              topicName: topic.name,
              reason: 'Ready for next level',
              priority: 'medium',
              difficulty: this.estimateDifficulty(topic, subject),
              estimatedTime: 25,
            });
          }
        }

        // Recommend retrying failed topics
        if (topic.status === 'completed' && topic.score < 70) {
          recommendations.push({
            subjectId: subject.subjectId,
            subjectName: subject.name,
            topicId: topic.topicId,
            topicName: topic.name,
            reason: 'Strengthen weak areas',
            priority: 'high',
            difficulty: 'review',
            estimatedTime: 15,
          });
        }
      });
    });

    // Sort by priority and return top recommendations
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    return recommendations
      .sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority])
      .slice(0, limit);
  }

  /**
   * Estimate topic difficulty based on subject performance
   */
  estimateDifficulty(topic, subject) {
    if (subject.overallScore >= 80) return 'easy';
    if (subject.overallScore >= 60) return 'medium';
    return 'challenging';
  }

  /**
   * Predict student performance on a topic
   */
  predictPerformance(student, topic, subject) {
    let prediction = 50; // Base prediction

    // Factor 1: Subject overall score (40% weight)
    prediction += (subject.overallScore - 50) * 0.4;

    // Factor 2: Recent performance trend (30% weight)
    const recentTopics = subject.topics
      .filter((t) => t.status === 'completed')
      .slice(-3);
    
    if (recentTopics.length > 0) {
      const avgRecent = recentTopics.reduce((sum, t) => sum + t.score, 0) / recentTopics.length;
      prediction += (avgRecent - 50) * 0.3;
    }

    // Factor 3: Study streak (15% weight)
    if (student.studyStreak > 7) prediction += 10;
    else if (student.studyStreak > 3) prediction += 5;

    // Factor 4: Time spent learning (15% weight)
    if (student.totalTimeSpent > 300) prediction += 10; // 5+ hours
    else if (student.totalTimeSpent > 120) prediction += 5; // 2+ hours

    // Normalize to 0-100 range
    return Math.max(0, Math.min(100, Math.round(prediction)));
  }

  /**
   * Generate personalized study plan
   */
  generateStudyPlan(progress, dailyGoalMinutes = 30) {
    const plan = {
      dailyGoal: dailyGoalMinutes,
      weeklyGoal: dailyGoalMinutes * 7,
      recommendedSchedule: [],
      focusAreas: [],
      milestones: [],
    };

    // Identify focus areas (subjects with low scores)
    const weakSubjects = progress.subjects
      .filter((s) => s.overallScore < 60 && s.completedTopics > 0)
      .sort((a, b) => a.overallScore - b.overallScore);

    plan.focusAreas = weakSubjects.slice(0, 2).map((subject) => ({
      subject: subject.name,
      currentScore: subject.overallScore,
      targetScore: 75,
      estimatedDays: Math.ceil((75 - subject.overallScore) / 5),
    }));

    // Generate weekly schedule
    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const subjects = progress.subjects.filter((s) => s.topics.some((t) => t.status !== 'completed'));

    daysOfWeek.forEach((day, index) => {
      const subject = subjects[index % subjects.length];
      plan.recommendedSchedule.push({
        day,
        subject: subject.name,
        duration: dailyGoalMinutes,
        focus: 'Practice and review',
      });
    });

    // Set milestones
    const totalTopics = progress.subjects.reduce((sum, s) => sum + s.totalTopics, 0);
    const completedTopics = progress.subjects.reduce((sum, s) => sum + s.completedTopics, 0);
    const remainingTopics = totalTopics - completedTopics;

    plan.milestones = [
      {
        title: 'Complete 25% of topics',
        target: Math.ceil(totalTopics * 0.25),
        current: completedTopics,
        achieved: completedTopics >= Math.ceil(totalTopics * 0.25),
      },
      {
        title: 'Complete 50% of topics',
        target: Math.ceil(totalTopics * 0.5),
        current: completedTopics,
        achieved: completedTopics >= Math.ceil(totalTopics * 0.5),
      },
      {
        title: 'Complete 75% of topics',
        target: Math.ceil(totalTopics * 0.75),
        current: completedTopics,
        achieved: completedTopics >= Math.ceil(totalTopics * 0.75),
      },
      {
        title: 'Complete all topics',
        target: totalTopics,
        current: completedTopics,
        achieved: completedTopics >= totalTopics,
      },
    ];

    return plan;
  }

  /**
   * Analyze learning patterns and provide insights
   */
  analyzeLearningPatterns(progress) {
    const insights = {
      bestPerformingSubject: null,
      mostImprovedSubject: null,
      needsAttention: [],
      learningVelocity: 'moderate',
      consistency: 'good',
    };

    // Best performing subject
    const sortedByScore = [...progress.subjects].sort((a, b) => b.overallScore - a.overallScore);
    if (sortedByScore[0].overallScore > 0) {
      insights.bestPerformingSubject = {
        name: sortedByScore[0].name,
        score: sortedByScore[0].overallScore,
      };
    }

    // Subjects needing attention
    insights.needsAttention = progress.subjects
      .filter((s) => s.overallScore < 50 && s.completedTopics > 0)
      .map((s) => ({
        name: s.name,
        score: s.overallScore,
        recommendation: 'Review fundamentals and practice more',
      }));

    // Learning velocity
    if (progress.totalTimeSpent > 0) {
      const topicsPerHour = (progress.subjects.reduce((sum, s) => sum + s.completedTopics, 0) / progress.totalTimeSpent) * 60;
      if (topicsPerHour > 2) insights.learningVelocity = 'fast';
      else if (topicsPerHour < 1) insights.learningVelocity = 'slow';
    }

    // Consistency
    if (progress.studyStreak >= 7) insights.consistency = 'excellent';
    else if (progress.studyStreak >= 3) insights.consistency = 'good';
    else if (progress.studyStreak >= 1) insights.consistency = 'fair';
    else insights.consistency = 'needs improvement';

    return insights;
  }
}

module.exports = new RecommendationEngine();
