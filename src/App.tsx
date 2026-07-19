/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Provider } from 'react-redux';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { store } from './redux/store';
import Sidebar from './components/Sidebar';
import Discover from './pages/Discover';
import Playlists from './pages/Playlists';
import MusicPlayer from './components/MusicPlayer';
import TopPlay from './components/TopPlay';

export default function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="relative flex min-h-screen bg-gray-50 dark:bg-[#121212] transition-colors overflow-hidden">
          <Sidebar />
          
          <div className="flex-1 flex flex-col bg-gray-100 dark:bg-gradient-to-b dark:from-[#1e1e1e] dark:to-[#121212] transition-colors pb-28 sm:pb-24 overflow-y-auto h-screen w-full">
            <div className="px-6 md:px-8 py-4 h-full overflow-y-scroll hide-scrollbar flex xl:flex-row flex-col">
              <div className="flex-1 h-fit pb-40">
                <Routes>
                  <Route path="/" element={<Discover />} />
                  <Route path="/playlists" element={<Playlists />} />
                </Routes>
              </div>
              <TopPlay />
            </div>
          </div>
          
          <MusicPlayer />
        </div>
      </Router>
    </Provider>
  );
}

