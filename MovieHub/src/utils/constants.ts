
export const APP_NAME = "MovieHub";

export const APP_DESCRIPTION =
  "Discover movies, explore TV shows and create your personal watchlist.";

export const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/";

export const IMAGE_SIZES = {
  posterSmall: "w185",
  posterMedium: "w342",
  posterLarge: "w500",
  backdropMedium: "w780",
  backdropLarge: "original",
  profile: "w185",
} as const;

export const DEFAULT_LANGUAGE = "en-US";

export const DEFAULT_PAGE = 1;

export const MOVIES_PER_PAGE = 20;

export const NAVIGATION_LINKS = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Movies",
    path: "/movies",
  },
  {
    label: "TV Shows",
    path: "/tv-shows",
  },
  {
    label: "Genres",
    path: "/genres",
  },
  {
    label: "Watchlist",
    path: "/watchlist",
  },
] as const;

export const GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 99, name: "Documentary" },
  { id: 18, name: "Drama" },
  { id: 10751, name: "Family" },
  { id: 14, name: "Fantasy" },
  { id: 36, name: "History" },
  { id: 27, name: "Horror" },
  { id: 10402, name: "Music" },
  { id: 9648, name: "Mystery" },
  { id: 10749, name: "Romance" },
  { id: 878, name: "Science Fiction" },
  { id: 10770, name: "TV Movie" },
  { id: 53, name: "Thriller" },
  { id: 10752, name: "War" },
  { id: 37, name: "Western" },
] as const;

export const STORAGE_KEYS = {
  watchlist: "moviehub_watchlist",
  user: "moviehub_user",
  theme: "moviehub_theme",
} as const;

export const ROUTES = {
  home: "/",
  movies: "/movies",
  tvShows: "/tv-shows",
  movieDetails: "/movie/:id",
  tvDetails: "/tv/:id",
  genres: "/genres",
  genreDetails: "/genre/:id",
  watchlist: "/watchlist",
  search: "/search",
  topRated: "/top-rated",
  upcoming: "/upcoming",
  login: "/login",
  register: "/register",
  profile: "/profile",
} as const;
