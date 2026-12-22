/**
 * Writes the data the /movies page loads in the browser to `public/data/`
 * (git-ignored): the movie list and the overviews. Runs before `npm run dev`
 * and `npm run build`, so the Worker never touches the movies data: the
 * browser filters the list itself, and the files are served as static assets.
 */
import { ROUTES } from "@/lib/constants";
import { buildMovieData } from "@/lib/movies/movies";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const { list, overviews } = buildMovieData();

function write(route: string, data: unknown) {
  const file = path.join(process.cwd(), "public", route);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(data));
}

write(ROUTES.movieData.list, list);
write(ROUTES.movieData.overviews, overviews);

console.log(`Movie data: ${list.length} titles written to public/data/`);
