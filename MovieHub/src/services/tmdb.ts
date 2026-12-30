
import type { Movie, MovieDetails, MovieResponse } from "../types/movie";

const BASE_URL = "https://api.themoviedb.org/3";

const ACCESS_TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN;

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";

interface TMDBRequestOptions {
  page?: number;
  language?: string;
}

interface Video {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

interface VideoResponse {
  results: Video[];
}

interface CreditsResponse {
  cast: {
    id: number;
    name: string;
    character: string;
    profile_path: string | null;
  }[];
}

async function request<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  if (!ACCESS_TOKEN) {
    throw new Error(
      "TMDB API token is missing. Please configure VITE_TMDB_ACCESS_TOKEN."
    );
  }

  const query = new URLSearchParams({
    language: "en-US",
    ...params,
  });

  const response = await fetch(`${BASE_URL}${endpoint}?${query.toString()}`, {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${ACCESS_TOKEN}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.status_message ||
        `TMDB API request failed: ${response.status}`
    );
  }

  return response.json() as Promise<T>;
}

export const getImageUrl = (
  path: string | null,
  size: "w185" | "w342" | "w500" | "w780" | "original" = "w500"
): string => {
  if (!path) {
    return "/images/no-poster.png";
  }

  return `${IMAGE_BASE_URL}${size}${path}`;
};

export const tmdbApi = {
  getTrendingMovies: (options: TMDBRequestOptions = {}) =>
    request<MovieResponse>("/trending/movie/week", {
      page: String(options.page ?? 1),
      ...(options.language && { language: options.language }),
    }),

  getPopularMovies: (options: TMDBRequestOptions = {}) =>
    request<MovieResponse>("/movie/popular", {
      page: String(options.page ?? 1),
    }),

  getNowPlayingMovies: (options: TMDBRequestOptions = {}) =>
    request<MovieResponse>("/movie/now_playing", {
      page: String(options.page ?? 1),
    }),

  getUpcomingMovies: (options: TMDBRequestOptions = {}) =>
    request<MovieResponse>("/movie/upcoming", {
      page: String(options.page ?? 1),
    }),

  getTopRatedMovies: (options: TMDBRequestOptions = {}) =>
    request<MovieResponse>("/movie/top_rated", {
      page: String(options.page ?? 1),
    }),

  getPopularTVShows: (options: TMDBRequestOptions = {}) =>
    request<MovieResponse>("/tv/popular", {
      page: String(options.page ?? 1),
    }),

  getMovieDetails: (id: number) =>
    request<MovieDetails>(`/movie/${id}`),

  getMovieCredits: (id: number) =>
    request<CreditsResponse>(`/movie/${id}/credits`),

  getMovieVideos: (id: number) =>
    request<VideoResponse>(`/movie/${id}/videos`),

  getSimilarMovies: (id: number, page = 1) =>
    request<MovieResponse>(`/movie/${id}/similar`, {
      page: String(page),
    }),

  searchMovies: (query: string, page = 1) =>
    request<MovieResponse>("/search/movie", {
      query,
      page: String(page),
      include_adult: "false",
    }),

  searchMulti: (query: string, page = 1) =>
    request<MovieResponse>("/search/multi", {
      query,
      page: String(page),
      include_adult: "false",
    }),
};

export type { Video, VideoResponse, CreditsResponse };
