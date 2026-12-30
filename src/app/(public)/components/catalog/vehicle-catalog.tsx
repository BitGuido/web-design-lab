"use client";

import { useMemo, useState } from "react";

import {
  vehicles,
  getVehicleSlug,
  formatVehiclePrice,
  formatVehicleMileage,
  type Vehicle,
} from "./vehicles-data";

import VehicleCard from "./vehicle-card";

const sortOptions = [
  { id: "recent", label: "Recientes", arrow: "" },
  { id: "year", label: "Año", arrow: "↓" },
  { id: "name", label: "A–Z", arrow: "↑" },
  { id: "mileage", label: "KM", arrow: "↑" },
] as const;

type SortOption = (typeof sortOptions)[number]["id"];

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[10px] font-semibold tracking-[.04em] text-[#55574f]">
        {label}
      </span>
      <select
        className="h-[43px] w-full rounded-[3px] border border-[#151613]/15 bg-[#fffefa] px-3 text-[11px] text-[#45473f] outline-none transition focus:border-[#b59b22]"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">Todos</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M8 5h13M8 12h13M8 19h13" />
      <circle cx="3.5" cy="5" r=".8" fill="currentColor" />
      <circle cx="3.5" cy="12" r=".8" fill="currentColor" />
      <circle cx="3.5" cy="19" r=".8" fill="currentColor" />
    </svg>
  );
}

