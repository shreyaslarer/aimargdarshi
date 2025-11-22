const LearningProgress = require('../models/LearningProgress');
const Lesson = require('../models/Lesson');
const recommendationEngine = require('../ai/recommendationEngine');

// Stream-based subject structure
const streamSubjects = {
  science: [
    { subjectId: 'physics', name: 'Physics', icon: 'planet', color: '#3b82f6' },
    { subjectId: 'chemistry', name: 'Chemistry', icon: 'flask', color: '#10b981' },
    { subjectId: 'mathematics', name: 'Mathematics', icon: 'calculator', color: '#f59e0b' },
    { subjectId: 'biology', name: 'Biology', icon: 'leaf', color: '#22c55e' },
  ],
  commerce: [
    { subjectId: 'accountancy', name: 'Accountancy', icon: 'calculator', color: '#3b82f6' },
    { subjectId: 'business', name: 'Business Studies', icon: 'briefcase', color: '#10b981' },
    { subjectId: 'economics', name: 'Economics', icon: 'trending-up', color: '#f59e0b' },
    { subjectId: 'mathematics', name: 'Mathematics', icon: 'calculator', color: '#8b5cf6' },
  ],
  arts: [
    { subjectId: 'literature', name: 'Literature', icon: 'book', color: '#3b82f6' },
    { subjectId: 'history', name: 'History', icon: 'time', color: '#10b981' },
    { subjectId: 'geography', name: 'Geography', icon: 'globe', color: '#f59e0b' },
    { subjectId: 'art', name: 'Fine Arts', icon: 'color-palette', color: '#ec4899' },
  ],
  humanities: [
    { subjectId: 'psychology', name: 'Psychology', icon: 'people', color: '#3b82f6' },
    { subjectId: 'sociology', name: 'Sociology', icon: 'people-circle', color: '#10b981' },
    { subjectId: 'political', name: 'Political Science', icon: 'flag', color: '#f59e0b' },
    { subjectId: 'philosophy', name: 'Philosophy', icon: 'bulb', color: '#8b5cf6' },
  ],
  vocational: [
    { subjectId: 'electrical', name: 'Electrical', icon: 'flash', color: '#3b82f6' },
    { subjectId: 'mechanical', name: 'Mechanical', icon: 'construct', color: '#10b981' },
    { subjectId: 'computer', name: 'Computer Skills', icon: 'laptop', color: '#f59e0b' },
    { subjectId: 'hospitality', name: 'Hospitality', icon: 'restaurant', color: '#ec4899' },
  ],
};

