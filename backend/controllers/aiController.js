const LearningProgress = require('../models/LearningProgress');
const recommendationEngine = require('../ai/recommendationEngine');
const axios = require('axios');

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:5001';

// Helper function to get subject icon
function getSubjectIcon(subjectId) {
  const iconMap = {
    'physics': 'planet',
    'chemistry': 'flask',
    'mathematics': 'calculator',
    'biology': 'leaf',
    'accountancy': 'calculator',
    'economics': 'trending-up',
    'business-studies': 'briefcase',
    'literature': 'book',
    'history': 'time',
    'fine-arts': 'color-palette',
    'music': 'musical-notes',
    'psychology': 'people',
    'sociology': 'people-circle',
    'political-science': 'flag',
    'philosophy': 'bulb',
    'electrical': 'flash',
    'plumbing': 'water',
    'carpentry': 'hammer',
    'computer-repair': 'laptop',
  };
  return iconMap[subjectId] || 'book';
}

// Helper function to get subject color
function getSubjectColor(subjectId) {
  const colorMap = {
    'physics': '#3b82f6',
    'chemistry': '#10b981',
    'mathematics': '#f59e0b',
    'biology': '#22c55e',
    'accountancy': '#3b82f6',
    'economics': '#10b981',
    'business-studies': '#8b5cf6',
    'literature': '#ec4899',
    'history': '#f97316',
    'fine-arts': '#ec4899',
    'music': '#8b5cf6',
    'psychology': '#3b82f6',
    'sociology': '#10b981',
    'political-science': '#f59e0b',
    'philosophy': '#8b5cf6',
    'electrical': '#3b82f6',
    'plumbing': '#06b6d4',
    'carpentry': '#f97316',
    'computer-repair': '#8b5cf6',
  };
  return colorMap[subjectId] || '#3b82f6';
}

// @desc    Generate learning path using ML prediction
// @route   POST /api/ai/generate-learning-path
// @access  Private
exports.generateLearningPath = async (req, res) => {
  try {
    const { userId, scores } = req.body;

    if (!scores) {
      return res.status(400).json({
        success: false,
        message: 'Aptitude scores are required',
      });
    }

    console.log('🤖 Calling ML service for prediction...');
    console.log('📊 Scores:', scores);

    let mlPrediction = null;
    let useFallback = false;

    // Try to get ML prediction
    try {
      const mlResponse = await axios.post(`${ML_SERVICE_URL}/predict`, {
        scores: scores,
      }, {
        timeout: 3000,
      });

      mlPrediction = mlResponse.data.prediction;
      console.log('✅ ML prediction received:', mlPrediction.primaryStream);
      console.log('🎯 Confidence:', mlPrediction.confidence + '%');
    } catch (mlError) {
      console.log('⚠️  ML service unavailable, using fallback');
      useFallback = true;
    }

    // Generate learning path
    let learningPath;
    let stream;
    let mlLearningPath = null;

    if (mlPrediction && !useFallback) {
      // Use complete ML-generated learning path
      stream = mlPrediction.primaryStream;
      
      // Get the full ML response which includes learningPath
      try {
        const fullMLResponse = await axios.post(`${ML_SERVICE_URL}/predict`, {
          scores: scores,
        }, {
          timeout: 3000,
        });
        
        mlLearningPath = fullMLResponse.data.learningPath;
        
        // Convert ML learning path to database format
        learningPath = {
          stream: stream,
          subjects: mlLearningPath.subjects.map(subject => ({
            subjectId: subject.subjectId,
            name: subject.name,
            icon: getSubjectIcon(subject.subjectId),
            color: getSubjectColor(subject.subjectId),
            totalTopics: subject.totalTopics,
            completedTopics: 0,
            overallScore: 0,
            topics: subject.topics.map(topic => ({
              topicId: topic.topicId,
              name: topic.name,
              status: topic.status,
              score: 0,
              attempts: 0,
              lastAttempt: null,
              timeSpent: 0,
            })),
          })),
          mlPrediction: {
            confidence: mlPrediction.confidence,
            learningStyle: mlPrediction.learningStyle,
            difficulty: mlPrediction.difficulty,
            aptitudeStrength: mlPrediction.aptitudeStrength,
          },
          insights: fullMLResponse.data.insights,
          studyPlan: mlLearningPath.studyRecommendations,
          milestones: mlLearningPath.milestones,
        };
      } catch (error) {
        console.log('⚠️  Error getting full ML path, using fallback');
        useFallback = true;
      }
    }
    
    if (useFallback || !mlPrediction) {
      // Fallback: determine stream from highest score
      stream = Object.keys(scores).reduce((a, b) =>
        scores[a] > scores[b] ? a : b
      );
      learningPath = recommendationEngine.generateLearningPath(stream);
      learningPath.mlPrediction = null;
    }

    // Save to database
    const existingProgress = await LearningProgress.findOne({ userId });

    if (existingProgress) {
      existingProgress.subjects = learningPath.subjects;
      existingProgress.stream = stream;
      await existingProgress.save();
    } else {
      await LearningProgress.create({
        userId,
        stream,
        subjects: learningPath.subjects,
        studyStreak: 0,
        totalTimeSpent: 0,
        lastStudyDate: null,
      });
    }

    res.json({
      success: true,
      message: 'Learning path generated successfully',
      learningPath,
      mlPowered: !useFallback,
    });
  } catch (error) {
    console.error('Generate learning path error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
    });
  }
};

module.exports = exports;
