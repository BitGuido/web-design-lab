"use client";

import { useRef, useState } from "react";

const deliveries = [
  {
    id: "01",
    vehicle: "Una nueva historia comienza",
    description: "Cada entrega es el comienzo de un nuevo camino.",
    video: "/videos/entrega-01.mp4",
    poster:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "02",
    vehicle: "Un momento para recordar",
    description: "La emoción de recibir ese vehículo que tanto buscabas.",
    video: "/videos/entrega-02.mp4",
    poster:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "03",
    vehicle: "El próximo destino",
    description: "Nos encanta ser parte de cada nuevo comienzo.",
    video: "/videos/entrega-03.mp4",
    poster:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "04",
    vehicle: "Un sueño hecho realidad",
    description: "Detrás de cada entrega hay una historia diferente.",
    video: "/videos/entrega-04.mp4",
    poster:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Deliveries() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const move = (direction: -1 | 1) => {
    const container = carouselRef.current;
    if (!container) return;

    const card = container.querySelector<HTMLElement>(
      "[data-delivery-card]",
    );
    if (!card) return;

    const distance = card.offsetWidth + 20;

    container.scrollBy({
      left: distance * direction,
      behavior: "smooth",
    });
  };

  const handleScroll = () => {
    const container = carouselRef.current;
    if (!container) return;

    const card = container.querySelector<HTMLElement>(
      "[data-delivery-card]",
    );
    if (!card) return;

    const distance = card.offsetWidth + 20;
    const index = Math.round(container.scrollLeft / distance);

    setActiveIndex(Math.min(index, deliveries.length - 1));
  };

  return (
    <section
      className="overflow-hidden bg-[#fffefa] px-5 py-20 sm:px-8 sm:py-24 lg:px-[max(7vw,48px)] lg:py-28"
      aria-labelledby="deliveries-title"
    >
      <div className="mx-auto max-w-[1380px]">
        {/* ENCABEZADO */}
        <div className="mb-10 grid grid-cols-1 items-end gap-6 sm:mb-14 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div className="max-w-[460px]">
            <p className="mb-4 flex items-center gap-2.5 text-[9px] font-bold tracking-[.2em] text-[#77796f]">
              <span className="h-0.5 w-[21px] bg-[#f5c400]" />
              MOMENTOS VIRTUAL CARS
            </p>

            <p className="m-0 text-[12px] leading-[2] text-[#77796f] sm:text-[13px]">
              Cada vehículo que entregamos representa una nueva etapa para
              alguien. Compartimos algunos de esos momentos que hacen que
              nuestro trabajo valga la pena.
            </p>
          </div>

          <div className="lg:pl-8">
            <h2
                id="deliveries-title"
                className="ml-auto m-0 text-right text-[clamp(39px,6vw,66px)] font-medium leading-[.98] tracking-[-.075em]"
            >
                Historias que llegan a{" "}
                <em className="font-serif font-normal text-[#85877e]">
                    destino.
                </em>
            </h2>
          </div>
        </div>

        {/* CARRUSEL */}
        <div className="relative">
          <div
            ref={carouselRef}
            onScroll={handleScroll}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {deliveries.map((delivery, index) => (
              <article
                key={delivery.id}
                data-delivery-card
                className="w-[88%] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
              >
                <div className="group relative aspect-[.82] overflow-hidden bg-[#e8e7e1]">
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    src={delivery.video}
                    poster={delivery.poster}
                    controls
                    playsInline
                    preload="none"
                    onPlay={() => setPlayingId(delivery.id)}
                    onPause={() =>
                      setPlayingId((current) =>
                        current === delivery.id ? null : current,
                      )
                    }
                    onEnded={() => setPlayingId(null)}
                    aria-label={`Video de entrega: ${delivery.vehicle}`}
                  />

                  {playingId !== delivery.id && (
                    <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 bg-[#151613]/75 px-3 py-2 text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f5c400]" />
                      <span className="text-[8px] font-bold tracking-[.15em]">
                        ENTREGA VIRTUAL CARS
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-start justify-between gap-3 border-b border-[#151613]/15 py-5">
                  <div>
                    <p className="mb-2 text-[8px] font-bold tracking-[.17em] text-[#85877e]">
                      MOMENTO {delivery.id}
                    </p>
                    <h3 className="m-0 text-[19px] font-medium tracking-[-.045em]">
                      {delivery.vehicle}
                    </h3>
                    <p className="mb-0 mt-2 text-[10px] leading-[1.7] text-[#77796f]">
                      {delivery.description}
                    </p>
                  </div>

                  <span className="font-serif text-[25px] text-[#151613]/20">
                    {delivery.id}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* CONTROLES */}
          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {deliveries.map((delivery, index) => (
                <button
                  key={delivery.id}
                  type="button"
                  onClick={() => {
                    const container = carouselRef.current;
                    const card = container?.querySelectorAll<HTMLElement>(
                      "[data-delivery-card]",
                    )[index];

                    if (container && card) {
                      container.scrollTo({
                        left: card.offsetLeft - container.offsetLeft,
                        behavior: "smooth",
                      });
                    }
                  }}
                  aria-label={`Ver entrega ${index + 1}`}
                  aria-pressed={activeIndex === index}
                  className={`h-[7px] rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-7 bg-[#151613]"
                      : "w-[7px] bg-[#b8b8af]"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Ver entregas anteriores"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#151613]/20 text-lg transition hover:bg-[#f5c400]"
              >
                ←
              </button>

              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Ver entregas siguientes"
                className="grid h-10 w-10 place-items-center rounded-full border border-[#151613]/20 text-lg transition hover:bg-[#f5c400]"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}