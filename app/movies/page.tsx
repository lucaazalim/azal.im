import PageHeader from "@/app/_components/header/PageHeader";
import PageHeaderDescription from "@/app/_components/header/PageHeaderDescription";
import PageHeaderTitle from "@/app/_components/header/PageHeaderTitle";
import { BASE_URL, ROUTES } from "@/lib/constants";
import { genres } from "@/lib/movies/movies";
import { Metadata } from "next";
import { preload } from "react-dom";
import PageHeaderTag from "../_components/header/PageHeaderTag";
import PageWrapper from "../_components/header/PageWrapper";
import Movies from "./_components/Movies";
import MovieStats from "./_components/MovieStats";

export const metadata: Metadata = {
  title: "Movies",
  description:
    "Since 2018, I've been keeping track of the movies and series I've watched, rating each one from 1 to 5 stars. Discover my movie recommendations.",
  openGraph: {
    title: "Movies - Luca Azalim",
    description:
      "Since 2018, I've been keeping track of the movies and series I've watched, rating each one from 1 to 5 stars. Discover my movie recommendations.",
    url: BASE_URL + ROUTES.movies,
    type: "website",
  },
  twitter: {
    title: "Movies - Luca Azalim",
    description:
      "Since 2018, I've been keeping track of the movies and series I've watched, rating each one from 1 to 5 stars. Discover my movie recommendations.",
  },
};

export default function Page() {
  // The grid filters this list in the browser; start downloading it with the HTML.
  preload(ROUTES.movieData.list, { as: "fetch", crossOrigin: "anonymous" });

  return (
    <PageWrapper>
      <PageHeader>
        <PageHeaderTag>Movies</PageHeaderTag>
        <PageHeaderTitle>Grab some popcorn</PageHeaderTitle>
        <PageHeaderDescription>
          Since 2018, I&apos;ve been keeping track of the movies and series
          I&apos;ve watched, rating each one from 1 to 5 stars.
        </PageHeaderDescription>
      </PageHeader>
      <div className="space-y-5">
        <MovieStats />
        <Movies genres={genres} />
      </div>
    </PageWrapper>
  );
}
