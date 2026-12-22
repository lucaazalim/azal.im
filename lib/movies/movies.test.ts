import { filterMovies, formatWatchedAt } from "@/lib/movies/filter";
import {
  assertNoDuplicateMovies,
  buildMovieData,
  moviesWithMetadata,
} from "@/lib/movies/movies";
import { describe, expect, it } from "vitest";

const { list, overviews } = buildMovieData();

describe("buildMovieData", () => {
  it("lists every movie with an overview aligned by id", () => {
    expect(list).toHaveLength(moviesWithMetadata.length);
    expect(overviews).toHaveLength(list.length);
    list.forEach((movie, index) => {
      expect(movie.id).toBe(index);
      expect(overviews[movie.id]).toBe(
        moviesWithMetadata[index].metadata.overview,
      );
    });
  });

  it("keeps the watched month as YYYY-MM", () => {
    const watched = list.filter((movie) => movie.watchedAt);
    expect(watched.length).toBeGreaterThan(0);
    for (const movie of watched) {
      expect(movie.watchedAt).toMatch(/^\d{4}-\d{2}$/);
    }
  });
});

describe("filterMovies", () => {
  it("returns every movie without filters", () => {
    expect(filterMovies(list, {})).toHaveLength(list.length);
  });

  it("filters by exact star rating", () => {
    const result = filterMovies(list, { stars: 5 });

    expect(result.length).toBeGreaterThan(0);
    for (const movie of result) {
      expect(movie.stars).toBe(5);
    }
  });

  it("filters by title substring, case-insensitively", () => {
    const target = list[0].title;

    const result = filterMovies(list, { title: target.toUpperCase() });

    expect(result.length).toBeGreaterThan(0);
    for (const movie of result) {
      expect(movie.title.toLowerCase()).toContain(target.toLowerCase());
    }
  });

  it("filters by genre and runtime range", () => {
    const result = filterMovies(list, {
      genre: "Drama",
      runtime: { min: 90, max: 120 },
    });

    expect(result.length).toBeGreaterThan(0);
    for (const movie of result) {
      expect(movie.genres).toContain("Drama");
      expect(movie.runtime).toBeGreaterThanOrEqual(90);
      expect(movie.runtime).toBeLessThanOrEqual(120);
    }
  });
});

describe("formatWatchedAt", () => {
  it("names the month and year", () => {
    expect(formatWatchedAt("2014-07")).toBe("July 2014");
  });
});

describe("assertNoDuplicateMovies", () => {
  const movie = {
    title: "Brokeback Mountain",
    type: "movie",
    year: 2005,
    stars: 5,
  } as const;

  it("accepts the same title from different years", () => {
    expect(() =>
      assertNoDuplicateMovies([movie, { ...movie, year: 2006 }]),
    ).not.toThrow();
  });

  it("rejects the same title and year twice", () => {
    expect(() => assertNoDuplicateMovies([movie, { ...movie }])).toThrow(
      "Duplicate movies data: Brokeback Mountain (2005)",
    );
  });
});
