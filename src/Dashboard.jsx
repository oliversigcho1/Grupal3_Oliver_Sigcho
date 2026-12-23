import { Link } from "react-router";
import "./AuthPages.css";

const Dashboard = () => {
  return (
    <div className="page-wrapper">
      <div className="dashboard-card">
        <h2>Dashboard</h2>
        <p>Resumen general de tu portafolio y actividad.</p>

        <div className="dashboard-grid">
          <div className="stat-box">
            <h3>03</h3>
            <span>Proyectos activos</span>
          </div>
          <div className="stat-box">
            <h3>06</h3>
            <span>Habilidades</span>
          </div>
          <div className="stat-box">
            <h3>06</h3>
            <span>Herramientas</span>
          </div>
        </div>

        <div className="page-links">
          <Link to="/">← Volver al portafolio</Link>
          <Link to="/login">Ir a Login</Link>
          <Link to="/registro">Ir a Registro</Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;