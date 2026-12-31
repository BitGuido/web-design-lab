"use client";

import { useEffect, useState } from "react";

const testimonials = [
  {
    id: "01",
    name: "Mariana Gutiérrez",
    vehicle: "Toyota Corolla XEI · 2022",
    location: "San Salvador de Jujuy",
    quote: "Me acompañaron desde la primera consulta. Encontré justo lo que estaba buscando y todo fue mucho más simple de lo que imaginaba.",
    image: "https://images.unsplash.com/photo-1506629905607-d9a6d7e4f2a5?auto=format&fit=crop&w=1400&q=88",
    alt: "Retrato ilustrativo de una clienta",
  },
  {
    id: "02",
    name: "Lucas Fernández",
    vehicle: "Volkswagen Golf · 2021",
    location: "Palpalá, Jujuy",
    quote: "La atención fue excelente. Me explicaron cada detalle, pude resolver mis dudas y me llevé el auto que quería.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1400&q=88",
    alt: "Retrato ilustrativo de un cliente",
  },
  {
    id: "03",
    name: "Camila Rojas",
    vehicle: "Jeep Renegade · 2020",
    location: "San Salvador de Jujuy",
    quote: "Desde el primer mensaje sentí confianza. Me ayudaron a encontrar una opción que encajaba con lo que necesitaba.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=88",
    alt: "Retrato ilustrativo de una clienta",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const active = testimonials[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const interval = window.setInterval(() => setActiveIndex((current) => (current + 1) % testimonials.length), 6500);
    return () => window.clearInterval(interval);
  }, [isPaused, activeIndex]);

  const selectTestimonial = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
  };

  return (
    <section className="overflow-hidden bg-[#e8e7e1] px-[23px] py-[76px] sm:px-10 sm:py-[clamp(88px,10vw,140px)] lg:px-[max(8vw,32px)]" aria-labelledby="vc-testimonials-title">
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-[45px] sm:gap-[42px] lg:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)] lg:gap-[clamp(65px,9vw,135px)]">
        <div className="max-w-[500px] py-0 sm:py-5">
          <p className="m-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.18em] text-[#77796f]"><span className="h-0.5 w-[19px] bg-[#f5c400]" /> HISTORIAS QUE NOS MUEVEN</p>
          <h2 id="vc-testimonials-title" className="mb-[18px] mt-[22px] text-[clamp(48px,12vw,65px)] font-medium leading-[.98] tracking-[-.075em] lg:mb-[22px] lg:mt-[27px] lg:text-[clamp(48px,5.6vw,76px)]">
            La mejor parte<br />es <em className="font-serif font-normal text-[#8b8d80]">llegar.</em>
          </h2>
          <p className="max-w-[430px] text-xs leading-[1.95] text-[#707269] sm:text-[13px]">
            Detrás de cada vehículo hay una historia nueva. Nos encanta ser
            parte de ese momento y ayudarte a encontrar el próximo capítulo.
          </p>
          <div className="mt-[27px] border-l-2 border-[#f5c400] pl-[17px] sm:mt-[35px]">
            <span className="text-[17px] font-bold tracking-[-.035em]">¿Querés ser el siguiente?</span>
            <p className="mt-[7px] text-[11px] text-[#77796f]">Tu próxima historia puede empezar hoy.</p>
          </div>
          <div className="mt-[22px] flex flex-wrap gap-[9px] sm:mt-[26px] sm:gap-2.5">
            <a className="inline-flex min-h-12 flex-1 items-center justify-center gap-3 bg-[#f5c400] px-[13px] text-[10px] font-bold text-[#151613] transition hover:-translate-y-0.5 hover:bg-[#ffda36] sm:flex-none sm:gap-[22px] sm:px-5" href="#vehiculos">
              Ver vehículos <span aria-hidden="true">↗</span>
            </a>
            <a className="inline-flex min-h-12 flex-1 items-center justify-center gap-3 border border-[#151613]/30 px-[13px] text-[10px] font-bold text-[#151613] transition hover:bg-[#151613] hover:text-[#fffefa] sm:flex-none sm:gap-[22px] sm:px-5" href="#contacto">
              Vender mi vehículo <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="mt-[17px] text-[9px] leading-[1.6] text-[#92938a] sm:mt-6">Testimonios e imágenes de ejemplo para esta propuesta visual.</p>
        </div>

        <div
          className="relative min-w-0 pb-[42px] pl-0 sm:pb-[45px] sm:pl-[25px] lg:pl-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false); }}
        >
          <div className="relative aspect-[.95] overflow-hidden bg-[#c9c8c0] sm:aspect-[1.12]">
            {testimonials.map((testimonial, index) => (
              <img
                className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[800ms] motion-reduce:transition-none ${index === activeIndex ? "scale-100 opacity-100" : "scale-[1.025] opacity-0"}`}
                key={testimonial.id}
                src={testimonial.image}
                alt={testimonial.alt}
                loading="lazy"
                aria-hidden={index !== activeIndex}
              />
            ))}
            <div
              className="absolute inset-x-0 bottom-0 z-[1] h-20 bg-gradient-to-t from-black/70 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-[22px] bottom-5 z-[2] flex justify-between text-[8px] font-bold tracking-[.16em] text-white/85 [text-shadow:0_1px_8px_rgba(0,0,0,.5)]">
              <span>VIRTUAL CARS</span><span>{active.id} / 0{testimonials.length}</span>
            </div>
          </div>

          <article key={active.id} className="absolute bottom-0 left-0 z-[2] min-h-0 w-[88%] max-w-[390px] bg-[#e8aaa9] px-[21px] py-[22px] text-[#282522] shadow-[0_16px_45px_rgba(32,28,25,.13)] animate-vc-review-in sm:w-[88%] sm:max-w-[410px] sm:px-[22px] sm:py-[23px] lg:min-h-[255px] lg:px-[30px] lg:py-[27px]">
            <div className="absolute right-6 top-3 font-serif text-[82px] leading-none text-[#282522]/15" aria-hidden="true">“</div>
            <div className="text-[11px] tracking-[.2em] text-[#5b4842]" aria-label="5 de 5 estrellas">★★★★★</div>
            <blockquote className="relative mb-[17px] mt-[13px] font-serif text-[17px] leading-[1.45] tracking-[-.025em] sm:mb-[22px] sm:mt-[17px] sm:text-[clamp(16px,1.5vw,20px)]">{active.quote}</blockquote>
            <div className="flex items-center justify-between gap-[15px] border-t border-[#282522]/20 pt-[15px]">
              <div className="flex flex-col gap-1">
                <strong className="text-[10px]">{active.name}</strong>
                <span className="text-[9px] text-[#282522]/75">{active.vehicle}</span>
                <small className="text-[8px] text-[#282522]/60">{active.location}</small>
              </div>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#282522]/35 font-serif text-[11px] font-bold tracking-[-.08em]" aria-label="Reseña de demostración">VC</span>
            </div>
          </article>

          <div className="absolute bottom-0 right-0 flex items-center gap-2" aria-label="Elegir testimonio">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                className={`h-[7px] rounded-full transition-all duration-300 ${index === activeIndex ? "w-6 bg-[#151613]" : "w-[7px] bg-[#aaa99f]"}`}
                type="button"
                onClick={() => selectTestimonial(index)}
                aria-label={`Ver testimonio de ${testimonial.name}`}
                aria-pressed={index === activeIndex}
              />
            ))}
            <button className="ml-[7px] grid h-[29px] w-[29px] place-items-center rounded-full border border-[#151613]/25 bg-transparent text-[10px] text-[#151613] transition hover:bg-white/55" type="button" onClick={() => setIsPaused((paused) => !paused)} aria-label={isPaused ? "Reanudar carrusel automático" : "Pausar carrusel automático"} title={isPaused ? "Reanudar" : "Pausar"}>
              {isPaused ? "▶" : "Ⅱ"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
