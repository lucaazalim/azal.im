import LoadingSpinner from "@/app/_components/LoadingSpinner";
import { ROUTES } from "@/lib/constants";
import { filterMovies } from "@/lib/movies/filter";
import {
  MovieFilters,
  movieFilterSchema,
  MovieListItem,
} from "@/lib/movies/types";
import { useQuery } from "@tanstack/react-query";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { MovieCard } from "./MovieCard";
import MovieGridSkeleton from "./MovieGridSkeleton";

const PAGE_SIZE = 16;

type Props = {
  onMovieClicked: (movie: MovieListItem) => void;
};

export default function MoviesGrid({ onMovieClicked }: Props) {
  const form = useFormContext<MovieFilters>();
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Filtering happens here, in the browser, over the whole list; deferring the
  // values keeps typing in the title field responsive while the grid updates.
  const values = useDeferredValue(useWatch({ control: form.control }));
  const filterKey = JSON.stringify(values);

  const {
    data: allMovies,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["movies"],
    queryFn: async () => {
      const response = await fetch(ROUTES.movieData.list);
      if (!response.ok) {
        throw new Error(`Failed to fetch movies (${response.status})`);
      }
      return response.json() as Promise<MovieListItem[]>;
    },
    staleTime: Infinity,
  });

  const movies = useMemo(() => {
    if (!allMovies) return [];
    // Form values are raw (the stars select gives a string), so coerce them
    // the way the form's resolver would.
    const filters = movieFilterSchema.safeParse(values);
    return filterMovies(allMovies, filters.success ? filters.data : {});
  }, [allMovies, values]);

  // How many cards to show; it goes back to one page whenever the filters change.
  const [page, setPage] = useState({ filterKey, count: PAGE_SIZE });
  const visibleCount = page.filterKey === filterKey ? page.count : PAGE_SIZE;
  const hasMore = visibleCount < movies.length;

  useEffect(() => {
    const target = loadMoreRef.current;
    if (!target || !hasMore) return;

    // Recreated after every page, so it fires again if the sentinel is still
    // in view (a short grid on a tall screen).
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPage({ filterKey, count: visibleCount + PAGE_SIZE });
        }
      },
      { rootMargin: "0px 0px 200px 0px" }, // Load more when within 200px of the bottom
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [filterKey, visibleCount, hasMore]);

  if (isPending) {
    return <MovieGridSkeleton />;
  }

  if (isError) {
    return (
      <div className="text-destructive flex items-center justify-center py-10">
        Failed to load movies.
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="text-destructive flex items-center justify-center py-10">
        Whoops! No movies found.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 justify-center gap-6 md:grid-cols-6 lg:grid-cols-8">
        {movies.slice(0, visibleCount).map((movie) => (
          <MovieCard
            key={`${movie.title}-${movie.year}`}
            movie={movie}
            onClick={() => onMovieClicked(movie)}
          />
        ))}
      </div>

      <div ref={loadMoreRef} className="py-4 text-center">
        {hasMore ? (
          <div className="flex items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : (
          <p className="text-sm text-neutral-500">That&apos;s it!</p>
        )}
      </div>
    </div>
  );
}
