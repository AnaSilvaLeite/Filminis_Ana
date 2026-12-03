
import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";

import IconHome from "../../assets/icon_home.png";
import IconMovies from "../../assets/icon_movies.png";
import IconPlus from "../../assets/icon_plus.png";
import IconFavorite from "../../assets/icon_favorite.png";
import Logo from "../../assets/icon_logo.png";

import { getMe } from "../../service/api";
import { getAvatarSrc } from "../../service/avatars";

import "./headerUser.css";

const links = [
  { to: "/home", label: "Home", icon: IconHome },
  { to: "/filmes", label: "Filmes", icon: IconMovies },
  { to: "/criar", label: "Criar", icon: IconPlus },
  { to: "/favoritos", label: "Favoritos", icon: IconFavorite },
];

function HeaderUser({ token, role }) {
  const [foto, setFoto] = useState("avatar1.png");

  useEffect(() => {
    if (!token) return;

    // Buscar foto atual do usuário
    async function carregarFoto() {
      try {
        const dados = await getMe();
        setFoto(dados.foto || dados.photo || "avatar1.png");
      } catch (error) {
        console.error("Erro ao carregar foto do perfil:", error);
      }
    }

    carregarFoto();

    // Atualizar automaticamente quando a foto mudar
    function atualizarFoto(event) {
      setFoto(event.detail.foto);
    }

    window.addEventListener(
      "filminis-profile-updated",
      atualizarFoto
    );

    return () => {
      window.removeEventListener(
        "filminis-profile-updated",
        atualizarFoto
      );
    };
  }, [token]);

  return (
    <header className="site-header">

      <Link className="brand" to="/" aria-label="Filminis">
        <img className="logo" src={Logo} alt="Filminis" />
      </Link>

      <nav className="routes-pages" aria-label="Navegação principal">
        {links.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/home"}
            className={({ isActive }) =>
              `nav-link${isActive ? " active" : ""}`
            }
          >
            <img src={icon} alt="" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="header-account">
        {token && (
          <Link
            to="/usuario"
            className="header-profile-link"
            title="Meu perfil"
          >
            <img
              src={getAvatarSrc(foto)}
              alt="Meu perfil"
              className="header-profile-avatar"
            />
          </Link>
        )}
      </div>

    </header>
  );
}

export default HeaderUser;
