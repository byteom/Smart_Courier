import { apiClient } from './apiClient';

export const adminService = {
  getDashboard: () => apiClient.get('/admin/dashboard').then((res) => res.data),

  getDeliveries: () => apiClient.get('/admin/deliveries').then((res) => res.data),

  resolveDelivery: (id, data) =>
    apiClient.put(`/admin/deliveries/${id}/resolve`, data).then((res) => res.data),

  getReports: () => apiClient.get('/admin/reports').then((res) => res.data),

  getUsers: () => apiClient.get('/admin/users').then((res) => res.data),

  getHubs: () => apiClient.get('/admin/hubs').then((res) => res.data),

  createHub: (data) => apiClient.post('/admin/hubs', data).then((res) => res.data),
};
