import './Proyects.css';

const Proyects = () => {
  return (
    <section id="proyectos" className="projects-section">
      <p className="section-label">01 / TRABAJOS</p>
      <h2 className="section-title">Mis proyectos</h2>
      <div className="projects-grid">
        <div className="project-card">
          <div className="project-thumb">01</div>
          <div className="project-name">Proyecto 01</div>
        </div>
        <div className="project-card">
          <div className="project-thumb">02</div>
          <div className="project-name">Proyecto 02</div>
        </div>
        <div className="project-card">
          <div className="project-thumb">03</div>
          <div className="project-name">Proyecto 03</div>
        </div>
      </div>
    </section>
  );
}

export default Proyects