/**
 * Quiz Results Service
 * Handles saving quiz results locally and syncing with backend
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import api from './api';

const PENDING_RESULTS_KEY = 'pendingQuizResults';

export interface QuizResult {
  userId: string;
  subjectId: string;
  topicId: string;
  score: number;
  timeSpent: number;
  timestamp: number;
  synced: boolean;
}

/**
 * Save quiz result locally
 */
export async function saveQuizResultLocally(result: Omit<QuizResult, 'timestamp' | 'synced'>): Promise<void> {
  try {
    const pendingResults = await getPendingResults();
    
    const newResult: QuizResult = {
      ...result,
      timestamp: Date.now(),
      synced: false,
    };
    
    pendingResults.push(newResult);
    await AsyncStorage.setItem(PENDING_RESULTS_KEY, JSON.stringify(pendingResults));
    
    console.log('💾 Quiz result saved locally:', newResult);
  } catch (error) {
    console.error('Failed to save quiz result locally:', error);
  }
}

/**
 * Get all pending (unsynced) quiz results
 */
export async function getPendingResults(): Promise<QuizResult[]> {
  try {
    const data = await AsyncStorage.getItem(PENDING_RESULTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to get pending results:', error);
    return [];
  }
}

/**
 * Try to sync a single quiz result with backend
 */
async function syncSingleResult(result: QuizResult): Promise<boolean> {
  try {
    // Try to update progress
    let response;
    try {
      response = await api.put('/learning/progress/topic', {
        userId: result.userId,
        subjectId: result.subjectId,
        topicId: result.topicId,
        score: result.score,
        timeSpent: result.timeSpent,
      });
    } catch (error: any) {
      // If progress not found (404), initialize it first
      if (error.response?.status === 404) {
        console.log('📝 Initializing learning progress for sync...');
        
        // Get user's stream
        const userStr = await AsyncStorage.getItem('user');
        if (!userStr) return false;
        
        const user = JSON.parse(userStr);
        const stream = user.stream || 'science';
        
        await api.post('/learning/initialize', {
          userId: result.userId,
          stream,
        });
        
        // Retry update
        response = await api.put('/learning/progress/topic', {
          userId: result.userId,
          subjectId: result.subjectId,
          topicId: result.topicId,
          score: result.score,
          timeSpent: result.timeSpent,
        });
      } else if (error.response?.status === 500 || error.response?.data?.message?.includes('not found')) {
        // Topic doesn't exist in backend - mark as synced to avoid retry
        console.log('⚠️ Topic not in backend, marking as synced:', result.topicId);
        return true; // Mark as synced to prevent infinite retries
      } else {
        throw error;
      }
    }
    
    if (response && response.success) {
      console.log('✅ Synced result:', result.topicId);
      return true;
    }
    return false;
  } catch (error: any) {
    const errorMsg = error.response?.data?.message || error.message;
    console.log('⚠️ Sync failed for', result.topicId, ':', errorMsg);
    return false;
  }
}

/**
 * Sync all pending quiz results with backend
 */
export async function syncPendingResults(): Promise<{ synced: number; failed: number }> {
  const pendingResults = await getPendingResults();
  const unsyncedResults = pendingResults.filter(r => !r.synced);
  
  if (unsyncedResults.length === 0) {
    console.log('✅ No pending results to sync');
    return { synced: 0, failed: 0 };
  }
  
  console.log(`🔄 Syncing ${unsyncedResults.length} pending quiz results...`);
  
  let syncedCount = 0;
  let failedCount = 0;
  
  for (const result of unsyncedResults) {
    const success = await syncSingleResult(result);
    if (success) {
      result.synced = true;
      syncedCount++;
    } else {
      failedCount++;
    }
  }
  
  // Save updated results
  await AsyncStorage.setItem(PENDING_RESULTS_KEY, JSON.stringify(pendingResults));
  
  // Clean up old synced results (keep last 30 days)
  await cleanupOldResults();
  
  console.log(`✅ Sync complete: ${syncedCount} synced, ${failedCount} failed`);
  return { synced: syncedCount, failed: failedCount };
}

/**
 * Clean up old synced results (older than 30 days)
 */
async function cleanupOldResults(): Promise<void> {
  try {
    const pendingResults = await getPendingResults();
    const thirtyDaysAgo = Date.now() - (30 * 24 * 60 * 60 * 1000);
    
    const filteredResults = pendingResults.filter(result => {
      // Keep unsynced results regardless of age
      if (!result.synced) return true;
      // Keep synced results less than 30 days old
      return result.timestamp > thirtyDaysAgo;
    });
    
    if (filteredResults.length < pendingResults.length) {
      await AsyncStorage.setItem(PENDING_RESULTS_KEY, JSON.stringify(filteredResults));
      console.log(`🧹 Cleaned up ${pendingResults.length - filteredResults.length} old results`);
    }
  } catch (error) {
    console.error('Failed to cleanup old results:', error);
  }
}

/**
 * Get quiz statistics from local storage
 */
export async function getLocalQuizStats(): Promise<{
  totalQuizzes: number;
  averageScore: number;
  pendingSync: number;
}> {
  const results = await getPendingResults();
  
  if (results.length === 0) {
    return { totalQuizzes: 0, averageScore: 0, pendingSync: 0 };
  }
  
  const totalScore = results.reduce((sum, r) => sum + r.score, 0);
  const averageScore = Math.round(totalScore / results.length);
  const pendingSync = results.filter(r => !r.synced).length;
  
  return {
    totalQuizzes: results.length,
    averageScore,
    pendingSync,
  };
}
