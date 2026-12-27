"use client";

import { useRef } from "react";

const vehicles = [
  { id: "01", brand: "Toyota", model: "Corolla", version: "XEI", year: "2022", mileage: "42.000 km", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "02", brand: "Volkswagen", model: "Polo", version: "Comfortline", year: "2021", mileage: "51.000 km", image: "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "03", brand: "Ford", model: "Ranger", version: "XLT", year: "2020", mileage: "78.000 km", image: "https://images.unsplash.com/photo-1605893477799-b99e3b8b93fe?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "04", brand: "Chevrolet", model: "Cruze", version: "LTZ", year: "2019", mileage: "69.000 km", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "05", brand: "Renault", model: "Duster", version: "Privilege", year: "2021", mileage: "47.000 km", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "06", brand: "Peugeot", model: "208", version: "Allure", year: "2022", mileage: "36.000 km", image: "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "07", brand: "Fiat", model: "Cronos", version: "Precision", year: "2020", mileage: "63.000 km", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "08", brand: "Nissan", model: "Kicks", version: "Advance", year: "2021", mileage: "54.000 km", image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "09", brand: "Honda", model: "Civic", version: "EX", year: "2018", mileage: "82.000 km", image: "https://images.unsplash.com/photo-1555353540-64580b51c258?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
  { id: "10", brand: "Jeep", model: "Renegade", version: "Longitude", year: "2020", mileage: "59.000 km", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85", tag: "Ingreso reciente" },
];

export default function LatestVehicles() {
  const trackRef = useRef<HTMLDivElement>(null);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".vc-latest-card");
    const distance = card ? card.offsetWidth + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * distance, behavior: "smooth" });
  };

  return (
    <section className="px-6 py-[68px] sm:px-10 sm:py-[82px] lg:px-[max(9vw,32px)] lg:py-[104px]" id="vehiculos">
      <div className="mx-auto w-full max-w-[1320px]">
        <div className="mb-[26px] flex flex-col items-start justify-between gap-[19px] sm:mb-[38px] sm:flex-row sm:items-end sm:gap-7">
          <div>
            <p className="m-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.18em] text-[#77796f]"><span className="h-0.5 w-[19px] bg-[#f5c400]" /> RECIÉN LLEGADOS</p>
            <h2 className="mt-[18px] text-[46px] font-medium leading-none tracking-[-.07em] sm:mt-[22px] sm:text-[clamp(42px,5vw,66px)]">
              Los últimos <em className="font-serif font-normal text-[#8b8d80]">ingresos.</em>
            </h2>
          </div>
          <a className="inline-flex self-end items-center gap-[15px] whitespace-nowrap border-b border-[#151613] pb-[7px] text-[11px] font-bold transition-colors hover:border-[#f5c400] hover:text-[#9b8410] sm:self-auto" href="#catalogo">
            Ver todo el catálogo <span className="text-[15px] text-[#9b8410]" aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="relative">
          <button className="absolute left-[-13px] top-[105px] z-10 grid h-[38px] w-[38px] place-items-center rounded-full border border-[#151613]/20 bg-[#fffefa] text-[#151613] shadow-[0_4px_18px_rgba(0,0,0,.08)] transition hover:scale-105 hover:bg-[#f5c400] sm:left-[-16px] sm:top-1/2 sm:h-11 sm:w-11 sm:-translate-y-1/2 lg:left-[-22px]" type="button" onClick={() => move(-1)} aria-label="Ver vehículos anteriores">
            <span className="text-xl leading-none" aria-hidden="true">←</span>
          </button>
          <div className="grid snap-x snap-mandatory auto-cols-[minmax(0,86%)] grid-flow-col gap-3 overflow-x-auto overscroll-x-contain scroll-smooth px-px pb-2 [scrollbar-width:none] sm:auto-cols-[calc((100%-20px)/2)] sm:gap-5 lg:auto-cols-[calc((100%-40px)/3)] [&::-webkit-scrollbar]:hidden" ref={trackRef} aria-label="Los 10 vehículos más recientes">
            {vehicles.map((vehicle) => (
              <article className="vc-latest-card min-w-0 snap-start bg-[#fffefa]" key={vehicle.id}>
                <div className="relative h-[235px] overflow-hidden bg-[#d8d8d2] sm:h-[clamp(190px,21vw,270px)]">
                  <img className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.045] motion-reduce:transition-none" src={vehicle.image} alt={`${vehicle.brand} ${vehicle.model}`} loading="lazy" />
                  <span className="absolute left-[15px] top-[15px] bg-[#f5c400] px-2.5 py-2 text-[8px] font-bold uppercase tracking-[.1em] text-[#151613]">{vehicle.tag}</span>
                  <span className="absolute right-[15px] top-[15px] text-[8px] tracking-[.1em] text-white">{vehicle.id} / 10</span>
                </div>
                <div className="p-[22px_16px_18px] sm:px-[22px]">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="mb-[3px] text-[9px] uppercase tracking-[.13em] text-[#888a80]">{vehicle.brand}</p>
                      <h3 className="m-0 text-[27px] font-medium tracking-[-.05em]">{vehicle.model}</h3>
                      <p className="mt-1 text-[11px] text-[#7d7f76]">{vehicle.version}</p>
                    </div>
                    <span className="border border-[#151613]/15 px-[9px] py-[7px] text-[10px]">{vehicle.year}</span>
                  </div>
                  <div className="mt-[21px] flex justify-between gap-2 border-y border-[#151613]/15 py-[13px] text-[10px] text-[#77796f]">
                    <span className="inline-flex items-center gap-[7px]"><i className="not-italic text-[#a28a19]">↗</i>{vehicle.mileage}</span>
                    <span className="inline-flex items-center gap-[7px]"><i className="not-italic text-[#a28a19]">◷</i>Consultar detalles</span>
                  </div>
                  <a className="mt-4 flex items-center justify-between text-[10px] font-bold" href="#contacto">
                    Consultar vehículo <span className="text-[15px] transition-transform hover:translate-x-[3px] hover:-translate-y-[3px]" aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
          <button className="absolute right-[-13px] top-[105px] z-10 grid h-[38px] w-[38px] place-items-center rounded-full border border-[#151613]/20 bg-[#fffefa] text-[#151613] shadow-[0_4px_18px_rgba(0,0,0,.08)] transition hover:scale-105 hover:bg-[#f5c400] sm:right-[-16px] sm:top-1/2 sm:h-11 sm:w-11 sm:-translate-y-1/2 lg:right-[-22px]" type="button" onClick={() => move(1)} aria-label="Ver vehículos siguientes">
            <span className="text-xl leading-none" aria-hidden="true">→</span>
          </button>
        </div>
        <p className="mt-[19px] text-[9px] tracking-[.03em] text-[#85877e]">Deslizá para descubrir los últimos vehículos incorporados.</p>
      </div>
    </section>
  );
}
