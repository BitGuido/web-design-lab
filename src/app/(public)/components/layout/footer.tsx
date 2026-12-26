"use client";

import { useEffect, useRef, useState } from "react";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Vehículos", href: "#vehiculos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

const socialNetworks = [
  { name: "Instagram", mark: "◎" },
  { name: "Facebook", mark: "f" },
  { name: "TikTok", mark: "♪" },
  { name: "YouTube", mark: "▶" },
];

const helpLinks = [
  "Avisos importantes",
  "Centro de ayuda",
  "Preguntas frecuentes",
  "Cómo comprar un vehículo",
  "Cómo consultar por un vehículo",
  "Información sobre reservas",
  "Financiación",
  "Permutas",
  "Proceso de transferencia",
  "Documentación necesaria",
  "Garantías",
  "Disponibilidad de vehículos",
];

const legalLinks = [
  "Política de privacidad",
  "Términos y condiciones",
  "Política de cookies",
  "Aviso legal",
  "Tratamiento de datos personales",
  "Condiciones de publicación y actualización",
  "Precios, disponibilidad y características",
];

function FooterArrow({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`footer-tab-arrow ${open ? "is-open" : ""}`}
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="m4.5 12 5.5-5.5 5.5 5.5" />
    </svg>
  );
}

function SocialIcon({ mark }: { mark: string }) {
  return <span className={`footer-social-icon footer-social-icon-${mark === "◎" ? "instagram" : mark === "f" ? "facebook" : mark === "♪" ? "tiktok" : "youtube"}`} aria-hidden="true">{mark}</span>;
}

export default function Footer() {
  const [helpOpen, setHelpOpen] = useState(false);
  const extraContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!helpOpen) return;

    const panel = extraContentRef.current;
    if (!panel) return;

    // Move the viewport down while the extra footer content expands,
    // keeping the newly revealed information in view.
    const frame = window.requestAnimationFrame(() => {
      const content = panel.querySelector<HTMLElement>(".vc-footer-extra-grid");
      window.scrollBy({
        top: content?.scrollHeight ?? panel.scrollHeight,
        behavior: "smooth",
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [helpOpen]);
  const [language, setLanguage] = useState("ES");
  const [darkMode, setDarkMode] = useState(true);

  return (
    <footer className="vc-footer">
      <button
        className={`vc-footer-tab ${helpOpen ? "is-open" : ""}`}
        type="button"
        onClick={() => setHelpOpen((current) => !current)}
        aria-expanded={helpOpen}
        aria-controls="vc-footer-extra-content"
      >
        <span>{helpOpen ? "Menos información" : "Más información"}</span>
        <FooterArrow open={helpOpen} />
      </button>
      <div ref={extraContentRef} className={`vc-footer-extra ${helpOpen ? "is-open" : ""}`} id="vc-footer-extra-content" aria-hidden={!helpOpen} inert={!helpOpen}>
        <div className="vc-footer-extra-inner">
          <div className="vc-footer-extra-grid">
            <section className="vc-footer-column" aria-labelledby="footer-help-title">
              <p className="vc-footer-kicker">ESTAMOS PARA AYUDARTE</p>
              <h2 id="footer-help-title">Ayuda</h2>
              <ul>
                {helpLinks.map((item) => (
                  <li key={item}><a href="#contacto">{item}<span aria-hidden="true">↗</span></a></li>
                ))}
              </ul>
            </section>

            <section className="vc-footer-column" aria-labelledby="footer-legal-title">
              <p className="vc-footer-kicker">TRANSPARENCIA Y CONFIANZA</p>
              <h2 id="footer-legal-title">Información legal</h2>
              <ul>
                {legalLinks.map((item) => (
                  <li key={item}><a href="#contacto">{item}<span aria-hidden="true">↗</span></a></li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>

      <div className="vc-footer-main">
        <div className="vc-footer-main-content">
          <div className="vc-footer-brand-block">
            <a className="vc-footer-brand" href="#inicio" aria-label="Virtual Cars, ir al inicio">
              <span className="vc-footer-brand-symbol">VC</span>
              <span className="vc-footer-brand-copy">
                <strong>VIRTUAL CARS</strong>
                <small>BY TITO BECERRA</small>
              </span>
            </a>
            <p className="vc-footer-tagline">Una nueva forma de encontrar<br />tu próximo vehículo.</p>
            <span className="vc-footer-brand-note">CERCA TUYO, DESDE JUJUY.</span>
          </div>

          <nav className="vc-footer-column" aria-label="Navegación del pie de página">
            <p className="vc-footer-kicker">EXPLORÁ</p>
            <h2>Navegación</h2>
            <ul>
              {navigation.map((item) => (
                <li key={item.label}><a href={item.href}>{item.label}<span aria-hidden="true">↗</span></a></li>
              ))}
            </ul>
          </nav>

          <section className="vc-footer-column" aria-labelledby="footer-contact-title">
            <p className="vc-footer-kicker">HABLEMOS</p>
            <h2 id="footer-contact-title">Contacto</h2>
            <ul>
              <li><a href="#contacto">WhatsApp<span aria-hidden="true">↗</span></a></li>
              <li><a href="#contacto">Correo electrónico<span aria-hidden="true">↗</span></a></li>
              <li><a href="#contacto">San Salvador de Jujuy, Argentina<span aria-hidden="true">↗</span></a></li>
              <li><a href="#contacto">Horarios de atención<span aria-hidden="true">↗</span></a></li>
              <li><a href="#contacto">Cómo llegar<span aria-hidden="true">↗</span></a></li>
            </ul>
          </section>

          <section className="vc-footer-column vc-footer-social" aria-labelledby="footer-social-title">
            <p className="vc-footer-kicker">SEGUINOS</p>
            <h2 id="footer-social-title">Redes sociales</h2>
            <ul>
              {socialNetworks.map((network) => (
                <li key={network.name}>
                  <a href="#contacto" aria-label={network.name}>
                    <SocialIcon mark={network.mark} />
                    {network.name}
                    <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="vc-footer-utility">
          <div className="vc-footer-language" aria-label="Seleccionar idioma">
            <span>IDIOMA</span>
            {["ES", "EN", "PT"].map((item) => (
              <button
                className={language === item ? "is-current" : ""}
                key={item}
                onClick={() => setLanguage(item)}
                type="button"
                aria-pressed={language === item}
              >
                {item}
              </button>
            ))}
          </div>

          <button
            className="vc-footer-theme"
            type="button"
            onClick={() => setDarkMode((current) => !current)}
            aria-label={darkMode ? "Vista oscura seleccionada" : "Vista clara seleccionada"}
            aria-pressed={darkMode}
          >
            <span aria-hidden="true">{darkMode ? "◐" : "☼"}</span>
            <span>{darkMode ? "Modo oscuro" : "Modo claro"}</span>
          </button>

          <p className="vc-footer-company">VIRTUAL CARS · BY TITO BECERRA</p>
        </div>

        <div className="vc-footer-bottom">
          <span>© {new Date().getFullYear()} VIRTUAL CARS. TODOS LOS DERECHOS RESERVADOS.</span>
          <span>DISEÑO Y DESARROLLO: <strong>CROWNED RAVEN</strong></span>
          <span>HECHO EN JUJUY, ARGENTINA.</span>
        </div>
      </div>

    </footer>
  );
}
