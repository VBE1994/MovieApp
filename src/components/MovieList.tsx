import React, { useEffect, useState } from "react";

interface Movie {
  id: number;
  title: string;
  poster_path: string;
}

const MovieList: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://api.themoviedb.org/3/movie/popular?api_key=61015177e48aab1449e598fc02c42fe9")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API request failed: " + res.status);
        }
        return res.json();
      })
      .then((data) => {
        if (data.results) {
          setMovies(data.results);
        } else {
          setError("No results found");
        }
      })
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return <p style={{ color: "red", padding: "1rem" }}>Error: {error}</p>;
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Popular Movies</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "1rem",
        }}
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              overflow: "hidden",
              textAlign: "center",
              backgroundColor: "#f9f9f9",
            }}
          >
            <img
              src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
              alt={movie.title}
              style={{ width: "100%" }}
            />
            <h3 style={{ fontSize: "1rem", margin: "0.5rem" }}>{movie.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieList;
