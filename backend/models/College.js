const mongoose = require('mongoose');

const collegeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ['Government', 'Private'],
      required: true,
    },
    stream: {
      type: String,
      enum: ['science', 'commerce', 'arts', 'humanities', 'vocational', 'all'],
      required: true,
    },
    location: {
      address: String,
      city: String,
      state: String,
      pincode: String,
      coordinates: {
        latitude: Number,
        longitude: Number,
      },
    },
    courses: [String],
    contact: {
      phone: String,
      email: String,
      website: String,
    },
    image: String,
    rating: {
      type: Number,
      min: 0,
      max: 5,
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

// Index for geospatial queries
collegeSchema.index({ 'location.coordinates': '2dsphere' });

module.exports = mongoose.model('College', collegeSchema);
