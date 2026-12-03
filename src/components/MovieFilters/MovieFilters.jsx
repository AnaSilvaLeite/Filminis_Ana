
import "./MovieFilters.css";

function nomeCompleto(item) {
  return [item.nome, item.sobrenome]
    .filter(Boolean)
    .join(" ");
}

export default function MovieFilters({
  genero,
  setGenero,
  ano,
  setAno,
  diretor,
  setDiretor,
  ator,
  setAtor,
  generos = [],
  anos = [],
  diretores = [],
  atores = [],
}) {
  return (
    <section className="movie-filters">
      <select
        className="movie-filter-select"
        value={genero}
        onChange={(event) => setGenero(event.target.value)}
        aria-label="Filtrar por gênero"
      >
        <option value="">Gêneros</option>

        {generos.map((item) => (
          <option key={item.id} value={item.id}>
            {item.nome}
          </option>
        ))}
      </select>

      <select
        className="movie-filter-select"
        value={ano}
        onChange={(event) => setAno(event.target.value)}
        aria-label="Filtrar por ano"
      >
        <option value="">Anos</option>

        {anos.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select
        className="movie-filter-select"
        value={diretor}
        onChange={(event) => setDiretor(event.target.value)}
        aria-label="Filtrar por diretor"
      >
        <option value="">Diretores</option>

        {diretores.map((item) => (
          <option key={item.id} value={item.id}>
            {nomeCompleto(item)}
          </option>
        ))}
      </select>

      <select
        className="movie-filter-select"
        value={ator}
        onChange={(event) => setAtor(event.target.value)}
        aria-label="Filtrar por ator"
      >
        <option value="">Atores</option>

        {atores.map((item) => (
          <option key={item.id} value={item.id}>
            {nomeCompleto(item)}
          </option>
        ))}
      </select>
    </section>
  );
}
