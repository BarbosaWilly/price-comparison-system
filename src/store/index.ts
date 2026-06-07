import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import productsReducer from './slices/productsSlice';
import supermarketsReducer from './slices/supermarketsSlice';
import comparisonReducer from './slices/comparisonSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    supermarkets: supermarketsReducer,
    comparison: comparisonReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;