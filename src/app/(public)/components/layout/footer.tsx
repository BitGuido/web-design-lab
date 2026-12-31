"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/app/(public)/components/theme/theme-provider";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Vehículos", href: "#vehiculos" },
  { label: "Versus", href: "/versus" },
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
  "Avisos importantes", "Centro de ayuda", "Preguntas frecuentes",
  "Cómo comprar un vehículo", "Cómo consultar por un vehículo",
  "Información sobre reservas", "Financiación", "Permutas",
  "Proceso de transferencia", "Documentación necesaria", "Garantías",
  "Disponibilidad de vehículos",
];

const legalLinks = [
  "Política de privacidad", "Términos y condiciones", "Política de cookies",
  "Aviso legal", "Tratamiento de datos personales",
  "Condiciones de publicación y actualización",
  "Precios, disponibilidad y características",
];

function FooterArrow({ open }: { open: boolean }) {
  return (
    <svg aria-hidden="true" className={`h-[15px] w-[15px] fill-none stroke-current stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] transition-transform duration-300 ${open ? "rotate-180" : ""}`} viewBox="0 0 20 20">
      <path d="m4.5 12 5.5-5.5 5.5 5.5" />
    </svg>
  );
}

function SocialIcon({ mark }: { mark: string }) {
  return <span className="inline-grid h-5 w-5 shrink-0 place-items-center rounded-full border border-white/20 text-[11px] font-bold text-white/80" aria-hidden="true">{mark}</span>;
}

function FooterColumn({ kicker, title, id, children }: { kicker: string; title: string; id?: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <p className="m-0 text-[8px] font-bold tracking-[.17em] text-[#aaa99f]">{kicker}</p>
      <h2 id={id} className="mb-[15px] mt-[13px] text-[14px] font-medium tracking-[-.02em] text-[#fffefa] sm:mb-[19px] sm:text-[15px]">{title}</h2>
      <ul className="m-0 flex list-none flex-col gap-[11px] p-0 sm:gap-3">{children}</ul>
    </section>
  );
}

function FooterLink({ href = "#contacto", children }: { href?: string; children: React.ReactNode }) {
  return (
    <a className="inline-flex items-center gap-[9px] text-[10px] leading-[1.6] text-white/60 transition-colors hover:text-[#f5c400]" href={href}>
      {children}<span className="text-xs text-[#f5c400]/75" aria-hidden="true">↗</span>
    </a>
  );
}

