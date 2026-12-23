import { Link } from "react-router";
import "./Footer.css";

const Footer = () => {
  return (
    <footer id="contacto" className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>Oliver.</h3>
          <p>Portafolio personal</p>
        </div>

        <div className="footer-col">
          <h4>Inicio</h4>
          <a href="#acerca">Acerca de mí</a>
          <a href="#proyectos">Proyectos</a>
          <Link to="/login">Acceso / Login</Link>
        </div>

        <div className="footer-col">
          <h4>Contáctame</h4>
          <a href="mailto:correo@ejemplo.com">Correo</a>
          <a href="#contacto">LinkedIn</a>
        </div>

        <div className="footer-col">
          <h4>Social</h4>
          <a href="#contacto">Behance ↗</a>
          <a href="#contacto">LinkedIn ↗</a>
          <a href="#contacto">Figma ↗</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;