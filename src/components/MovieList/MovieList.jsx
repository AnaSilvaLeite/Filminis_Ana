
import MovieCard from "../MovieCard/MovieCard";
import "./MovieList.css";

export default function MovieList({ movies = [] }) {
  const filmesOrdenados = [...movies].sort(
    (a, b) => Number(b.id) - Number(a.id)
  );

  if (filmesOrdenados.length === 0) {
    return (
      <section className="movie-section">
        <p className="no-movies">
          Nenhum filme encontrado com os filtros selecionados.
        </p>
      </section>
    );
  }

  return (
    <section className="movie-section">
      <div className="movie-grid">
        {filmesOrdenados.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        ))}
      </div>
    </section>
  );
}
