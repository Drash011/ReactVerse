
import { TMDB_IMAGE_BASE_URL, IMAGE_SIZES } from "./constants";

type ImageType = keyof typeof IMAGE_SIZES;

export const getTMDBImage = (
  path: string | null,
  type: ImageType = "posterLarge"
): string => {
  if (!path) {
    return "/images/no-poster.png";
  }

  return `${TMDB_IMAGE_BASE_URL}${IMAGE_SIZES[type]}${path}`;
};

export const getBackdropImage = (path: string | null): string => {
  if (!path) {
    return "/images/no-poster.png";
  }

  return `${TMDB_IMAGE_BASE_URL}${IMAGE_SIZES.backdropLarge}${path}`;
};

export const getProfileImage = (path: string | null): string => {
  if (!path) {
    return "/images/no-poster.png";
  }

  return `${TMDB_IMAGE_BASE_URL}${IMAGE_SIZES.profile}${path}`;
};
