import "./Main.css";

const Main = () => {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="os-badge">OS</span>
        <span className="brand-name">Oliver Sigcho</span>
      </div>
      <nav className="navbar-links">
        <a href="#inicio">Inicio</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#acerca">Acerca de mí</a>
      </nav>
      <a href="#contacto" className="btn-contact">Contáctame</a>
    </header>
  );
};

export default Main;