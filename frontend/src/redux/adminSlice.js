import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { adminService } from '../services/adminService';
import { toSerializableAxiosError } from '../utils/serializableAxiosError';
import { fetchMyDeliveriesThunk } from './deliverySlice';

export const fetchAdminDashboardThunk = createAsyncThunk(
  'admin/fetchDashboard',
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getDashboard();
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const fetchAdminDeliveriesThunk = createAsyncThunk(
  'admin/fetchDeliveries',
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getDeliveries();
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const resolveDeliveryThunk = createAsyncThunk(
  'admin/resolveDelivery',
  async ({ id, data }, { rejectWithValue, dispatch }) => {
    try {
      const res = await adminService.resolveDelivery(id, data);
      dispatch(fetchAdminDeliveriesThunk());
      dispatch(fetchAdminDashboardThunk());
      dispatch(fetchMyDeliveriesThunk());
      return res;
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const fetchAdminReportsThunk = createAsyncThunk(
  'admin/fetchReports',
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getReports();
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const fetchAdminUsersThunk = createAsyncThunk(
  'admin/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getUsers();
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const fetchAdminHubsThunk = createAsyncThunk(
  'admin/fetchHubs',
  async (_, { rejectWithValue }) => {
    try {
      return await adminService.getHubs();
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const createHubThunk = createAsyncThunk(
  'admin/createHub',
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const res = await adminService.createHub(data);
      dispatch(fetchAdminHubsThunk());
      dispatch(fetchAdminDashboardThunk());
      return res;
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    dashboard: null,
    dashboardStatus: 'idle',
    deliveries: [],
    deliveriesStatus: 'idle',
    reports: null,
    reportsStatus: 'idle',
    users: [],
    usersStatus: 'idle',
    hubs: [],
    hubsStatus: 'idle',
    resolvePending: false,
    createHubPending: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminDashboardThunk.pending, (s) => {
        s.dashboardStatus = 'loading';
      })
      .addCase(fetchAdminDashboardThunk.fulfilled, (s, a) => {
        s.dashboardStatus = 'succeeded';
        s.dashboard = a.payload;
      })
      .addCase(fetchAdminDashboardThunk.rejected, (s) => {
        s.dashboardStatus = 'failed';
      })
      .addCase(fetchAdminDeliveriesThunk.pending, (s) => {
        s.deliveriesStatus = 'loading';
      })
      .addCase(fetchAdminDeliveriesThunk.fulfilled, (s, a) => {
        s.deliveriesStatus = 'succeeded';
        s.deliveries = a.payload;
      })
      .addCase(fetchAdminDeliveriesThunk.rejected, (s) => {
        s.deliveriesStatus = 'failed';
      })
      .addCase(resolveDeliveryThunk.pending, (s) => {
        s.resolvePending = true;
      })
      .addCase(resolveDeliveryThunk.fulfilled, (s) => {
        s.resolvePending = false;
        toast.success('Delivery resolved successfully.');
      })
      .addCase(resolveDeliveryThunk.rejected, (s) => {
        s.resolvePending = false;
      })
      .addCase(fetchAdminReportsThunk.pending, (s) => {
        s.reportsStatus = 'loading';
      })
      .addCase(fetchAdminReportsThunk.fulfilled, (s, a) => {
        s.reportsStatus = 'succeeded';
        s.reports = a.payload;
      })
      .addCase(fetchAdminReportsThunk.rejected, (s) => {
        s.reportsStatus = 'failed';
      })
      .addCase(fetchAdminUsersThunk.pending, (s) => {
        s.usersStatus = 'loading';
      })
      .addCase(fetchAdminUsersThunk.fulfilled, (s, a) => {
        s.usersStatus = 'succeeded';
        s.users = a.payload;
      })
      .addCase(fetchAdminUsersThunk.rejected, (s) => {
        s.usersStatus = 'failed';
      })
      .addCase(fetchAdminHubsThunk.pending, (s) => {
        s.hubsStatus = 'loading';
      })
      .addCase(fetchAdminHubsThunk.fulfilled, (s, a) => {
        s.hubsStatus = 'succeeded';
        s.hubs = a.payload;
      })
      .addCase(fetchAdminHubsThunk.rejected, (s) => {
        s.hubsStatus = 'failed';
      })
      .addCase(createHubThunk.pending, (s) => {
        s.createHubPending = true;
      })
      .addCase(createHubThunk.fulfilled, (s) => {
        s.createHubPending = false;
        toast.success('Hub created successfully.');
      })
      .addCase(createHubThunk.rejected, (s) => {
        s.createHubPending = false;
      });
  },
});

export default adminSlice.reducer;