export default function Footer() {
  const [helpOpen, setHelpOpen] = useState(false);
  const extraContentRef = useRef<HTMLDivElement>(null);
  const { theme, toggleTheme } = useTheme();
  const darkMode = theme === "dark";

  useEffect(() => {
    if (!helpOpen) return;
    const panel = extraContentRef.current;
    if (!panel) return;
    const frame = window.requestAnimationFrame(() => {
      const content = panel.querySelector<HTMLElement>(".vc-footer-extra-grid");
      window.scrollBy({ top: content?.scrollHeight ?? panel.scrollHeight, behavior: "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [helpOpen]);

  const [language, setLanguage] = useState("ES");

  return (
    <footer className="relative z-[1] flex w-full flex-col bg-[#151613] text-[#fffefa]">
      <button
        className="relative z-[2] -mb-px inline-flex min-h-10 min-w-[170px] self-center items-center justify-center gap-[17px] rounded-t-[10px] border-0 bg-[#242520] px-6 text-[9px] font-bold tracking-[.04em] text-[#fffefa] transition-colors hover:text-[#f5c400] sm:min-h-[43px] sm:min-w-[190px] sm:text-[10px]"
        type="button"
        onClick={() => setHelpOpen((current) => !current)}
        aria-expanded={helpOpen}
        aria-controls="vc-footer-extra-content"
      >
        <span>{helpOpen ? "Menos información" : "Más información"}</span>
        <FooterArrow open={helpOpen} />
      </button>

      <div ref={extraContentRef} className={`grid w-full overflow-hidden bg-[#242520] transition-[grid-template-rows,opacity] duration-[550ms] ease-[cubic-bezier(.22,.75,.25,1)] ${helpOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`} id="vc-footer-extra-content" aria-hidden={!helpOpen} inert={!helpOpen}>
        <div className="min-h-0 overflow-hidden">
          <div className={`mx-auto grid max-w-[1500px] grid-cols-1 gap-[35px] px-6 transition-[padding] duration-[550ms] sm:grid-cols-2 sm:gap-10 sm:px-[max(5.5vw,28px)] lg:gap-[clamp(40px,9vw,140px)] ${helpOpen ? "pb-[37px] pt-[34px] sm:pb-[46px] sm:pt-[43px]" : "py-0"} vc-footer-extra-grid`}>
            <FooterColumn kicker="ESTAMOS PARA AYUDARTE" title="Ayuda" id="footer-help-title">
              {helpLinks.map((item) => {
                const destinations: Record<string, string> = {
                  "Avisos importantes": "/help#preguntas",
                  "Centro de ayuda": "/help",
                  "Preguntas frecuentes": "/help#preguntas",
                  "Cómo comprar un vehículo": "/help#comprar",
                  "Cómo consultar por un vehículo": "/help#consultar",
                  "Información sobre reservas": "/help#reservas",
                  "Financiación": "/help#financiacion",
                  "Permutas": "/help#permuta",
                  "Proceso de transferencia": "/help#transferencia",
                  "Documentación necesaria": "/help#documentacion",
                  "Garantías": "/help#garantias",
                  "Disponibilidad de vehículos": "/help#disponibilidad",
                };

                return (
                  <li key={item}>
                    <FooterLink href={destinations[item] ?? "/help"}>
                      {item}
                    </FooterLink>
                  </li>
                );
              })}
            </FooterColumn>
            <FooterColumn kicker="TRANSPARENCIA Y CONFIANZA" title="Información legal" id="footer-legal-title">
              {legalLinks.map((item) => <li key={item}><FooterLink>{item}</FooterLink></li>)}
            </FooterColumn>
          </div>
        </div>
      </div>

      <div className="w-full bg-[#151613] px-6 pb-5 pt-[43px] sm:px-[max(5.5vw,28px)] sm:pb-[22px] sm:pt-[54px]">
        <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-x-[22px] gap-y-[38px] sm:grid-cols-2 sm:gap-x-[55px] sm:gap-y-[42px] lg:grid-cols-[1.25fr_.8fr_1fr_.8fr] lg:gap-[clamp(28px,4vw,64px)]">
          <div className="col-span-2 lg:col-span-1">
            <a className="inline-flex items-center gap-3" href="#inicio" aria-label="Virtual Cars, ir al inicio">
              <span className="grid h-[43px] w-[43px] place-items-center rounded-full border border-white/65 font-serif text-sm tracking-[-.08em]">VC</span>
              <span className="flex flex-col gap-1">
                <strong className="text-[11px] tracking-[.16em]">VIRTUAL CARS</strong>
                <small className="text-[8px] tracking-[.19em] text-white/50">BY TITO BECERRA</small>
              </span>
            </a>
            <p className="mb-[17px] mt-[17px] text-[13px] leading-[1.8] text-white/65 sm:mb-6 sm:mt-[22px]">Una nueva forma de encontrar<br />tu próximo vehículo.</p>
            <span className="text-[8px] font-bold tracking-[.17em] text-[#f5c400]">CERCA TUYO, DESDE JUJUY.</span>
          </div>

          <FooterColumn kicker="EXPLORÁ" title="Navegación">
            {navigation.map((item) => <li key={item.label}><FooterLink href={item.href}>{item.label}</FooterLink></li>)}
          </FooterColumn>

          <FooterColumn kicker="HABLEMOS" title="Contacto" id="footer-contact-title">
            <li><FooterLink>WhatsApp</FooterLink></li>
            <li><FooterLink>Correo electrónico</FooterLink></li>
            <li><FooterLink>San Salvador de Jujuy, Argentina</FooterLink></li>
            <li><FooterLink>Horarios de atención</FooterLink></li>
            <li><FooterLink>Cómo llegar</FooterLink></li>
          </FooterColumn>

          <FooterColumn kicker="SEGUINOS" title="Redes sociales" id="footer-social-title">
            {socialNetworks.map((network) => (
              <li key={network.name}>
                <a className="inline-flex items-center gap-2.5 text-[10px] text-white/60 transition-colors hover:text-[#f5c400]" href="#contacto" aria-label={network.name}>
                  <SocialIcon mark={network.mark} />{network.name}<span className="text-xs text-[#f5c400]/75" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </FooterColumn>
        </div>

        <div className="mx-auto mt-9 flex max-w-[1500px] flex-wrap items-center gap-[17px] border-t border-white/10 py-[17px] sm:mt-12 sm:gap-[25px] sm:py-[19px]">
          <div className="flex items-center gap-3">
            <span className="mr-[3px] text-[8px] tracking-[.13em] text-white/40">IDIOMA</span>
            {["ES", "EN", "PT"].map((item) => (
              <button className={`text-[9px] transition-colors hover:text-[#fffefa] ${language === item ? "font-bold text-[#fffefa]" : "text-white/50"}`} key={item} onClick={() => setLanguage(item)} type="button" aria-pressed={language === item}>{item}</button>
            ))}
          </div>

          <button className="inline-flex items-center gap-2 text-[9px] text-white/50 transition-colors hover:text-[#fffefa]" type="button" onClick={toggleTheme} aria-label={darkMode ? "Vista oscura seleccionada" : "Vista clara seleccionada"} aria-pressed={darkMode}>
            <span className="text-base text-[#f5c400]" aria-hidden="true">{darkMode ? "◐" : "☼"}</span>
            <span>{darkMode ? "Modo oscuro" : "Modo claro"}</span>
          </button>
          <p className="m-0 w-full text-[8px] tracking-[.12em] text-white/35 sm:ml-auto sm:w-auto">VIRTUAL CARS · BY TITO BECERRA</p>
        </div>

        <div className="mx-auto flex max-w-[1500px] flex-col gap-2 border-t border-white/10 pt-[17px] text-[7px] leading-[1.7] tracking-[.1em] text-white/35 sm:flex-row sm:justify-between sm:gap-[18px] sm:text-[8px]">
          <span>© {new Date().getFullYear()} VIRTUAL CARS. TODOS LOS DERECHOS RESERVADOS.</span>
          <span>DISEÑO Y DESARROLLO: <strong className="font-bold text-white/65">CROWNED RAVEN</strong></span>
          <span>HECHO EN JUJUY, ARGENTINA.</span>
        </div>
      </div>
    </footer>
  );
}
