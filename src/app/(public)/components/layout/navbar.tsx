"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/app/(public)/components/theme/theme-provider";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Vehículos", href: "/vehicles" },
  { label: "Versus", href: "/versus" },
  { label: "Nosotros", href: "/about" },
  { label: "Contacto", href: "/contact" },
];

function SearchForm({ mobile = false }: { mobile?: boolean }) {
  return (
    <form
      className={`flex h-[40px] min-w-0 items-center gap-[11px] rounded-[5px] border border-[#151613]/15 bg-[#fffefa] py-1 pl-[13px] pr-[5px] ${mobile ? "w-full h-[42px]" : "mx-auto w-[min(43vw,560px)]"}`}
      role="search"
      onSubmit={(event) => event.preventDefault()}
    >
      <svg className="h-[17px] w-[17px] shrink-0 fill-none stroke-[#77796f] stroke-[1.7] [stroke-linecap:round]" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" />
      </svg>
      <input className="w-full min-w-0 border-0 bg-transparent text-[11px] text-[#151613] outline-none placeholder:text-[#92948a]" aria-label="Buscar vehículos" placeholder={mobile ? "Buscar vehículos..." : "Buscar por marca, modelo o palabra clave..."} />
      <button className={`self-stretch rounded-[3px] bg-[#151613] px-[15px] text-[10px] font-bold text-[#fffefa] ${mobile ? "min-w-[39px] px-0 text-base" : ""}`} type="submit" aria-label={mobile ? "Buscar" : undefined}>
        {mobile ? "↗" : "Buscar"}
      </button>
    </form>
  );
}

export default function Navbar() {
  const [secondaryVisible, setSecondaryVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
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
    <header className="fixed z-[1000] inset-x-0 top-0 z-50 w-full text-[#151613]">
      <div className="relative z-[2] flex h-[70px] w-full items-center justify-between gap-4 border-b border-[#151613]/[.08] bg-[#f2f1ed] px-5 min-[701px]:gap-7 min-[701px]:px-[max(5.5vw,28px)]">
        <a className="inline-flex shrink-0 items-center gap-2.5" href="#inicio" aria-label="Virtual Cars, inicio">
          <span className="grid h-[35px] w-[35px] place-items-center rounded-full border border-[#151613] font-serif text-[13px] tracking-[-.08em] min-[701px]:h-[38px] min-[701px]:w-[38px]">VC</span>
          <span className="flex flex-col gap-[3px]">
            <strong className="text-[11px] tracking-[.15em]">VIRTUAL CARS</strong>
            <small className="text-[8px] tracking-[.17em] text-[#85877e]">BY TITO BECERRA</small>
          </span>
        </a>

        <div className="hidden min-w-0 flex-1 min-[701px]:block"><SearchForm /></div>
        <a className="hidden h-10 shrink-0 items-center justify-center gap-[22px] rounded bg-[#f5c400] px-[17px] text-[11px] font-bold transition-colors hover:bg-[#ffda36] min-[701px]:inline-flex" href="#contacto">
          Contactar <span aria-hidden="true">↗</span>
        </a>

        <button className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[5px] rounded border border-[#151613]/20 bg-transparent min-[701px]:hidden" type="button" aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span className="h-px w-[17px] bg-[#151613]" /><span className="h-px w-[17px] bg-[#151613]" /><span className="h-px w-[17px] bg-[#151613]" />
        </button>
      </div>

      <div className={`absolute left-0 top-[70px] z-[1] flex h-[70px] w-full items-center justify-between border-b border-[#151613]/10 bg-[#e8e7e1] px-5 transition-[transform,opacity,visibility] duration-300 ease-out min-[701px]:px-[max(5.5vw,28px)] ${secondaryVisible ? "visible translate-y-0 opacity-100" : "invisible -translate-y-full opacity-0 pointer-events-none"}`}>
        <nav className="hidden items-center gap-[clamp(22px,3vw,43px)] min-[701px]:flex" aria-label="Navegación principal">
          {links.map((link, index) => (
            <a className={`relative text-[11px] transition-colors hover:text-[#151613] ${index === 0 ? "text-[#151613] after:absolute after:inset-x-0 after:-bottom-[10px] after:h-0.5 after:bg-[#f5c400] after:content-['']" : "text-[#696b63]"}`} href={link.href} key={link.label}>{link.label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-[19px] min-[701px]:flex">
          <div className="flex items-center gap-2 text-[10px] text-[#a0a197]" aria-label="Idioma">
            <button className="py-[5px] font-bold text-[#151613]" type="button">ES</button><span>/</span><button className="py-[5px] text-[#77796f]" type="button">EN</button><span>/</span><button className="py-[5px] text-[#77796f]" type="button">PT</button>
          </div>
          <span className="h-[22px] w-px bg-[#151613]/[.17]" />
          <button
            className="grid h-[34px] w-[34px] place-items-center rounded-full border border-[#151613]/[.17] bg-transparent text-[#151613] transition hover:bg-[#151613]/[.05]"
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Activar modo oscuro"
                : "Activar modo claro"
            }
            aria-pressed={theme === "dark"}
          >
            {theme === "light" ? (
              <svg
                className="h-4 w-4 fill-none stroke-current stroke-[1.5] [stroke-linecap:round]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3.5" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              <svg
                className="h-4 w-4 fill-none stroke-current stroke-[1.5] [stroke-linecap:round]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
              </svg>
            )}
          </button>
        </div>
        <div className="w-full min-[701px]:hidden"><SearchForm mobile /></div>
      </div>

      {menuOpen && (
        <nav className="absolute left-0 right-0 top-[140px] flex flex-col border-t border-[#151613]/10 bg-[#f2f1ed] px-5 pb-[14px] pt-2 shadow-[0_14px_24px_rgba(0,0,0,.12)] min-[701px]:hidden" aria-label="Menú móvil">
          {links.map((link) => (
            <a className="flex items-center justify-between border-b border-[#151613]/[.09] px-0.5 py-[14px] text-[13px] last:border-0" href={link.href} key={link.label} onClick={() => setMenuOpen(false)}>
              {link.label}<span>↗</span>
            </a>
          ))}
          <a className="flex items-center justify-between px-0.5 py-[14px] text-[13px]" href="#contacto" onClick={() => setMenuOpen(false)}>Contactar<span>↗</span></a>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-between border-t border-[#151613]/10 px-0.5 py-[14px] text-[13px]"
            aria-pressed={theme === "dark"}
          >
            {theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
            <span aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
          </button>
        </nav>
      )}
    </header>
  );
}
