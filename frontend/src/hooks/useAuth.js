import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  logout,
  clearTwoFactorPending,
  loginThunk,
  login2faThunk,
  requestLoginOtpThunk,
  verifyLoginOtpThunk,
  requestSignupOtpThunk,
  verifySignupOtpThunk,
  toggle2faThunk,
  requestForgotPasswordOtpThunk,
  verifyForgotPasswordOtpThunk,
  requestChangePasswordOtpThunk,
  verifyChangePasswordOtpThunk,
} from '../redux/authSlice';
import { getApiErrorMessage } from '../utils/serializableAxiosError';

export function useAuth() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    user,
    isAuthenticated,
    isAdmin,
    loginPending: isLoggingIn,
    login2faPending: isLoggingIn2fa,
    requestLoginOtpPending: isRequestingLoginOtp,
    verifyLoginOtpPending: isVerifyingLoginOtp,
    requestSignupOtpPending: isRequestingSignupOtp,
    verifySignupOtpPending: isVerifyingSignupOtp,
    toggle2faPending: isToggling2fa,
    requestForgotPasswordOtpPending: isRequestingForgotPasswordOtp,
    verifyForgotPasswordOtpPending: isVerifyingForgotPasswordOtp,
    requestChangePasswordOtpPending: isRequestingChangePasswordOtp,
    verifyChangePasswordOtpPending: isVerifyingChangePasswordOtp,
  } = useSelector((s) => s.auth);

  const login = async (data) => {
    const action = await dispatch(loginThunk(data));
    if (loginThunk.rejected.match(action)) {
      const err = action.payload;
      if (err?.response?.status === 202 && err?.response?.data?.requiresOtp) {
        throw err;
      }
      toast.error(getApiErrorMessage(err, 'Invalid email or password.'));
      throw err;
    }
    const payload = action.payload;
    if (payload?.requiresOtp) {
      return payload;
    }
    toast.success(`Welcome back, ${payload.fullName}!`);
    navigate('/dashboard');
    return payload;
  };

  const login2fa = async (data) => {
    const action = await dispatch(login2faThunk(data));
    if (login2faThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Invalid OTP.'));
      throw err;
    }
    dispatch(clearTwoFactorPending());
    toast.success(`Welcome back, ${action.payload.fullName}!`);
    navigate('/dashboard');
    return action.payload;
  };

  const requestLoginOtp = async (data) => {
    const action = await dispatch(requestLoginOtpThunk(data));
    if (requestLoginOtpThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Failed to send OTP.'));
      throw err;
    }
    toast.success('OTP sent to your email.');
    return action.payload;
  };

  const verifyLoginOtp = async (data) => {
    const action = await dispatch(verifyLoginOtpThunk(data));
    if (verifyLoginOtpThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Invalid OTP.'));
      throw err;
    }
    toast.success(`Welcome back, ${action.payload.fullName}!`);
    navigate('/dashboard');
    return action.payload;
  };

  const requestSignupOtp = async (data) => {
    const action = await dispatch(requestSignupOtpThunk(data));
    if (requestSignupOtpThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Failed to send OTP.'));
      throw err;
    }
    toast.success('OTP sent to your email.');
    return action.payload;
  };

  const verifySignupOtp = async (data) => {
    const action = await dispatch(verifySignupOtpThunk(data));
    if (verifySignupOtpThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Invalid OTP or signup failed.'));
      throw err;
    }
    toast.success('Account created successfully!');
    navigate('/dashboard');
    return action.payload;
  };

  const toggle2fa = async (data) => {
    const action = await dispatch(toggle2faThunk(data));
    if (toggle2faThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Failed to update 2FA setting.'));
      throw err;
    }
    toast.success(
      action.payload.twoFactorEnabled ? '2FA enabled successfully.' : '2FA disabled successfully.'
    );
    return action.payload;
  };

  const requestForgotPasswordOtp = async (data) => {
    const action = await dispatch(requestForgotPasswordOtpThunk(data));
    if (requestForgotPasswordOtpThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Failed to send OTP.'));
      throw err;
    }
    toast.success('OTP sent to your email.');
    return action.payload;
  };

  const verifyForgotPasswordOtp = async (data) => {
    const action = await dispatch(verifyForgotPasswordOtpThunk(data));
    if (verifyForgotPasswordOtpThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Failed to reset password.'));
      throw err;
    }
    toast.success('Password reset successfully. Please login with your new password.');
    navigate('/login');
    return action.payload;
  };

  const requestChangePasswordOtp = async () => {
    const action = await dispatch(requestChangePasswordOtpThunk());
    if (requestChangePasswordOtpThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Failed to send OTP.'));
      throw err;
    }
    toast.success('OTP sent to your email.');
    return action.payload;
  };

  const verifyChangePasswordOtp = async (data) => {
    const action = await dispatch(verifyChangePasswordOtpThunk(data));
    if (verifyChangePasswordOtpThunk.rejected.match(action)) {
      const err = action.payload;
      toast.error(getApiErrorMessage(err, 'Failed to change password.'));
      throw err;
    }
    toast.success('Password changed successfully.');
    return action.payload;
  };

  const handleLogout = () => {
    dispatch(logout());
    toast.success('Logged out successfully.');
    navigate('/');
  };

  return {
    user,
    isAuthenticated,
    isAdmin,
    login,
    login2fa,
    requestLoginOtp,
    verifyLoginOtp,
    requestSignupOtp,
    verifySignupOtp,
    toggle2fa,
    requestForgotPasswordOtp,
    verifyForgotPasswordOtp,
    requestChangePasswordOtp,
    verifyChangePasswordOtp,
    isLoggingIn,
    isLoggingIn2fa,
    isRequestingLoginOtp,
    isVerifyingLoginOtp,
    isRequestingSignupOtp,
    isVerifyingSignupOtp,
    isToggling2fa,
    isRequestingForgotPasswordOtp,
    isVerifyingForgotPasswordOtp,
    isRequestingChangePasswordOtp,
    isVerifyingChangePasswordOtp,
    logout: handleLogout,
  };
}
