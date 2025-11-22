import api from './api';

export const courseService = {
  // Get all courses
  getCourses: async () => {
    const response = await api.get('/courses');
    return response;
  },

  // Get recommended courses
  getRecommendedCourses: async () => {
    const response = await api.get('/courses/recommended');
    return response;
  },
};
