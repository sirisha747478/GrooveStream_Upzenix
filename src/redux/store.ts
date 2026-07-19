import { configureStore } from '@reduxjs/toolkit';
import { itunesApi } from './services/itunesApi';
import playerReducer from './features/playerSlice';
import playlistReducer from './features/playlistSlice';

export const store = configureStore({
  reducer: {
    [itunesApi.reducerPath]: itunesApi.reducer,
    player: playerReducer,
    playlists: playlistReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(itunesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
