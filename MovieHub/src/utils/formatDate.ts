export const formatDate = (date: string | null): string => {
  if (!date) return "Release date unavailable";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Release date unavailable";
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
};

export const formatYear = (date: string | null): string => {
  if (!date) return "N/A";

  const year = new Date(date).getUTCFullYear();

  return Number.isNaN(year) ? "N/A" : String(year);
};

export const formatRating = (rating: number): string => {
  if (!Number.isFinite(rating)) return "0.0";

  return Math.max(0, Math.min(10, rating)).toFixed(1);
};

export const formatRuntime = (minutes: number | null): string => {
  if (!minutes || minutes <= 0) return "N/A";

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) return `${remainingMinutes}m`;

  return `${hours}h ${remainingMinutes}m`;
};
