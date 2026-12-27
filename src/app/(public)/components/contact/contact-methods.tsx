"use client";

import { useEffect, useRef, useState } from "react";

const methods = [
  {
    number: "01",
    category: "CONTACTO DIRECTO",
    title: "Hablemos por WhatsApp.",
    description:
      "Para consultas rápidas, dudas sobre vehículos o simplemente para conversar. Estamos para atenderte de manera cercana y personalizada.",
    visual: "whatsapp",
    visualLabel: "UNA CONVERSACIÓN PUEDE SER EL COMIENZO",
    side: "left",
  },
  {
    number: "02",
    category: "CONSULTAS",
    title: "Escribinos un correo.",
    description:
      "Si necesitás compartir información, realizar una consulta detallada o comunicarte por un medio más formal, también podés escribirnos.",
    visual: "email",
    visualLabel: "ESTAMOS ATENTOS A TU MENSAJE",
    side: "right",
  },
  {
    number: "03",
    category: "NUESTRA COMUNIDAD",
    title: "Seguinos en redes.",
    description:
      "Conocé más sobre Virtual Cars, descubrí novedades, mirá nuestros vehículos y acompañanos en cada nueva entrega.",
    visual: "social",
    visualLabel: "VIRTUAL CARS EN REDES",
    side: "left",
  },
  {
    number: "04",
    category: "ATENCIÓN PERSONALIZADA",
    title: "Detrás de cada consulta, hay una persona.",
    description:
      "No queremos que seas solamente un contacto más. Nos interesa conocer lo que necesitás y acompañarte durante todo el proceso.",
    visual: "personal",
    visualLabel: "CERCA TUYO EN CADA PASO",
    side: "right",
  },
];

function ContactVisual({
  type,
  label,
}: {
  type: string;
  label: string;
}) {
  return (
    <div className="relative flex aspect-[1.15] w-full items-center justify-center overflow-hidden bg-[#e8e7e1] sm:aspect-[1.3]">
      <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#151613]/10" />
      <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-[#151613]/10" />

      <div className="relative z-[1] flex h-[65%] w-[72%] max-w-[370px] flex-col justify-between bg-[#fffefa] p-5 shadow-[0_20px_55px_rgba(21,22,19,.08)] sm:p-7">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold tracking-[.16em]">
            VIRTUAL CARS
          </span>
          <span className="h-2 w-2 rounded-full bg-[#f5c400]" />
        </div>

        <div className="flex items-center justify-center">
          {type === "whatsapp" && (
            <div className="flex flex-col items-center gap-3">
              <span className="grid h-16 w-16 place-items-center bg-[#f5c400] text-3xl">
                ◉
              </span>
              <span className="text-[10px] font-bold tracking-[.12em]">
                HABLEMOS
              </span>
            </div>
          )}

          {type === "email" && (
            <div className="flex w-full flex-col gap-3">
              <div className="h-2 w-[65%] bg-[#e8e7e1]" />
              <div className="h-2 w-full bg-[#e8e7e1]" />
              <div className="h-2 w-[85%] bg-[#e8e7e1]" />
              <div className="mt-2 flex justify-end">
                <span className="grid h-10 w-10 place-items-center bg-[#f5c400] text-xl">
                  ↗
                </span>
              </div>
            </div>
          )}

          {type === "social" && (
            <div className="grid grid-cols-2 gap-2">
              <div className="grid h-16 w-16 place-items-center bg-[#151613] text-2xl text-[#f5c400]">
                ◎
              </div>
              <div className="grid h-16 w-16 place-items-center bg-[#f5c400] text-2xl">
                ◈
              </div>
              <div className="grid h-16 w-16 place-items-center bg-[#e8e7e1] text-2xl">
                ↗
              </div>
              <div className="grid h-16 w-16 place-items-center bg-[#151613] text-xl text-white">
                VC
              </div>
            </div>
          )}

          {type === "personal" && (
            <div className="flex flex-col items-center gap-3">
              <span className="font-serif text-[65px] leading-none text-[#85877e]">
                VC
              </span>
              <span className="h-0.5 w-12 bg-[#f5c400]" />
              <span className="text-[9px] font-bold tracking-[.16em]">
                BY TITO BECERRA
              </span>
            </div>
          )}
        </div>

        <span className="text-[8px] font-bold tracking-[.13em] text-[#85877e]">
          {label}
        </span>
      </div>

      <span className="absolute bottom-5 right-5 text-[9px] font-bold tracking-[.15em] text-[#85877e]">
        {type.toUpperCase()}
      </span>
    </div>
  );
}

export default function ContactMethods() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visibleItems, setVisibleItems] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleItems(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#fffefa] px-5 py-20 sm:px-8 sm:py-24 lg:px-[max(7vw,48px)] lg:py-[115px]"
      aria-label="Medios de contacto"
    >
      <div className="mx-auto flex w-full max-w-[1380px] flex-col gap-16 sm:gap-20 lg:gap-24">
        {methods.map((method, index) => {
          const reversed = method.side === "right";

          return (
            <article
              key={method.number}
              style={{
                transitionDelay: visibleItems
                  ? `${index * 180}ms`
                  : "0ms",
              }}
              className={`grid grid-cols-1 items-center gap-8 transition-[opacity,transform] duration-700 ease-out sm:gap-12 lg:grid-cols-2 lg:gap-[clamp(55px,8vw,115px)] motion-reduce:transition-none ${
                visibleItems
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className={reversed ? "lg:order-2" : "lg:order-1"}>
                <ContactVisual
                  type={method.visual}
                  label={method.visualLabel}
                />
              </div>

              <div
                className={`flex flex-col items-start ${
                  reversed ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <p className="mb-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.2em] text-[#85877e] sm:text-[10px]">
                  <span className="h-0.5 w-[21px] bg-[#f5c400]" />
                  {method.category}
                </p>

                <span className="mt-7 text-[11px] font-bold tracking-[.15em] text-[#b0afa6]">
                  {method.number} / 04
                </span>

                <h2 className="mb-0 mt-4 max-w-[520px] text-[clamp(37px,5vw,59px)] font-medium leading-[1.02] tracking-[-.075em]">
                  {method.title}
                </h2>

                <p className="mb-0 mt-6 max-w-[440px] text-[12px] leading-[2] text-[#73756c] sm:text-[13px]">
                  {method.description}
                </p>

                <span className="mt-8 h-px w-16 bg-[#f5c400]" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}