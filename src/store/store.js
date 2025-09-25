
import { configureStore } from '@reduxjs/toolkit';
import dashboardReducer from './dashboardslice';

export const store = configureStore({
  reducer: {
    dashboard: dashboardReducer,
  },
});