import { MovieFilters, MovieListItem } from "./types";

/** Applies the /movies page filters. Runs in the browser on every filter change. */
export function filterMovies(
  movies: MovieListItem[],
  { title, type, stars, genre, runtime }: MovieFilters,
): MovieListItem[] {
  const search = title?.trim().toLowerCase();
  const runtimeMin = runtime?.min;
  const runtimeMax = runtime?.max;

  return movies.filter(
    (movie) =>
      (!search || movie.title.toLowerCase().includes(search)) &&
      (!type || movie.type === type) &&
      (!stars || movie.stars === stars) &&
      (!genre || movie.genres.includes(genre)) &&
      (runtimeMin === undefined ||
        runtimeMin <= 0 ||
        (movie.runtime !== null && movie.runtime >= runtimeMin)) &&
      (runtimeMax === undefined ||
        (movie.runtime !== null && movie.runtime <= runtimeMax)),
  );
}

/** Formats a `YYYY-MM` month as, for example, "March 2024". */
export function formatWatchedAt(watchedAt: string): string {
  const [year, month] = watchedAt.split("-").map(Number);
  return new Date(year, month - 1, 1).toLocaleString("en-US", {
    month: "long",
    year: "numeric",
  });
}
