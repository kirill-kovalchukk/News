import { configureStore } from '@reduxjs/toolkit';
import newsReducer from './Slice';

export const store = configureStore({
  reducer: {
    news: newsReducer,
  },
});