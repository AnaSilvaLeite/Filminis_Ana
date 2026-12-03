
export const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:8000"
)
  .trim()
  .replace(/\/+$/, "");

// ========================================
// FUNÇÃO PRINCIPAL DA API
// ========================================

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_URL}${path}`, options);
  } catch {
    throw new Error(
      `Não foi possível conectar à API em ${API_URL}. Confira se o backend está ligado.`
    );
  }

  const texto = await response.text();

  if (!texto.trim()) {
    if (!response.ok) {
      throw new Error(`Erro na requisição (${response.status}).`);
    }

    return null;
  }

  let data;

  try {
    data = JSON.parse(texto);
  } catch {
    if (!response.ok) {
      throw new Error(`Erro na requisição (${response.status}).`);
    }

    throw new Error("A API retornou uma resposta que não é um JSON válido.");
  }

  if (!response.ok) {
    const mensagem =
      typeof data === "object"
        ? data?.error || data?.message || data?.detail
        : data;

    throw new Error(
      mensagem || `Erro na requisição (${response.status}).`
    );
  }

  return data;
}

// ========================================
// AUTENTICAÇÃO
// ========================================

function getAuthHeaders() {
  const token = localStorage.getItem("access_token");

  if (!token) {
    throw new Error(
      "Você precisa estar logado para realizar esta ação."
    );
  }

  return {
    Authorization: `Bearer ${token}`,
  };
}


// ========================================
// PERFIL DO USUÁRIO
// ========================================

// Buscar dados do usuário logado
export async function getMe() {
  return request("/me", {
    method: "GET",
    headers: getAuthHeaders(),
  });
}

// Atualizar somente a foto do usuário
export async function updateMyPhoto(foto) {
  return request("/edit/me", {
    method: "PATCH",
    headers: {
      ...getAuthHeaders(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ foto }),
  });
}


// ========================================
// FILMES
// ========================================

export async function getIdMovie(id) {
  return request(`/filme?id=${encodeURIComponent(id)}`);
}

export async function getMovies() {
  const filmesEncontrados = [];
  const tamanhoLote = 20;

  let inicio = 1;

  while (true) {
    const ids = Array.from(
      { length: tamanhoLote },
      (_, index) => inicio + index
    );

    const resultados = await Promise.allSettled(
      ids.map((id) => getIdMovie(id))
    );

    const filmesDoLote = resultados
      .filter((resultado) => resultado.status === "fulfilled")
      .map((resultado) => resultado.value)
      .filter(
        (filme) =>
          filme &&
          String(filme.istatus || "").trim().toLowerCase() === "aprovado"
      );

    filmesEncontrados.push(...filmesDoLote);

    const encontrouAlgum = resultados.some(
      (resultado) =>
        resultado.status === "fulfilled" && resultado.value
    );

    if (!encontrouAlgum) break;

    inicio += tamanhoLote;
  }

  return filmesEncontrados.sort(
    (a, b) => Number(b.id) - Number(a.id)
  );
}

// ========================================
// LISTAS DE CADASTROS
// ========================================

export async function getCategories() {
  return request("/categorias");
}

export async function getDirectors() {
  return request("/diretores");
}

export async function getActors() {
  return request("/atores");
}

export async function getProducers() {
  return request("/produtoras");
}

export async function getLanguages() {
  return request("/linguagens");
}

export async function getCountries() {
  return request("/paises");
}

// ========================================
// CRIAR CADASTRO AUXILIAR
// ========================================


export async function createCatalogItem(tipo, nome, genero = 3) {
  const categorias = {
    ator: "Atores Principais",
    diretor: "Diretores",
    categoria: "Categorias",
    produtora: "Produtora",
    pais: "País de Origem",
    linguagem: "Linguagem",
  };

  const categoria = categorias[tipo];

  if (!categoria) {
    throw new Error("Tipo de cadastro inválido.");
  }

  const dados = new URLSearchParams();

  dados.append("cat", categoria);
  dados.append("nome", nome.trim());

  if (tipo === "ator" || tipo === "diretor") {
    dados.append("genero", String(genero));
    dados.append("foto", "imagem.jpg");
  }

  return request("/addCat", {
    method: "POST",
    headers: {
      ...getAuthHeaders(),
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: dados.toString(),
  });
}


// ========================================
// LOGIN
// ========================================

export async function loginUser(email, password) {
  return request("/send_loginho", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      email: email.trim(),
      password,
    }).toString(),
  });
}

// ========================================
// CADASTRO DE USUÁRIO
// ========================================

export async function registerUser(user) {
  return request("/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(user),
  });
}

// ========================================
// SOLICITAR FILME
// ========================================

export async function createMovie(movie) {
  return request("/cadastrani", {
    method: "POST",
    headers: {
      ...getAuthHeaders(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(movie),
  });
}

// ========================================
// SOLICITAÇÕES PENDENTES
// ========================================

export async function getPendingMovies() {
  return request("/filmesPendentes", {
    headers: getAuthHeaders(),
  });
}

// ========================================
// APROVAR FILME
// ========================================

export async function approveMovie(id) {
  return request(
    `/aprovafilme?id=${encodeURIComponent(id)}`,
    {
      method: "PUT",
      headers: getAuthHeaders(),
    }
  );
}

// ========================================
// REJEITAR FILME
// ========================================

export async function rejectMovie(id) {
  return request(
    `/filme?id=${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(),
    }
  );
}

// ========================================
// EDITAR FILME COMPLETO
// ========================================

export async function updateMovie(id, dados) {
  return request(
    `/filme?id=${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: {
        ...getAuthHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    }
  );
}

// ========================================
// EXCLUIR FILME
// ========================================

export async function deleteMovie(id) {
  return request(
    `/filme?id=${encodeURIComponent(id)}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(),
    }
  );
}
