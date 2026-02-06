import { useNavigate } from "react-router-dom";
import movies from "../data/movies";
import "./MovieList.css";

function MovieList() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1 className="title">🎬 Now Showing</h1>

      <div className="movie-grid">
        {movies.map(movie => (
          <div className="movie-card" key={movie.id}>
            <img
              src={movie.poster}
              alt={movie.title}
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/300x450?text=No+Image";
              }}
            />

            <div className="movie-info">
              <h3>{movie.title}</h3>
              <p>⭐ {movie.rating}</p>
              <p>{movie.genre}</p>

              <button onClick={() => navigate(`/movie/${movie.id}`)}>
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MovieList;
