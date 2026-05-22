import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const res = await fetch(`/api/movies/${id}`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        setMovie(data);
      } catch {
        console.error("Failed to fetch movie");
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner" />
      </div>
    );
  }

  if (!movie) {
    return <div className="error-message">Movie not found</div>;
  }

  return (
    <div className="movie-detail">
      <button className="btn-back" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="movie-detail-banner">
        <img src={movie.banner} alt={movie.title} />
      </div>

      <div className="movie-detail-content">
        <div className="movie-detail-poster">
          <img src={movie.poster} alt={movie.title} />
        </div>

        <div className="movie-detail-info">
          <h1>{movie.title}</h1>

          <div className="movie-rating-badge">⭐ {movie.rating}/10</div>

          <div className="movie-detail-meta">
            <div className="meta-item">
              <span className="value">{movie.genre}</span>
            </div>
            <div className="meta-item">
              🕐 <span className="value">{movie.duration}</span>
            </div>
            <div className="meta-item">
              🌐 <span className="value">{movie.language}</span>
            </div>
          </div>

          <p className="movie-description">{movie.description}</p>

          <div className="movie-cast">
            <h3>Director: {movie.director}</h3>
          </div>

          <div className="movie-cast">
            <h3>Cast</h3>
            <div className="cast-list">
              {movie.cast.map((actor) => (
                <span key={actor} className="cast-tag">
                  {actor}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="showtimes-section">
        <h2>🎟️ Select Showtime</h2>
        <div className="showtimes-grid">
          {movie.showtimes.map((st) => (
            <div
              key={st.id}
              className="showtime-card"
              onClick={() => navigate(`/booking/${movie.id}/${st.id}`)}
            >
              <div className="time">{st.time}</div>
              <div className="screen">{st.screen}</div>
              <div className="price">${st.price.toFixed(2)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
