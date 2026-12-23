import { Link } from "react-router";
import "./AboutSection.css";

const AboutSection = () => {
  return (
    <section id="acerca" className="about-section">
      <div className="about-box">
        <div className="about-inner-box"></div>
      </div>

      <div className="about-info">
        <p className="section-label">02 / PERFIL</p>
        <h2 className="section-title">Acerca de mí</h2>
        <a href="#mas-acerca" className="btn-outline">Más acerca de mí ↗</a>

        <nav className="about-links">
          <a href="#inicio">Inicio</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#acerca">Acerca de mí</a>
          <Link to="/login">Login</Link>
          <Link to="/registro">Registro</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>
      </div>
    </section>
  );
};

export default AboutSection;