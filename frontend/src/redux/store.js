import { configureStore } from '@reduxjs/toolkit';
import serviceReducer from './slices/serviceSlice';
import userReducer from './slices/userSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    services: serviceReducer,
    users: userReducer,
    auth: authReducer,
  },
});

export default store;
