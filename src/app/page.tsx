const vehicles = [
  {
    id: "01",
    brand: "Fiat",
    model: "Palio",
    version: "Attractive",
    year: "2017",
    mileage: "95.400 km",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
    tag: "Oportunidad",
  },
  {
    id: "02",
    brand: "Chevrolet",
    model: "Onix",
    version: "Joy",
    year: "2017",
    mileage: "130.600 km",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
    tag: "Muy buen estado",
  },
  {
    id: "03",
    brand: "Peugeot",
    model: "408",
    version: "Allure HDI",
    year: "2018",
    mileage: "110.000 km",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85",
    tag: "Destacado",
  },
];

const benefits = [
  {
    number: "01",
    title: "Atención directa",
    description:
      "Hablás directamente con Tito. Sin intermediarios ni vueltas innecesarias.",
  },
  {
    number: "02",
    title: "Información clara",
    description:
      "Conocé cada vehículo, sus características y consultá todo lo que necesites.",
  },
  {
    number: "03",
    title: "Acompañamiento real",
    description:
      "Te ayudamos a encontrar una opción y coordinar los próximos pasos.",
  },
];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        <span>VIRTUAL CARS · BY TITO BECERRA</span>
        <span className="announcement-divider">/</span>
        <span>Atención personalizada en Jujuy</span>
      </div>

      <header className="header">
        <a className="logo" href="#" aria-label="Virtual Cars, inicio">
          <span className="logo-symbol">VC</span>
          <span className="logo-copy">
            <strong>VIRTUAL CARS</strong>
            <small>BY TITO BECERRA</small>
          </span>
        </a>

        <nav className="navigation" aria-label="Navegación principal">
          <a className="nav-active" href="#inicio">Inicio</a>
          <a href="#vehiculos">Vehículos</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a className="header-cta" href="#contacto">
          Hablemos <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><span /> UNA FORMA MÁS SIMPLE DE ELEGIR</p>
          <h1>
            Tu próximo
            <br />
            camino <em>empieza acá.</em>
          </h1>
          <p className="hero-description">
            Encontrá el vehículo indicado para vos. Explorá opciones,
            conocé cada detalle y recibí atención directa para dar el próximo paso.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#vehiculos">
              Explorar vehículos <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-ghost" href="#nosotros">
              Conocé Virtual Cars
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>01 — 03</span>
          <span className="hero-line" />
          <span>SELECCIÓN DE VEHÍCULOS</span>
        </div>
        <div className="hero-side-note">SAN SALVADOR DE JUJUY · ARGENTINA</div>
      </section>

      <section className="intro-strip">
        <p>ENCONTRAR TU PRÓXIMO VEHÍCULO<br /><strong>NO TIENE POR QUÉ SER COMPLICADO.</strong></p>
        <a href="#vehiculos">Conocé nuestra selección <span aria-hidden="true">↗</span></a>
      </section>

      <section className="inventory section-wrap" id="vehiculos">
        <div className="section-topline">
          <p className="eyebrow dark-eyebrow"><span /> NUESTRA SELECCIÓN</p>
          <span className="section-index">01 / VEHÍCULOS</span>
        </div>
        <div className="section-heading">
          <div>
            <h2>Encontrá el que<br /><em>estás buscando.</em></h2>
          </div>
          <p>
            Una selección de vehículos para que encuentres tu próxima opción.
            Mirá los detalles y consultanos por disponibilidad.
          </p>
        </div>

        <div className="vehicle-grid">
          {vehicles.map((vehicle) => (
            <article className="vehicle-card" key={vehicle.id}>
              <div className="vehicle-photo">
                <img src={vehicle.image} alt={`${vehicle.brand} ${vehicle.model}`} />
                <span className="vehicle-tag">{vehicle.tag}</span>
                <span className="vehicle-number">{vehicle.id}</span>
              </div>
              <div className="vehicle-info">
                <div className="vehicle-title-row">
                  <div>
                    <p className="vehicle-brand">{vehicle.brand}</p>
                    <h3>{vehicle.model}</h3>
                    <p className="vehicle-version">{vehicle.version}</p>
                  </div>
                  <span className="vehicle-year">{vehicle.year}</span>
                </div>
                <div className="vehicle-meta">
                  <span><i className="meta-icon">↗</i>{vehicle.mileage}</span>
                  <span><i className="meta-icon">◷</i>Consultar detalles</span>
                </div>
                <a className="vehicle-link" href="#contacto">
                  Consultar vehículo <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="inventory-footer">
          <p>¿No encontraste lo que buscabas?</p>
          <a href="#contacto">Contanos qué vehículo necesitás <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="experience" id="nosotros">
        <div className="experience-visual">
          <div className="experience-photo" />
          <div className="experience-stamp">
            <span>VC</span>
            <small>DESDE JUJUY<br />PARA VOS</small>
          </div>
          <p className="experience-caption">UNA EXPERIENCIA MÁS CERCANA.</p>
        </div>
        <div className="experience-copy">
          <p className="eyebrow"><span /> CONOCÉ VIRTUAL CARS</p>
          <h2>Los buenos<br />negocios empiezan<br /><em>con confianza.</em></h2>
          <p className="experience-description">
            En Virtual Cars creemos que elegir un vehículo es una decisión
            importante. Por eso combinamos una experiencia digital simple
            con algo que sigue siendo fundamental: la atención personal.
          </p>
          <a className="text-link" href="#contacto">Conocé nuestra propuesta <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="benefits section-wrap">
        <div className="section-topline">
          <p className="eyebrow dark-eyebrow"><span /> UNA EXPERIENCIA DIFERENTE</p>
          <span className="section-index">02 / POR QUÉ VIRTUAL CARS</span>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.number}>
              <span className="benefit-number">{benefit.number}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
              <span className="benefit-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-banner" id="contacto">
        <div className="contact-glow" />
        <div className="contact-content">
          <p className="eyebrow"><span /> EL PRÓXIMO PASO ES TUYO</p>
          <h2>¿Empezamos a<br /><em>buscar tu próximo auto?</em></h2>
          <p>Estamos para ayudarte. Escribinos y hablemos de lo que estás buscando.</p>
          <a className="button button-primary" href="#vehiculos">
            Ver vehículos disponibles <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="contact-mark">VC<span>.</span></div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <a className="logo footer-logo" href="#inicio">
            <span className="logo-symbol">VC</span>
            <span className="logo-copy">
              <strong>VIRTUAL CARS</strong>
              <small>BY TITO BECERRA</small>
            </span>
          </a>
          <p>Una nueva forma de encontrar<br />tu próximo vehículo.</p>
          <div className="footer-links">
            <a href="#inicio">Inicio</a>
            <a href="#vehiculos">Vehículos</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 VIRTUAL CARS. TODOS LOS DERECHOS RESERVADOS.</span>
          <span>HECHO EN JUJUY, ARGENTINA.</span>
        </div>
      </footer>
    </main>
  );
}
