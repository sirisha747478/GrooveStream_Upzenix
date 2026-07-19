import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Play, Pause, Plus } from 'lucide-react';
import { playPause, setActiveSong } from '../redux/features/playerSlice';
import { Song } from '../types';
import AddToPlaylistModal from './AddToPlaylistModal';

interface SongCardProps {
  key?: string | number;
  song: Song;
  isPlaying: boolean;
  activeSong: Song | null;
  data: Song[];
  i: number;
}

const SongCard = ({ song, isPlaying, activeSong, data, i }: SongCardProps) => {
  const dispatch = useDispatch();
  const [showPlaylistModal, setShowPlaylistModal] = useState(false);

  const handlePauseClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(playPause(false));
  };

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(setActiveSong({ song, data, i }));
    dispatch(playPause(true));
  };

  const isCurrentSong = activeSong?.trackId === song.trackId;

  const artworkUrl = song.artworkUrl100 ? song.artworkUrl100.replace('100x100', '400x400') : 'https://via.placeholder.com/400';

  return (
    <>
      <div className="flex flex-col w-[220px] p-4 bg-white dark:bg-white/5 bg-opacity-80 backdrop-blur-sm rounded-lg transition-all hover:bg-gray-100 dark:hover:bg-white/10 shadow-sm hover:shadow-md border border-gray-100 dark:border-transparent group">
        <div className="relative w-full h-44 group">
          <div
            className={`absolute inset-0 justify-center items-center gap-2 bg-black/50 rounded-md transition-opacity duration-200 group-hover:flex ${
              isCurrentSong ? 'flex bg-black/60' : 'hidden'
            }`}
          >
            {isCurrentSong && isPlaying ? (
              <button onClick={handlePauseClick} className="w-14 h-14 flex items-center justify-center rounded-full bg-green-500 text-black hover:scale-105 transition">
                <Pause size={28} fill="currentColor" />
              </button>
            ) : (
              <button onClick={handlePlayClick} className="w-14 h-14 flex items-center justify-center rounded-full bg-green-500 text-black shadow-md shadow-green-500/50 hover:scale-105 transition">
                <Play size={28} fill="currentColor" className="ml-1" />
              </button>
            )}
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowPlaylistModal(true);
              }} 
              className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-black/60 text-white hover:bg-green-500 hover:text-black transition-colors"
              title="Add to Playlist"
            >
              <Plus size={18} />
            </button>
          </div>
          <img alt="song_img" src={artworkUrl} className="w-full h-full rounded-md object-cover shadow-sm" />
        </div>

        <div className="mt-4 flex flex-col">
          <p className="font-semibold text-lg text-gray-900 dark:text-white truncate">
            {song.trackName}
          </p>
          <p className="text-sm truncate text-gray-500 dark:text-gray-400 mt-1">
            {song.artistName}
          </p>
        </div>
      </div>
      
      {showPlaylistModal && (
        <AddToPlaylistModal song={song} onClose={() => setShowPlaylistModal(false)} />
      )}
    </>
  );
};

export default SongCard;
