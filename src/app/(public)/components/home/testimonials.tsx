"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    id: "01",
    name: "Mariana Gutiérrez",
    vehicle: "Toyota Corolla XEI · 2022",
    location: "San Salvador de Jujuy",
    quote:
      "Me acompañaron desde la primera consulta. Encontré justo lo que estaba buscando y todo fue mucho más simple de lo que imaginaba.",
    image:
      "https://images.unsplash.com/photo-1506629905607-d9a6d7e4f2a5?auto=format&fit=crop&w=1400&q=88",
    alt: "Clienta junto a su vehículo después de la compra",
  },
  {
    id: "02",
    name: "Lucas Fernández",
    vehicle: "Volkswagen Golf · 2021",
    location: "Palpalá, Jujuy",
    quote:
      "La atención fue excelente. Me explicaron cada detalle, pude resolver mis dudas y me llevé el auto que quería.",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=88",
    alt: "Cliente sonriente durante la entrega de su vehículo",
  },
  {
    id: "03",
    name: "Camila Rojas",
    vehicle: "Jeep Renegade · 2020",
    location: "San Salvador de Jujuy",
    quote:
      "Desde el primer mensaje sentí confianza. Me ayudaron a encontrar una opción que encajaba con lo que necesitaba.",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=88",
    alt: "Clienta sonriente junto a su nuevo vehículo",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const active = testimonials[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, [isPaused, activeIndex]);

  const selectTestimonial = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
  };

  return (
    <section className="vc-testimonials" aria-labelledby="vc-testimonials-title">
      <div className="vc-testimonials__inner">
        <div className="vc-testimonials__copy">
          <p className="eyebrow dark-eyebrow"><span /> HISTORIAS QUE NOS MUEVEN</p>
          <h2 id="vc-testimonials-title">
            La mejor parte<br />es <em>llegar.</em>
          </h2>
          <p className="vc-testimonials__description">
            Detrás de cada vehículo hay una historia nueva. Nos encanta ser
            parte de ese momento y ayudarte a encontrar el próximo capítulo.
          </p>
          <div className="vc-testimonials__invitation">
            <span>¿Querés ser el siguiente?</span>
            <p>Tu próxima historia puede empezar hoy.</p>
          </div>
          <div className="vc-testimonials__actions">
            <a className="button button-primary" href="#vehiculos">
              Ver vehículos <span aria-hidden="true">↗</span>
            </a>
            <a className="button vc-testimonials__secondary" href="#contacto">
              Vender mi vehículo <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="vc-testimonials__demo-note">
            Testimonios e imágenes de ejemplo para esta propuesta visual.
          </p>
        </div>

        <div
          className="vc-testimonials__visual"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsPaused(false);
            }
          }}
        >
          <div className="vc-testimonials__photo-frame" aria-live="polite">
            {testimonials.map((testimonial, index) => (
              <img
                className={`vc-testimonials__photo ${index === activeIndex ? "is-active" : ""}`}
                key={testimonial.id}
                src={testimonial.image}
                alt={testimonial.alt}
                loading="lazy"
                aria-hidden={index !== activeIndex}
              />
            ))}
            <div className="vc-testimonials__photo-label">
              <span>VIRTUAL CARS</span>
              <span>{active.id} / 0{testimonials.length}</span>
            </div>
          </div>

          <article className="vc-testimonials__review" key={active.id}>
            <div className="vc-testimonials__quote-mark" aria-hidden="true">“</div>
            <div className="vc-testimonials__stars" aria-label="5 de 5 estrellas">★★★★★</div>
            <blockquote>{active.quote}</blockquote>
            <div className="vc-testimonials__review-footer">
              <div>
                <strong>{active.name}</strong>
                <span>{active.vehicle}</span>
                <small>{active.location}</small>
              </div>
              <span className="vc-testimonials__verified" aria-label="Reseña de demostración">VC</span>
            </div>
          </article>

          <div className="vc-testimonials__controls" aria-label="Elegir testimonio">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                type="button"
                className={index === activeIndex ? "is-active" : ""}
                onClick={() => selectTestimonial(index)}
                aria-label={`Ver testimonio de ${testimonial.name}`}
                aria-pressed={index === activeIndex}
              />
            ))}
            <button
              className="vc-testimonials__play"
              type="button"
              onClick={() => setIsPaused((paused) => !paused)}
              aria-label={isPaused ? "Reanudar carrusel automático" : "Pausar carrusel automático"}
              title={isPaused ? "Reanudar" : "Pausar"}
            >
              {isPaused ? "▶" : "Ⅱ"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
