import React from "react";
import MovieList from "../components/MovieList";

const Movies: React.FC = () => {
  return (
    <div>
      <h1 style={{ padding: "1rem" }}>Movies</h1>
      <MovieList />
    </div>
  );
};

export default Movies;
