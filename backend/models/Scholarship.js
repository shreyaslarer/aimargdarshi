const mongoose = require('mongoose');

const scholarshipSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  eligibility: {
    type: String,
    required: true,
  },
  benefits: {
    type: String,
    required: true,
  },
  deadline: {
    type: Date,
    required: true,
  },
  applyLink: {
    type: String,
    required: true,
  },
  class: {
    type: [String],
    enum: ['10', '12', 'Pass-Out'],
    required: true,
  },
  stream: {
    type: [String],
    enum: ['Science', 'Commerce', 'Arts', 'All'],
    required: true,
  },
  type: {
    type: String,
    enum: ['Government', 'Private', 'Merit-Based', 'Need-Based'],
    required: true,
  },
  amount: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  provider: {
    type: String,
    required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Scholarship', scholarshipSchema);
