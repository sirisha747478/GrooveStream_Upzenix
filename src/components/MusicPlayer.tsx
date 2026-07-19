import React, { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Volume1 } from 'lucide-react';
import { nextSong, prevSong, playPause } from '../redux/features/playerSlice';
import { RootState } from '../redux/store';

const MusicPlayer = () => {
  const { activeSong, currentSongs, currentIndex, isActive, isPlaying } = useSelector((state: RootState) => state.player);
  const dispatch = useDispatch();
  const audioRef = useRef<HTMLAudioElement>(null);

  const [duration, setDuration] = useState(0);
  const [seekTime, setSeekTime] = useState(0);
  const [appTime, setAppTime] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isSeeking, setIsSeeking] = useState(false);

  useEffect(() => {
    if (activeSong && audioRef.current) {
      if (isPlaying) {
        const playPromise = audioRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.log("Autoplay prevented or playback interrupted", error);
            dispatch(playPause(false));
          });
        }
      } else {
        audioRef.current.pause();
      }
    }
  }, [activeSong, isPlaying, dispatch]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current && !isSeeking) {
      audioRef.current.currentTime = seekTime;
    }
  }, [seekTime, isSeeking]);

  const handlePlayPause = () => {
    if (!isActive) return;
    dispatch(playPause(!isPlaying));
  };

  const handleNextSong = () => {
    if (!isActive) return;
    dispatch(nextSong((currentIndex + 1) % currentSongs.length));
    dispatch(playPause(true));
  };

  const handlePrevSong = () => {
    if (!isActive) return;
    dispatch(prevSong(currentIndex === 0 ? currentSongs.length - 1 : currentIndex - 1));
    dispatch(playPause(true));
  };

  const handleEnded = () => {
    handleNextSong();
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    if (!isSeeking) {
      setAppTime(e.currentTarget.currentTime);
      setDuration(e.currentTarget.duration || 0);
    }
  };

  if (!activeSong) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 flex items-center justify-between px-6 md:px-8 py-3 md:py-4 bg-white/95 dark:bg-[#181818]/95 backdrop-blur-xl border-t border-gray-200 dark:border-gray-800 z-50 shadow-lg">
      {/* Track Info */}
      <div className="flex-1 flex items-center gap-4">
        <img src={activeSong.artworkUrl100 || 'https://via.placeholder.com/100'} alt="cover" className="w-12 h-12 md:w-14 md:h-14 rounded-md object-cover shadow-md" />
        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate max-w-[150px] md:max-w-[200px]">{activeSong.trackName}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[150px] md:max-w-[200px] mt-0.5">{activeSong.artistName}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-[500px]">
        <div className="flex items-center gap-6 mb-2 md:mb-3">
          <button onClick={handlePrevSong} className="text-gray-600 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400 transition">
            <SkipBack size={20} fill="currentColor" />
          </button>
          <button onClick={handlePlayPause} className="w-9 h-9 flex items-center justify-center rounded-full bg-black dark:bg-white text-white dark:text-black shadow-md transition transform hover:scale-105 active:scale-95">
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
          </button>
          <button onClick={handleNextSong} className="text-gray-600 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400 transition">
            <SkipForward size={20} fill="currentColor" />
          </button>
        </div>
        
        {/* Seekbar */}
        <div className="w-full flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 font-medium">
          <span className="w-10 text-right">{Math.floor(appTime / 60)}:{(Math.floor(appTime % 60) < 10 ? '0' : '')}{Math.floor(appTime % 60)}</span>
          <input
            type="range"
            step="any"
            value={appTime}
            min={0}
            max={duration || 30}
            onMouseDown={() => setIsSeeking(true)}
            onChange={(e) => setAppTime(Number(e.target.value))}
            onMouseUp={(e) => {
              setIsSeeking(false);
              setSeekTime(Number((e.target as HTMLInputElement).value));
            }}
            className="flex-1 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer range-sm outline-none hover:bg-gray-300 dark:hover:bg-gray-600 transition accent-green-500"
          />
          <span className="w-10 text-left">{Math.floor((duration || 0) / 60)}:{(Math.floor((duration || 0) % 60) < 10 ? '0' : '')}{Math.floor((duration || 0) % 60)}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="flex-1 hidden md:flex items-center justify-end gap-3 text-gray-600 dark:text-gray-400">
        {volume === 0 ? <VolumeX size={20} /> : volume < 0.5 ? <Volume1 size={20} /> : <Volume2 size={20} />}
        <input
          type="range"
          step="any"
          value={volume}
          min={0}
          max={1}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-24 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer range-sm outline-none hover:bg-gray-300 dark:hover:bg-gray-600 transition accent-green-500"
        />
      </div>

      {/* Audio Element */}
      <audio
        ref={audioRef}
        src={activeSong.previewUrl || ''}
        onEnded={handleEnded}
        onTimeUpdate={handleTimeUpdate}
        onLoadedData={(e) => setDuration(e.currentTarget.duration)}
      />
    </div>
  );
};

export default MusicPlayer;
