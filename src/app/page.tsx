const principles = [
  {
    number: "01",
    title: "Diseño primero",
    description:
      "Definimos la intención visual y la experiencia antes de sumar complejidad.",
  },
  {
    number: "02",
    title: "Código real",
    description:
      "Cada decisión se prueba en una interfaz funcional, no en una maqueta aislada.",
  },
  {
    number: "03",
    title: "Iteración rápida",
    description:
      "Ajustamos, comparamos y refinamos sin fricción innecesaria.",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Web Design Lab, inicio">
          <span className="brand-mark">W.</span>
          <span>WEB DESIGN <span className="brand-muted">LAB</span></span>
        </a>

        <div className="topbar-meta">
          <span className="status-dot" />
          <span>VISUAL PLAYGROUND</span>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span>01</span> — DESIGN IN CODE</p>
          <h1>
            Ideas claras.
            <br />
            <span>Interfaces reales.</span>
          </h1>
          <p className="hero-description">
            Un espacio para explorar, construir y perfeccionar experiencias
            digitales directamente en código. Sin prototipos que se quedan en
            prototipos.
          </p>
          <a className="hero-link" href="#principles">
            Explorar el laboratorio <span aria-hidden="true">↘</span>
          </a>
        </div>

        <div className="visual-panel" aria-label="Composición visual abstracta">
          <div className="visual-grid" />
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-core">
            <span>W</span>
          </div>
          <div className="visual-label label-top">FIG. 001 / INTERFACE</div>
          <div className="visual-label label-bottom">BUILT WITH INTENTION</div>
          <div className="visual-index">01<span>—</span>03</div>
        </div>
      </section>

      <section className="principles" id="principles">
        <div className="section-heading">
          <p className="eyebrow"><span>02</span> — WORKING METHOD</p>
          <p className="section-note">Menos herramientas. Más resultados.</p>
        </div>

        <div className="principle-grid">
          {principles.map((principle) => (
            <article className="principle-card" key={principle.number}>
              <span className="card-number">{principle.number}</span>
              <h2>{principle.title}</h2>
              <p>{principle.description}</p>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>WEB DESIGN LAB © 2026</span>
        <span>DESIGNED & BUILT IN CODE</span>
      </footer>
    </main>
  );
}
