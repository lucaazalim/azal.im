import rawMetadata from "@/data/movies-metadata.json";
import rawMovies from "@/data/movies.json";
import { loadCollection } from "@/lib/data/load";
import { findMovieMetadata } from "./helpers";
import {
  Movie,
  MovieListItem,
  movieMetadataSchema,
  movieSchema,
  MovieWithMetadata,
} from "./types";

export const { moviesWithMetadata, genres, totalMovies, totalRuntime } =
  loadMoviesWithMetadata();

export function loadMoviesWithMetadata(): {
  moviesWithMetadata: MovieWithMetadata[];
  genres: string[];
  totalMovies: number;
  totalRuntime: number;
} {
  const movies = loadCollection(rawMovies, movieSchema, "movies");
  assertNoDuplicateMovies(movies);

  const metadata = loadCollection(
    rawMetadata,
    movieMetadataSchema,
    "movie metadata",
  );

  const moviesWithMetadata = movies
    .map((movie) => {
      const metadataEntry = findMovieMetadata(movie, metadata);
      if (metadataEntry) return { ...movie, metadata: metadataEntry };
    })
    .filter((movie) => movie !== undefined)
    .sort(
      (a, b) => (b.watchedAt?.getTime() ?? 0) - (a.watchedAt?.getTime() ?? 0),
    );

  const genres = moviesWithMetadata
    .flatMap((movie) => movie.metadata.genres)
    .filter((genre, index, self) => self.indexOf(genre) === index)
    .sort((a, b) => a.localeCompare(b));

  return {
    moviesWithMetadata,
    genres,
    totalMovies: movies.length,
    totalRuntime: moviesWithMetadata.reduce(
      (total, movie) => total + (movie.metadata.runtime ?? 0),
      0,
    ),
  };
}

/**
 * Each title appears once in `data/movies.json` (title + year identify it,
 * and the movies grid uses that pair as its React key). Rewatches update the
 * existing entry instead of adding a new one.
 */
export function assertNoDuplicateMovies(movies: Movie[]): void {
  const seen = new Set<string>();
  const duplicates = new Set<string>();

  for (const movie of movies) {
    const key = `${movie.title} (${movie.year})`;
    if (seen.has(key)) duplicates.add(key);
    seen.add(key);
  }

  if (duplicates.size > 0) {
    throw new Error(`Duplicate movies data: ${[...duplicates].join("; ")}`);
  }
}

/**
 * The data the /movies page loads in the browser: the movie list, and the
 * overviews aligned with it by `id` (kept apart because they are most of the
 * weight and only the details sheet shows them).
 */
export function buildMovieData(
  movies: MovieWithMetadata[] = moviesWithMetadata,
): { list: MovieListItem[]; overviews: string[] } {
  const list = movies.map(
    ({ title, year, type, stars, platform, watchedAt, metadata }, id) => ({
      id,
      title,
      year,
      type,
      stars,
      platform,
      watchedAt: watchedAt && formatYearMonth(watchedAt),
      posterPath: metadata.poster_path,
      backdropPath: metadata.backdrop_path,
      releaseYear: metadata.release_date.getUTCFullYear(),
      runtime: metadata.runtime,
      genres: metadata.genres,
    }),
  );

  return { list, overviews: movies.map((movie) => movie.metadata.overview) };
}

function formatYearMonth(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${date.getFullYear()}-${month}`;
}
