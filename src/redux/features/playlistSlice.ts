import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Song, Playlist } from '../../types';

interface PlaylistState {
  playlists: Playlist[];
}

const initialState: PlaylistState = {
  playlists: [],
};

const playlistSlice = createSlice({
  name: 'playlists',
  initialState,
  reducers: {
    createPlaylist: (state, action: PayloadAction<string>) => {
      state.playlists.push({
        id: Date.now().toString(),
        name: action.payload,
        songs: [],
      });
    },
    addSongToPlaylist: (state, action: PayloadAction<{ playlistId: string; song: Song }>) => {
      const playlist = state.playlists.find((p) => p.id === action.payload.playlistId);
      if (playlist) {
        if (!playlist.songs.some((s) => s.trackId === action.payload.song.trackId)) {
          playlist.songs.push(action.payload.song);
        }
      }
    },
    removeSongFromPlaylist: (state, action: PayloadAction<{ playlistId: string; trackId: number }>) => {
      const playlist = state.playlists.find((p) => p.id === action.payload.playlistId);
      if (playlist) {
        playlist.songs = playlist.songs.filter((s) => s.trackId !== action.payload.trackId);
      }
    },
    deletePlaylist: (state, action: PayloadAction<string>) => {
      state.playlists = state.playlists.filter((p) => p.id !== action.payload);
    },
  },
});

export const { createPlaylist, addSongToPlaylist, removeSongFromPlaylist, deletePlaylist } = playlistSlice.actions;
export default playlistSlice.reducer;
