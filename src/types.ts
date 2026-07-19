export interface Song {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  previewUrl: string | null;
  primaryGenreName: string;
}

export interface Playlist {
  id: string;
  name: string;
  songs: Song[];
}

export interface iTunesResponse {
  resultCount: number;
  results: Song[];
}
