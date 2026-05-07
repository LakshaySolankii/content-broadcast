import apiClient from "./api-client";

export const authService = {
  async login(credentials) {
    const response = await apiClient.post("/auth/login", credentials);
    return response.data;
  },

  async getProfile() {
    const response = await apiClient.get("/auth/profile");
    return response.data;
  },

  async logout() {
    const response = await apiClient.post("/auth/logout");
    return response.data;
  },
};
