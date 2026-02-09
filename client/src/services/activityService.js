import api from './api';

export const activityService = {
  getActivities: async (projectId) => {
    const response = await api.get(`/activities?project=${projectId}`);
    return response.data;
  }
};
