import "./App.css";
import { BrowserRouter, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import HeaderUser from "./components/HeaderUser/HeaderUser";
import Rotas from "./Rotas";

function AppContent() {
  const [token, setToken] = useState(() => localStorage.getItem("access_token"));
  const [role, setRole] = useState(() => localStorage.getItem("user_role"));
  const location = useLocation();
  const isAuthPage = ["/login", "/cadastro"].includes(location.pathname);

  // Confere se o token salvo ainda pode ser usado e recupera o perfil do JWT.
  useEffect(() => {
    if (!token) {
      setRole(null);
      return;
    }

    try {
      const tokenPart = token.split(".")[1];
      if (!tokenPart) throw new Error("Token inválido");
      const normalized = tokenPart.replace(/-/g, "+").replace(/_/g, "/");
      const binary = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
      const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
      const payload = JSON.parse(new TextDecoder().decode(bytes));
      if (payload.exp && payload.exp * 1000 <= Date.now()) throw new Error("Token expirado");

      const savedRole = String(payload.role || localStorage.getItem("user_role") || "user").toLowerCase();
      if (!["admin", "user"].includes(savedRole)) throw new Error("Perfil inválido");
      setRole(savedRole);
      localStorage.setItem("user_role", savedRole);
    } catch {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user_role");
      setToken(null);
      setRole(null);
    }
  }, [token]);

  function handleLogout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user_role");
    setToken(null);
    setRole(null);
  }

  return (
    <>
      {!isAuthPage && token && <HeaderUser onLogout={handleLogout} token={token} role={role} />}
      <Rotas
        token={token}
        role={role}
        setRole={setRole}
        setToken={setToken}
        onLogout={handleLogout}
      />
    </>
  );
}

export default function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}
