"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  vehicles,
  getVehicleSlug,
  formatVehiclePrice,
  formatVehicleMileage,
  type Vehicle,
} from "./vehicles-data";

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Link
      href={`/vehicles/${getVehicleSlug(vehicle)}`}
      className="group block min-w-0 border border-[#151613]/10 bg-[#fffefa] transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(21,22,19,.08)]"
    >
      <div className="relative aspect-[1.45] overflow-hidden bg-[#e5e5df]">
        <img
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.model}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
        />
        {vehicle.featured && (
          <span className="absolute left-3 top-3 bg-[#f5c400] px-2.5 py-1.5 text-[8px] font-bold tracking-[.08em] text-[#151613]">
            DESTACADO
          </span>
        )}
      </div>

      <div className="p-4">
        <p className="m-0 text-[9px] font-semibold uppercase tracking-[.12em] text-[#85877e]">
          {vehicle.brand}
        </p>
        <h3 className="mb-0 mt-1 text-[17px] font-semibold tracking-[-.045em] text-[#20221e]">
          {vehicle.model}
        </h3>
        <p className="mb-0 mt-1 text-[10px] text-[#77796f]">
          {vehicle.version}
        </p>

        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-[#151613]/10 pt-3 text-[9px] text-[#77796f]">
          <span>{vehicle.year}</span>
          <span>{formatVehicleMileage(vehicle.mileage)} km</span>
        </div>

        <p className="mb-0 mt-4 text-[15px] font-bold tracking-[-.04em] text-[#20221e]">
          {formatVehiclePrice(vehicle.price)}
        </p>
      </div>
    </Link>
  );
}

