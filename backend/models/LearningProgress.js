const mongoose = require('mongoose');

const topicSchema = new mongoose.Schema({
  topicId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['locked', 'in-progress', 'completed'],
    default: 'locked',
  },
  score: {
    type: Number,
    default: 0,
    min: 0,
    max: 100,
  },
  timeSpent: {
    type: Number,
    default: 0, // in minutes
  },
  attempts: {
    type: Number,
    default: 0,
  },
  lastAccessed: {
    type: Date,
  },
  completedAt: {
    type: Date,
  },
});

const subjectSchema = new mongoose.Schema({
  subjectId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    default: 'book',
  },
  color: {
    type: String,
    default: '#3b82f6',
  },
  topics: [topicSchema],
  overallScore: {
    type: Number,
    default: 0,
  },
  completedTopics: {
    type: Number,
    default: 0,
  },
  totalTopics: {
    type: Number,
    default: 0,
  },
});

const learningProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    stream: {
      type: String,
      enum: ['science', 'commerce', 'arts', 'humanities', 'vocational'],
      required: true,
    },
    subjects: [subjectSchema],
    overallProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    strengths: [String],
    weaknesses: [String],
    studyStreak: {
      type: Number,
      default: 0,
    },
    lastStudyDate: {
      type: Date,
    },
    totalTimeSpent: {
      type: Number,
      default: 0, // in minutes
    },
    achievements: [
      {
        id: String,
        name: String,
        description: String,
        icon: String,
        unlockedAt: Date,
      },
    ],
    dailyGoal: {
      type: Number,
      default: 30, // minutes per day
    },
    dailyGoalProgress: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Calculate overall progress
learningProgressSchema.methods.calculateProgress = function () {
  if (this.subjects.length === 0) return 0;

  let totalTopics = 0;
  let completedTopics = 0;

  this.subjects.forEach((subject) => {
    totalTopics += subject.topics.length;
    completedTopics += subject.topics.filter((t) => t.status === 'completed').length;
  });

  this.overallProgress = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;
  return this.overallProgress;
};

// Update study streak
learningProgressSchema.methods.updateStreak = function () {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!this.lastStudyDate) {
    this.studyStreak = 1;
    this.lastStudyDate = new Date();
    return;
  }

  const lastStudy = new Date(this.lastStudyDate);
  lastStudy.setHours(0, 0, 0, 0);

  const diffDays = Math.floor((today - lastStudy) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    // Same day, don't change streak
    return;
  } else if (diffDays === 1) {
    // Consecutive day
    this.studyStreak += 1;
  } else {
    // Streak broken
    this.studyStreak = 1;
  }

  this.lastStudyDate = new Date();
};

module.exports = mongoose.model('LearningProgress', learningProgressSchema);
