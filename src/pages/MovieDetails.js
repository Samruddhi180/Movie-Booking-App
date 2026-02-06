import { useParams, useNavigate } from "react-router-dom";
import movies from "../data";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === Number(id));

  return (
    <div className="details">
      <img src={movie.image} alt={movie.title} />
      <div>
        <h1>{movie.title}</h1>
        <p>{movie.description}</p>
        <p>⭐ {movie.rating}</p>
        <p>🎭 {movie.genre}</p>

        <button onClick={() => navigate("/book", { state: movie })}>
          🎟 Book Seats
        </button>
      </div>
    </div>
  );
}

export default MovieDetails;
