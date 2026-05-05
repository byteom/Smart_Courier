import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { trackingService } from '../services/trackingService';
import { toSerializableAxiosError } from '../utils/serializableAxiosError';

export const fetchTrackingTimelineThunk = createAsyncThunk(
  'tracking/fetchTimeline',
  async (trackingNumber, { rejectWithValue }) => {
    try {
      return await trackingService.getTimeline(trackingNumber);
    } catch (e) {
      return rejectWithValue(toSerializableAxiosError(e));
    }
  }
);

const trackingSlice = createSlice({
  name: 'tracking',
  initialState: {
    key: '',
    timeline: null,
    timelineStatus: 'idle',
    error: null,
  },
  reducers: {
    clearTracking: (state) => {
      state.key = '';
      state.timeline = null;
      state.timelineStatus = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrackingTimelineThunk.pending, (s, a) => {
        s.timelineStatus = 'loading';
        s.key = a.meta.arg;
        s.error = null;
      })
      .addCase(fetchTrackingTimelineThunk.fulfilled, (s, a) => {
        s.timelineStatus = 'succeeded';
        s.timeline = a.payload;
      })
      .addCase(fetchTrackingTimelineThunk.rejected, (s, a) => {
        s.timelineStatus = 'failed';
        s.error = a.error?.message ?? 'Failed';
      });
  },
});

export const { clearTracking } = trackingSlice.actions;
export default trackingSlice.reducer;
