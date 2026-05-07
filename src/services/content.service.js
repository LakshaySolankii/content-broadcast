import apiClient from "./api-client";

export const contentService = {
  async uploadContent(formData) {
    const response = await apiClient.post("/content", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  async getMyContent(params = {}) {
    const response = await apiClient.get("/content/my", { params });
    return response.data;
  },

  async getAllContent(params = {}) {
    const response = await apiClient.get("/content", { params });
    return response.data;
  },

  async getContentById(id) {
    const response = await apiClient.get(`/content/${id}`);
    return response.data;
  },

  async getLiveContent(teacherId) {
    const response = await apiClient.get(`/content/live/${teacherId}`);
    return response.data;
  },

  async getTeacherStats() {
    const response = await apiClient.get("/content/stats/teacher");
    return response.data;
  },

  async getPrincipalStats() {
    const response = await apiClient.get("/content/stats/principal");
    return response.data;
  },
};
