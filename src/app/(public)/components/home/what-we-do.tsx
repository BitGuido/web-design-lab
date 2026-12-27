"use client";

import { useEffect, useState } from "react";

const stories = [
  {
    id: "01",
    category: "OPCIONES PARA LLEGAR",
    title: "Tu próximo vehículo, más cerca de lo que pensás.",
    highlight: "Financiación a tu medida",
    description:
      "Te ayudamos a explorar alternativas de financiación para que puedas encontrar una forma cómoda de llegar al vehículo que querés.",
    action: "Conocé las opciones",
    href: "#contacto",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=88",
    alt: "Persona revisando opciones y documentación financiera",
  },
  {
    id: "02",
    category: "HACEMOS LUGAR A LO NUEVO",
    title: "Tu usado también puede ser parte del cambio.",
    highlight: "Recibimos tu vehículo",
    description:
      "Si estás pensando en cambiar el auto, podemos conversar sobre tu vehículo actual y evaluar una posible permuta.",
    action: "Quiero ofrecer mi usado",
    href: "#contacto",
    image:
      "https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=1400&q=88",
    alt: "Automóvil listo para una nueva etapa",
  },
  {
    id: "03",
    category: "TE ACOMPAÑAMOS",
    title: "Elegir bien también es parte del viaje.",
    highlight: "Asesoramiento personalizado",
    description:
      "Contanos qué necesitás y qué estás buscando. Te acompañamos para que puedas comparar opciones y tomar una decisión con tranquilidad.",
    action: "Hablemos de lo que buscás",
    href: "#contacto",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=88",
    alt: "Asesoramiento y conversación personalizada",
  },
];

export default function WhatWeDo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = stories[activeIndex];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % stories.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [paused, activeIndex]);

  const move = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + stories.length) % stories.length);
    setPaused(true);
  };

  return (
    <section className="vc-what-we-do" aria-labelledby="vc-what-we-do-title">
      <div className="vc-what-we-do__inner">
        <div className="vc-what-we-do__heading">
          <p className="eyebrow dark-eyebrow"><span /> MUCHO MÁS QUE UN CATÁLOGO</p>
          <h2 id="vc-what-we-do-title">Estamos para ayudarte<br />a dar <em>el próximo paso.</em></h2>
        </div>

        <div
          className="vc-what-we-do__carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setPaused(false);
            }
          }}
        >
          <button
            className="vc-what-we-do__arrow vc-what-we-do__arrow--previous"
            type="button"
            onClick={() => move(-1)}
            aria-label="Ver información anterior"
          >←</button>

          <div className="vc-what-we-do__image">
            {stories.map((story, index) => (
              <img
                key={story.id}
                className={index === activeIndex ? "is-active" : ""}
                src={story.image}
                alt={story.alt}
                aria-hidden={index !== activeIndex}
                loading="lazy"
              />
            ))}
            <span className="vc-what-we-do__image-index">{active.id} / 0{stories.length}</span>
          </div>

          <article className="vc-what-we-do__content" key={active.id}>
            <p className="vc-what-we-do__category">{active.category}</p>
            <h3>{active.title}</h3>
            <p className="vc-what-we-do__highlight">{active.highlight}</p>
            <p className="vc-what-we-do__description">{active.description}</p>
            <a className="button button-primary" href={active.href}>
              {active.action} <span aria-hidden="true">↗</span>
            </a>
            <div className="vc-what-we-do__progress" aria-label={`Contenido ${active.id} de 0${stories.length}`}>
              {stories.map((story, index) => (
                <button
                  key={story.id}
                  type="button"
                  className={index === activeIndex ? "is-active" : ""}
                  onClick={() => { setActiveIndex(index); setPaused(true); }}
                  aria-label={`Ver contenido ${index + 1}: ${story.highlight}`}
                  aria-pressed={index === activeIndex}
                />
              ))}
              <button
                type="button"
                className="vc-what-we-do__pause"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? "Reanudar carrusel" : "Pausar carrusel"}
              >{paused ? "▶" : "Ⅱ"}</button>
            </div>
          </article>

          <button
            className="vc-what-we-do__arrow vc-what-we-do__arrow--next"
            type="button"
            onClick={() => move(1)}
            aria-label="Ver información siguiente"
          >→</button>
        </div>
      </div>
    </section>
  );
}
