import { createSlice } from '@reduxjs/toolkit';

const shipmentUiSlice = createSlice({
  name: 'shipmentUi',
  initialState: {
    statusFilter: 'ALL',
    selectedShipmentId: null,
  },
  reducers: {
    setStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
    },
    setSelectedShipmentId: (state, action) => {
      state.selectedShipmentId = action.payload;
    },
  },
});

export const { setStatusFilter, setSelectedShipmentId } = shipmentUiSlice.actions;
export default shipmentUiSlice.reducer;
