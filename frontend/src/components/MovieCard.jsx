import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.id}`} className="movie-card">
      <div className="movie-card-poster">
        <img src={movie.poster} alt={movie.title} loading="lazy" />
        <div className="movie-card-rating">⭐ {movie.rating}</div>
      </div>
      <div className="movie-card-info">
        <h3>{movie.title}</h3>
        <p className="genre">{movie.genre}</p>
        <div className="meta">
          <span>{movie.duration}</span>
          <span>{movie.language}</span>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
