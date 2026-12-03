
import { useEffect, useMemo, useState } from "react";

import MovieSearch from "../../components/MovieSearch/MovieSearch";
import MovieFilters from "../../components/MovieFilters/MovieFilters";
import MovieList from "../../components/MovieList/MovieList";

import {
  getMovies,
  getCategories,
  getDirectors,
  getActors,
} from "../../service/api";

import "./Movies.css";

function normalizar(valor) {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function nomeCompleto(pessoa) {
  if (!pessoa) return "";

  if (typeof pessoa === "string") {
    return pessoa.trim();
  }

  return [
    pessoa.nome,
    pessoa.sobrenome,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();
}

function nomesRelacionados(valor) {
  if (!valor) return [];

  if (Array.isArray(valor)) {
    return valor.map((item) => {
      if (typeof item === "string") return item.trim();

      return nomeCompleto(item);
    }).filter(Boolean);
  }

  if (typeof valor === "string") {
    return valor
      .split(" | ")
      .map((item) => item.split(" — ")[0].trim())
      .filter(Boolean);
  }

  return [];
}

function categoriasDoFilme(valor) {
  if (!valor) return [];

  if (Array.isArray(valor)) {
    return valor.map((item) => {
      if (typeof item === "string") return item;

      return item.nome ?? item.categoria ?? "";
    }).filter(Boolean);
  }

  if (typeof valor === "string") {
    return valor
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
}

export default function Movies() {
  const [pesquisa, setPesquisa] = useState("");

  const [movies, setMovies] = useState([]);
  const [generos, setGeneros] = useState([]);
  const [diretores, setDiretores] = useState([]);
  const [atores, setAtores] = useState([]);

  const [genero, setGenero] = useState("");
  const [ano, setAno] = useState("");
  const [diretor, setDiretor] = useState("");
  const [ator, setAtor] = useState("");

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");


  useEffect(() => {
    let cancelado = false;

    async function carregarFilmes() {
      setCarregando(true);
      setErro("");

      try {
        const filmesData = await getMovies();

        const listaFilmes = Array.isArray(filmesData)
          ? filmesData.filter(
              (filme) =>
                String(filme.istatus || "").toLowerCase() === "aprovado"
            )
          : [];

        if (!cancelado) {
          setMovies(listaFilmes);
          setCarregando(false);
        }
      } catch (error) {
        if (!cancelado) {
          setErro(error.message || "Erro ao carregar os filmes.");
          setCarregando(false);
        }
      }
    }

    async function carregarFiltros() {
      const resultados = await Promise.allSettled([
        getCategories(),
        getDirectors(),
        getActors(),
      ]);

      if (cancelado) return;

      if (resultados[0].status === "fulfilled") {
        setGeneros(
          Array.isArray(resultados[0].value)
            ? resultados[0].value
            : []
        );
      }

      if (resultados[1].status === "fulfilled") {
        setDiretores(
          Array.isArray(resultados[1].value)
            ? resultados[1].value
            : []
        );
      }

      if (resultados[2].status === "fulfilled") {
        setAtores(
          Array.isArray(resultados[2].value)
            ? resultados[2].value
            : []
        );
      }
    }

    carregarFilmes();
    carregarFiltros();

    return () => {
      cancelado = true;
    };
  }, []);


  const anos = useMemo(() => {
    return [
      ...new Set(
        movies
          .map((filme) => filme.ano)
          .filter((valor) => valor !== null && valor !== undefined && valor !== "")
          .map(String)
      ),
    ].sort((a, b) => Number(b) - Number(a));
  }, [movies]);

  const filmesFiltrados = useMemo(() => {
    return movies.filter((filme) => {
      // 1. Pesquisa pelo título
      const correspondePesquisa = normalizar(filme.titulo).includes(
        normalizar(pesquisa)
      );

      // 2. Filtro por ano
      const correspondeAno =
        !ano || String(filme.ano) === String(ano);

      // 3. Filtro por gênero
      const categoriasFilme = categoriasDoFilme(
        filme.categorias
      ).map(normalizar);

      const generoSelecionado = generos.find(
        (item) => String(item.id) === String(genero)
      );

      const nomeGeneroSelecionado = normalizar(
        generoSelecionado?.nome
      );

      const correspondeGenero =
        !genero ||
        categoriasFilme.some(
          (categoria) => categoria === nomeGeneroSelecionado
        );

      // 4. Filtro por diretor
      const diretoresFilme = nomesRelacionados(
        filme.diretores
      ).map(normalizar);

      const diretorSelecionado = diretores.find(
        (item) => String(item.id) === String(diretor)
      );

      const nomeDiretorSelecionado = normalizar(
        nomeCompleto(diretorSelecionado)
      );

      const correspondeDiretor =
        !diretor ||
        diretoresFilme.includes(nomeDiretorSelecionado);

      // 5. Filtro por ator
      const atoresFilme = nomesRelacionados(
        filme.atores
      ).map(normalizar);

      const atorSelecionado = atores.find(
        (item) => String(item.id) === String(ator)
      );

      const nomeAtorSelecionado = normalizar(
        nomeCompleto(atorSelecionado)
      );

      const correspondeAtor =
        !ator ||
        atoresFilme.includes(nomeAtorSelecionado);

      // Todos os filtros selecionados precisam corresponder.
      return (
        correspondePesquisa &&
        correspondeAno &&
        correspondeGenero &&
        correspondeDiretor &&
        correspondeAtor
      );
    });
  }, [
    movies,
    pesquisa,
    genero,
    ano,
    diretor,
    ator,
    generos,
    diretores,
    atores,
  ]);

  function limparFiltros() {
    setPesquisa("");
    setGenero("");
    setAno("");
    setDiretor("");
    setAtor("");
  }

  return (
    <main className="page-content">
      <MovieSearch
        value={pesquisa}
        onChange={setPesquisa}
      />

      <MovieFilters
        genero={genero}
        setGenero={setGenero}
        ano={ano}
        setAno={setAno}
        diretor={diretor}
        setDiretor={setDiretor}
        ator={ator}
        setAtor={setAtor}
        generos={generos}
        anos={anos}
        diretores={diretores}
        atores={atores}
      />

      <div className="movie-results-info">
        <button
          type="button"
          className="clear-filters-button"
          onClick={limparFiltros}
        >
          Limpar filtros
        </button>
      </div>

      {carregando && (
        <p className="movie-feedback">
          Carregando filmes e informações...
        </p>
      )}

      {erro && (
        <p className="movie-feedback movie-feedback-error">
          {erro}
        </p>
      )}

      {!carregando && !erro && (
        <MovieList movies={filmesFiltrados} />
      )}
    </main>
  );
}