function SimilarVehicles({ current }: { current: Vehicle }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const related = vehicles
    .filter((vehicle) => vehicle.id !== current.id)
    .map((vehicle) => {
      const sameCategory = vehicle.category === current.category;
      const sameBrand = vehicle.brand === current.brand;
      const priceDifference =
        Math.abs(vehicle.price - current.price) / Math.max(current.price, 1);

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
    const distance = card ? card.offsetWidth + 16 : track.clientWidth * 0.8;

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
      </div>
    </section>
  );
}

export default function VehicleDetail({ vehicle }: { vehicle: Vehicle }) {
  const [activeImage, setActiveImage] = useState(0);
  const [shareMessage, setShareMessage] = useState("");

  const images = [vehicle.image];

  const details = [
    { label: "Marca", value: vehicle.brand },
    { label: "Modelo", value: vehicle.model },
    { label: "Versión", value: vehicle.version },
    { label: "Año", value: String(vehicle.year) },
    { label: "Kilometraje", value: `${formatVehicleMileage(vehicle.mileage)} km` },
    { label: "Categoría", value: vehicle.category },
  ];

  async function handleShare() {
    const url = window.location.href;

    try {
        if (navigator.share) {
        await navigator.share({
            title: `${vehicle.brand} ${vehicle.model} ${vehicle.year} | Virtual Cars`,
            url,
        });
        } else {
        await navigator.clipboard.writeText(url);
        setShareMessage("Enlace copiado");
        window.setTimeout(() => setShareMessage(""), 2200);
        }
    } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;

        try {
        await navigator.clipboard.writeText(url);
        setShareMessage("Enlace copiado");
        window.setTimeout(() => setShareMessage(""), 2200);
        } catch {
        setShareMessage("No se pudo compartir");
        window.setTimeout(() => setShareMessage(""), 2200);
        }
    }
    }

  return (
    <>
      <div className="px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:px-[max(5.5vw,32px)]">
        <div className="mx-auto w-full max-w-[1500px]">
          <div className="mb-7 flex flex-col gap-4 border-b border-[#151613]/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            {/* RECORRIDO */}
            <nav
                aria-label="Ruta de navegación"
                className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2 text-[10px]"
            >
                <Link
                href="/vehicles"
                className="mr-1 font-semibold text-[#77796f] transition hover:text-[#151613]"
                >
                ← Volver
                </Link>

                <span className="text-[#b5b6ac]">|</span>

                <Link
                href="/vehicles"
                className="text-[#77796f] transition hover:text-[#151613]"
                >
                Autos
                </Link>

                <span className="text-[#b5b6ac]">›</span>

                <Link
                href={`/vehicles?brand=${encodeURIComponent(vehicle.brand)}`}
                className="text-[#77796f] transition hover:text-[#151613]"
                >
                {vehicle.brand}
                </Link>

                <span className="text-[#b5b6ac]">›</span>

                <Link
                href={`/vehicles?brand=${encodeURIComponent(vehicle.brand)}&model=${encodeURIComponent(vehicle.model)}`}
                className="text-[#77796f] transition hover:text-[#151613]"
                >
                {vehicle.model}
                </Link>

                <span className="text-[#b5b6ac]">›</span>

                <Link
                href={`/vehicles?brand=${encodeURIComponent(vehicle.brand)}&model=${encodeURIComponent(vehicle.model)}&year=${vehicle.year}`}
                className="font-semibold text-[#151613] transition hover:text-[#9b8410]"
                >
                {vehicle.year}
                </Link>
            </nav>

            {/* ACCIONES */}
            <div className="flex shrink-0 items-center gap-2">
                <button
                type="button"
                onClick={handleShare}
                className="inline-flex h-9 items-center gap-2 border border-[#151613]/15 bg-[#fffefa] px-3 text-[10px] font-semibold text-[#55574f] transition hover:border-[#151613]/40 hover:text-[#151613]"
                >
                <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                >
                    <path d="M12 15V3m-4 4 4-4 4 4" />
                    <path d="M5 12v8h14v-8" />
                </svg>
                {shareMessage || "Compartir"}
                </button>

                <button
                type="button"
                disabled
                title="Próximamente"
                className="inline-flex h-9 cursor-not-allowed items-center gap-2 border border-[#151613]/15 bg-[#e8e7e1] px-3 text-[10px] font-semibold text-[#85877e] opacity-80"
                >
                <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                >
                    <rect x="3" y="5" width="8" height="14" rx="1" />
                    <rect x="13" y="5" width="8" height="14" rx="1" />
                </svg>
                Comparar
                <span className="text-[8px] font-normal">Próximamente</span>
                </button>
            </div>
            </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(330px,.85fr)] xl:gap-8">
            {/* GALERÍA */}
            <section className="min-w-0">
              <div className="relative aspect-[1.25] overflow-hidden bg-[#e4e3dd] sm:aspect-[1.55]">
                <img
                  src={images[activeImage]}
                  alt={`${vehicle.brand} ${vehicle.model} - fotografía ${activeImage + 1}`}
                  className="h-full w-full object-cover"
                />

                {vehicle.featured && (
                  <span className="absolute left-4 top-4 bg-[#f5c400] px-3 py-2 text-[8px] font-bold tracking-[.1em] text-[#151613]">
                    VEHÍCULO DESTACADO
                  </span>
                )}

                <span className="absolute bottom-4 right-4 bg-[#151613]/80 px-3 py-2 text-[9px] font-medium text-white">
                  {activeImage + 1} / {images.length}
                </span>
              </div>

              <div className="mt-3 flex gap-2">
                {images.map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    aria-label={`Ver fotografía ${index + 1}`}
                    aria-pressed={activeImage === index}
                    className={`h-[65px] w-[85px] shrink-0 overflow-hidden border-2 transition ${
                      activeImage === index
                        ? "border-[#f5c400]"
                        : "border-transparent opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
                <div className="flex items-center px-2 text-[9px] text-[#85877e]">
                  {images.length} fotografía disponible
                </div>
              </div>

              {/* DESCRIPCIÓN */}
              <section className="mt-9 border-t border-[#151613]/10 pt-7 sm:mt-12 sm:pt-9">
                <p className="mb-3 text-[9px] font-bold tracking-[.16em] text-[#85877e]">
                  SOBRE ESTE VEHÍCULO
                </p>
                <h2 className="m-0 text-[25px] font-medium tracking-[-.055em] text-[#20221e] sm:text-[30px]">
                  Conocé todos sus detalles.
                </h2>
                <p className="mb-0 mt-4 max-w-[760px] text-[12px] leading-[2] text-[#696b63]">
                  Estás viendo el {vehicle.brand} {vehicle.model}{" "}
                  {vehicle.version}, año {vehicle.year}. Tiene{" "}
                  {formatVehicleMileage(vehicle.mileage)} kilómetros y
                  pertenece a la categoría {vehicle.category.toLowerCase()}.
                  Para conocer más detalles, consultar su estado o coordinar
                  una visita, ponete en contacto con nuestro equipo.
                </p>
              </section>

              {/* CARACTERÍSTICAS */}
              <section className="mt-9 border-t border-[#151613]/10 pt-7 sm:mt-12 sm:pt-9">
                <p className="mb-3 text-[9px] font-bold tracking-[.16em] text-[#85877e]">
                  INFORMACIÓN
                </p>
                <h2 className="m-0 text-[25px] font-medium tracking-[-.055em] text-[#20221e] sm:text-[30px]">
                  Características principales.
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                  {details.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex items-center justify-between gap-4 border-b border-[#151613]/10 py-4"
                    >
                      <span className="text-[10px] text-[#85877e]">
                        {detail.label}
                      </span>
                      <span className="text-right text-[11px] font-semibold text-[#20221e]">
                        {detail.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            </section>

            {/* INFORMACIÓN Y CONTACTO */}
            <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-6">
              <section className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <p className="m-0 text-[9px] font-bold tracking-[.15em] text-[#85877e]">
                    {vehicle.brand.toUpperCase()}
                  </p>
                  <span className="border border-[#151613]/15 px-2.5 py-1.5 text-[9px] text-[#696b63]">
                    {vehicle.year}
                  </span>
                </div>

                <h1 className="mb-0 mt-3 text-[clamp(30px,4vw,43px)] font-semibold leading-[1.02] tracking-[-.065em] text-[#20221e]">
                  {vehicle.model}
                </h1>
                <p className="mb-0 mt-2 text-[12px] text-[#77796f]">
                  {vehicle.version}
                </p>

                <div className="my-6 border-y border-[#151613]/10 py-5">
                  <p className="m-0 text-[9px] tracking-[.1em] text-[#85877e]">
                    PRECIO
                  </p>
                  <p className="mb-0 mt-2 text-[clamp(25px,3vw,34px)] font-bold leading-none tracking-[-.055em] text-[#20221e]">
                    {formatVehiclePrice(vehicle.price)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#f2f1ed] p-3">
                    <p className="m-0 text-[8px] tracking-[.08em] text-[#85877e]">
                      KILOMETRAJE
                    </p>
                    <p className="mb-0 mt-2 text-[12px] font-semibold text-[#20221e]">
                      {formatVehicleMileage(vehicle.mileage)} km
                    </p>
                  </div>
                  <div className="bg-[#f2f1ed] p-3">
                    <p className="m-0 text-[8px] tracking-[.08em] text-[#85877e]">
                      CATEGORÍA
                    </p>
                    <p className="mb-0 mt-2 text-[12px] font-semibold text-[#20221e]">
                      {vehicle.category}
                    </p>
                  </div>
                </div>
              </section>

              <section className="bg-[#151613] p-5 text-[#fffefa] sm:p-7">
                <p className="m-0 text-[9px] font-bold tracking-[.16em] text-white/45">
                  ¿TE INTERESA ESTE VEHÍCULO?
                </p>
                <h2 className="mb-0 mt-3 text-[25px] font-medium leading-[1.1] tracking-[-.055em]">
                  Hablemos sobre este auto.
                </h2>
                <p className="mb-0 mt-3 text-[11px] leading-[1.8] text-white/55">
                  Nuestro equipo puede brindarte más información y ayudarte
                  con los próximos pasos.
                </p>

                <Link
                  href={`/contact?vehicle=${encodeURIComponent(
                    `${vehicle.brand} ${vehicle.model} ${vehicle.version}`,
                  )}`}
                  className="mt-6 flex min-h-[50px] items-center justify-between gap-4 bg-[#f5c400] px-5 text-[10px] font-bold text-[#151613] transition hover:bg-[#ffda36]"
                >
                  Consultar por este vehículo
                  <span aria-hidden="true" className="text-base">
                    ↗
                  </span>
                </Link>

                <p className="mb-0 mt-4 text-[9px] leading-[1.7] text-white/40">
                  Sin compromiso. Estamos para ayudarte.
                </p>
              </section>

              <div className="border border-[#151613]/10 bg-[#fffefa] p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center bg-[#f5c400] text-[#151613]">
                    ✓
                  </span>
                  <div>
                    <h3 className="m-0 text-[12px] font-semibold text-[#20221e]">
                      Te acompañamos en el proceso.
                    </h3>
                    <p className="mb-0 mt-2 text-[10px] leading-[1.8] text-[#77796f]">
                      Te asesoramos para que puedas conocer el vehículo y
                      avanzar con confianza.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <SimilarVehicles current={vehicle} />
    </>
  );
}