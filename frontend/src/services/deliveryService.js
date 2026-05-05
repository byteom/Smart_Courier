import { apiClient } from './apiClient';

export const deliveryService = {
  getServices: () => apiClient.get('/services').then((res) => res.data),

  createDelivery: (data) => apiClient.post('/deliveries', data).then((res) => res.data),

  getMyDeliveries: () => apiClient.get('/deliveries/my').then((res) => res.data),

  getDeliveryById: (id) => apiClient.get(`/deliveries/${id}`).then((res) => res.data),

  updateStatus: (id, data) => apiClient.put(`/deliveries/${id}/status`, data).then((res) => res.data),

  getAllDeliveriesAdmin: () => apiClient.get('/deliveries/internal/admin/all').then((res) => res.data),

  getSummary: () => apiClient.get('/deliveries/internal/summary').then((res) => res.data),
};
