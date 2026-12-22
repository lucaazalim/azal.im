import LoadingImage from "@/app/_components/LoadingImage";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/app/_components/ui/sheet";
import { Skeleton } from "@/app/_components/ui/skeleton";
import { ROUTES } from "@/lib/constants";
import { formatWatchedAt } from "@/lib/movies/filter";
import { MovieListItem } from "@/lib/movies/types";
import { useQuery } from "@tanstack/react-query";
import Stars from "./Stars";

type Props = {
  movie: MovieListItem | undefined;
  onClose: () => void;
};

export default function MovieDetailsSheet({ movie, onClose }: Props) {
  // Overviews are most of the movie data, so they load only once a sheet opens.
  const overviews = useQuery({
    queryKey: ["movie-overviews"],
    queryFn: async () => {
      const response = await fetch(ROUTES.movieData.overviews);
      if (!response.ok) {
        throw new Error(`Failed to fetch overviews (${response.status})`);
      }
      return response.json() as Promise<string[]>;
    },
    enabled: !!movie,
    staleTime: Infinity,
  });
  const overview = movie && overviews.data?.[movie.id];

  const imagePath = movie?.backdropPath
    ? `https://image.tmdb.org/t/p/w1280${movie.backdropPath}`
    : null;

  const runtime = movie?.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : undefined;

  return (
    <Sheet open={!!movie} onOpenChange={onClose}>
      <SheetContent className="max-w-[90vw] overflow-y-auto px-10 pb-12 sm:max-w-[70vw] lg:max-w-[50vw] lg:px-20 lg:pb-16">
        <SheetHeader className="-z-5 px-0 pt-36 lg:pt-90">
          <SheetTitle className="space-x-2 text-2xl sm:text-4xl">
            <span>{movie?.title}</span>
            <span className="font-thin">({movie?.releaseYear})</span>
          </SheetTitle>
        </SheetHeader>
        <div className="object-contain object-top">
          <div className="to-background absolute inset-x-0 inset-y-1 -z-10 aspect-video bg-gradient-to-b from-transparent to-90%" />
          {movie && imagePath && (
            <LoadingImage
              src={imagePath}
              alt={movie.title}
              fill
              className="-z-15 object-contain object-top brightness-80"
              sizes="100vw"
            />
          )}
        </div>
        <div className="space-y-10">
          <div className="z-50 grid grid-cols-1 gap-12 xl:grid-cols-[2fr_1fr]">
            <div className="space-y-8">
              {overviews.isPending ? (
                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ) : (
                overview && <p className="text-foreground/70">{overview}</p>
              )}
              {movie && <Stars stars={movie.stars} />}
            </div>
            <div className="space-y-2">
              <div>
                <span className="font-bold">Watched at: </span>
                <span className="text-foreground/70">
                  {movie?.watchedAt && formatWatchedAt(movie.watchedAt)}
                </span>
              </div>
              <div>
                <span className="font-bold">Platform: </span>
                <span className="text-foreground/70">{movie?.platform}</span>
              </div>
              {runtime && (
                <div>
                  <span className="font-bold">Runtime: </span>
                  <span className="text-foreground/70">{runtime}</span>
                </div>
              )}
              <div className="flex flex-row gap-2">
                <div className="inline-flex flex-wrap gap-x-1">
                  <span className="font-bold">Genres: </span>
                  {movie?.genres.map((genre, index) => (
                    <span key={genre} className="text-foreground/70">
                      {genre}
                      {movie.genres.length != index + 1 && ","}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
