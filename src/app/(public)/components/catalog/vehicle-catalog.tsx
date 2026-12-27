"use client";

import { useMemo, useState } from "react";

type Vehicle = {
  id: number;
  brand: string;
  model: string;
  version: string;
  year: number;
  mileage: number;
  price: number;
  category: string;
  image: string;
  featured?: boolean;
};

const vehicles: Vehicle[] = [
  {
    id: 1,
    brand: "Toyota",
    model: "Corolla",
    version: "2.0 XEI CVT",
    year: 2023,
    mileage: 18500,
    price: 28500000,
    category: "Sedán",
    image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1000&q=85",
    featured: true,
  },
  {
    id: 2,
    brand: "Volkswagen",
    model: "T-Cross",
    version: "1.0 Comfortline",
    year: 2022,
    mileage: 32000,
    price: 26500000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    brand: "Ford",
    model: "Ranger",
    version: "3.2 Limited 4x4",
    year: 2021,
    mileage: 58000,
    price: 39800000,
    category: "Pickup",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    brand: "Chevrolet",
    model: "Cruze",
    version: "1.4 LTZ AT",
    year: 2020,
    mileage: 64000,
    price: 19800000,
    category: "Sedán",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    brand: "Jeep",
    model: "Renegade",
    version: "1.8 Sport AT",
    year: 2022,
    mileage: 27000,
    price: 24900000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    brand: "Peugeot",
    model: "208",
    version: "1.6 Allure",
    year: 2023,
    mileage: 14000,
    price: 21900000,
    category: "Hatchback",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 7,
    brand: "Fiat",
    model: "Cronos",
    version: "1.3 Precision",
    year: 2021,
    mileage: 49000,
    price: 16900000,
    category: "Sedán",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 8,
    brand: "Renault",
    model: "Duster",
    version: "1.6 Intens",
    year: 2022,
    mileage: 36000,
    price: 22500000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 9,
    brand: "Honda",
    model: "Civic",
    version: "2.0 EXL",
    year: 2019,
    mileage: 72000,
    price: 23500000,
    category: "Sedán",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 10,
    brand: "Nissan",
    model: "Kicks",
    version: "1.6 Advance",
    year: 2023,
    mileage: 12000,
    price: 27800000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 11,
    brand: "Volkswagen",
    model: "Amarok",
    version: "2.0 Trendline 4x2",
    year: 2020,
    mileage: 81000,
    price: 31500000,
    category: "Pickup",
    image: "https://images.unsplash.com/photo-1551830820-330a71b99659?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 12,
    brand: "Toyota",
    model: "Hilux",
    version: "2.8 SRX 4x4",
    year: 2022,
    mileage: 42000,
    price: 45500000,
    category: "Pickup",
    image: "https://images.unsplash.com/photo-1566933293069-b55c7f326dd4?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 13,
    brand: "Chevrolet",
    model: "Tracker",
    version: "1.2 Premier",
    year: 2023,
    mileage: 16000,
    price: 28900000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 14,
    brand: "Ford",
    model: "Territory",
    version: "1.5 Titanium",
    year: 2022,
    mileage: 29000,
    price: 34200000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 15,
    brand: "Fiat",
    model: "Pulse",
    version: "1.3 Drive",
    year: 2023,
    mileage: 11000,
    price: 20500000,
    category: "SUV",
    image: "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 16,
    brand: "Renault",
    model: "Kangoo",
    version: "1.6 Express",
    year: 2021,
    mileage: 53000,
    price: 18500000,
    category: "Utilitario",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85",
  },
];

const sortOptions = [
  { id: "recent", label: "Recientes", arrow: "" },
  { id: "year", label: "Año", arrow: "↓" },
  { id: "name", label: "A–Z", arrow: "↑" },
  { id: "mileage", label: "KM", arrow: "↑" },
] as const;

type SortOption = (typeof sortOptions)[number]["id"];

function formatPrice(price: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}

function formatMileage(mileage: number) {
  return new Intl.NumberFormat("es-AR").format(mileage);
}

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

function VehicleCard({
  vehicle,
  view,
}: {
  vehicle: Vehicle;
  view: "grid" | "wide";
}) {
  return (
    <article
      className={`group min-w-0 overflow-hidden border border-[#151613]/[.09] bg-[#fffefa] transition duration-300 hover:-translate-y-1 hover:border-[#151613]/20 hover:shadow-[0_12px_35px_rgba(21,22,19,.08)] ${
        view === "wide" ? "flex flex-col sm:flex-row" : "flex flex-col"
      }`}
    >
      <a
        href={`/vehicles/${vehicle.id}`}
        className={`relative block shrink-0 overflow-hidden bg-[#e5e5df] ${
          view === "wide"
            ? "aspect-[1.45] sm:aspect-auto sm:w-[43%]"
            : "aspect-[1.48] w-full"
        }`}
        aria-label={`Ver ${vehicle.brand} ${vehicle.model}`}
      >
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
        <span className="absolute bottom-3 right-3 bg-[#151613]/85 px-2.5 py-1.5 text-[9px] font-medium text-white">
          {vehicle.year}
        </span>
      </a>

      <div
        className={`flex min-w-0 flex-1 flex-col ${
          view === "wide" ? "justify-center p-4 sm:p-5" : "p-4"
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="m-0 text-[9px] font-semibold uppercase tracking-[.12em] text-[#85877e]">
              {vehicle.brand}
            </p>
            <h2 className="mb-0 mt-1 truncate text-[17px] font-semibold tracking-[-.045em] text-[#20221e]">
              {vehicle.model}
            </h2>
            <p className="mb-0 mt-1 truncate text-[10px] text-[#77796f]">
              {vehicle.version}
            </p>
          </div>
          <button
            type="button"
            aria-label={`Guardar ${vehicle.brand} ${vehicle.model}`}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#151613]/10 text-[#77796f] transition hover:border-[#f5c400] hover:text-[#151613]"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-[15px] w-[15px] fill-none stroke-current stroke-[1.6]"
              aria-hidden="true"
            >
              <path d="M20.8 8.8c0 5.2-8.8 10.1-8.8 10.1S3.2 14 3.2 8.8A4.6 4.6 0 0 1 12 6.5a4.6 4.6 0 0 1 8.8 2.3Z" />
            </svg>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#151613]/[.09] pt-3 text-[9px] text-[#77796f]">
          <span>{formatMileage(vehicle.mileage)} km</span>
          <span className="h-1 w-1 rounded-full bg-[#b7b8ae]" />
          <span>{vehicle.category}</span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="m-0 text-[8px] tracking-[.08em] text-[#85877e]">
              PRECIO
            </p>
            <p className="mb-0 mt-1 truncate text-[15px] font-bold tracking-[-.04em] text-[#20221e]">
              {formatPrice(vehicle.price)}
            </p>
          </div>
          <a
            href={`/vehicles/${vehicle.id}`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-[#f5c400] text-[#151613] transition hover:bg-[#ffda36]"
            aria-label={`Ver detalles de ${vehicle.brand} ${vehicle.model}`}
          >
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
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