export default function VehicleCatalog() {
  const [sort, setSort] = useState<SortOption>("recent");
  const [view, setView] = useState<"grid" | "wide">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [year, setYear] = useState("");
  const [maxMileage, setMaxMileage] = useState("");
  const [page, setPage] = useState(1);

  const filteredVehicles = useMemo(() => {
    const result = vehicles.filter((vehicle) => {
      return (
        (!brand || vehicle.brand === brand) &&
        (!category || vehicle.category === category) &&
        (!year || vehicle.year >= Number(year)) &&
        (!maxMileage || vehicle.mileage <= Number(maxMileage))
      );
    });

    switch (sort) {
      case "year":
        result.sort((a, b) => b.year - a.year);
        break;
      case "name":
        result.sort((a, b) =>
          `${a.brand} ${a.model}`.localeCompare(`${b.brand} ${b.model}`, "es"),
        );
        break;
      case "mileage":
        result.sort((a, b) => a.mileage - b.mileage);
        break;
      default:
        result.sort((a, b) => a.id - b.id);
    }

    return result;
  }, [brand, category, year, maxMileage, sort]);

  const pageSize = 16;
  const totalPages = Math.max(1, Math.ceil(filteredVehicles.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleVehicles = filteredVehicles.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  function resetFilters() {
    setBrand("");
    setCategory("");
    setYear("");
    setMaxMileage("");
    setPage(1);
  }

  function changeSort(value: SortOption) {
    setSort(value);
    setPage(1);
  }

  return (
    <>
      <section className="px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14 lg:px-[max(5.5vw,32px)]">
        <div className="mx-auto w-full max-w-[1500px]">
          <header className="mb-9 max-w-[900px] sm:mb-12">
            <p className="mb-3 flex items-center gap-2.5 text-[9px] font-bold tracking-[.19em] text-[#77796f]">
              <span className="h-0.5 w-[19px] bg-[#f5c400]" />
              EXPLORÁ NUESTRO CATÁLOGO
            </p>
            <h1 className="m-0 text-[clamp(42px,7vw,76px)] font-medium leading-[.98] tracking-[-.075em]">
              Encontrá tu próximo{" "}
              <em className="font-serif font-normal text-[#85877e]">
                vehículo.
              </em>
            </h1>
            <p className="mb-0 mt-5 max-w-[570px] text-[12px] leading-[1.9] text-[#77796f] sm:text-[13px]">
              Explorá las opciones disponibles, compará características y
              encontrá el vehículo que mejor se adapte a vos.
            </p>
          </header>

          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[235px_minmax(0,1fr)] xl:gap-9">
            <aside className="hidden border border-[#151613]/10 bg-[#fffefa] p-5 lg:block">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="m-0 text-[14px] font-semibold tracking-[-.03em]">
                  Filtrar vehículos
                </h2>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[9px] font-semibold text-[#85877e] underline underline-offset-4 transition hover:text-[#151613]"
                >
                  Limpiar
                </button>
              </div>

              <div className="flex flex-col gap-5">
                <FilterSelect
                  label="Marca"
                  value={brand}
                  onChange={(value) => {
                    setBrand(value);
                    setPage(1);
                  }}
                  options={[...new Set(vehicles.map((item) => item.brand))].sort()}
                />
                <FilterSelect
                  label="Tipo de vehículo"
                  value={category}
                  onChange={(value) => {
                    setCategory(value);
                    setPage(1);
                  }}
                  options={[...new Set(vehicles.map((item) => item.category))].sort()}
                />
                <FilterSelect
                  label="Año desde"
                  value={year}
                  onChange={(value) => {
                    setYear(value);
                    setPage(1);
                  }}
                  options={["2019", "2020", "2021", "2022", "2023"]}
                />
                <FilterSelect
                  label="Kilometraje máximo"
                  value={maxMileage}
                  onChange={(value) => {
                    setMaxMileage(value);
                    setPage(1);
                  }}
                  options={["20000", "40000", "60000", "80000"]}
                />
              </div>

              <div className="mt-6 border-t border-[#151613]/10 pt-5">
                <p className="m-0 text-[9px] leading-[1.7] text-[#85877e]">
                  ¿No encontrás lo que buscás? Podemos ayudarte a encontrar
                  otras opciones.
                </p>
              </div>
            </aside>

            <div className="min-w-0">
              <div className="mb-5 flex flex-col gap-3 border-y border-[#151613]/10 py-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center justify-between gap-3">
                  <p className="m-0 text-[11px] text-[#77796f]">
                    Vehículos{" "}
                    <strong className="font-semibold text-[#151613]">
                      {filteredVehicles.length === 0
                        ? "0"
                        : `${(currentPage - 1) * pageSize + 1}–${Math.min(
                            currentPage * pageSize,
                            filteredVehicles.length,
                          )}`}
                    </strong>{" "}
                    de{" "}
                    <strong className="font-semibold text-[#151613]">
                      {filteredVehicles.length}
                    </strong>
                  </p>

                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="inline-flex h-9 items-center gap-2 border border-[#151613]/15 bg-[#fffefa] px-3 text-[10px] font-semibold lg:hidden"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M4 6h16M7 12h10m-7 6h4" />
                    </svg>
                    Filtros
                  </button>
                </div>

                <div className="flex min-w-0 items-center justify-between gap-2 sm:justify-end">
                  <div className="flex min-w-0 items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
                    {sortOptions.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => changeSort(option.id)}
                        aria-pressed={sort === option.id}
                        className={`inline-flex h-[36px] shrink-0 items-center gap-1 rounded-full border px-3 text-[9px] font-semibold transition sm:px-3.5 ${
                          sort === option.id
                            ? "border-[#19834b] bg-[#e4f1e8] text-[#19834b]"
                            : "border-[#151613]/20 bg-[#fffefa] text-[#55574f] hover:border-[#151613]/50"
                        }`}
                      >
                        {option.label}
                        {option.arrow && <span>{option.arrow}</span>}
                      </button>
                    ))}
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5 rounded-full border border-[#151613]/20 bg-[#fffefa] p-1">
                    <button
                      type="button"
                      onClick={() => setView("grid")}
                      aria-label="Vista de cuatro columnas"
                      aria-pressed={view === "grid"}
                      className={`grid h-[30px] w-[32px] place-items-center rounded-full transition ${
                        view === "grid"
                          ? "bg-[#151613] text-white"
                          : "text-[#77796f] hover:text-[#151613]"
                      }`}
                    >
                      <GridIcon />
                    </button>
                    <button
                      type="button"
                      onClick={() => setView("wide")}
                      aria-label="Vista de dos columnas"
                      aria-pressed={view === "wide"}
                      className={`grid h-[30px] w-[32px] place-items-center rounded-full transition ${
                        view === "wide"
                          ? "bg-[#151613] text-white"
                          : "text-[#77796f] hover:text-[#151613]"
                      }`}
                    >
                      <ListIcon />
                    </button>
                  </div>
                </div>
              </div>

              {visibleVehicles.length > 0 ? (
                <div
                  className={`grid items-stretch gap-4 sm:gap-5 ${
                    view === "grid"
                      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                      : "grid-cols-1 lg:grid-cols-2"
                  }`}
                >
                  {visibleVehicles.map((vehicle) => (
                    <VehicleCard
                      key={vehicle.id}
                      vehicle={vehicle}
                      view={view}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex min-h-[320px] flex-col items-center justify-center border border-dashed border-[#151613]/20 bg-[#fffefa] px-6 text-center">
                  <span className="mb-4 text-3xl text-[#a2a398]" aria-hidden="true">
                    ◌
                  </span>
                  <h2 className="m-0 text-xl font-semibold tracking-[-.04em]">
                    No encontramos vehículos
                  </h2>
                  <p className="mb-5 mt-2 max-w-[350px] text-[11px] leading-[1.8] text-[#77796f]">
                    Probá modificar los filtros para ver otras opciones
                    disponibles.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="bg-[#151613] px-5 py-3 text-[10px] font-semibold text-white transition hover:bg-[#34362f]"
                  >
                    Limpiar filtros
                  </button>
                </div>
              )}

              <nav
                className="mt-9 flex items-center justify-center gap-2"
                aria-label="Paginación del catálogo"
              >
                <button
                  type="button"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={currentPage === 1}
                  className="grid h-9 w-9 place-items-center border border-[#151613]/15 bg-[#fffefa] text-sm transition hover:border-[#151613]/50 disabled:cursor-not-allowed disabled:opacity-35"
                  aria-label="Página anterior"
                >
                  ‹
                </button>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                  (number) => (
                    <button
                      key={number}
                      type="button"
                      onClick={() => setPage(number)}
                      aria-current={currentPage === number ? "page" : undefined}
                      className={`grid h-9 min-w-9 place-items-center border px-2 text-[10px] font-semibold transition ${
                        currentPage === number
                          ? "border-[#151613] bg-[#151613] text-white"
                          : "border-[#151613]/15 bg-[#fffefa] text-[#55574f] hover:border-[#151613]/50"
                      }`}
                    >
                      {number}
                    </button>
                  ),
                )}

                <button
                  type="button"
                  onClick={() =>
                    setPage((current) => Math.min(totalPages, current + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="grid h-9 w-9 place-items-center border border-[#151613]/15 bg-[#fffefa] text-sm transition hover:border-[#151613]/50 disabled:cursor-not-allowed disabled:opacity-35"
                  aria-label="Página siguiente"
                >
                  ›
                </button>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-20 pt-7 sm:px-8 sm:pb-28 lg:px-[max(5.5vw,32px)]">
        <div className="relative mx-auto flex w-full max-w-[1500px] flex-col justify-between gap-9 overflow-hidden bg-[#e8e7e1] px-7 py-10 sm:px-10 sm:py-12 lg:min-h-[280px] lg:flex-row lg:items-center lg:px-[7%]">
          <div className="pointer-events-none absolute -right-5 -top-20 select-none font-serif text-[250px] leading-none tracking-[-.14em] text-[#151613]/[.035] sm:-right-2 sm:text-[340px]" aria-hidden="true">
            VC
          </div>

          <div className="relative z-[1] max-w-[650px]">
            <p className="m-0 flex items-center gap-2.5 text-[9px] font-bold tracking-[.18em] text-[#77796f]">
              <span className="h-0.5 w-[19px] bg-[#f5c400]" />
              ESTAMOS PARA AYUDARTE
            </p>
            <h2 className="mb-0 mt-4 text-[clamp(32px,5vw,54px)] font-medium leading-[1.02] tracking-[-.07em]">
              ¿No encontraste lo que{" "}
              <em className="font-serif font-normal text-[#85877e]">
                buscabas?
              </em>
            </h2>
            <p className="mb-0 mt-4 max-w-[520px] text-[11px] leading-[1.9] text-[#77796f] sm:text-[12px]">
              Contanos qué vehículo tenés en mente. Podemos orientarte y
              ayudarte a encontrar una opción que se adapte a lo que necesitás.
            </p>
          </div>

          <a
            href="#contacto"
            className="relative z-[1] inline-flex min-h-[49px] shrink-0 items-center justify-center gap-8 bg-[#151613] px-6 text-[10px] font-bold text-[#fffefa] transition hover:bg-[#34362f]"
          >
            Contactar a Virtual Cars <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-[80] flex justify-end bg-[#151613]/45 lg:hidden"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setMobileFiltersOpen(false);
            }
          }}
        >
          <div
            className="flex h-full w-full max-w-[390px] flex-col overflow-y-auto bg-[#f2f1ed] p-6 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-filter-title"
          >
            <div className="mb-7 flex items-center justify-between">
              <h2 id="mobile-filter-title" className="m-0 text-lg font-semibold">
                Filtrar vehículos
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="grid h-9 w-9 place-items-center border border-[#151613]/15 text-xl"
                aria-label="Cerrar filtros"
              >
                ×
              </button>
            </div>

            <div className="flex flex-col gap-5">
              <FilterSelect
                label="Marca"
                value={brand}
                onChange={(value) => {
                  setBrand(value);
                  setPage(1);
                }}
                options={[...new Set(vehicles.map((item) => item.brand))].sort()}
              />
              <FilterSelect
                label="Tipo de vehículo"
                value={category}
                onChange={(value) => {
                  setCategory(value);
                  setPage(1);
                }}
                options={[...new Set(vehicles.map((item) => item.category))].sort()}
              />
              <FilterSelect
                label="Año desde"
                value={year}
                onChange={(value) => {
                  setYear(value);
                  setPage(1);
                }}
                options={["2019", "2020", "2021", "2022", "2023"]}
              />
              <FilterSelect
                label="Kilometraje máximo"
                value={maxMileage}
                onChange={(value) => {
                  setMaxMileage(value);
                  setPage(1);
                }}
                options={["20000", "40000", "60000", "80000"]}
              />
            </div>

            <div className="mt-auto flex gap-3 pt-8">
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-12 flex-1 border border-[#151613]/20 text-[10px] font-semibold"
              >
                Limpiar
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="min-h-12 flex-1 bg-[#151613] text-[10px] font-semibold text-white"
              >
                Ver {filteredVehicles.length} vehículos
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}