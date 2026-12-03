
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getIdMovie } from "../../service/api";
import { getFavoriteIds } from "../../service/favorites";

import "./favorites.css";

export default function Favorites() {
  const [filmes, setFilmes] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let cancelado = false;

    async function carregarFavoritos() {
      setCarregando(true);
      setErro("");

      try {
        const ids = getFavoriteIds();

        const resultados = await Promise.allSettled(
          ids.map((id) => getIdMovie(id))
        );

        const filmesEncontrados = resultados
          .filter((resultado) => resultado.status === "fulfilled")
          .map((resultado) => resultado.value)
          .filter((filme) => filme && filme.titulo);

        if (!cancelado) {
          setFilmes(filmesEncontrados);
        }
      } catch (error) {
        if (!cancelado) {
          setErro(
            error.message || "Não foi possível carregar seus favoritos."
          );
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    carregarFavoritos();

    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <main className="favorites-page">
      <div className="favorites-container">

        <h1 className="favorites-title">
          Filmes favoritos :
        </h1>

        {carregando && (
          <p className="favorites-feedback">
            Carregando seus filmes favoritos...
          </p>
        )}

        {erro && (
          <p className="favorites-feedback favorites-error">
            {erro}
          </p>
        )}

        {!carregando && !erro && filmes.length === 0 && (
          <div className="favorites-empty">
            <span className="favorites-empty-icon">☆</span>

            <h2>Sua lista está vazia!</h2>

            <p>
              Você ainda não adicionou nenhum filme aos favoritos.
            </p>

            <Link to="/filmes" className="favorites-browse-button">
              Explorar filmes
            </Link>
          </div>
        )}

        {!carregando && !erro && filmes.length > 0 && (
          <div className="favorites-grid">
            {filmes.map((filme) => {
              const id = filme.id ?? filme.id_filme;

              const poster =
                filme.poster ||
                filme.imagem ||
                filme.banner;

              return (
                <Link
                  to={`/filme?id=${id}`}
                  className="favorite-movie"
                  key={id}
                >
                  {poster ? (
                    <img
                      src={poster}
                      alt={`Pôster de ${filme.titulo}`}
                      className="favorite-poster"
                    />
                  ) : (
                    <div className="favorite-poster-placeholder">
                      Imagem indisponível
                    </div>
                  )}

                  <h3>{filme.titulo}</h3>
                </Link>
              );
            })}
          </div>
        )}

      </div>
    </main>
  );
}
