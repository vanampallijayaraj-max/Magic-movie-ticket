import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import MovieCard from "../components/MovieCard";

const GENRES = ["All", "Action", "Sci-Fi", "Drama", "Adventure", "Crime", "Biography"];

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeGenre, setActiveGenre] = useState("All");
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (searchQuery) params.set("search", searchQuery);
        if (activeGenre !== "All") params.set("genre", activeGenre);

        const res = await fetch(`/api/movies?${params}`);
        const data = await res.json();
        setMovies(data);
      } catch {
        console.error("Failed to fetch movies");
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [searchQuery, activeGenre]);

  return (
    <div className="home">
      <div className="home-hero">
        <h1>Magic Movie Tickets</h1>
        <p>Book your favorite movies in just a few clicks</p>
      </div>

      <div className="genre-filters">
        {GENRES.map((genre) => (
          <button
            key={genre}
            className={`genre-btn ${activeGenre === genre ? "active" : ""}`}
            onClick={() => setActiveGenre(genre)}
          >
            {genre}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">
          <div className="spinner" />
        </div>
      ) : movies.length === 0 ? (
        <div className="error-message">
          <p>No movies found. Try a different search or genre.</p>
        </div>
      ) : (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
