
import { useEffect, useState } from "react";

import { getMe, updateMyPhoto } from "../../service/api";
import { AVATARS, getAvatarSrc } from "../../service/avatars.js";

import "./profile.css";

export default function Profile({ onLogout }) {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const [modalAberto, setModalAberto] = useState(false);
  const [fotoSelecionada, setFotoSelecionada] = useState("avatar1.png");
  const [salvandoFoto, setSalvandoFoto] = useState(false);

  // Carregar dados do usuário
  useEffect(() => {
    async function carregarPerfil() {
      try {
        const dados = await getMe();

        setUsuario(dados);

        setFotoSelecionada(
          dados.foto || dados.photo || "avatar1.png"
        );
      } catch (error) {
        setErro(
          error.message || "Não foi possível carregar o perfil."
        );
      } finally {
        setCarregando(false);
      }
    }

    carregarPerfil();
  }, []);

  // Identificar avatar atual
  const avatarAtual = getAvatarSrc(
    usuario?.foto ?? usuario?.photo
  );

  // Salvar foto escolhida
  async function salvarFoto() {
    try {
      setSalvandoFoto(true);

      await updateMyPhoto(fotoSelecionada);

      setUsuario((anterior) => ({
        ...anterior,
        foto: fotoSelecionada,
      }));

      // Atualizar avatar do cabeçalho
      window.dispatchEvent(
        new CustomEvent("filminis-profile-updated", {
          detail: { foto: fotoSelecionada },
        })
      );

      setModalAberto(false);

    } catch (error) {
      alert(
        error.message || "Não foi possível atualizar a foto."
      );
    } finally {
      setSalvandoFoto(false);
    }
  }

  // Formatar data de nascimento
  function formatarData(data) {
    if (!data) return "Não informado";

    const partes = String(data).slice(0, 10).split("-");

    if (partes.length !== 3) return data;

    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }

  if (carregando) {
    return (
      <main className="profile-page">
        <p className="profile-message">
          Carregando perfil...
        </p>
      </main>
    );
  }

  if (erro) {
    return (
      <main className="profile-page">
        <p className="profile-error">{erro}</p>
      </main>
    );
  }

  if (!usuario) return null;

  const nomeCompleto = [
    usuario.nome,
    usuario.sobrenome,
  ].filter(Boolean).join(" ");

  const nomeExibido =
    usuario.apelido || usuario.nome || "Usuário";

  return (
    <main className="profile-page">

      <div className="profile-container">

        <h1 className="profile-title">
          Olá, {nomeExibido}!
        </h1>

        <div className="profile-content">

          {/* INFORMAÇÕES DO USUÁRIO */}
          <section className="profile-information">

            <div className="profile-field">
              <strong>Nome:</strong>
              <span>
                {nomeCompleto || "Não informado"}
              </span>
            </div>

            <div className="profile-field">
              <strong>Email:</strong>
              <span>
                {usuario.email || "Não informado"}
              </span>
            </div>

            <div className="profile-field">
              <strong>Data de nascimento:</strong>
              <span>
                {formatarData(usuario.data_nascimento)}
              </span>
            </div>

            <div className="profile-field">
              <strong>Senha:</strong>
              <span>••••••••••</span>
            </div>

          </section>

          {/* FOTO DO PERFIL */}
          <section className="profile-photo-section">

            <img
              src={avatarAtual}
              alt="Foto de perfil"
              className="profile-photo"
            />

            <button
              className="profile-edit-photo"
              onClick={() => {
                setFotoSelecionada(
                  usuario.foto || usuario.photo || "avatar1.png"
                );

                setModalAberto(true);
              }}
              title="Escolher outra foto"
            >
              ✎
            </button>

          </section>

        </div>

        {/* BOTÃO SAIR */}
        <div className="profile-actions">
          <button
            className="profile-logout"
            onClick={onLogout}
          >
            Sair
          </button>
        </div>

      </div>

      {/* MODAL DE ESCOLHA DE AVATAR */}
      {modalAberto && (
        <div
          className="avatar-modal-overlay"
          onClick={() => setModalAberto(false)}
        >

          <div
            className="avatar-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="avatar-modal-close"
              onClick={() => setModalAberto(false)}
            >
              ×
            </button>

            <h2>Escolha seu avatar</h2>

            <p>
              Selecione uma das imagens disponíveis.
            </p>

            {/* GALERIA COM 9 AVATARES */}
            <div className="avatar-gallery">

              {AVATARS.map((avatar) => (
                <button
                  key={avatar.arquivo}
                  className={`avatar-option ${
                    fotoSelecionada === avatar.arquivo
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => {
                    setFotoSelecionada(avatar.arquivo);
                  }}
                  title={avatar.nome}
                >
                  <img
                    src={avatar.imagem}
                    alt={avatar.nome}
                  />
                </button>
              ))}

            </div>

            {/* CONFIRMAR ESCOLHA */}
            <button
              className="avatar-save-button"
              onClick={salvarFoto}
              disabled={salvandoFoto}
            >
              {salvandoFoto
                ? "Salvando..."
                : "Confirmar foto"}
            </button>

          </div>

        </div>
      )}

    </main>
  );
}