// @desc    Initialize learning progress for user
// @route   POST /api/learning/initialize
// @access  Private
exports.initializeLearning = async (req, res) => {
  try {
    console.log('📝 Initialize Learning Request:', req.body);
    const { userId, stream } = req.body;

    // Check if already exists
    let progress = await LearningProgress.findOne({ userId });

    if (progress) {
      return res.json({
        success: true,
        message: 'Learning progress already exists',
        progress,
      });
    }

    // Get subjects for stream
    const subjects = streamSubjects[stream] || [];

    // Get lessons for each subject
    const subjectsWithTopics = await Promise.all(
      subjects.map(async (subject) => {
        const lessons = await Lesson.find({
          stream,
          subjectId: subject.subjectId,
          isActive: true,
        }).sort({ order: 1 });

        const topics = lessons.map((lesson, index) => ({
          topicId: lesson.topicId,
          name: lesson.name,
          status: index === 0 ? 'in-progress' : 'locked', // First topic unlocked
          score: 0,
          timeSpent: 0,
          attempts: 0,
        }));

        return {
          ...subject,
          topics,
          totalTopics: topics.length,
          completedTopics: 0,
          overallScore: 0,
        };
      })
    );

    // Create new progress
    progress = new LearningProgress({
      userId,
      stream,
      subjects: subjectsWithTopics,
      overallProgress: 0,
      strengths: [],
      weaknesses: [],
      studyStreak: 0,
      totalTimeSpent: 0,
      achievements: [],
    });

    await progress.save();

    res.json({
      success: true,
      message: 'Learning progress initialized',
      progress,
    });
  } catch (error) {
    console.error('❌ Initialize learning error:', error);
    console.error('Error stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get user's learning progress
// @route   GET /api/learning/progress/:userId
// @access  Private
exports.getLearningProgress = async (req, res) => {
  try {
    const { userId } = req.params;

    const progress = await LearningProgress.findOne({ userId });

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Learning progress not found. Please initialize first.',
      });
    }

    // Calculate current progress
    progress.calculateProgress();
    await progress.save();

    res.json({
      success: true,
      progress,
    });
  } catch (error) {
    console.error('Get progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// @desc    Get lesson content
// @route   GET /api/learning/lesson/:topicId
// @access  Private
exports.getLesson = async (req, res) => {
  try {
    const { topicId } = req.params;

    const lesson = await Lesson.findOne({ topicId, isActive: true });

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: 'Lesson not found',
      });
    }

    res.json({
      success: true,
      lesson,
    });
  } catch (error) {
    console.error('Get lesson error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// @desc    Update topic progress
// @route   PUT /api/learning/progress/topic
// @access  Private
exports.updateTopicProgress = async (req, res) => {
  try {
    const { userId, subjectId, topicId, score, timeSpent } = req.body;

    const progress = await LearningProgress.findOne({ userId });

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Learning progress not found',
      });
    }

    // Find subject and topic
    const subject = progress.subjects.find((s) => s.subjectId === subjectId);
    if (!subject) {
      return res.status(404).json({
        success: false,
        message: 'Subject not found',
      });
    }

    const topic = subject.topics.find((t) => t.topicId === topicId);
    if (!topic) {
      return res.status(404).json({
        success: false,
        message: 'Topic not found',
      });
    }

    // Update topic
    topic.score = Math.max(topic.score, score); // Keep best score
    topic.timeSpent += timeSpent || 0;
    topic.attempts += 1;
    topic.lastAccessed = new Date();

    // Mark as completed if score >= 60 (passing grade)
    if (score >= 60 && topic.status !== 'completed') {
      topic.status = 'completed';
      topic.completedAt = new Date();
      subject.completedTopics += 1;
      
      console.log(`✅ Topic completed: ${topicId} with score ${score}%`);

      // Unlock next topic
      const currentIndex = subject.topics.findIndex((t) => t.topicId === topicId);
      if (currentIndex < subject.topics.length - 1) {
        const nextTopic = subject.topics[currentIndex + 1];
        if (nextTopic.status === 'locked') {
          nextTopic.status = 'in-progress';
          console.log(`🔓 Unlocked next topic: ${nextTopic.name || nextTopic.topicId}`);
        }
      }
    }

    // Update subject overall score
    const completedTopics = subject.topics.filter((t) => t.status === 'completed');
    if (completedTopics.length > 0) {
      subject.overallScore = Math.round(
        completedTopics.reduce((sum, t) => sum + t.score, 0) / completedTopics.length
      );
    }

    // Update total time spent
    progress.totalTimeSpent += timeSpent || 0;
    progress.dailyGoalProgress += timeSpent || 0;

    // Update study streak
    progress.updateStreak();
    
    // 🎮 GAMIFICATION: Award points for completing test
    try {
      const gamificationService = require('../services/gamificationService');
      await gamificationService.awardTestCompletion(userId, {
        score,
        topicName: topic.name || topicId
      });
    } catch (gamError) {
      console.log('Gamification award failed (non-critical):', gamError.message);
    }

    // Calculate overall progress
    progress.calculateProgress();

    // Update strengths and weaknesses
    updateStrengthsWeaknesses(progress);

    // Check for achievements
    checkAchievements(progress);

    await progress.save();

    res.json({
      success: true,
      message: 'Progress updated successfully',
      progress,
    });
  } catch (error) {
    console.error('Update progress error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

// Helper function to update strengths and weaknesses
function updateStrengthsWeaknesses(progress) {
  const strengths = [];
  const weaknesses = [];

  progress.subjects.forEach((subject) => {
    if (subject.overallScore >= 80) {
      strengths.push(subject.name);
    } else if (subject.overallScore < 60 && subject.completedTopics > 0) {
      weaknesses.push(subject.name);
    }
  });

  progress.strengths = strengths;
  progress.weaknesses = weaknesses;
}

// Helper function to check and award achievements
function checkAchievements(progress) {
  const achievements = [];

  // First lesson completed
  const hasCompletedTopic = progress.subjects.some((s) =>
    s.topics.some((t) => t.status === 'completed')
  );
  if (hasCompletedTopic && !progress.achievements.find((a) => a.id === 'first_lesson')) {
    achievements.push({
      id: 'first_lesson',
      name: 'First Steps',
      description: 'Completed your first lesson',
      icon: 'trophy',
      unlockedAt: new Date(),
    });
  }

  // 7-day streak
  if (progress.studyStreak >= 7 && !progress.achievements.find((a) => a.id === 'week_streak')) {
    achievements.push({
      id: 'week_streak',
      name: 'Week Warrior',
      description: '7-day study streak',
      icon: 'flame',
      unlockedAt: new Date(),
    });
  }

  // 50% progress
  if (progress.overallProgress >= 50 && !progress.achievements.find((a) => a.id === 'half_way')) {
    achievements.push({
      id: 'half_way',
      name: 'Half Way There',
      description: 'Completed 50% of your learning path',
      icon: 'star',
      unlockedAt: new Date(),
    });
  }

  // Add new achievements
  progress.achievements.push(...achievements);
}

// @desc    Get recommended topics
// @route   GET /api/learning/recommendations/:userId
// @access  Private
exports.getRecommendations = async (req, res) => {
  try {
    const { userId } = req.params;

    const progress = await LearningProgress.findOne({ userId });

    if (!progress) {
      return res.status(404).json({
        success: false,
        message: 'Learning progress not found',
      });
    }

    const recommendations = [];

    // Recommend topics from weak subjects
    progress.subjects.forEach((subject) => {
      if (subject.overallScore < 70) {
        const inProgressTopics = subject.topics.filter((t) => t.status === 'in-progress');
        inProgressTopics.forEach((topic) => {
          recommendations.push({
            subjectId: subject.subjectId,
            subjectName: subject.name,
            topicId: topic.topicId,
            topicName: topic.name,
            reason: 'Strengthen your weak areas',
            priority: 'high',
          });
        });
      }
    });

    // Recommend next topics from strong subjects
    progress.subjects.forEach((subject) => {
      if (subject.overallScore >= 70) {
        const inProgressTopics = subject.topics.filter((t) => t.status === 'in-progress');
        if (inProgressTopics.length > 0) {
          recommendations.push({
            subjectId: subject.subjectId,
            subjectName: subject.name,
            topicId: inProgressTopics[0].topicId,
            topicName: inProgressTopics[0].name,
            reason: 'Continue your strong performance',
            priority: 'medium',
          });
        }
      }
    });

    res.json({
      success: true,
      recommendations: recommendations.slice(0, 5), // Top 5 recommendations
    });
  } catch (error) {
    console.error('Get recommendations error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

module.exports = exports;
