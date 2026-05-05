import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import storage from 'redux-persist/es/storage';
import authReducer from './authSlice';
import shipmentUiReducer from './shipmentUiSlice';
import deliveryReducer from './deliverySlice';
import adminReducer from './adminSlice';
import trackingReducer from './trackingSlice';

const authPersistConfig = {
  key: 'smart-courier-auth',
  storage,
  whitelist: [
    'user',
    'token',
    'isAuthenticated',
    'isAdmin',
    'twoFactorPending',
    'twoFactorEmail',
    'twoFactorPassword',
  ],
};

const persistedAuthReducer = persistReducer(authPersistConfig, authReducer);

const rootReducer = combineReducers({
  auth: persistedAuthReducer,
  shipmentUi: shipmentUiReducer,
  delivery: deliveryReducer,
  admin: adminReducer,
  tracking: trackingReducer,
});

export function createAppStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
  });
}

export { rootReducer };
