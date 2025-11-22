// Frontend Gamification Service
import api from './api';

export interface GamificationData {
  totalPoints: number;
  coins: number;
  level: number;
  experience: number;
  experienceToNextLevel: number;
  currentStreak: number;
  longestStreak: number;
  badges: Badge[];
  activities: Activity[];
}

export interface Badge {
  badgeId: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
}

export interface Activity {
  type: string;
  points: number;
  coins: number;
  description: string;
  timestamp: Date;
}

export interface Analytics {
  totalPoints: number;
  coins: number;
  level: number;
  experience: number;
  experienceToNextLevel: number;
  currentStreak: number;
  longestStreak: number;
  totalLessons: number;
  totalTests: number;
  badgesEarned: number;
  earnedBadgeIds?: number[];
  perfectScores?: number;
  recentActivities: Activity[];
  dailyActivity: { date: string; points: number }[];
}

export interface LeaderboardEntry {
  userId: string;
  totalPoints: number;
  level: number;
  badges: Badge[];
  currentStreak: number;
}

class GamificationService {
  async getUserGamification(userId: string): Promise<GamificationData> {
    try {
      const response = await api.get(`/gamification/user/${userId}`);
      return response.data;
    } catch (error) {
      // Silent fail - return default data
      throw error;
    }
  }

  async getAnalytics(userId: string): Promise<Analytics> {
    try {
      const response = await api.get(`/gamification/analytics/${userId}`);
      return response.analytics;
    } catch (error) {
      // Silent fail - let caller handle
      throw error;
    }
  }

  async getLeaderboard(timeframe: 'all' | 'week' | 'month' = 'all', limit: number = 10): Promise<LeaderboardEntry[]> {
    try {
      const response = await api.get(`/gamification/leaderboard?timeframe=${timeframe}&limit=${limit}`);
      return response.leaderboard;
    } catch (error) {
      // Silent fail - return empty array
      throw error;
    }
  }

  async getUserRank(userId: string): Promise<number> {
    try {
      const response = await api.get(`/gamification/rank/${userId}`);
      return response.rank;
    } catch (error) {
      // Silent fail - return default rank
      throw error;
    }
  }

  async updateStreak(userId: string): Promise<GamificationData> {
    try {
      const response = await api.post('/gamification/streak', { userId });
      return response.data;
    } catch (error) {
      // Silent fail
      throw error;
    }
  }
}

export default new GamificationService();
