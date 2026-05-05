import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authService } from '../services/authService';
import { toSerializableAxiosError } from '../utils/serializableAxiosError';

export const loginThunk = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    return await authService.login(data);
  } catch (e) {
    return rejectWithValue(toSerializableAxiosError(e));
  }
});

export const login2faThunk = createAsyncThunk('auth/login2fa', async (data, { rejectWithValue }) => {
  try {
    return await authService.loginWith2fa(data);
  } catch (e) {
    return rejectWithValue(toSerializableAxiosError(e));
  }
});

export const requestLoginOtpThunk = createAsyncThunk(
  'auth/requestLoginOtp',
  async (data, { rejectWithValue }) => {
    try {
      return await authService.requestLoginOtp(data);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const verifyLoginOtpThunk = createAsyncThunk(
  'auth/verifyLoginOtp',
  async (data, { rejectWithValue }) => {
    try {
      return await authService.verifyLoginOtp(data);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const requestSignupOtpThunk = createAsyncThunk(
  'auth/requestSignupOtp',
  async (data, { rejectWithValue }) => {
    try {
      return await authService.requestSignupOtp(data);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const verifySignupOtpThunk = createAsyncThunk(
  'auth/verifySignupOtp',
  async (data, { rejectWithValue }) => {
    try {
      return await authService.verifySignupOtp(data);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const toggle2faThunk = createAsyncThunk(
  'auth/toggle2fa',
  async (data, { rejectWithValue }) => {
    try {
      return await authService.toggleTwoFactor(data);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const requestForgotPasswordOtpThunk = createAsyncThunk(
  'auth/requestForgotPasswordOtp',
  async (data, { rejectWithValue }) => {
    try {
      return await authService.requestForgotPasswordOtp(data);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const verifyForgotPasswordOtpThunk = createAsyncThunk(
  'auth/verifyForgotPasswordOtp',
  async (data, { rejectWithValue }) => {
    try {
      return await authService.verifyForgotPasswordOtp(data);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const requestChangePasswordOtpThunk = createAsyncThunk(
  'auth/requestChangePasswordOtp',
  async (_, { rejectWithValue }) => {
    try {
      return await authService.requestChangePasswordOtp();
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const verifyChangePasswordOtpThunk = createAsyncThunk(
  'auth/verifyChangePasswordOtp',
  async (data, { rejectWithValue }) => {
    try {
      return await authService.verifyChangePasswordOtp(data);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const fetchTwoFactorStatusThunk = createAsyncThunk(
  'auth/fetchTwoFactorStatus',
  async (_, { rejectWithValue }) => {
    try {
      return await authService.getTwoFactorStatus();
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const fetchUserByIdThunk = createAsyncThunk(
  'auth/fetchUserById',
  async (id, { rejectWithValue }) => {
    try {
      return await authService.getUserById(id);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isAdmin: false,
  twoFactorPending: false,
  twoFactorEmail: '',
  twoFactorPassword: '',
  twoFactorStatus: null,
  twoFactorStatusLoading: false,
  userDetail: null,
  userDetailStatus: 'idle',
  userDetailError: null,
  loginPending: false,
  login2faPending: false,
  requestLoginOtpPending: false,
  verifyLoginOtpPending: false,
  requestSignupOtpPending: false,
  verifySignupOtpPending: false,
  toggle2faPending: false,
  requestForgotPasswordOtpPending: false,
  verifyForgotPasswordOtpPending: false,
  requestChangePasswordOtpPending: false,
  verifyChangePasswordOtpPending: false,
};

function mapAuthResponse(state, response) {
  state.user = {
    userId: response.userId,
    fullName: response.fullName,
    email: response.email,
    phoneNumber: response.phoneNumber,
    roles: response.roles,
    twoFactorEnabled: response.twoFactorEnabled,
  };
  state.token = response.token;
  state.isAuthenticated = true;
  state.isAdmin = response.roles.includes('ROLE_ADMIN');
  state.twoFactorPending = false;
  state.twoFactorEmail = '';
  state.twoFactorPassword = '';
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isAdmin = false;
      state.twoFactorPending = false;
      state.twoFactorEmail = '';
      state.twoFactorPassword = '';
    },
    setAuthFromResponse: (state, action) => {
      mapAuthResponse(state, action.payload);
    },
    updateProfile: (state, action) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
      }
    },
    setTwoFactorPending: (state, action) => {
      state.twoFactorPending = true;
      state.twoFactorEmail = action.payload.email;
      state.twoFactorPassword = action.payload.password;
    },
    clearTwoFactorPending: (state) => {
      state.twoFactorPending = false;
      state.twoFactorEmail = '';
      state.twoFactorPassword = '';
    },
    clearUserDetail: (state) => {
      state.userDetail = null;
      state.userDetailStatus = 'idle';
      state.userDetailError = null;
    },
    setTwoFactorStatusLocal: (state, action) => {
      state.twoFactorStatus = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (s) => {
        s.loginPending = true;
      })
      .addCase(loginThunk.fulfilled, (s, a) => {
        s.loginPending = false;
        if (a.payload?.requiresOtp) return;
        mapAuthResponse(s, a.payload);
      })
      .addCase(loginThunk.rejected, (s) => {
        s.loginPending = false;
      })
      .addCase(login2faThunk.pending, (s) => {
        s.login2faPending = true;
      })
      .addCase(login2faThunk.fulfilled, (s, a) => {
        s.login2faPending = false;
        mapAuthResponse(s, a.payload);
      })
      .addCase(login2faThunk.rejected, (s) => {
        s.login2faPending = false;
      })
      .addCase(requestLoginOtpThunk.pending, (s) => {
        s.requestLoginOtpPending = true;
      })
      .addCase(requestLoginOtpThunk.fulfilled, (s) => {
        s.requestLoginOtpPending = false;
      })
      .addCase(requestLoginOtpThunk.rejected, (s) => {
        s.requestLoginOtpPending = false;
      })
      .addCase(verifyLoginOtpThunk.pending, (s) => {
        s.verifyLoginOtpPending = true;
      })
      .addCase(verifyLoginOtpThunk.fulfilled, (s, a) => {
        s.verifyLoginOtpPending = false;
        mapAuthResponse(s, a.payload);
      })
      .addCase(verifyLoginOtpThunk.rejected, (s) => {
        s.verifyLoginOtpPending = false;
      })
      .addCase(requestSignupOtpThunk.pending, (s) => {
        s.requestSignupOtpPending = true;
      })
      .addCase(requestSignupOtpThunk.fulfilled, (s) => {
        s.requestSignupOtpPending = false;
      })
      .addCase(requestSignupOtpThunk.rejected, (s) => {
        s.requestSignupOtpPending = false;
      })
      .addCase(verifySignupOtpThunk.pending, (s) => {
        s.verifySignupOtpPending = true;
      })
      .addCase(verifySignupOtpThunk.fulfilled, (s, a) => {
        s.verifySignupOtpPending = false;
        mapAuthResponse(s, a.payload);
      })
      .addCase(verifySignupOtpThunk.rejected, (s) => {
        s.verifySignupOtpPending = false;
      })
      .addCase(toggle2faThunk.pending, (s) => {
        s.toggle2faPending = true;
      })
      .addCase(toggle2faThunk.fulfilled, (s, a) => {
        s.toggle2faPending = false;
        if (s.user) {
          s.user.twoFactorEnabled = a.payload.twoFactorEnabled;
        }
      })
      .addCase(toggle2faThunk.rejected, (s) => {
        s.toggle2faPending = false;
      })
      .addCase(requestForgotPasswordOtpThunk.pending, (s) => {
        s.requestForgotPasswordOtpPending = true;
      })
      .addCase(requestForgotPasswordOtpThunk.fulfilled, (s) => {
        s.requestForgotPasswordOtpPending = false;
      })
      .addCase(requestForgotPasswordOtpThunk.rejected, (s) => {
        s.requestForgotPasswordOtpPending = false;
      })
      .addCase(verifyForgotPasswordOtpThunk.pending, (s) => {
        s.verifyForgotPasswordOtpPending = true;
      })
      .addCase(verifyForgotPasswordOtpThunk.fulfilled, (s) => {
        s.verifyForgotPasswordOtpPending = false;
      })
      .addCase(verifyForgotPasswordOtpThunk.rejected, (s) => {
        s.verifyForgotPasswordOtpPending = false;
      })
      .addCase(requestChangePasswordOtpThunk.pending, (s) => {
        s.requestChangePasswordOtpPending = true;
      })
      .addCase(requestChangePasswordOtpThunk.fulfilled, (s) => {
        s.requestChangePasswordOtpPending = false;
      })
      .addCase(requestChangePasswordOtpThunk.rejected, (s) => {
        s.requestChangePasswordOtpPending = false;
      })
      .addCase(verifyChangePasswordOtpThunk.pending, (s) => {
        s.verifyChangePasswordOtpPending = true;
      })
      .addCase(verifyChangePasswordOtpThunk.fulfilled, (s) => {
        s.verifyChangePasswordOtpPending = false;
      })
      .addCase(verifyChangePasswordOtpThunk.rejected, (s) => {
        s.verifyChangePasswordOtpPending = false;
      })
      .addCase(fetchTwoFactorStatusThunk.pending, (s) => {
        s.twoFactorStatusLoading = true;
      })
      .addCase(fetchTwoFactorStatusThunk.fulfilled, (s, a) => {
        s.twoFactorStatusLoading = false;
        s.twoFactorStatus = a.payload;
        if (s.user) {
          s.user.twoFactorEnabled = a.payload.twoFactorEnabled;
        }
      })
      .addCase(fetchTwoFactorStatusThunk.rejected, (s) => {
        s.twoFactorStatusLoading = false;
      })
      .addCase(fetchUserByIdThunk.pending, (s) => {
        s.userDetailStatus = 'loading';
        s.userDetailError = null;
      })
      .addCase(fetchUserByIdThunk.fulfilled, (s, a) => {
        s.userDetailStatus = 'succeeded';
        s.userDetail = a.payload;
      })
      .addCase(fetchUserByIdThunk.rejected, (s, a) => {
        s.userDetailStatus = 'failed';
        s.userDetailError = a.error?.message ?? 'Failed';
      });
  },
});

export const {
  logout,
  setAuthFromResponse,
  updateProfile,
  setTwoFactorPending,
  clearTwoFactorPending,
  clearUserDetail,
  setTwoFactorStatusLocal,
} = authSlice.actions;

export default authSlice.reducer;
