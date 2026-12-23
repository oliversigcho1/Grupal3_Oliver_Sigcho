import { Link } from "react-router";
import "./AuthPages.css";

const Registro = () => {
  return (
    <div className="page-wrapper">
      <div className="auth-card">
        <h2>Registro</h2>
        <p>Crea tu cuenta para acceder al Dashboard.</p>

        <form>
          <div className="form-group">
            <label>Nombre completo</label>
            <input type="text" placeholder="Oliver Sigcho" />
          </div>
          <div className="form-group">
            <label>Correo electrónico</label>
            <input type="email" placeholder="correo@ejemplo.com" />
          </div>
          <div className="form-group">
            <label>Contraseña</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <Link to="/dashboard" className="btn-primary">
            Registrarme
          </Link>
        </form>

        <div className="page-links">
          <Link to="/">← Volver al inicio</Link>
          <Link to="/login">Ya tengo cuenta</Link>
        </div>
      </div>
    </div>
  );
};

export default Registro;