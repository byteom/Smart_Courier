import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { deliveryService } from '../services/deliveryService';
import { toSerializableAxiosError } from '../utils/serializableAxiosError';

export const fetchMyDeliveriesThunk = createAsyncThunk(
  'delivery/fetchMy',
  async (_, { rejectWithValue }) => {
    try {
      return await deliveryService.getMyDeliveries();
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const fetchDeliveryByIdThunk = createAsyncThunk(
  'delivery/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      return await deliveryService.getDeliveryById(id);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

export const createDeliveryThunk = createAsyncThunk(
  'delivery/create',
  async (data, { rejectWithValue, dispatch }) => {
    try {
      const res = await deliveryService.createDelivery(data);
      dispatch(fetchMyDeliveriesThunk());
      return res;
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

const deliverySlice = createSlice({
  name: 'delivery',
  initialState: {
    myList: [],
    myListStatus: 'idle',
    currentId: null,
    currentShipment: null,
    currentShipmentStatus: 'idle',
    createPending: false,
  },
  reducers: {
    clearCurrentShipment: (state) => {
      state.currentId = null;
      state.currentShipment = null;
      state.currentShipmentStatus = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyDeliveriesThunk.pending, (s) => {
        s.myListStatus = 'loading';
      })
      .addCase(fetchMyDeliveriesThunk.fulfilled, (s, a) => {
        s.myListStatus = 'succeeded';
        s.myList = a.payload;
      })
      .addCase(fetchMyDeliveriesThunk.rejected, (s) => {
        s.myListStatus = 'failed';
      })
      .addCase(fetchDeliveryByIdThunk.pending, (s, a) => {
        s.currentShipmentStatus = 'loading';
        s.currentId = a.meta.arg;
      })
      .addCase(fetchDeliveryByIdThunk.fulfilled, (s, a) => {
        s.currentShipmentStatus = 'succeeded';
        s.currentShipment = a.payload;
      })
      .addCase(fetchDeliveryByIdThunk.rejected, (s) => {
        s.currentShipmentStatus = 'failed';
      })
      .addCase(createDeliveryThunk.pending, (s) => {
        s.createPending = true;
      })
      .addCase(createDeliveryThunk.fulfilled, (s) => {
        s.createPending = false;
      })
      .addCase(createDeliveryThunk.rejected, (s) => {
        s.createPending = false;
      });
  },
});

export const { clearCurrentShipment } = deliverySlice.actions;
export default deliverySlice.reducer;
