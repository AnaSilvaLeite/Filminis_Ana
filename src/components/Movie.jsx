
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import {
  getIdMovie,
  getDirectors,
  getActors,
  getCategories,
  getProducers,
  getLanguages,
  getCountries,
  createCatalogItem,
  updateMovie,
  deleteMovie,
} from "../service/api";

import "./movie.css";

import {
  isFavorite,
  toggleFavorite,
} from "../service/favorites";

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

function normalizar(valor) {
  return String(valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function extrairLista(valor) {
  if (Array.isArray(valor)) return valor;

  if (!valor || typeof valor !== "object") return [];

  return (
    valor.dados ||
    valor.lista ||
    valor.resultados ||
    valor.results ||
    valor.data ||
    []
  );
}

function nomeCompleto(item) {
  if (!item) return "";

  if (typeof item === "string") return item.trim();

  return [
    item.nome_completo ||
    item.nome ||
    item.nome_ator ||
    item.nome_diretor ||
    item.nome_categoria ||
    item.nome_produtora ||
    item.nome_linguagem ||
    item.nome_pais,
    item.sobrenome,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();
}

function obterId(item) {
  if (!item || typeof item !== "object") return null;

  return (
    item.id ??
    item.id_ator ??
    item.id_diretor ??
    item.id_categoria ??
    item.id_produtora ??
    item.id_linguagem ??
    item.id_pais ??
    null
  );
}


function separarNomes(valor) {
  if (!valor) return [];

  const limparNome = (item) => {
    if (typeof item === "string") {
      return item.split(" — ")[0].trim();
    }

    if (!item || typeof item !== "object") return "";

    if (item.valor) {
      return String(item.valor).split(" — ")[0].trim();
    }

    return (
      item.nome_completo ||
      [item.nome, item.sobrenome]
        .filter(Boolean)
        .join(" ")
    ).trim();
  };

  if (Array.isArray(valor)) {
    return valor.map(limparNome).filter(Boolean);
  }

  if (typeof valor === "string") {
    return valor
      .split(" | ")
      .map(limparNome)
      .filter(Boolean);
  }

  return [];
}

function nomesParaTexto(valor) {
  return separarNomes(valor).join(", ");
}


function nomesDaLista(catalogo) {
  return catalogo.map(nomeCompleto).filter(Boolean);
}

function formatarDuracao(duracao) {
  if (!duracao) return "Não informada";

  const partes = String(duracao).split(":");

  if (partes.length === 3) {
    const horas = Number(partes[0]);
    const minutos = Number(partes[1]);

    if (Number.isNaN(horas) || Number.isNaN(minutos)) {
      return String(duracao);
    }

    if (horas === 0) return `${minutos}min`;

    return `${horas}h ${String(minutos).padStart(2, "0")}min`;
  }

  return String(duracao);
}

function formatarOrcamento(valor) {
  if (valor === null || valor === undefined || valor === "") {
    return "Não informado";
  }

  const numero = Number(valor);

  if (!Number.isFinite(numero)) return "Não informado";

  return numero.toLocaleString("pt-BR", {
    style: "currency",
    currency: "USD",
  });
}

// ========================================
// COMPONENTE
// ========================================

function Movie() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const id = searchParams.get("id");

  const role = String(
    localStorage.getItem("user_role") ||
    localStorage.getItem("role") ||
    localStorage.getItem("perfil") ||
    ""
  ).toLowerCase();

  const isAdmin =
    role === "admin" || role === "administrador";

  const [movie, setMovie] = useState(null);

  const [atoresCatalogo, setAtoresCatalogo] = useState([]);
  const [diretoresCatalogo, setDiretoresCatalogo] = useState([]);
  const [categoriasCatalogo, setCategoriasCatalogo] = useState([]);
  const [produtorasCatalogo, setProdutorasCatalogo] = useState([]);
  const [linguagensCatalogo, setLinguagensCatalogo] = useState([]);
  const [paisesCatalogo, setPaisesCatalogo] = useState([]);

  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  const [mostrarDetalhes, setMostrarDetalhes] = useState(false);
  const [mostrarEdicao, setMostrarEdicao] = useState(false);

  const [salvando, setSalvando] = useState(false);
  const [excluindo, setExcluindo] = useState(false);
  
  const [favorito, setFavorito] = useState(false);
  const [formulario, setFormulario] = useState({
    titulo: "",
    ano: "",
    duracao: "",
    orcamento: "",
    sinopse: "",
    imagem: "",
    diretores: "",
    atores: "",
    categorias: "",
    produtoras: "",
    produtoraPrincipal: "",
    linguagens: "",
    paises: "",
  });

  // ========================================
  // CARREGAR CATÁLOGOS E FILME
  // ========================================

  async function carregarDados() {
    const resultados = await Promise.allSettled([
      getIdMovie(id),
      getActors(),
      getDirectors(),
      getCategories(),
      getProducers(),
      getLanguages(),
      getCountries(),
    ]);

    if (resultados[0].status === "rejected") {
      throw resultados[0].reason;
    }

    const filme = resultados[0].value;

    if (!filme || !filme.titulo) {
      throw new Error("Não foi possível encontrar esse filme.");
    }

    const atores =
      resultados[1].status === "fulfilled"
        ? extrairLista(resultados[1].value)
        : [];

    const diretores =
      resultados[2].status === "fulfilled"
        ? extrairLista(resultados[2].value)
        : [];

    const categorias =
      resultados[3].status === "fulfilled"
        ? extrairLista(resultados[3].value)
        : [];

    const produtoras =
      resultados[4].status === "fulfilled"
        ? extrairLista(resultados[4].value)
        : [];

    const linguagens =
      resultados[5].status === "fulfilled"
        ? extrairLista(resultados[5].value)
        : [];

    const paises =
      resultados[6].status === "fulfilled"
        ? extrairLista(resultados[6].value)
        : [];

    setMovie(filme);

    setAtoresCatalogo(atores);
    setDiretoresCatalogo(diretores);
    setCategoriasCatalogo(categorias);
    setProdutorasCatalogo(produtoras);
    setLinguagensCatalogo(linguagens);
    setPaisesCatalogo(paises);

    setFormulario({
      titulo: filme.titulo || "",
      ano: filme.ano || "",
      duracao: filme.duracao || "",
      orcamento: filme.orcamento ?? "",
      sinopse: filme.sinopse || "",
      imagem: filme.poster || filme.imagem || "",

      diretores: nomesParaTexto(filme.diretores),
      atores: nomesParaTexto(filme.atores),
      categorias: nomesParaTexto(filme.categorias),
      produtoras: nomesParaTexto(filme.produtoras),

      produtoraPrincipal:
        filme.produtora_principal || "",

      linguagens: nomesParaTexto(filme.linguagens),
      paises: nomesParaTexto(filme.paises),
    });
  }
  useEffect(() => {
    if (!movie) return;

    const idFilme = movie.id ?? movie.id_filme;

    setFavorito(isFavorite(idFilme));

    function atualizarFavorito() {
      setFavorito(isFavorite(idFilme));
    }

    window.addEventListener(
      "filminis-favorites-updated",
      atualizarFavorito
    );

    return () => {
      window.removeEventListener(
        "filminis-favorites-updated",
        atualizarFavorito
      );
    };
  }, [movie]);

  useEffect(() => {
    let cancelado = false;

    async function iniciar() {
      try {
        setLoading(true);
        setErro("");

        if (!id) {
          throw new Error("Nenhum filme foi selecionado.");
        }

        await carregarDados();
      } catch (error) {
        if (!cancelado) {
          setErro(error.message || "Erro ao carregar o filme.");
        }
      } finally {
        if (!cancelado) {
          setLoading(false);
        }
      }
    }

    iniciar();

    return () => {
      cancelado = true;
    };
  }, [id]);

  // ========================================
  // ALTERAR CAMPOS
  // ========================================

  function alterarCampo(event) {
    const { name, value } = event.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  // ========================================
  // ENCONTRAR OU CADASTRAR UM NOME
  // ========================================

  async function obterOuCriarIds(nomes, catalogo, tipo) {
    const ids = [];

    for (const nome of nomes) {
      const existente = catalogo.find(
        (item) =>
          normalizar(nomeCompleto(item)) === normalizar(nome)
      );

      if (existente) {
        const idExistente = obterId(existente);

        if (idExistente !== null) {
          ids.push(Number(idExistente));
        }

        continue;
      }

      // Nome ainda não existe: cadastra automaticamente.
      const resposta = await createCatalogItem(tipo, nome);

      let novoId =
        obterId(resposta) ??
        resposta?.id ??
        resposta?.id_ator ??
        resposta?.id_diretor ??
        resposta?.id_categoria ??
        resposta?.id_produtora ??
        resposta?.id_linguagem ??
        resposta?.id_pais;

      // Se a resposta não trouxer ID, atualiza a lista.
      if (novoId === null || novoId === undefined) {
        const funcoesAtualizacao = {
          ator: getActors,
          diretor: getDirectors,
          categoria: getCategories,
          produtora: getProducers,
          linguagem: getLanguages,
          pais: getCountries,
        };

        const listaAtualizada = extrairLista(
          await funcoesAtualizacao[tipo]()
        );

        const cadastroEncontrado = listaAtualizada.find(
          (item) =>
            normalizar(nomeCompleto(item)) === normalizar(nome)
        );

        novoId = obterId(cadastroEncontrado);
      }

      if (novoId === null || novoId === undefined) {
        throw new Error(
          `O cadastro de "${nome}" foi solicitado, mas não foi possível obter seu ID.`
        );
      }

      ids.push(Number(novoId));
    }

    return [...new Set(ids)];
  }

  // ========================================
  // SALVAR EDIÇÃO
  // ========================================

  async function salvarEdicao(event) {
    event.preventDefault();

    if (!isAdmin) {
      setErro("Somente administradores podem editar filmes.");
      return;
    }

    if (
      !formulario.titulo.trim() ||
      !formulario.ano ||
      !formulario.duracao.trim()
    ) {
      setErro("Preencha título, ano e duração.");
      return;
    }

    try {
      setSalvando(true);
      setErro("");
      setMensagem("");

      // Converte nomes digitados em listas.
      const nomesDiretores = separarNomes(formulario.diretores);
      const nomesAtores = separarNomes(formulario.atores);
      const nomesCategorias = separarNomes(formulario.categorias);
      const nomesProdutoras = separarNomes(formulario.produtoras);
      const nomesLinguagens = separarNomes(formulario.linguagens);
      const nomesPaises = separarNomes(formulario.paises);

      // Verifica os catálogos e cadastra nomes novos.
      const diretoresIds = await obterOuCriarIds(
        nomesDiretores,
        diretoresCatalogo,
        "diretor"
      );

      const atoresIds = await obterOuCriarIds(
        nomesAtores,
        atoresCatalogo,
        "ator"
      );

      const categoriasIds = await obterOuCriarIds(
        nomesCategorias,
        categoriasCatalogo,
        "categoria"
      );

      const produtorasIds = await obterOuCriarIds(
        nomesProdutoras,
        produtorasCatalogo,
        "produtora"
      );

      const linguagensIds = await obterOuCriarIds(
        nomesLinguagens,
        linguagensCatalogo,
        "linguagem"
      );

      const paisesIds = await obterOuCriarIds(
        nomesPaises,
        paisesCatalogo,
        "pais"
      );

      // Produtora principal também é resolvida pelo catálogo.
      let produtoraPrincipalId = null;

      if (formulario.produtoraPrincipal.trim()) {
        const produtoraPrincipalIds = await obterOuCriarIds(
          [formulario.produtoraPrincipal.trim()],
          produtorasCatalogo,
          "produtora"
        );

        produtoraPrincipalId = produtoraPrincipalIds[0] ?? null;
      }

      const dadosAtualizados = {
        titulo: formulario.titulo.trim(),
        ano: Number(formulario.ano),
        duracao: formulario.duracao.trim(),
        sinopse: formulario.sinopse.trim(),
        imagem: formulario.imagem.trim(),
        orcamento: String(formulario.orcamento || "0"),

        id_produtora_principal: produtoraPrincipalId,

        atores: atoresIds,
        diretores: diretoresIds,
        categorias: categoriasIds,
        produtoras: produtorasIds,
        linguagens: linguagensIds,
        paises: paisesIds,
      };

      await updateMovie(id, dadosAtualizados);

      await carregarDados();

      setMostrarEdicao(false);
      setMensagem("Filme atualizado com sucesso!");
    } catch (error) {
      setErro(
        error.message || "Não foi possível atualizar o filme."
      );
    } finally {
      setSalvando(false);
    }
  }

  // ========================================
  // EXCLUIR FILME
  // ========================================

  async function excluirFilme() {
    if (!isAdmin) return;

    const confirmar = window.confirm(
      `Deseja realmente excluir "${movie.titulo}"? Esta ação não poderá ser desfeita.`
    );

    if (!confirmar) return;

    try {
      setExcluindo(true);
      setErro("");

      await deleteMovie(id);

      window.alert("Filme excluído com sucesso!");

      navigate("/filmes");
    } catch (error) {
      setErro(error.message || "Não foi possível excluir o filme.");
    } finally {
      setExcluindo(false);
    }
  }

  // ========================================
  // CARREGAMENTO
  // ========================================

  if (loading) {
    return (
      <main className="movie-details-page">
        <p className="movie-details-message">
          Carregando informações do filme...
        </p>
      </main>
    );
  }

  if (erro && !movie) {
    return (
      <main className="movie-details-page">
        <Link to="/filmes" className="movie-back-button">
          Voltar
        </Link>
        <p className="movie-details-message">{erro}</p>
      </main>
    );
  }

  if (!movie) return null;

  // ========================================
  // INFORMAÇÕES DO FILME
  // ========================================

  const categorias = separarNomes(movie.categorias);
  const diretores = separarNomes(movie.diretores);
  const atores = separarNomes(movie.atores);
  const linguagens = separarNomes(movie.linguagens);
  const produtoras = separarNomes(movie.produtoras);

  const poster =
    movie.poster ||
    movie.imagem ||
    movie.banner ||
    "";

  return (
    <main className="movie-details-page">
      <div className="movie-details-container">

        <Link to="/filmes" className="movie-back-button">
          Voltar
        </Link>

        {erro && (
          <p className="movie-admin-error">{erro}</p>
        )}

        {mensagem && (
          <p className="movie-admin-success">{mensagem}</p>
        )}

        <div className="movie-details-layout">

          <div className="movie-poster-column">
            {poster ? (
              <img
                className="movie-details-poster"
                src={poster}
                alt={`Pôster de ${movie.titulo}`}
              />
            ) : (
              <div className="movie-poster-placeholder">
                Pôster indisponível
              </div>
            )}
          </div>

          <section className="movie-information">

            <div className="movie-title-row">
              <h1>{movie.titulo}</h1>

              <div className="movie-action-area">

                {isAdmin && (
                  <>
                    <button
                      type="button"
                      className="movie-admin-button movie-edit-button"
                      onClick={() => {
                        setErro("");
                        setMensagem("");
                        setMostrarEdicao(true);
                      }}
                    >
                      <span>Editar</span>
                      <span aria-hidden="true">✎</span>
                    </button>

                    <button
                      type="button"
                      className="movie-admin-button movie-delete-button"
                      onClick={excluirFilme}
                      disabled={excluindo}
                    >
                      <span>
                        {excluindo ? "Excluindo..." : "Deletar"}
                      </span>
                      <span aria-hidden="true">▤</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  className={`movie-favorite-button ${favorito ? "is-favorite" : ""}`}
                  onClick={() => {
                    const idFilme = movie.id ?? movie.id_filme;
                    const resultado = toggleFavorite(idFilme);
                    setFavorito(resultado);
                  }}
                >
                  <span aria-hidden="true">
                    {favorito ? "★" : "☆"}
                  </span>

                  <span>
                    {favorito ? "Favoritado" : "Favoritar"}
                  </span>
                </button>

              </div>
            </div>

            <div className="movie-primary-information">

              <p>
                <strong>Ano de lançamento:</strong>
                <span>{movie.ano ?? "Não informado"}</span>
              </p>

              <p>
                <strong>Diretor:</strong>
                <span>
                  {diretores.length
                    ? diretores.join(", ")
                    : "Não informado"}
                </span>
              </p>

              <p>
                <strong>Gênero:</strong>
                <span>
                  {categorias.length
                    ? categorias.join(", ")
                    : "Não informado"}
                </span>
              </p>

            </div>

            <button
              type="button"
              className="movie-more-button"
              onClick={() => setMostrarDetalhes(!mostrarDetalhes)}
              aria-expanded={mostrarDetalhes}
            >
              {mostrarDetalhes ? "Menos detalhes" : "Mais detalhes"}
              <span>{mostrarDetalhes ? "⌃" : "⌄"}</span>
            </button>

            {mostrarDetalhes && (
              <div className="movie-extra-information">

                <p>
                  <strong>Duração:</strong>
                  <span>{formatarDuracao(movie.duracao)}</span>
                </p>

                <p>
                  <strong>Orçamento:</strong>
                  <span>{formatarOrcamento(movie.orcamento)}</span>
                </p>

                <p>
                  <strong>Produtora principal:</strong>
                  <span>
                    {movie.produtora_principal || "Não informada"}
                  </span>
                </p>

                <p>
                  <strong>Elenco:</strong>
                  <span>
                    {atores.length
                      ? atores.join(", ")
                      : "Não informado"}
                  </span>
                </p>

                <p>
                  <strong>Linguagens:</strong>
                  <span>
                    {linguagens.length
                      ? linguagens.join(", ")
                      : "Não informadas"}
                  </span>
                </p>

                <p>
                  <strong>Produtoras:</strong>
                  <span>
                    {produtoras.length
                      ? produtoras.join(", ")
                      : "Não informadas"}
                  </span>
                </p>

              </div>
            )}

            <section className="movie-synopsis">
              <h2>Sinopse:</h2>
              <p>{movie.sinopse || "Sinopse não disponível."}</p>
            </section>

          </section>
        </div>
      </div>

      {/* MODAL DE EDIÇÃO */}

      {mostrarEdicao && isAdmin && (
        <div
          className="movie-edit-overlay"
          onClick={(event) => {
            if (
              event.target === event.currentTarget &&
              !salvando
            ) {
              setMostrarEdicao(false);
            }
          }}
        >
          <form
            className="movie-edit-modal"
            onSubmit={salvarEdicao}
          >

            <div className="movie-edit-header">
              <h2>Editar filme</h2>

              <button
                type="button"
                onClick={() => setMostrarEdicao(false)}
                disabled={salvando}
              >
                ×
              </button>
            </div>

            <label>
              Título
              <input
                name="titulo"
                value={formulario.titulo}
                onChange={alterarCampo}
                required
              />
            </label>

            <div className="movie-edit-row">
              <label>
                Ano
                <input
                  name="ano"
                  type="number"
                  min="1888"
                  max="2100"
                  value={formulario.ano}
                  onChange={alterarCampo}
                  required
                />
              </label>

              <label>
                Duração
                <input
                  name="duracao"
                  placeholder="Ex.: 01:45:00"
                  value={formulario.duracao}
                  onChange={alterarCampo}
                  required
                />
              </label>
            </div>

            <label>
              Orçamento
              <input
                name="orcamento"
                type="number"
                min="0"
                step="any"
                value={formulario.orcamento}
                onChange={alterarCampo}
              />
            </label>

            <label>
              URL do pôster
              <input
                name="imagem"
                type="url"
                value={formulario.imagem}
                onChange={alterarCampo}
                placeholder="https://..."
              />
            </label>

            <label>
              Diretor(es)
              <textarea
                name="diretores"
                rows="2"
                value={formulario.diretores}
                onChange={alterarCampo}
                placeholder="Ex.: Jared Bush, Byron Howard"
              />
            </label>

            <label>
              Elenco (atores)
              <textarea
                name="atores"
                rows="3"
                value={formulario.atores}
                onChange={alterarCampo}
                placeholder="Ex.: Ginnifer Goodwin, Jason Bateman"
              />
            </label>

            <label>
              Gêneros
              <input
                name="categorias"
                value={formulario.categorias}
                onChange={alterarCampo}
                placeholder="Ex.: Comédia, Aventura"
              />
            </label>

            <label>
              Produtoras
              <input
                name="produtoras"
                value={formulario.produtoras}
                onChange={alterarCampo}
                placeholder="Ex.: Walt Disney Pictures"
              />
            </label>

            <label>
              Produtora principal
              <input
                name="produtoraPrincipal"
                value={formulario.produtoraPrincipal}
                onChange={alterarCampo}
                placeholder="Digite a produtora principal"
              />
            </label>

            <label>
              Linguagens
              <input
                name="linguagens"
                value={formulario.linguagens}
                onChange={alterarCampo}
                placeholder="Ex.: Português, Inglês"
              />
            </label>

            <label>
              Países de origem
              <input
                name="paises"
                value={formulario.paises}
                onChange={alterarCampo}
                placeholder="Ex.: Estados Unidos"
              />
            </label>

            <label>
              Sinopse
              <textarea
                name="sinopse"
                rows="5"
                value={formulario.sinopse}
                onChange={alterarCampo}
              />
            </label>

            <div className="movie-edit-actions">

              <button
                type="button"
                className="movie-edit-cancel"
                onClick={() => setMostrarEdicao(false)}
                disabled={salvando}
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="movie-edit-save"
                disabled={salvando}
              >
                {salvando
                  ? "Salvando..."
                  : "Salvar alterações"}
              </button>

            </div>

          </form>
        </div>
      )}
    </main>
  );
}

export default Movie;
