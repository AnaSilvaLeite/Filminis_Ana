import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../service/api";
import "./FormLogin.css";

function decodeJWT(token) {
  const part = token.split(".")[1];
  if (!part) throw new Error("O servidor retornou um token inválido.");
  const normalized = part.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "="));
  const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

export default function FormLogin({ setToken, setRole }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const navigate = useNavigate();

  async function handleLogin(event) {
    event.preventDefault();
    setErro("");
    setCarregando(true);
    try {
      const data = await loginUser(email.trim(), password);
      if (!data?.access_token) throw new Error(data?.error || "Não foi possível entrar. Confira e-mail e senha.");

      const payload = decodeJWT(data.access_token);
      const role = String(payload.role || "").toLowerCase();
      if (!["admin", "user"].includes(role)) throw new Error("O perfil retornado pelo servidor é inválido.");

      localStorage.setItem("access_token", data.access_token);
      if (data.refresh_token) localStorage.setItem("refresh_token", data.refresh_token);
      localStorage.setItem("user_role", role);
      setToken(data.access_token);
      setRole(role);
        async function handleLogin(event) {
    event.preventDefault();
    setErro("");
    setCarregando(true);
    try {
      const data = await loginUser(email.trim(), password);
      if (!data?.access_token) throw new Error(data?.error || "Não foi possível entrar. Confira e-mail e senha.");

      const payload = decodeJWT(data.access_token);
      const role = String(payload.role || "").toLowerCase();
      if (!["admin", "user"].includes(role)) throw new Error("O perfil retornado pelo servidor é inválido.");

      localStorage.setItem("access_token", data.access_token);
      if (data.refresh_token) localStorage.setItem("refresh_token", data.refresh_token);
      localStorage.setItem("user_role", role);
      setToken(data.access_token);
      setRole(role);
      navigate(role === "admin" ? "/admin" : "/home", { replace: true });
    } catch (error) {
      setErro(error.message || "Ocorreu um erro ao entrar.");
    } finally {
      setCarregando(false);
    }
  }

    } catch (error) {
      setErro(error.message || "Ocorreu um erro ao entrar.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="auth-screen auth-login">

      <section className="auth-panel">

        <form className="auth-form login-form" onSubmit={handleLogin}>
          
          <h1>Entre em sua conta!</h1>
          
          <div className="auth-field">
            <label htmlFor="login-email">Informe o e-mail:</label>
            <input id="login-email" type="email" autoComplete="email" placeholder="Exemplo: ana@email.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Digite sua senha:</label>
            <input id="login-password" type="password" autoComplete="current-password" placeholder="Digite sua senha" value={password} onChange={(event) => setPassword(event.target.value)} required />
          </div>
          
          {erro && <p className="auth-error" role="alert">{erro}</p>}
          <button className="auth-submit" type="submit" disabled={carregando}>{carregando ? "Entrando..." : "Entrar"}</button>
          
          <p className="auth-help">Esqueceu sua senha? Entre em contato com o responsável pelo sistema.</p>
        </form>

      </section>

    </main>
  );
}
