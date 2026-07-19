import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { iTunesResponse } from '../../types';

export const itunesApi = createApi({
  reducerPath: 'itunesApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://itunes.apple.com/' }),
  endpoints: (builder) => ({
    getSongsBySearch: builder.query<iTunesResponse, string>({
      query: (searchTerm) => `search?term=${encodeURIComponent(searchTerm)}&entity=song&limit=50`,
    }),
    getSongDetails: builder.query<iTunesResponse, string>({
      query: (trackId) => `lookup?id=${trackId}&entity=song`,
    })
  }),
});

export const { useGetSongsBySearchQuery, useGetSongDetailsQuery } = itunesApi;
