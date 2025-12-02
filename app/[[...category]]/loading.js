import React from "react";

import { FeatureMovieLoading } from "@/components/featured-movies";
import { CategoriesLoading } from "@/components/categories";
import { MoviesSectionLoading } from "@/components/movie-section";

function HomeLoading() {
  return (
    <>
      <FeatureMovieLoading />
      <CategoriesLoading />
      <MoviesSectionLoading />
      <MoviesSectionLoading />
      <MoviesSectionLoading />
    </>
  );
}

export default HomeLoading;