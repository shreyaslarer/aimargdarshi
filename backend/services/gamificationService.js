const Gamification = require('../models/Gamification');

// Badge definitions
const BADGES = {
  FIRST_LESSON: {
    id: 'first_lesson',
    name: 'First Steps',
    description: 'Complete your first lesson',
    icon: 'rocket',
    points: 10,
    coins: 5
  },
  LESSON_MASTER_10: {
    id: 'lesson_master_10',
    name: 'Lesson Master',
    description: 'Complete 10 lessons',
    icon: 'book',
    points: 50,
    coins: 25
  },
  TEST_ACE: {
    id: 'test_ace',
    name: 'Test Ace',
    description: 'Score 100% in a test',
    icon: 'trophy',
    points: 100,
    coins: 50
  },
  STREAK_7: {
    id: 'streak_7',
    name: 'Week Warrior',
    description: '7-day learning streak',
    icon: 'flame',
    points: 75,
    coins: 35
  },
  STREAK_30: {
    id: 'streak_30',
    name: 'Month Master',
    description: '30-day learning streak',
    icon: 'star',
    points: 300,
    coins: 150
  },
  SUBJECT_COMPLETE: {
    id: 'subject_complete',
    name: 'Subject Champion',
    description: 'Complete all topics in a subject',
    icon: 'checkmark-circle',
    points: 200,
    coins: 100
  },
  EARLY_BIRD: {
    id: 'early_bird',
    name: 'Early Bird',
    description: 'Study before 8 AM',
    icon: 'sunny',
    points: 25,
    coins: 10
  },
  NIGHT_OWL: {
    id: 'night_owl',
    name: 'Night Owl',
    description: 'Study after 10 PM',
    icon: 'moon',
    points: 25,
    coins: 10
  }
};

class GamificationService {
  // Get or create user gamification data
  async getUserGamification(userId) {
    let gamification = await Gamification.findOne({ userId });
    
    if (!gamification) {
      gamification = new Gamification({ userId });
      await gamification.save();
    }
    
    return gamification;
  }

  // Award points for completing a lesson
  async awardLessonCompletion(userId, lessonData) {
    const gamification = await this.getUserGamification(userId);
    
    const points = 20;
    const coins = 10;
    
    gamification.addReward(points, coins, {
      type: 'lesson_completed',
      description: `Completed: ${lessonData.topicName || 'Lesson'}`
    });
    
    // Check for badges
    await this.checkBadges(gamification, 'lesson');
    
    await gamification.save();
    return gamification;
  }

  // Award points for passing a test
  async awardTestCompletion(userId, testData) {
    const gamification = await this.getUserGamification(userId);
    
    const { score, topicName } = testData;
    
    // Points based on score
    let points = 0;
    let coins = 0;
    
    if (score >= 90) {
      points = 100;
      coins = 50;
    } else if (score >= 80) {
      points = 75;
      coins = 35;
    } else if (score >= 70) {
      points = 50;
      coins = 25;
    } else if (score >= 60) {
      points = 30;
      coins = 15;
    }
    
    if (points > 0) {
      gamification.addReward(points, coins, {
        type: 'test_passed',
        description: `Scored ${score}% in ${topicName || 'Test'}`
      });
      
      // Check for perfect score badge
      if (score === 100) {
        await this.awardBadge(gamification, BADGES.TEST_ACE);
      }
    }
    
    await gamification.save();
    return gamification;
  }

  // Update daily streak
  async updateStreak(userId) {
    const gamification = await this.getUserGamification(userId);
    const streak = gamification.updateStreak();
    
    // Award streak badges
    if (streak === 7) {
      await this.awardBadge(gamification, BADGES.STREAK_7);
    } else if (streak === 30) {
      await this.awardBadge(gamification, BADGES.STREAK_30);
    }
    
    // Streak milestone rewards
    if (streak % 7 === 0 && streak > 0) {
      const points = streak * 5;
      const coins = streak * 2;
      gamification.addReward(points, coins, {
        type: 'streak_milestone',
        description: `${streak}-day streak milestone!`
      });
    }
    
    await gamification.save();
    return gamification;
  }

