import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X, Plus, Check } from 'lucide-react';
import { RootState } from '../redux/store';
import { createPlaylist, addSongToPlaylist } from '../redux/features/playlistSlice';
import { Song } from '../types';

interface AddToPlaylistModalProps {
  song: Song;
  onClose: () => void;
}

const AddToPlaylistModal = ({ song, onClose }: AddToPlaylistModalProps) => {
  const dispatch = useDispatch();
  const playlists = useSelector((state: RootState) => state.playlists.playlists);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [addedPlaylists, setAddedPlaylists] = useState<Record<string, boolean>>({});

  const handleCreatePlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPlaylistName.trim()) {
      dispatch(createPlaylist(newPlaylistName.trim()));
      setNewPlaylistName('');
    }
  };

  const handleAddToPlaylist = (playlistId: string) => {
    dispatch(addSongToPlaylist({ playlistId, song }));
    setAddedPlaylists({ ...addedPlaylists, [playlistId]: true });
    
    // Auto-close after a short delay if added successfully
    setTimeout(() => {
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-[#1a1a1a] rounded-xl w-full max-w-sm shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
        <div className="flex justify-between items-center p-4 border-b border-gray-100 dark:border-gray-800">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Add to Playlist</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4 flex flex-col gap-4 max-h-[60vh] overflow-y-auto hide-scrollbar">
          <form onSubmit={handleCreatePlaylist} className="flex gap-2">
            <input
              type="text"
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              placeholder="New playlist name..."
              className="flex-1 bg-gray-50 dark:bg-black/50 outline-none text-gray-900 dark:text-white placeholder-gray-500 text-sm border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 focus:border-green-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!newPlaylistName.trim()}
              className="bg-green-500 text-black px-3 py-2 rounded-lg font-medium text-sm disabled:opacity-50 hover:bg-green-400 transition-colors"
            >
              <Plus size={18} />
            </button>
          </form>

          {playlists.length > 0 ? (
            <div className="flex flex-col gap-2 mt-2">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Your Playlists</p>
              {playlists.map(playlist => {
                const isAdded = addedPlaylists[playlist.id] || playlist.songs.some(s => s.trackId === song.trackId);
                return (
                  <button
                    key={playlist.id}
                    onClick={() => handleAddToPlaylist(playlist.id)}
                    disabled={isAdded}
                    className="flex justify-between items-center p-3 rounded-lg bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors text-left group"
                  >
                    <span className="font-medium text-sm text-gray-800 dark:text-gray-200 truncate">{playlist.name}</span>
                    {isAdded ? (
                      <Check size={16} className="text-green-500" />
                    ) : (
                      <Plus size={16} className="text-gray-400 group-hover:text-green-500 transition-colors" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-6 text-sm text-gray-500">
              No playlists yet. Create one above!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddToPlaylistModal;
