import { useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Play, Pause } from 'lucide-react';

import { playPause, setActiveSong } from '../redux/features/playerSlice';
import { useGetSongsBySearchQuery } from '../redux/services/itunesApi';
import { RootState } from '../redux/store';
import { Song } from '../types';

const TopChartCard = ({ song, i, isPlaying, activeSong, handlePauseClick, handlePlayClick }: any) => {
  const isCurrentSong = activeSong?.trackId === song.trackId;

  return (
    <div className={`w-full flex flex-row items-center hover:bg-gray-200 dark:hover:bg-white/10 ${isCurrentSong ? 'bg-gray-200 dark:bg-white/10' : 'bg-transparent'} py-2 p-3 rounded-lg cursor-pointer mb-2 transition-colors border border-transparent dark:hover:border-gray-800`}>
      <h3 className="font-bold text-base text-gray-900 dark:text-white mr-3 w-4 text-center">{i + 1}.</h3>
      <div className="flex-1 flex flex-row justify-between items-center">
        <img className="w-14 h-14 rounded-md object-cover shadow-sm" src={song.artworkUrl100 || 'https://via.placeholder.com/100'} alt={song.trackName} />
        <div className="flex-1 flex flex-col justify-center mx-3">
          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate max-w-[120px] xl:max-w-[150px]">
            {song.trackName}
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate max-w-[120px] xl:max-w-[150px]">
            {song.artistName}
          </p>
        </div>
      </div>
      <div className="flex-shrink-0">
         {isCurrentSong && isPlaying ? (
            <button onClick={handlePauseClick} className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-black shadow border border-gray-200 dark:border-gray-700 text-green-500 transition-colors">
              <Pause size={14} fill="currentColor" />
            </button>
          ) : (
            <button onClick={handlePlayClick} className="w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-black shadow border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:text-green-500 dark:hover:text-green-400 hover:border-green-500 dark:hover:border-green-500 transition-colors">
              <Play size={14} fill="currentColor" className="ml-0.5" />
            </button>
          )}
      </div>
    </div>
  );
};

const TopPlay = () => {
  const dispatch = useDispatch();
  const { activeSong, isPlaying } = useSelector((state: RootState) => state.player);
  const { data } = useGetSongsBySearchQuery('Hits');
  const divRef = useRef<HTMLDivElement>(null);

  const topPlays = data?.results?.filter((song: Song) => song.previewUrl).slice(0, 10) || [];

  const handlePauseClick = () => {
    dispatch(playPause(false));
  };

  const handlePlayClick = (song: Song, i: number) => {
    dispatch(setActiveSong({ song, data: topPlays, i }));
    dispatch(playPause(true));
  };

  if (!topPlays.length) return null;

  return (
    <div ref={divRef} className="xl:ml-6 ml-0 xl:mb-0 mb-6 flex-1 xl:max-w-[320px] max-w-full flex flex-col bg-white dark:bg-[#121212] p-4 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm h-fit">
      <div className="w-full flex flex-col">
        <div className="flex flex-row justify-between items-center mb-4">
          <h2 className="text-gray-900 dark:text-white font-bold text-xl tracking-tight">Top Charts</h2>
        </div>

        <div className="mt-2 flex flex-col gap-1">
          {topPlays.map((song: Song, i: number) => (
            <TopChartCard
              key={song.trackId}
              song={song}
              i={i}
              isPlaying={isPlaying}
              activeSong={activeSong}
              handlePauseClick={handlePauseClick}
              handlePlayClick={() => handlePlayClick(song, i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopPlay;
