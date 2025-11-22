// Activity Tracker Service - Tracks user activity for gamification
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface ActivityEntry {
  date: string;
  active: boolean;
  quizzes?: number;
  lessons?: number;
  points?: number;
}

class ActivityTracker {
  // Record activity for today
  async recordActivity(type: 'quiz' | 'lesson', points: number = 0) {
    try {
      const today = new Date().toISOString().split('T')[0];
      const activityHistoryStr = await AsyncStorage.getItem('activityHistory');
      const activityHistory: ActivityEntry[] = activityHistoryStr 
        ? JSON.parse(activityHistoryStr) 
        : [];
      
      // Find or create today's entry
      let todayEntry = activityHistory.find(a => a.date === today);
      
      if (!todayEntry) {
        todayEntry = {
          date: today,
          active: true,
          quizzes: 0,
          lessons: 0,
          points: 0,
        };
        activityHistory.push(todayEntry);
      }
      
      // Update counts
      if (type === 'quiz') {
        todayEntry.quizzes = (todayEntry.quizzes || 0) + 1;
      } else if (type === 'lesson') {
        todayEntry.lessons = (todayEntry.lessons || 0) + 1;
      }
      todayEntry.points = (todayEntry.points || 0) + points;
      
      // Save updated history
      await AsyncStorage.setItem('activityHistory', JSON.stringify(activityHistory));
      
      // Update last active date
      await AsyncStorage.setItem('lastActiveDate', today);
      
      return todayEntry;
    } catch (error) {
      console.error('Error recording activity:', error);
      return null;
    }
  }
  
  // Get activity history
  async getActivityHistory(): Promise<ActivityEntry[]> {
    try {
      const activityHistoryStr = await AsyncStorage.getItem('activityHistory');
      return activityHistoryStr ? JSON.parse(activityHistoryStr) : [];
    } catch (error) {
      console.error('Error getting activity history:', error);
      return [];
    }
  }
  
  // Calculate current streak
  async getCurrentStreak(): Promise<number> {
    try {
      const history = await this.getActivityHistory();
      if (history.length === 0) return 0;
      
      const sorted = [...history].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      
      let streak = 0;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      for (let i = 0; i < sorted.length; i++) {
        const activityDate = new Date(sorted[i].date);
        activityDate.setHours(0, 0, 0, 0);
        
        const expectedDate = new Date(today);
        expectedDate.setDate(expectedDate.getDate() - i);
        
        if (activityDate.getTime() === expectedDate.getTime()) {
          streak++;
        } else {
          break;
        }
      }
      
      return streak;
    } catch (error) {
      console.error('Error calculating streak:', error);
      return 0;
    }
  }
  
  // Get longest streak
  async getLongestStreak(): Promise<number> {
    try {
      const history = await this.getActivityHistory();
      if (history.length === 0) return 0;
      
      const sorted = [...history].sort((a, b) => 
        new Date(a.date).getTime() - new Date(b.date).getTime()
      );
      
      let longestStreak = 0;
      let currentStreak = 1;
      
      for (let i = 1; i < sorted.length; i++) {
        const prevDate = new Date(sorted[i - 1].date);
        const currDate = new Date(sorted[i].date);
        const diffDays = Math.floor(
          (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)
        );
        
        if (diffDays === 1) {
          currentStreak++;
        } else {
          longestStreak = Math.max(longestStreak, currentStreak);
          currentStreak = 1;
        }
      }
      
      return Math.max(longestStreak, currentStreak);
    } catch (error) {
      console.error('Error calculating longest streak:', error);
      return 0;
    }
  }
}

export default new ActivityTracker();
