import api from './api';

export const taskService = {
  getTasks: async (projectId) => {
    const response = await api.get(`/tasks?project=${projectId}`);
    return response.data;
  },

  getTask: async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
  },

  createTask: async (taskData) => {
    const response = await api.post('/tasks', taskData);
    return response.data;
  },

  updateTask: async (id, taskData) => {
    const response = await api.put(`/tasks/${id}`, taskData);
    return response.data;
  },

  moveTask: async (id, moveData) => {
    const response = await api.patch(`/tasks/${id}/move`, moveData);
    return response.data;
  },

  deleteTask: async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
  },

  addAttachment: async (id, file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post(`/tasks/${id}/attachments`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  trackTime: async (id, timeData) => {
    const response = await api.post(`/tasks/${id}/time-track`, timeData);
    return response.data;
  }
};
