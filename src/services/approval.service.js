import apiClient from "./api-client";

export const approvalService = {
  async getPendingContent(params = {}) {
    const response = await apiClient.get("/approvals/pending", { params });
    return response.data;
  },

  async approveContent(contentId) {
    const response = await apiClient.post(`/approvals/${contentId}/approve`);
    return response.data;
  },

  async rejectContent(contentId, reason) {
    const response = await apiClient.post(`/approvals/${contentId}/reject`, {
      reason,
    });
    return response.data;
  },
};
