
import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./pages/Home/Home";
import Movies from "./pages/Movies/Movies";
import Plus from "./pages/Plus/Plus";
import Favorites from "./pages/Favorites/Favorites";
import Profile from "./pages/Profile/Profile";

import Movie from "./components/Movie";
import FormLogin from "./components/FormLogin/FormLogin";
import RotaProtegida from "./components/RotaProtegida";
import Footer from "./components/Footer/Footer";

function destinoInicial(token) {
  if (!token) return "/login";
  return "/home";
}

export default function Rotas({
  token,
  role,
  setRole,
  setToken,
  onLogout,
}) {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <Navigate to={destinoInicial(token)} replace />
          }
        />

        <Route
          path="/login"
          element={
            token ? (
              <Navigate to="/home" replace />
            ) : (
              <FormLogin
                setRole={setRole}
                setToken={setToken}
              />
            )
          }
        />

        <Route element={<RotaProtegida token={token} role={role} />}>
          <Route path="/home" element={<Home />} />
          <Route path="/filmes" element={<Movies />} />
          <Route path="/criar" element={<Plus />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/filme" element={<Movie />} />

          <Route
            path="/usuario"
            element={<Profile onLogout={onLogout} />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {token && <Footer />}
    </>
  );
}
