
import { useEffect, useState } from "react";
import { getMovies } from "../../service/api";
import MovieCard from "../MovieCard/MovieCard";
import "./movieGrid.css";

const idsEscolhidos = [31, 39, 42, 50, 55, 59, 44];

function MovieGrid() {
  const [ultimosFilmes, setUltimosFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let cancelado = false;

    async function carregarFilmes() {
      try {
        setCarregando(true);

        const data = await getMovies();

        const filmesEscolhidos = idsEscolhidos
          .map((id) =>
            data.find(
              (movie) => Number(movie.id ?? movie.id_filme) === id
            )
          )
          .filter(Boolean);

        if (!cancelado) {
          setUltimosFilmes(filmesEscolhidos);
        }
      } catch (error) {
        console.error("Erro ao carregar filmes da Home:", error);

        if (!cancelado) {
          setErro("Não foi possível carregar os filmes.");
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    carregarFilmes();

    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <section className="latest-movies-section">

      {carregando && (
        <p className="home-movies-feedback">
          Carregando filmes e informações...
        </p>
      )}

      {erro && (
        <p className="home-movies-feedback">
          {erro}
        </p>
      )}

      {!carregando && !erro && (
        <div className="latest-movies-grid">
          {ultimosFilmes.map((movie) => (
            <MovieCard
              key={movie.id ?? movie.id_filme}
              movie={movie}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default MovieGrid;
