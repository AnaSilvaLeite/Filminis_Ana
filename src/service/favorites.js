
// ========================================
// IDENTIFICAR O USUÁRIO LOGADO
// ========================================

function obterIdentificadorUsuario() {
  const token = localStorage.getItem("access_token");

  if (!token) return null;

  try {
    const parteToken = token.split(".")[1];
    const normalizado = parteToken.replace(/-/g, "+").replace(/_/g, "/");

    const binario = atob(
      normalizado.padEnd(Math.ceil(normalizado.length / 4) * 4, "=")
    );

    const bytes = Uint8Array.from(
      binario,
      (caractere) => caractere.charCodeAt(0)
    );

    const payload = JSON.parse(new TextDecoder().decode(bytes));

    return payload.sub || payload.email || null;
  } catch {
    return null;
  }
}

// ========================================
// CHAVE DE ARMAZENAMENTO
// ========================================

function obterChaveFavoritos() {
  const usuario = obterIdentificadorUsuario();

  if (!usuario) return null;

  return `filminis_favoritos_${usuario}`;
}

// ========================================
// BUSCAR FAVORITOS
// ========================================

export function getFavoriteIds() {
  const chave = obterChaveFavoritos();

  if (!chave) return [];

  try {
    return JSON.parse(localStorage.getItem(chave)) || [];
  } catch {
    return [];
  }
}

// ========================================
// VERIFICAR SE É FAVORITO
// ========================================

export function isFavorite(id) {
  return getFavoriteIds().some(
    (favorito) => String(favorito) === String(id)
  );
}

// ========================================
// ADICIONAR OU REMOVER FAVORITO
// ========================================

export function toggleFavorite(id) {
  const chave = obterChaveFavoritos();

  if (!chave) return false;

  const favoritos = getFavoriteIds();

  const jaExiste = favoritos.some(
    (favorito) => String(favorito) === String(id)
  );

  const atualizados = jaExiste
    ? favoritos.filter(
        (favorito) => String(favorito) !== String(id)
      )
    : [...favoritos, id];

  localStorage.setItem(chave, JSON.stringify(atualizados));

  window.dispatchEvent(new Event("filminis-favorites-updated"));

  return !jaExiste;
}
