"use client";

import type { Vehicle } from "../catalog/vehicles-data";
import {
  formatVehicleMileage,
  formatVehiclePrice,
} from "../catalog/vehicles-data";

type VehicleSearchProps = {
  vehicles: Vehicle[];
  selectedIds: number[];
  query: string;
  category: string;
  categories: string[];
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onToggle: (id: number) => void;
};

function SearchIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-none stroke-current stroke-[1.6]"
      aria-hidden="true"
    >
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </svg>
  );
}

export default function VehicleSearch({
  vehicles,
  selectedIds,
  query,
  category,
  categories,
  onQueryChange,
  onCategoryChange,
  onToggle,
}: VehicleSearchProps) {
  const normalizedQuery = query.trim().toLowerCase();

  const filteredVehicles = vehicles
    .filter((vehicle) => {
      const searchable = [
        vehicle.brand,
        vehicle.model,
        vehicle.version,
        vehicle.year.toString(),
        vehicle.category,
      ]
        .join(" ")
        .toLowerCase();

      const matchesQuery =
        !normalizedQuery || searchable.includes(normalizedQuery);

      const matchesCategory =
        category === "Todas" || vehicle.category === category;

      return matchesQuery && matchesCategory;
    })
    .sort((a, b) => {
      const brandOrder = a.brand.localeCompare(b.brand);
      return brandOrder || a.model.localeCompare(b.model);
    });

  const visibleVehicles = filteredVehicles.slice(0, 12);

  return (
    <section
      id="buscar-vehiculos"
      className="scroll-mt-[155px] border border-[#151613]/10 bg-[#fffefa]"
    >
      <div className="border-b border-[#151613]/10 p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
              PASO 01
            </p>
            <h2 className="m-0 text-[25px] font-semibold tracking-[-.055em] text-[#20221e]">
              Elegí los vehículos
            </h2>
            <p className="mb-0 mt-2 text-[11px] text-[#77796f]">
              Buscá por marca, modelo, versión o año.
            </p>
          </div>

          <span className="text-[10px] font-semibold text-[#77796f]">
            {selectedIds.length} / 3 seleccionados
          </span>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_190px]">
          <label className="flex h-[48px] min-w-0 items-center gap-3 border border-[#151613]/15 bg-[#f4f3ef] px-4 transition focus-within:border-[#151613]/50">
            <span className="text-[#85877e]">
              <SearchIcon />
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Ej.: Toyota Corolla 2022..."
              aria-label="Buscar vehículos"
              className="h-full min-w-0 flex-1 border-0 bg-transparent text-[12px] text-[#20221e] outline-none placeholder:text-[#999a91]"
            />
            {query && (
              <button
                type="button"
                onClick={() => onQueryChange("")}
                className="text-[10px] text-[#77796f] hover:text-[#151613]"
              >
                Limpiar
              </button>
            )}
          </label>

          <label className="flex h-[48px] items-center border border-[#151613]/15 bg-[#f4f3ef] px-3">
            <span className="mr-2 text-[9px] text-[#85877e]">TIPO</span>
            <select
              value={category}
              onChange={(event) => onCategoryChange(event.target.value)}
              className="min-w-0 flex-1 bg-transparent text-[11px] font-semibold text-[#20221e] outline-none"
              aria-label="Filtrar por categoría"
            >
              <option value="Todas">Todas</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["Todas", ...categories].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onCategoryChange(item)}
              className={`border px-3 py-2 text-[9px] font-semibold transition ${
                category === item
                  ? "border-[#151613] bg-[#151613] text-white"
                  : "border-[#151613]/15 bg-transparent text-[#77796f] hover:border-[#151613]/40"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="m-0 text-[10px] font-semibold text-[#55574f]">
            {filteredVehicles.length} resultados encontrados
          </p>
          <p className="m-0 text-[9px] text-[#85877e]">
            Seleccioná hasta 3
          </p>
        </div>

        {visibleVehicles.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {visibleVehicles.map((vehicle) => {
              const isSelected = selectedIds.includes(vehicle.id);
              const isDisabled =
                selectedIds.length >= 3 && !isSelected;

              return (
                <button
                  type="button"
                  key={vehicle.id}
                  disabled={isDisabled}
                  onClick={() => onToggle(vehicle.id)}
                  aria-pressed={isSelected}
                  className={`group flex min-w-0 gap-3 border p-2.5 text-left transition ${
                    isSelected
                      ? "border-[#151613] bg-[#f0efe9]"
                      : "border-[#151613]/10 bg-white hover:border-[#151613]/40"
                  } ${
                    isDisabled
                      ? "cursor-not-allowed opacity-40"
                      : "cursor-pointer"
                  }`}
                >
                  <div className="relative h-[82px] w-[108px] shrink-0 overflow-hidden bg-[#e8e7e1]">
                    <img
                      src={vehicle.image}
                      alt={`${vehicle.brand} ${vehicle.model}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {isSelected && (
                      <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center bg-[#f5c400] text-[11px] font-bold text-[#151613]">
                        ✓
                      </span>
                    )}
                  </div>

                  <span className="flex min-w-0 flex-1 flex-col justify-center">
                    <span className="text-[8px] font-bold uppercase tracking-[.12em] text-[#85877e]">
                      {vehicle.brand}
                    </span>
                    <span className="mt-1 truncate text-[13px] font-semibold text-[#20221e]">
                      {vehicle.model}
                    </span>
                    <span className="mt-1 truncate text-[9px] text-[#77796f]">
                      {vehicle.version}
                    </span>
                    <span className="mt-2 text-[9px] text-[#77796f]">
                      {vehicle.year} · {formatVehicleMileage(vehicle.mileage)} km
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="border border-dashed border-[#151613]/20 px-5 py-12 text-center">
            <p className="m-0 text-[13px] font-semibold text-[#20221e]">
              No encontramos vehículos
            </p>
            <p className="mb-0 mt-2 text-[10px] text-[#85877e]">
              Probá con otra marca, modelo o categoría.
            </p>
          </div>
        )}

        {filteredVehicles.length > 12 && (
          <p className="mb-0 mt-4 text-center text-[9px] text-[#85877e]">
            Mostrando 12 de {filteredVehicles.length} resultados. Refiná la
            búsqueda para encontrar tu vehículo.
          </p>
        )}
      </div>
    </section>
  );
}