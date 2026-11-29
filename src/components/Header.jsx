
import "./Header.css";
import logo from "../assets/unify-logo.png";
import { Link } from "react-router-dom";

function Header({ usuario, cerrarSesion }) {
  return (
    <header className="header">
      <div className="header__logo">
        <Link to="/">
          <img src={logo} alt="Unify" />
        </Link>
      </div>

      <nav className="header__nav">
        <Link to="/">Inicio</Link>
        <Link to="/eventos">Eventos</Link>

        {usuario ? (
          <>
            <span>Hola, {usuario.nombre}</span>
            <button type="button" onClick={cerrarSesion}>
              Cerrar sesión
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Iniciar sesión</Link>
            <Link to="/registro" className="header__register">
              Registrarse
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
