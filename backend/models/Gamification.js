const mongoose = require('mongoose');

const gamificationSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  
  // Points and Coins
  totalPoints: {
    type: Number,
    default: 0
  },
  coins: {
    type: Number,
    default: 0
  },
  
  // Streak tracking
  currentStreak: {
    type: Number,
    default: 0
  },
  longestStreak: {
    type: Number,
    default: 0
  },
  lastActiveDate: {
    type: Date,
    default: Date.now
  },
  
  // Badges earned
  badges: [{
    badgeId: String,
    name: String,
    description: String,
    icon: String,
    earnedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Achievements
  achievements: [{
    achievementId: String,
    name: String,
    description: String,
    progress: Number,
    target: Number,
    completed: Boolean,
    completedAt: Date
  }],
  
  // Activity log
  activities: [{
    type: {
      type: String,
      enum: ['lesson_completed', 'test_passed', 'streak_milestone', 'badge_earned', 'achievement_unlocked']
    },
    points: Number,
    coins: Number,
    description: String,
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Level system
  level: {
    type: Number,
    default: 1
  },
  experience: {
    type: Number,
    default: 0
  },
  experienceToNextLevel: {
    type: Number,
    default: 100
  }
}, {
  timestamps: true
});

// Calculate level from experience
gamificationSchema.methods.calculateLevel = function() {
  const exp = this.experience;
  const level = Math.floor(Math.sqrt(exp / 100)) + 1;
  this.level = level;
  this.experienceToNextLevel = (level * level * 100) - exp;
  return level;
};

// Add points and coins
gamificationSchema.methods.addReward = function(points, coins, activity) {
  this.totalPoints += points;
  this.coins += coins;
  this.experience += points;
  
  if (activity) {
    this.activities.unshift({
      ...activity,
      points,
      coins,
      timestamp: new Date()
    });
    
    // Keep only last 50 activities
    if (this.activities.length > 50) {
      this.activities = this.activities.slice(0, 50);
    }
  }
  
  this.calculateLevel();
};

// Update streak
gamificationSchema.methods.updateStreak = function() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastActive = new Date(this.lastActiveDate);
  lastActive.setHours(0, 0, 0, 0);
  
  const daysDiff = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));
  
  if (daysDiff === 0) {
    // Same day, no change
    return this.currentStreak;
  } else if (daysDiff === 1) {
    // Consecutive day
    this.currentStreak += 1;
    if (this.currentStreak > this.longestStreak) {
      this.longestStreak = this.currentStreak;
    }
  } else {
    // Streak broken
    this.currentStreak = 1;
  }
  
  this.lastActiveDate = new Date();
  return this.currentStreak;
};

module.exports = mongoose.model('Gamification', gamificationSchema);
