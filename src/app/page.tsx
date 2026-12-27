import Navbar from "./(public)/components/layout/navbar";
import Footer from "./(public)/components/layout/footer";
import HomeHero from "./(public)/components/home/hero";
import LatestVehicles from "./(public)/components/home/latest-vehicles";
import Testimonials from "./(public)/components/home/testimonials";
import WhatWeDo from "./(public)/components/home/what-we-do";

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
      <Navbar />

      <HomeHero />

      <LatestVehicles />

      <Testimonials />

      <WhatWeDo />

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

      <section className="vc-home-closing" id="contacto">
        <div className="vc-home-closing__inner">
          <p className="eyebrow dark-eyebrow"><span /> EL PRÓXIMO PASO ES TUYO</p>
          <h2>Encontrá tu próximo<br /><em>vehículo con nosotros.</em></h2>
          <p className="vc-home-closing__description">
            Explorá nuestro catálogo y descubrí opciones para dar el próximo paso.
            Y si querés conocernos mejor, estamos acá para contarte quiénes somos.
          </p>
          <div className="vc-home-closing__actions">
            <a className="button button-primary" href="#vehiculos">
              Ver catálogo <span aria-hidden="true">↗</span>
            </a>
            <a className="button vc-home-closing__secondary" href="#nosotros">
              Conocé Virtual Cars <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}