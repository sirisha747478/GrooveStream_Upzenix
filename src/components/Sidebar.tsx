import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Music, Menu, X, Moon, Sun, ListVideo } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { selectGenreListId } from '../redux/features/playerSlice';
import { RootState } from '../redux/store';

const links = [
  { name: 'Discover', to: '/', icon: Home },
  { name: 'Playlists', to: '/playlists', icon: ListVideo },
  { name: 'Pop', value: 'Pop', icon: Music },
  { name: 'Hip-Hop', value: 'Hip-Hop', icon: Music },
  { name: 'Dance', value: 'Dance', icon: Music },
  { name: 'Electronic', value: 'Electronic', icon: Music },
  { name: 'R&B', value: 'R&B', icon: Music },
  { name: 'Rock', value: 'Rock', icon: Music },
];

const Sidebar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const currentGenre = useSelector((state: RootState) => state.player.genreListId);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  const NavLinks = ({ handleClick }: { handleClick?: () => void }) => (
    <div className="mt-10 flex flex-col gap-2">
      {links.map((item) => (
        item.to ? (
          <NavLink
            key={item.name}
            to={item.to}
            className={({ isActive }) => `flex flex-row justify-start items-center my-2 text-sm font-medium ${isActive ? 'text-green-500' : 'text-gray-600 dark:text-gray-400 hover:text-green-500'} transition-colors`}
            onClick={() => handleClick && handleClick()}
          >
            <item.icon className="w-5 h-5 mr-4" />
            {item.name}
          </NavLink>
        ) : (
          <button
            key={item.name}
            onClick={() => {
              dispatch(selectGenreListId(item.value));
              handleClick && handleClick();
            }}
            className={`flex flex-row justify-start items-center my-2 text-sm font-medium ${currentGenre === item.value ? 'text-green-500' : 'text-gray-600 dark:text-gray-400 hover:text-green-500'} transition-colors`}
          >
            <item.icon className="w-5 h-5 mr-4" />
            {item.name}
          </button>
        )
      ))}
    </div>
  );

  return (
    <>
      <div className="md:flex hidden flex-col w-[240px] py-10 px-6 bg-[#f9f9f9] dark:bg-black transition-colors border-r border-gray-200 dark:border-gray-800 h-screen z-10 sticky top-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
              <Music className="w-4 h-4 text-black" />
            </div>
            <span className="text-xl font-bold dark:text-white text-black tracking-tight">GrooveStream</span>
          </div>
        </div>
        <NavLinks />
        
        <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center text-sm font-medium text-gray-600 dark:text-gray-400">
          <span>Theme</span>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer">
            <Sun className="w-5 h-5 hidden dark:block text-gray-300" />
            <Moon className="w-5 h-5 block dark:hidden text-gray-600" />
          </button>
        </div>
      </div>

      {/* Mobile sidebar button */}
      <div className="absolute md:hidden block top-6 right-6 z-50">
        {!mobileMenuOpen ? (
          <Menu className="w-6 h-6 text-black dark:text-white cursor-pointer" onClick={() => setMobileMenuOpen(true)} />
        ) : (
          <X className="w-6 h-6 text-black dark:text-white cursor-pointer" onClick={() => setMobileMenuOpen(false)} />
        )}
      </div>

      <div className={`absolute top-0 h-screen w-2/3 bg-white/95 dark:bg-black/95 backdrop-blur-lg z-40 p-6 md:hidden transition-all duration-300 ${mobileMenuOpen ? 'left-0 shadow-2xl' : '-left-full'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
              <Music className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold dark:text-white text-black tracking-tight">GrooveStream</span>
          </div>
        </div>
        <NavLinks handleClick={() => setMobileMenuOpen(false)} />
        
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 flex justify-between items-center text-sm font-medium text-gray-600 dark:text-gray-400">
          <span>Theme</span>
          <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <Sun className="w-5 h-5 hidden dark:block" />
            <Moon className="w-5 h-5 block dark:hidden" />
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
