import { apiClient } from './apiClient';

export const authService = {
  signup: (data) => apiClient.post('/auth/signup', data).then((res) => res.data),

  requestSignupOtp: (data) =>
    apiClient.post('/auth/signup/otp-request', data).then((res) => res.data),

  verifySignupOtp: (data) =>
    apiClient.post('/auth/signup/otp-verify', data).then((res) => res.data),

  login: (data) => apiClient.post('/auth/login', data).then((res) => res.data),

  loginWith2fa: (data) => apiClient.post('/auth/login/2fa', data).then((res) => res.data),

  requestLoginOtp: (data) => apiClient.post('/auth/login/otp-request', data).then((res) => res.data),

  verifyLoginOtp: (data) => apiClient.post('/auth/login/otp-verify', data).then((res) => res.data),

  getTwoFactorStatus: () => apiClient.get('/auth/2fa/status').then((res) => res.data),

  toggleTwoFactor: (data) => apiClient.post('/auth/2fa/toggle', data).then((res) => res.data),

  requestForgotPasswordOtp: (data) =>
    apiClient.post('/auth/forgot-password/otp-request', data).then((res) => res.data),

  verifyForgotPasswordOtp: (data) =>
    apiClient.post('/auth/forgot-password/otp-verify', data).then((res) => res.data),

  requestChangePasswordOtp: () =>
    apiClient.post('/auth/change-password/otp-request').then((res) => res.data),

  verifyChangePasswordOtp: (data) =>
    apiClient.post('/auth/change-password/otp-verify', data).then((res) => res.data),

  getUsers: () => apiClient.get('/auth/users').then((res) => res.data),

  getUserById: (id) => apiClient.get(`/auth/users/${id}`).then((res) => res.data),
};
