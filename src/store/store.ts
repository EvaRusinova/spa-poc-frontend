import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import tableRowReducer from './slices/tableRowSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tableRows: tableRowReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

