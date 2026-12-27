"use client";

import { useEffect, useState } from "react";

const stories = [
  {
    id: "01",
    category: "OPCIONES PARA LLEGAR",
    title: "Tu próximo vehículo, más cerca de lo que pensás.",
    highlight: "Financiación a tu medida",
    description: "Te ayudamos a explorar alternativas de financiación para que puedas encontrar una forma cómoda de llegar al vehículo que querés.",
    action: "Conocé las opciones",
    href: "#contacto",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=88",
    alt: "Persona revisando opciones y documentación financiera",
  },
  {
    id: "02",
    category: "HACEMOS LUGAR A LO NUEVO",
    title: "Tu usado también puede ser parte del cambio.",
    highlight: "Recibimos tu vehículo",
    description: "Si estás pensando en cambiar el auto, podemos conversar sobre tu vehículo actual y evaluar una posible permuta.",
    action: "Quiero ofrecer mi usado",
    href: "#contacto",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1400&q=88",
    alt: "Automóvil listo para una nueva etapa",
  },
  {
    id: "03",
    category: "TE ACOMPAÑAMOS",
    title: "Elegir bien también es parte del viaje.",
    highlight: "Asesoramiento personalizado",
    description: "Contanos qué necesitás y qué estás buscando. Te acompañamos para que puedas comparar opciones y tomar una decisión con tranquilidad.",
    action: "Hablemos de lo que buscás",
    href: "#contacto",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=88",
    alt: "Asesoramiento y conversación personalizada",
  },
];

export default function WhatWeDo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = stories[activeIndex];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setActiveIndex((current) => (current + 1) % stories.length), 7000);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex]);

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + stories.length) % stories.length);
    setPaused(true);
  };

  return (
    <section className="bg-[#fffefa] px-[23px] py-[72px] sm:px-10 sm:py-[85px] lg:px-[max(8vw,32px)] lg:py-[clamp(85px,9vw,125px)]" aria-labelledby="vc-what-we-do-title">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="mb-[27px] sm:mb-[42px]">
          <p className="m-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.18em] text-[#77796f]"><span className="h-0.5 w-[19px] bg-[#f5c400]" /> MUCHO MÁS QUE UN CATÁLOGO</p>
          <h2 id="vc-what-we-do-title" className="mt-[19px] text-[43px] font-medium leading-[1.02] tracking-[-.07em] sm:text-[clamp(39px,4.8vw,62px)]">
            Estamos para ayudarte<br />a dar <em className="font-serif font-normal text-[#8b8d80]">el próximo paso.</em>
          </h2>
        </div>

        <div
          className="relative grid grid-cols-1 sm:min-h-[390px] lg:min-h-[440px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false); }}
        >
          <button className="absolute left-[-13px] top-[calc((100vw-46px)/2.24)] z-20 grid h-[37px] w-[37px] -translate-y-1/2 place-items-center rounded-full border border-[#151613]/15 bg-[#fffefa] text-[19px] text-[#151613] shadow-[0_5px_18px_rgba(0,0,0,.08)] transition hover:scale-105 hover:bg-[#f5c400] sm:left-[-21px] sm:top-1/2 sm:h-[42px] sm:w-[42px]" type="button" onClick={() => move(-1)} aria-label="Ver información anterior">←</button>

          <div className="relative aspect-[1.12] overflow-hidden bg-[#e4e3dd] sm:aspect-auto sm:min-h-[390px] lg:min-h-[440px]">
            {stories.map((story, index) => (
              <img
                key={story.id}
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 motion-reduce:transition-none ${index === activeIndex ? "scale-100 opacity-100" : "scale-[1.025] opacity-0"}`}
                src={story.image}
                alt={story.alt}
                aria-hidden={index !== activeIndex}
                loading="lazy"
              />
            ))}
            <span className="absolute bottom-[22px] right-[23px] text-[9px] font-bold tracking-[.15em] text-white [text-shadow:0_1px_8px_rgba(0,0,0,.55)]">{active.id} / 0{stories.length}</span>
          </div>

          <article key={active.id} className="flex min-h-[355px] animate-[vc-content-in_.4s_ease_both] flex-col items-start justify-center bg-[#f2f1ed] px-[25px] py-[30px] sm:px-[35px] sm:py-[35px] lg:p-[clamp(35px,5vw,75px)]">
            <p className="mb-[19px] text-[9px] font-bold tracking-[.16em] text-[#85877e] lg:mb-[25px]">{active.category}</p>
            <h3 className="m-0 max-w-[500px] text-[34px] font-medium leading-[1.08] tracking-[-.065em] sm:text-[clamp(27px,3.8vw,36px)] lg:text-[clamp(30px,3.3vw,45px)]">{active.title}</h3>
            <p className="mt-[17px] font-serif text-[19px] italic text-[#9a8310] sm:mt-[22px] sm:text-[21px]">{active.highlight}</p>
            <p className="mb-[22px] mt-3 max-w-[440px] text-[11px] leading-[1.9] text-[#73756c] sm:mb-[27px] sm:text-xs">{active.description}</p>
            <a className="inline-flex min-h-[47px] items-center justify-between gap-[25px] bg-[#f5c400] px-5 text-[10px] font-bold text-[#151613] transition hover:-translate-y-0.5 hover:bg-[#ffda36] motion-reduce:transition-none" href={active.href}>
              {active.action} <span className="text-base" aria-hidden="true">↗</span>
            </a>
            <div className="mt-7 flex items-center gap-2 sm:mt-[42px]" aria-label={`Contenido ${active.id} de 0${stories.length}`}>
              {stories.map((story, index) => (
                <button
                  key={story.id}
                  className={`h-[7px] rounded-full transition-all duration-300 ${index === activeIndex ? "w-[25px] bg-[#151613]" : "w-[7px] bg-[#b8b8af]"}`}
                  type="button"
                  onClick={() => { setActiveIndex(index); setPaused(true); }}
                  aria-label={`Ver contenido ${index + 1}: ${story.highlight}`}
                  aria-pressed={index === activeIndex}
                />
              ))}
              <button className="ml-2 grid h-7 w-7 place-items-center rounded-full border border-[#151613]/15 bg-transparent text-[9px] text-[#151613] transition hover:bg-[#151613]/5" type="button" onClick={() => setPaused((value) => !value)} aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}>{paused ? "▶" : "Ⅱ"}</button>
            </div>
          </article>

          <button className="absolute right-[-13px] top-[calc((100vw-46px)/2.24)] z-20 grid h-[37px] w-[37px] -translate-y-1/2 place-items-center rounded-full border border-[#151613]/15 bg-[#fffefa] text-[19px] text-[#151613] shadow-[0_5px_18px_rgba(0,0,0,.08)] transition hover:scale-105 hover:bg-[#f5c400] sm:right-[-21px] sm:top-1/2 sm:h-[42px] sm:w-[42px]" type="button" onClick={() => move(1)} aria-label="Ver información siguiente">→</button>
        </div>
      </div>
    </section>
  );
}
