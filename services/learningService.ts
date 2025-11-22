import api from './api';

export const learningService = {
  // Initialize learning progress for user
  initializeLearning: async (userId: string, stream: string) => {
    try {
      const response = await api.post('/learning/initialize', { userId, stream });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // Get user's learning progress
  getLearningProgress: async (userId: string) => {
    try {
      const response = await api.get(`/learning/progress/${userId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // Get lesson content
  getLesson: async (topicId: string) => {
    try {
      const response = await api.get(`/learning/lesson/${topicId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // Update topic progress
  updateTopicProgress: async (
    userId: string,
    subjectId: string,
    topicId: string,
    score: number,
    timeSpent: number
  ) => {
    try {
      const response = await api.put('/learning/progress/topic', {
        userId,
        subjectId,
        topicId,
        score,
        timeSpent,
      });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // Get personalized recommendations
  getRecommendations: async (userId: string) => {
    try {
      const response = await api.get(`/learning/recommendations/${userId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // AI-Powered Recommendations
  getAIRecommendations: async (userId: string) => {
    try {
      const response = await api.get(`/ai/recommendations/${userId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // Get AI study plan
  getStudyPlan: async (userId: string, dailyGoal: number = 30) => {
    try {
      const response = await api.get(`/ai/study-plan/${userId}?dailyGoal=${dailyGoal}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // Get AI learning insights
  getLearningInsights: async (userId: string) => {
    try {
      const response = await api.get(`/ai/insights/${userId}`);
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // Predict performance
  predictPerformance: async (userId: string, subjectId: string, topicId: string) => {
    try {
      const response = await api.post('/ai/predict-performance', {
        userId,
        subjectId,
        topicId,
      });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },

  // Generate learning path based on aptitude scores (ML-powered)
  generateLearningPath: async (userId: string, scores: any) => {
    try {
      const response = await api.post('/ai/generate-learning-path', {
        userId,
        scores,
      });
      return response.data;
    } catch (error: any) {
      throw error.response?.data || error;
    }
  },
};
