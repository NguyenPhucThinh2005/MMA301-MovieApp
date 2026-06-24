import axios from 'axios';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_TMDB_API_URL,
  params: {
    api_key: process.env.EXPO_PUBLIC_TMDB_API_KEY,
  },
});

export const tmdbImageBase = process.env.EXPO_PUBLIC_TMDB_IMAGE_BASE;
export const tmdbImageOriginal = process.env.EXPO_PUBLIC_TMDB_IMAGE_ORIGINAL;

// Type definitions for API responses
export interface Movie {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  overview: string;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

export interface TMDBResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export const getTrendingMovies = async () => {
  const response = await api.get<TMDBResponse<Movie>>('/trending/all/day');
  return response.data;
};

export const getPopularMovies = async () => {
  const response = await api.get<TMDBResponse<Movie>>('/movie/popular');
  return response.data;
};

export const getUpcomingMovies = async () => {
  const response = await api.get<TMDBResponse<Movie>>('/movie/upcoming');
  return response.data;
};

export const searchMovies = async (query: string) => {
  const response = await api.get<TMDBResponse<Movie>>('/search/movie', {
    params: { query },
  });
  return response.data;
};

export const getMovieDetails = async (movieId: number) => {
  const response = await api.get(`/movie/${movieId}`, {
    params: { append_to_response: 'videos,reviews,credits,images' },
  });
  return response.data;
};

export default api;
