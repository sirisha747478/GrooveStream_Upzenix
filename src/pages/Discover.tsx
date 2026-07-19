import { useState, useEffect, FormEvent } from 'react';
import { useSelector } from 'react-redux';
import { Search } from 'lucide-react';
import { RootState } from '../redux/store';
import { useGetSongsBySearchQuery } from '../redux/services/itunesApi';
import SongCard from '../components/SongCard';
import Loader from '../components/Loader';
import Error from '../components/Error';

const Discover = () => {
  const { activeSong, isPlaying, genreListId } = useSelector((state: RootState) => state.player);
  
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setSearchQuery('');
    setSearchInput('');
  }, [genreListId]);

  const query = searchQuery || genreListId;
  const { data, isFetching, error } = useGetSongsBySearchQuery(query);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchQuery(searchInput.trim());
    }
  };

  if (isFetching) return <Loader title={`Loading results for ${query}...`} />;
  if (error) return <Error />;

  const validSongs = data?.results?.filter(song => song.previewUrl) || [];
  
  const displayTitle = searchQuery ? (
    <>Results for <span className="text-green-500">"{searchQuery}"</span></>
  ) : (
    <>Discover <span className="text-green-500">{genreListId}</span></>
  );

  return (
    <div className="flex flex-col">
      {/* Search Bar */}
      <form onSubmit={handleSubmit} className="w-full flex items-center bg-white dark:bg-black/20 rounded-full p-2 px-4 shadow-sm border border-gray-200 dark:border-gray-800 mt-4 mb-6 transition-colors focus-within:ring-2 focus-within:ring-green-500 focus-within:border-transparent">
        <Search className="w-5 h-5 text-gray-500 dark:text-gray-400 mr-3" />
        <input
          type="text"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Search for songs, artists, or albums..."
          className="flex-1 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-500 text-sm"
        />
        <button type="submit" className="hidden">Search</button>
      </form>

      <div className="w-full flex justify-between items-center sm:flex-row flex-col mb-10">
        <h2 className="font-bold text-3xl text-gray-900 dark:text-white text-left tracking-tight">
          {displayTitle}
        </h2>
      </div>

      <div className="flex flex-wrap sm:justify-start justify-center gap-6 pb-20">
        {validSongs.length > 0 ? (
          validSongs.map((song, i) => (
            <SongCard
              key={song.trackId}
              song={song}
              isPlaying={isPlaying}
              activeSong={activeSong}
              data={validSongs}
              i={i}
            />
          ))
        ) : (
          <div className="w-full flex flex-col items-center justify-center mt-10">
            <h3 className="text-xl text-gray-600 dark:text-gray-400 font-medium">No results found for "{query}"</h3>
            <p className="text-gray-500 mt-2">Try searching with different keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Discover;