  // Award a badge
  async awardBadge(gamification, badge) {
    // Check if already has this badge
    const hasBadge = gamification.badges.some(b => b.badgeId === badge.id);
    if (hasBadge) return;
    
    gamification.badges.push({
      badgeId: badge.id,
      name: badge.name,
      description: badge.description,
      icon: badge.icon,
      earnedAt: new Date()
    });
    
    gamification.addReward(badge.points, badge.coins, {
      type: 'badge_earned',
      description: `Earned badge: ${badge.name}`
    });
  }

  // Check and award badges based on progress
  async checkBadges(gamification, context) {
    const lessonCount = gamification.activities.filter(a => a.type === 'lesson_completed').length;
    
    if (lessonCount === 1) {
      await this.awardBadge(gamification, BADGES.FIRST_LESSON);
    } else if (lessonCount === 10) {
      await this.awardBadge(gamification, BADGES.LESSON_MASTER_10);
    }
    
    // Check time-based badges
    const hour = new Date().getHours();
    if (hour < 8 && !gamification.badges.some(b => b.badgeId === 'early_bird')) {
      await this.awardBadge(gamification, BADGES.EARLY_BIRD);
    } else if (hour >= 22 && !gamification.badges.some(b => b.badgeId === 'night_owl')) {
      await this.awardBadge(gamification, BADGES.NIGHT_OWL);
    }
  }

  // Get leaderboard
  async getLeaderboard(timeframe = 'all', limit = 10) {
    const query = {};
    
    // Filter by timeframe if needed
    if (timeframe === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      query.updatedAt = { $gte: weekAgo };
    } else if (timeframe === 'month') {
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      query.updatedAt = { $gte: monthAgo };
    }
    
    const leaderboard = await Gamification.find(query)
      .sort({ totalPoints: -1 })
      .limit(limit)
      .select('userId totalPoints level badges currentStreak');
    
    return leaderboard;
  }

  // Get user rank
  async getUserRank(userId) {
    const userGamification = await this.getUserGamification(userId);
    const rank = await Gamification.countDocuments({
      totalPoints: { $gt: userGamification.totalPoints }
    }) + 1;
    
    return rank;
  }

  // Get performance analytics
  async getPerformanceAnalytics(userId) {
    const gamification = await this.getUserGamification(userId);
    
    // Calculate statistics
    const totalLessons = gamification.activities.filter(a => a.type === 'lesson_completed').length;
    const totalTests = gamification.activities.filter(a => a.type === 'test_passed').length;
    
    // Recent activity (last 7 days)
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const recentActivities = gamification.activities.filter(a => 
      new Date(a.timestamp) >= weekAgo
    );
    
    // Daily activity chart data
    const dailyActivity = {};
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      dailyActivity[dateStr] = 0;
    }
    
    recentActivities.forEach(activity => {
      const dateStr = new Date(activity.timestamp).toISOString().split('T')[0];
      if (dailyActivity[dateStr] !== undefined) {
        dailyActivity[dateStr] += activity.points || 0;
      }
    });
    
    return {
      totalPoints: gamification.totalPoints,
      coins: gamification.coins,
      level: gamification.level,
      experience: gamification.experience,
      experienceToNextLevel: gamification.experienceToNextLevel,
      currentStreak: gamification.currentStreak,
      longestStreak: gamification.longestStreak,
      totalLessons,
      totalTests,
      badgesEarned: gamification.badges.length,
      recentActivities: gamification.activities.slice(0, 10),
      dailyActivity: Object.entries(dailyActivity).map(([date, points]) => ({
        date,
        points
      }))
    };
  }
}

module.exports = new GamificationService();
