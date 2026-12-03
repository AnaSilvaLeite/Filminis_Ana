
import { Link } from "react-router-dom";
import "./MovieCard.css";

function MovieCard({ movie }) {
  const poster = movie.poster || movie.imagem;

  return (
    <article className="movie-card">
      <Link to={`/filme?id=${movie.id ?? movie.id_filme}`}>
        <img
          src={poster}
          alt={movie.titulo}
          className="posters-img"
        />
      </Link>

      <h3>{movie.titulo}</h3>
      <h4>{movie.ano}</h4>
    </article>
  );
}

export default MovieCard;
