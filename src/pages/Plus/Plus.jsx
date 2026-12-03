import { useEffect, useState } from "react";

import {
  createMovie,
  createCatalogItem,
  getCategories,
  getDirectors,
  getActors,
  getProducers,
  getCountries,
  getLanguages,
  getPendingMovies,
  approveMovie,
  rejectMovie,
} from "../../service/api";

import "./plus.css";

const formularioInicial = {
  titulo: "",
  ano: "",
  duracao: "",
  sinopse: "",
  imagem: "",
  orcamento: "",
  diretores: "",
  atores: "",
  generos: "",
  produtora: "",
  pais: "",
  linguagem: "",
};

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

function listaNomes(valor) {
  return valor
    .split(",")
    .map((nome) => nome.trim())
    .filter(Boolean);
}

function extrairLista(resposta) {
  if (Array.isArray(resposta)) return resposta;

  return (
    resposta?.dados ||
    resposta?.lista ||
    resposta?.resultados ||
    resposta?.results ||
    resposta?.filmes ||
    []
  );
}

function nomePessoa(pessoa) {
  return `${pessoa?.nome || ""} ${pessoa?.sobrenome || ""}`
    .trim()
    .toLowerCase();
}

function nomeIgual(a, b) {
  return String(a || "").trim().toLowerCase() ===
    String(b || "").trim().toLowerCase();
}

function obterId(item, tipo) {
  if (!item) return null;

  const campos = {
    ator: ["id", "id_ator", "ator_id"],
    diretor: ["id", "id_diretor", "diretor_id"],
    categoria: ["id", "id_categoria", "categoria_id"],
    produtora: ["id", "id_produtora", "produtora_id"],
    pais: ["id", "id_pais", "pais_id", "pais_origem_id"],
    linguagem: ["id", "id_linguagem", "linguagem_id"],
  };

  for (const campo of campos[tipo] || ["id"]) {
    if (item[campo] !== undefined && item[campo] !== null) {
      return item[campo];
    }
  }

  return null;
}

function localizarCadastro(lista, nome, tipo) {
  return lista.find((item) => {
    if (tipo === "ator" || tipo === "diretor") {
      return nomePessoa(item) === nome.toLowerCase();
    }

    return nomeIgual(
      item.nome || item.nome_categoria || item.categoria,
      nome
    );
  });
}

// ========================================
// LOCALIZAR OU CADASTRAR UM ITEM
// ========================================

async function obterOuCriar(nome, tipo, lista, buscarLista) {
  let existente = localizarCadastro(lista, nome, tipo);

  if (existente) {
    const id = obterId(existente, tipo);

    if (id !== null) return id;
  }

  const resposta = await createCatalogItem(tipo, nome);

  // Algumas APIs retornam diretamente o ID criado.
  const idResposta =
    typeof resposta === "number" || typeof resposta === "string"
      ? resposta
      : obterId(resposta, tipo);

  if (idResposta !== null && idResposta !== undefined) {
    return idResposta;
  }

  // Caso a API não retorne o ID, consulta novamente a lista.
  const listaAtualizada = extrairLista(await buscarLista());

  existente = localizarCadastro(listaAtualizada, nome, tipo);

  if (!existente) {
    throw new Error(
      `O cadastro de "${nome}" foi enviado, mas não foi possível encontrar seu ID na lista atualizada.`
    );
  }

  const id = obterId(existente, tipo);

  if (id === null) {
    throw new Error(
      `O cadastro de "${nome}" foi encontrado, mas a resposta não contém um ID reconhecido.`
    );
  }

  return id;
}

// ========================================
// FORMULÁRIO DO USUÁRIO
// ========================================

