"use client";

import { useRef } from "react";
import VehicleCard from "../../vehicle-card";
import { vehicles, type Vehicle } from "../../vehicles-data";

export default function SimilarVehicles({
  current,
}: {
  current: Vehicle;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  const related = vehicles
    .filter((vehicle) => vehicle.id !== current.id)
    .map((vehicle) => {
      const sameCategory = vehicle.category === current.category;
      const sameBrand = vehicle.brand === current.brand;
      const priceDifference =
        Math.abs(vehicle.price - current.price) /
        Math.max(current.price, 1);

      return {
        vehicle,
        score:
          (sameCategory ? 4 : 0) +
          (sameBrand ? 3 : 0) +
          Math.max(0, 2 - priceDifference * 4),
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map((item) => item.vehicle);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-similar-card]");
    const distance = card
      ? card.offsetWidth + 16
      : track.clientWidth * 0.8;

    track.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  }

  return (
    <section className="border-t border-[#151613]/10 bg-[#e8e7e1] px-5 py-16 sm:px-8 sm:py-20 lg:px-[max(5.5vw,32px)]">
      <div className="mx-auto w-full max-w-[1500px]">
        <div className="mb-8 flex items-end justify-between gap-5 sm:mb-10">
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[9px] font-bold tracking-[.19em] text-[#77796f]">
              <span className="h-0.5 w-[19px] bg-[#f5c400]" />
              SELECCIÓN PARA VOS
            </p>

            <h2 className="m-0 text-[clamp(30px,5vw,48px)] font-medium leading-[1.05] tracking-[-.065em] text-[#20221e]">
              También te pueden{" "}
              <em className="font-serif font-normal text-[#85877e]">
                interesar.
              </em>
            </h2>

            <p className="mb-0 mt-3 text-[11px] leading-[1.8] text-[#77796f]">
              Otras opciones que podrían encajar con lo que estás buscando.
            </p>
          </div>

          <div className="hidden shrink-0 gap-2 sm:flex">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Ver vehículos anteriores"
              className="grid h-10 w-10 place-items-center border border-[#151613]/20 bg-[#fffefa] text-lg transition hover:bg-[#f5c400]"
            >
              ←
            </button>

            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Ver vehículos siguientes"
              className="grid h-10 w-10 place-items-center border border-[#151613]/20 bg-[#fffefa] text-lg transition hover:bg-[#f5c400]"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="grid snap-x snap-mandatory auto-cols-[minmax(0,82%)] grid-flow-col gap-4 overflow-x-auto overscroll-x-contain pb-4 [scrollbar-width:thin] sm:auto-cols-[calc((100%-32px)/3)] lg:auto-cols-[calc((100%-48px)/4)]"
        >
          {related.map((vehicle) => (
            <div
              key={vehicle.id}
              data-similar-card
              className="min-w-0 snap-start"
            >
              <VehicleCard vehicle={vehicle} />
            </div>
          ))}
        </div>

        <p className="mb-0 mt-3 text-[9px] text-[#85877e]">
          Deslizá para descubrir más vehículos.
        </p>
      </div>
    </section>
  );
}