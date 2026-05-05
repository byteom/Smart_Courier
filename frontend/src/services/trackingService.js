import { apiClient } from './apiClient';

export const trackingService = {
  uploadDocument: (data) =>
    apiClient.post('/tracking/documents/upload', data).then((res) => res.data),

  getTimeline: (trackingNumber) =>
    apiClient.get(`/tracking/${trackingNumber}`).then((res) => res.data),

  getProof: (deliveryId) => apiClient.get(`/tracking/${deliveryId}/proof`).then((res) => res.data),

  getRecentEvents: () => apiClient.get('/tracking/internal/recent').then((res) => res.data),
};
