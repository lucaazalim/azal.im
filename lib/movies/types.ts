import { z } from "zod";

export const MAX_MOVIE_STARS = 5;

export const TYPES = ["movie", "series", "documentary", "miniseries"] as const;

export const PLATFORMS = [
  "Netflix",
  "Cinema",
  "YouTube",
  "Popcorn Time",
  "HBO GO",
  "Prime",
  "Telecine",
  "Stremio",
  "Disney+",
  "HBO Max",
  "Globoplay",
  "Apple TV+",
  "Star+",
  "TV",
  "Airplane",
] as const;

export const movieSchema = z.object({
  watchedAt: z
    .string()
    .regex(/^\d{2}-\d{4}$/)
    .transform((watchedAt) => {
      const [month, year] = watchedAt.split("-").map(Number);
      return new Date(year, month - 1, 1);
    })
    .optional(),
  title: z.string().min(1),
  platform: z.enum(PLATFORMS).optional(),
  type: z.enum(TYPES),
  year: z.number().min(1900).max(new Date().getFullYear()),
  stars: z.number().int().min(1).max(MAX_MOVIE_STARS),
});

export type Movie = z.infer<typeof movieSchema>;

export const movieMetadataSchema = z.object({
  title: z.string(),
  original_title: z.string(),
  language: z.string(),
  overview: z.string(),
  backdrop_path: z.string().nullable(),
  poster_path: z.string().nullable(),
  release_date: z.string().transform((date) => new Date(date)),
  runtime: z.number().int().min(0).nullable(),
  genres: z.array(z.string()),
});

export type MovieMetadata = z.infer<typeof movieMetadataSchema>;

export type MovieWithMetadata = Movie & {
  metadata: MovieMetadata;
};

const runtimeFilterSchema = z
  .object({
    min: z.coerce.number<number>().int().min(0).optional(),
    max: z.coerce.number<number>().int().min(0).optional(),
  })
  .optional();

export const movieFilterSchema = z.object({
  title: z.string().optional(),
  type: movieSchema.shape.type.optional(),
  stars: z.coerce.number<number>().int().min(1).max(MAX_MOVIE_STARS).optional(),
  genre: z.string().optional(),
  runtime: runtimeFilterSchema,
});

export type MovieFilters = z.infer<typeof movieFilterSchema>;

/**
 * A movie as the /movies page receives it, in the static file that
 * `scripts/build-movies-data.ts` writes at build time: what the cards, the
 * filters and the details sheet need. Overviews live in a separate file,
 * aligned by `id`, and load only when the details sheet opens.
 */
export type MovieListItem = {
  /** Position in the list, and index of the movie's overview. */
  id: number;
  title: string;
  year: number;
  type: Movie["type"];
  stars: number;
  platform?: Movie["platform"];
  /** `YYYY-MM`. */
  watchedAt?: string;
  posterPath: string | null;
  backdropPath: string | null;
  releaseYear: number;
  runtime: number | null;
  genres: string[];
};
