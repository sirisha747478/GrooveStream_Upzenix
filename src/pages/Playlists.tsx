import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Trash2, Music, Play } from 'lucide-react';
import { RootState } from '../redux/store';
import { deletePlaylist, removeSongFromPlaylist } from '../redux/features/playlistSlice';
import { setActiveSong, playPause } from '../redux/features/playerSlice';
import SongCard from '../components/SongCard';
import { Playlist } from '../types';

const Playlists = () => {
  const dispatch = useDispatch();
  const playlists = useSelector((state: RootState) => state.playlists.playlists);
  const { activeSong, isPlaying } = useSelector((state: RootState) => state.player);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(null);

  const selectedPlaylist = playlists.find(p => p.id === selectedPlaylistId) || playlists[0];

  const handleDeletePlaylist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(deletePlaylist(id));
    if (selectedPlaylistId === id) {
      setSelectedPlaylistId(null);
    }
  };

  const handleRemoveSong = (playlistId: string, trackId: number) => {
    dispatch(removeSongFromPlaylist({ playlistId, trackId }));
  };

  const handlePlayPlaylist = (playlist: Playlist) => {
    if (playlist.songs.length > 0) {
      dispatch(setActiveSong({ song: playlist.songs[0], data: playlist.songs, i: 0 }));
      dispatch(playPause(true));
    }
  };

  return (
    <div className="flex flex-col h-full w-full">
      <div className="w-full flex justify-between items-center sm:flex-row flex-col mt-4 mb-10">
        <h2 className="font-bold text-3xl text-gray-900 dark:text-white text-left tracking-tight">
          Your <span className="text-green-500">Playlists</span>
        </h2>
      </div>

      {playlists.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
          <Music size={48} className="mb-4 opacity-50" />
          <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">No Playlists Yet</h3>
          <p>Discover songs and add them to a custom playlist.</p>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8 pb-20">
          {/* Playlist Sidebar */}
          <div className="w-full lg:w-1/3 xl:w-1/4 flex flex-col gap-3">
            {playlists.map((playlist) => (
              <div 
                key={playlist.id}
                onClick={() => setSelectedPlaylistId(playlist.id)}
                className={`flex justify-between items-center p-4 rounded-xl cursor-pointer transition-all border ${
                  (selectedPlaylistId === playlist.id || (!selectedPlaylistId && playlists[0].id === playlist.id))
                    ? 'bg-green-500/10 border-green-500 text-green-600 dark:text-green-400'
                    : 'bg-white dark:bg-white/5 border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-white/10'
                }`}
              >
                <div className="flex flex-col overflow-hidden pr-2">
                  <span className="font-semibold text-lg truncate">{playlist.name}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{playlist.songs.length} songs</span>
                </div>
                <button
                  onClick={(e) => handleDeletePlaylist(playlist.id, e)}
                  className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-500/10"
                  title="Delete Playlist"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>

          {/* Playlist Content */}
          {selectedPlaylist && (
            <div className="w-full lg:w-2/3 xl:w-3/4 flex flex-col bg-white dark:bg-white/5 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
              <div className="flex justify-between items-end mb-6 pb-6 border-b border-gray-100 dark:border-gray-800">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{selectedPlaylist.name}</h3>
                  <p className="text-gray-500 text-sm">{selectedPlaylist.songs.length} songs</p>
                </div>
                <button
                  onClick={() => handlePlayPlaylist(selectedPlaylist)}
                  disabled={selectedPlaylist.songs.length === 0}
                  className="flex items-center gap-2 bg-green-500 text-black px-6 py-2.5 rounded-full font-semibold disabled:opacity-50 hover:scale-105 transition-transform"
                >
                  <Play size={18} fill="currentColor" /> Play All
                </button>
              </div>

              {selectedPlaylist.songs.length === 0 ? (
                <div className="text-center py-10 text-gray-500">
                  This playlist is empty. Add some songs!
                </div>
              ) : (
                <div className="flex flex-wrap sm:justify-start justify-center gap-6">
                  {selectedPlaylist.songs.map((song, i) => (
                    <div key={`${song.trackId}-${i}`} className="relative group">
                      <SongCard
                        song={song}
                        isPlaying={isPlaying}
                        activeSong={activeSong}
                        data={selectedPlaylist.songs}
                        i={i}
                      />
                      <button
                        onClick={() => handleRemoveSong(selectedPlaylist.id, song.trackId)}
                        className="absolute -top-2 -right-2 w-8 h-8 bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700 rounded-full flex items-center justify-center text-red-500 opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-red-50 dark:hover:bg-gray-700"
                        title="Remove from Playlist"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Playlists;
