import "./MovieSearch.css";

export default function MovieSearch({ value, onChange }) {
  return (
    <section className="movie-search">
      <div className="movie-search-box">
        <input
          className="movie-search-input"
          type="search"
          placeholder="Digite o filme desejado:"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label="Pesquisar filmes pelo título"
        />

        <span className="search-icon" aria-hidden="true">
          <svg
            className="search-icon-svg"
            viewBox="0 0 24 24"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
        </span>
      </div>
    </section>
  );
}