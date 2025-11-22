const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },
  options: [String],
  correctAnswer: {
    type: Number,
    required: true,
  },
  explanation: String,
});

const lessonSchema = new mongoose.Schema(
  {
    topicId: {
      type: String,
      required: true,
      unique: true,
    },
    subjectId: {
      type: String,
      required: true,
    },
    stream: {
      type: String,
      enum: ['science', 'commerce', 'arts', 'humanities', 'vocational'],
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    description: String,
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },
    content: {
      type: String,
      required: true,
    },
    videoUrl: String,
    duration: {
      type: Number, // in minutes
      default: 15,
    },
    keyPoints: [String],
    prerequisites: [String],
    quiz: [questionSchema],
    passingScore: {
      type: Number,
      default: 70,
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Lesson', lessonSchema);
