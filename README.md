# 🎵 GrooveStream

A modern, Spotify-inspired music discovery application built with **React, TypeScript, Redux Toolkit, and Vite**. GrooveStream allows users to discover trending music, play previews, browse top charts, and create personalized playlists through a clean and responsive user interface.

---

## ✨ Features

- 🎧 Discover trending songs and artists.
- 🔍 Search and explore music collections.
- ▶️ Built-in music player with playback controls.
- 📂 Create and manage custom playlists.
- ➕ Add songs to playlists using a reusable modal.
- 📈 View top charts and popular tracks.
- ⚡ Fast state management using Redux Toolkit.
- 📱 Fully responsive design for desktop, tablet, and mobile devices.
- 🎨 Modern UI inspired by popular music streaming platforms.
- 🚀 Fast development experience powered by Vite.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | Frontend Framework |
| TypeScript | Type Safety |
| Redux Toolkit | State Management |
| RTK Query | API Fetching |
| Vite | Build Tool |
| CSS | Styling |
| iTunes API | Music Data Source |

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── MusicPlayer.tsx
│   ├── SongCard.tsx
│   ├── Sidebar.tsx
│   ├── TopPlay.tsx
│   ├── Loader.tsx
│   ├── Error.tsx
│   └── AddToPlaylistModal.tsx
│
├── pages/
│   ├── Discover.tsx
│   └── Playlists.tsx
│
├── redux/
│   ├── features/
│   │   ├── playerSlice.ts
│   │   └── playlistSlice.ts
│   │
│   ├── services/
│   │   └── itunesApi.ts
│   │
│   └── store.ts
│
├── types.ts
├── App.tsx
├── main.tsx
└── index.css
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (v18 or later)
- npm

---

### Installation

Clone the repository

```bash
git clone https://github.com/your-username/groovestream.git
```

Navigate into the project directory

```bash
cd groovestream
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

Open your browser and visit

```
http://localhost:5173
```

---

## 🎯 Core Functionalities

- Music Discovery
- Song Search
- Music Player
- Playlist Management
- Top Charts
- Responsive Navigation
- Redux Global State Management
- API Integration using RTK Query

---

## 📸 Screenshots

> Add screenshots of your application here.

Example:

```
screenshots/
├── home.png
├── discover.png
├── player.png
└── playlists.png
```

---

## 🌐 Live Demo

Coming Soon...

*(Add your Vercel or Netlify deployment link here.)*

---

## 📦 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

---

## 🔮 Future Improvements

- ❤️ Favorite Songs
- 🎼 Recently Played
- 🌙 Dark / Light Theme Toggle
- 🔐 User Authentication
- ☁️ Cloud Playlist Sync
- 🎤 Lyrics Support
- 🎧 Volume & Queue Controls
- 🎵 Music Recommendations

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature-name
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push to your branch.

```bash
git push origin feature-name
```

5. Open a Pull Request.

---

## 👨‍💻 Author

**Sirisha Majjari**

GitHub: https://github.com/sirisha747478

---

## 📄 License

This project is licensed under the **MIT License**.
