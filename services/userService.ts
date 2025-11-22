import api from './api';

export const userService = {
  // Update user profile
  updateProfile: async (data: any) => {
    const response = await api.put('/user/profile', data);
    return response;
  },

  // Update user interests
  updateInterests: async (interests: string[]) => {
    const response = await api.put('/user/interests', { interests });
    return response;
  },
};
