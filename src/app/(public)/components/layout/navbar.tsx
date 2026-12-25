"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Vehículos", href: "#vehiculos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [secondaryVisible, setSecondaryVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const handleScroll = () => {
      const current = window.scrollY;
      const delta = current - lastScrollY.current;
      if (current <= 12) {
        setSecondaryVisible(true);
        setMenuOpen(false);
      } else if (delta > 3 && current > 90) {
        setSecondaryVisible(false);
        setMenuOpen(false);
      } else if (delta < -3) {
        setSecondaryVisible(true);
      }
      lastScrollY.current = current;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="vc-navbar">
      <div className="vc-navbar-primary">
        <a className="vc-brand" href="#inicio" aria-label="Virtual Cars, inicio">
          <span className="vc-brand-symbol">VC</span>
          <span className="vc-brand-copy"><strong>VIRTUAL CARS</strong><small>BY TITO BECERRA</small></span>
        </a>
        <form className="vc-search vc-search-desktop" role="search" onSubmit={(event) => event.preventDefault()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          <input aria-label="Buscar vehículos" placeholder="Buscar por marca, modelo o palabra clave..." />
          <button type="submit">Buscar</button>
        </form>
        <a className="vc-contact-button" href="#contacto">Contactar <span aria-hidden="true">↗</span></a>
        <button className="vc-menu-toggle" type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span /><span />
        </button>
      </div>

      <div className={`vc-navbar-secondary ${secondaryVisible ? "is-visible" : "is-hidden"}`}>
        <nav className="vc-navigation" aria-label="Navegación principal">
          {links.map((link, index) => <a className={index === 0 ? "is-active" : ""} href={link.href} key={link.label}>{link.label}</a>)}
        </nav>
        <div className="vc-navbar-tools">
          <div className="vc-language-switch" aria-label="Idioma">
            <button type="button" className="is-current">ES</button><span>/</span><button type="button">EN</button><span>/</span><button type="button">PT</button>
          </div>
          <span className="vc-tools-divider" />
          <button className="vc-theme-toggle" type="button" aria-label="Cambiar tema claro u oscuro">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.5" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
          </button>
        </div>
        <form className="vc-search vc-search-mobile" role="search" onSubmit={(event) => event.preventDefault()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
          <input aria-label="Buscar vehículos" placeholder="Buscar vehículos..." />
          <button type="submit" aria-label="Buscar">↗</button>
        </form>
      </div>

      {menuOpen && <nav className="vc-mobile-menu" aria-label="Menú móvil">
        {links.map((link) => <a href={link.href} key={link.label} onClick={() => setMenuOpen(false)}>{link.label}<span>↗</span></a>)}
        <a href="#contacto" onClick={() => setMenuOpen(false)}>Contactar<span>↗</span></a>
      </nav>}
    </header>
  );
}