function FormularioFilme() {
  const [form, setForm] = useState(formularioInicial);
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  const [listas, setListas] = useState({
    categorias: [],
    diretores: [],
    atores: [],
    produtoras: [],
    paises: [],
    linguagens: [],
  });

  const [carregandoListas, setCarregandoListas] = useState(true);

  useEffect(() => {
    let ativo = true;

    async function carregarListas() {
      try {
        const [
          categorias,
          diretores,
          atores,
          produtoras,
          paises,
          linguagens,
        ] = await Promise.all([
          getCategories(),
          getDirectors(),
          getActors(),
          getProducers(),
          getCountries(),
          getLanguages(),
        ]);

        if (!ativo) return;

        setListas({
          categorias: extrairLista(categorias),
          diretores: extrairLista(diretores),
          atores: extrairLista(atores),
          produtoras: extrairLista(produtoras),
          paises: extrairLista(paises),
          linguagens: extrairLista(linguagens),
        });
      } catch (error) {
        if (ativo) {
          setErro(
            "Não foi possível carregar os cadastros existentes: " +
              error.message
          );
        }
      } finally {
        if (ativo) setCarregandoListas(false);
      }
    }

    carregarListas();

    return () => {
      ativo = false;
    };
  }, []);

  function atualizarCampo(event) {
    const { name, value } = event.target;

    setForm((atual) => ({
      ...atual,
      [name]: value,
    }));

    setErro("");
    setSucesso("");
  }

  async function enviarSolicitacao(event) {
    event.preventDefault();

    setErro("");
    setSucesso("");

    const obrigatorios = [
      "titulo",
      "ano",
      "duracao",
      "sinopse",
      "imagem",
      "diretores",
      "atores",
      "generos",
      "produtora",
      "pais",
      "linguagem",
    ];

    const vazio = obrigatorios.find(
      (campo) => !String(form[campo]).trim()
    );

    if (vazio) {
      setErro("Preencha todos os campos obrigatórios.");
      return;
    }

    const ano = Number(form.ano);

    if (
      !Number.isInteger(ano) ||
      ano < 1888 ||
      ano > new Date().getFullYear() + 10
    ) {
      setErro("Informe um ano válido.");
      return;
    }

    if (
      form.orcamento &&
      (!Number.isFinite(Number(form.orcamento)) ||
        Number(form.orcamento) < 0)
    ) {
      setErro("Informe um orçamento válido.");
      return;
    }

    try {
      const url = new URL(form.imagem);

      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error();
      }
    } catch {
      setErro("Informe um link válido para o pôster.");
      return;
    }

    try {
      setEnviando(true);

      const nomesDiretores = listaNomes(form.diretores);
      const nomesAtores = listaNomes(form.atores);
      const nomesCategorias = listaNomes(form.generos);
      const nomesProdutoras = listaNomes(form.produtora);
      const nomesPaises = listaNomes(form.pais);
      const nomesLinguagens = listaNomes(form.linguagem);

      // Busca os cadastros existentes e cria somente os que faltam.

      const diretorIds = [];

      for (const nome of nomesDiretores) {
        diretorIds.push(
          await obterOuCriar(
            nome,
            "diretor",
            listas.diretores,
            getDirectors
          )
        );
      }

      const atorIds = [];

      for (const nome of nomesAtores) {
        atorIds.push(
          await obterOuCriar(
            nome,
            "ator",
            listas.atores,
            getActors
          )
        );
      }

      const categoriaIds = [];

      for (const nome of nomesCategorias) {
        categoriaIds.push(
          await obterOuCriar(
            nome,
            "categoria",
            listas.categorias,
            getCategories
          )
        );
      }

      const produtoraIds = [];

      for (const nome of nomesProdutoras) {
        produtoraIds.push(
          await obterOuCriar(
            nome,
            "produtora",
            listas.produtoras,
            getProducers
          )
        );
      }

      const paisIds = [];

      for (const nome of nomesPaises) {
        paisIds.push(
          await obterOuCriar(
            nome,
            "pais",
            listas.paises,
            getCountries
          )
        );
      }

      const linguagemIds = [];

      for (const nome of nomesLinguagens) {
        linguagemIds.push(
          await obterOuCriar(
            nome,
            "linguagem",
            listas.linguagens,
            getLanguages
          )
        );
      }

      // Envia os IDs relacionados ao filme.

      const dadosFilme = {
        titulo: form.titulo.trim(),
        ano,
        duracao: form.duracao,
        sinopse: form.sinopse.trim(),
        imagem: form.imagem.trim(),
        orcamento: form.orcamento
          ? Number(form.orcamento)
          : 0,

        diretor_id: diretorIds,
        atores_ids: atorIds,
        categoria_id: categoriaIds,
        produtora_id: produtoraIds,
        pais_origem_id: paisIds,
        linguagem_id: linguagemIds,
      };

      const resposta = await createMovie(dadosFilme);

      setSucesso(
        resposta?.message ||
          "Solicitação enviada com sucesso! Aguarde a aprovação."
      );

      setForm(formularioInicial);
    } catch (error) {
      console.error("Erro ao cadastrar filme:", error);

      setErro(
        error.message || "Não foi possível enviar a solicitação."
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <main className="plus-page">
      <form className="plus-form" onSubmit={enviarSolicitacao}>
        <section className="plus-poster-column">
          <div className="plus-poster-preview">
            {form.imagem ? (
              <img
                src={form.imagem}
                alt="Prévia do pôster"
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <div className="plus-poster-placeholder">
                <span className="camera-icon">▣</span>
                <p>Adicione o pôster</p>
              </div>
            )}
          </div>

          <div className="plus-field">
            <label htmlFor="imagem">Link do pôster:</label>
            <input
              id="imagem"
              name="imagem"
              type="url"
              placeholder="https://exemplo.com/poster.jpg"
              value={form.imagem}
              onChange={atualizarCampo}
              required
            />
          </div>
        </section>

        <section className="plus-fields-column">
          <h1>Preencha os dados do filme!</h1>

          <div className="plus-field">
            <label htmlFor="titulo">Digite o título completo:</label>
            <input
              id="titulo"
              name="titulo"
              type="text"
              placeholder="Ex.: A Bela e a Fera"
              value={form.titulo}
              onChange={atualizarCampo}
              required
            />
          </div>

          <div className="plus-field">
            <label htmlFor="ano">Informe o ano de lançamento:</label>
            <input
              id="ano"
              name="ano"
              type="number"
              min="1888"
              max={new Date().getFullYear() + 10}
              placeholder="Ex.: 2025"
              value={form.ano}
              onChange={atualizarCampo}
              required
            />
          </div>

          <div className="plus-field">
            <label htmlFor="duracao">Duração do filme:</label>
            <input
              id="duracao"
              name="duracao"
              type="time"
              step="1"
              value={form.duracao}
              onChange={atualizarCampo}
              required
            />
          </div>

          <div className="plus-field">
            <label htmlFor="diretores">Diretores:</label>
            <input
              id="diretores"
              name="diretores"
              type="text"
              placeholder="Ex.: Jared Bush, Byron Howard"
              value={form.diretores}
              onChange={atualizarCampo}
              required
            />
          </div>

          <div className="plus-field">
            <label htmlFor="atores">Atores principais:</label>
            <input
              id="atores"
              name="atores"
              type="text"
              placeholder="Ex.: Emma Watson, Dan Stevens"
              value={form.atores}
              onChange={atualizarCampo}
              required
            />
          </div>

          <div className="plus-field">
            <label htmlFor="generos">Gêneros:</label>
            <input
              id="generos"
              name="generos"
              type="text"
              placeholder="Ex.: Aventura, Fantasia"
              value={form.generos}
              onChange={atualizarCampo}
              required
            />
          </div>

          <div className="plus-field">
            <label htmlFor="produtora">Produtora do filme:</label>
            <input
              id="produtora"
              name="produtora"
              type="text"
              placeholder="Ex.: Disney"
              value={form.produtora}
              onChange={atualizarCampo}
              required
            />
          </div>

          <div className="plus-field">
            <label htmlFor="orcamento">Orçamento:</label>
            <input
              id="orcamento"
              name="orcamento"
              type="number"
              min="0"
              step="0.01"
              placeholder="Ex.: 2000000"
              value={form.orcamento}
              onChange={atualizarCampo}
            />
          </div>

          <div className="plus-field">
            <label htmlFor="linguagem">Linguagem:</label>
            <input
              id="linguagem"
              name="linguagem"
              type="text"
              placeholder="Ex.: Inglês"
              value={form.linguagem}
              onChange={atualizarCampo}
              required
            />
          </div>
        </section>

        <section className="plus-side-column">
          <div className="plus-field">
            <label htmlFor="sinopse">Sinopse do filme:</label>
            <textarea
              id="sinopse"
              name="sinopse"
              placeholder="Digite a sinopse do filme..."
              value={form.sinopse}
              onChange={atualizarCampo}
              required
            />
          </div>

          <div className="plus-field">
            <label htmlFor="pais">País de origem:</label>
            <input
              id="pais"
              name="pais"
              type="text"
              placeholder="Ex.: Estados Unidos"
              value={form.pais}
              onChange={atualizarCampo}
              required
            />
          </div>

          {carregandoListas && (
            <p className="plus-feedback">
              Carregando cadastros existentes...
            </p>
          )}

          {erro && (
            <p className="plus-error" role="alert">
              {erro}
            </p>
          )}

          {sucesso && (
            <p className="plus-success" role="status">
              {sucesso}
            </p>
          )}

          <button
            type="submit"
            className="plus-submit"
            disabled={enviando || carregandoListas}
          >
            {enviando ? "Enviando..." : "Solicitar"}
          </button>
        </section>
      </form>
    </main>
  );
}

// ========================================
// PAINEL DO ADMINISTRADOR
// ========================================

function PainelAprovacao() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [processando, setProcessando] = useState(null);

  async function carregarPendentes() {
    try {
      setErro("");

      const resposta = await getPendingMovies();

      setFilmes(extrairLista(resposta));
    } catch (error) {
      setErro(
        error.message || "Não foi possível carregar as solicitações."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarPendentes();
  }, []);

  async function aprovarFilme(id) {
    try {
      setProcessando(id);
      setErro("");

      await approveMovie(id);

      setFilmes((atuais) =>
        atuais.filter(
          (filme) => String(filme.id) !== String(id)
        )
      );
    } catch (error) {
      setErro(error.message || "Não foi possível aprovar o filme.");
    } finally {
      setProcessando(null);
    }
  }

  async function rejeitarFilme(id) {
    if (!window.confirm("Deseja realmente rejeitar esta solicitação?")) {
      return;
    }

    try {
      setProcessando(id);
      setErro("");

      await rejectMovie(id);

      setFilmes((atuais) =>
        atuais.filter(
          (filme) => String(filme.id) !== String(id)
        )
      );
    } catch (error) {
      setErro(error.message || "Não foi possível rejeitar o filme.");
    } finally {
      setProcessando(null);
    }
  }

  if (loading) {
    return (
      <main className="approval-page">
        <p className="plus-feedback">
          Carregando solicitações...
        </p>
      </main>
    );
  }

  return (
    <main className="approval-page">
      <header className="approval-heading">
        <div>
          <h1>Solicitações de filmes</h1>
          <p>Analise as solicitações enviadas pelos usuários.</p>
        </div>
      </header>

      {erro && (
        <p className="plus-error" role="alert">
          {erro}
        </p>
      )}

      {filmes.length === 0 ? (
        <section className="approval-empty">
          <h2>Nenhuma solicitação pendente</h2>
          <p>
            Quando um usuário solicitar um filme, ele aparecerá aqui.
          </p>
        </section>
      ) : (
        <section className="approval-grid">
          {filmes.map((filme) => (
            <article className="approval-card" key={filme.id}>
              <div className="approval-poster">
                {filme.imagem || filme.poster ? (
                  <img
                    src={filme.imagem || filme.poster}
                    alt={`Pôster de ${filme.titulo}`}
                  />
                ) : (
                  <span>Sem pôster</span>
                )}
              </div>

              <div className="approval-information">
                <h2>{filme.titulo}</h2>
                <p>{filme.ano}</p>

                <div className="approval-actions">
                  <button
                    type="button"
                    className="approval-yes"
                    disabled={processando !== null}
                    onClick={() => aprovarFilme(filme.id)}
                  >
                    {processando === filme.id ? "..." : "Sim"}
                  </button>

                  <button
                    type="button"
                    className="approval-no"
                    disabled={processando !== null}
                    onClick={() => rejeitarFilme(filme.id)}
                  >
                    {processando === filme.id ? "..." : "Não"}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}

// ========================================
// COMPONENTE PRINCIPAL
// ========================================

export default function Plus() {
  const role = (
    localStorage.getItem("user_role") ||
    localStorage.getItem("role") ||
    localStorage.getItem("perfil") ||
    "user"
  )
    .trim()
    .toLowerCase();

  if (role === "admin" || role === "administrador") {
    return <PainelAprovacao />;
  }

  return <FormularioFilme />;
}


function normalizarNome(nome) {
  return String(nome || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function encontrarIdPessoa(lista, nome) {
  if (!Array.isArray(lista)) return null;

  const procurado = normalizarNome(nome);

  const encontrada = lista.find((pessoa) => {
    const nomeCompleto = [
      pessoa.nome,
      pessoa.sobrenome,
    ]
      .filter(Boolean)
      .join(" ");

    return normalizarNome(nomeCompleto) === procurado;
  });

  return encontrada?.id ?? encontrada?.id_ator ?? encontrada?.id_diretor ?? null;
}

async function obterIdPessoa(tipo, nome) {
  const buscarLista =
    tipo === "ator" ? getActors : getDirectors;

  // Primeiro procura se já existe.
  let lista = await buscarLista();

  let id = encontrarIdPessoa(lista, nome);

  if (id !== null) {
    return Number(id);
  }

  // Se não existir, solicita o cadastro.
  const resposta = await createCatalogItem(tipo, nome);

  // Algumas respostas podem trazer diretamente o ID.
  if (resposta && !Array.isArray(resposta)) {
    const idDireto =
      resposta.id ??
      resposta.id_ator ??
      resposta.id_diretor;

    if (idDireto !== undefined && idDireto !== null) {
      return Number(idDireto);
    }
  }

  // O backend retorna a lista atualizada após inserir.
  lista = Array.isArray(resposta)
    ? resposta
    : await buscarLista();

  id = encontrarIdPessoa(lista, nome);

  if (id === null) {
    throw new Error(
      `O cadastro de "${nome}" foi solicitado, mas não foi possível localizar seu ID.`
    );
  }

  return Number(id);
}
