import { Link } from "react-router";
import "./AuthPages.css";

const Login = () => {
  return (
    <div className="page-wrapper">
      <div className="auth-card">
        <h2>Iniciar sesión</h2>
        <p>Ingresa con tus credenciales para ir al panel.</p>

        <form>
          <div className="form-group">
            <label>Correo electrónico</label>
            <input type="email" placeholder="correo@ejemplo.com" />
          </div>
          <div className="form-group">
            <label>Contraseña</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <Link to="/dashboard" className="btn-primary">
            Entrar al Dashboard
          </Link>
        </form>

        <div className="page-links">
          <Link to="/">← Volver al inicio</Link>
          <Link to="/registro">Crear cuenta</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;