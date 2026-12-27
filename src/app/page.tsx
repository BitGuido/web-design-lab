import Navbar from "./(public)/components/layout/navbar";
import Footer from "./(public)/components/layout/footer";
import HomeHero from "./(public)/components/home/hero";
import LatestVehicles from "./(public)/components/home/latest-vehicles";
import Testimonials from "./(public)/components/home/testimonials";
import WhatWeDo from "./(public)/components/home/what-we-do";

export default function Home() {
  return (
    <main>
      <Navbar />

      <HomeHero />

      <LatestVehicles />

      <WhatWeDo />

      <Testimonials />

      <section className="vc-about" id="nosotros" aria-labelledby="vc-about-title">
        <div className="vc-about__inner">
          <div className="vc-about__visual">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1500&q=88"
              alt="Automóvil en un entorno urbano"
              loading="lazy"
            />
            <span className="vc-about__visual-label">UNA MIRADA MÁS CERCANA</span>
            <div className="vc-about__stamp">
              <strong>VC</strong>
              <span>VIRTUAL<br />CARS</span>
            </div>
            <p className="vc-about__caption">TU PRÓXIMO CAMINO EMPIEZA ACÁ.</p>
          </div>

          <div className="vc-about__content">
            <p className="eyebrow dark-eyebrow"><span /> CONOCÉ VIRTUAL CARS</p>
            <h2 id="vc-about-title">
              Encontrar tu próximo vehículo puede ser <em>más simple.</em>
            </h2>
            <p className="vc-about__description">
              Creamos un espacio para que puedas explorar opciones con claridad,
              conocer cada vehículo y dar el siguiente paso con acompañamiento
              personalizado. La experiencia empieza acá, pero continúa en una
              conversación real con nuestro equipo.
            </p>
            <a className="vc-about__link" href="#contacto">
              Hablemos de lo que estás buscando <span aria-hidden="true">↗</span>
            </a>
            <div className="vc-about__signature">
              <span>VIRTUAL CARS</span>
              <span>VEHÍCULOS · PERSONAS · NUEVOS CAMINOS</span>
            </div>
          </div>
        </div>
      </section>

      <section className="vc-home-closing" id="contacto">
        <div className="vc-home-closing__decoration" aria-hidden="true">VC</div>
        <div className="vc-home-closing__inner">
          <p className="eyebrow"><span /> EL PRÓXIMO PASO ES TUYO</p>
          <h2>¿Listo para encontrar<br /><em>tu próximo vehículo?</em></h2>
          <p className="vc-home-closing__description">
            Explorá las opciones disponibles o conocé un poco más sobre
            Virtual Cars. Estamos para ayudarte a dar el próximo paso.
          </p>
          <div className="vc-home-closing__actions">
            <a className="button button-primary" href="#vehiculos">
              Explorar vehículos <span aria-hidden="true">↗</span>
            </a>
            <a className="button vc-home-closing__secondary" href="#nosotros">
              Conocé Virtual Cars <span aria-hidden="true">↗</span>
            </a>
          </div>
          <span className="vc-home-closing__footnote">VIRTUAL CARS · ENCONTRÁ TU PRÓXIMO CAMINO</span>
        </div>
      </section>

      <Footer />
    </main>
  );
}
