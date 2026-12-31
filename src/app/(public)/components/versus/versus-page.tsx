"use client";

import { useMemo, useState } from "react";
import {
  vehicles,
  formatVehiclePrice,
  type Vehicle,
} from "../catalog/vehicles-data";
import VersusHero from "./versus-hero";
import VehicleSearch from "./vehicle-search";
import ComparisonDashboard from "./comparison-dashboard";
import Link from "next/link";
import { getVehicleHref } from "../catalog/vehicles-data";

function SelectedVehicle({
  vehicle,
  onRemove,
}: {
  vehicle: Vehicle;
  onRemove: () => void;
}) {
  return (
    <article className="flex min-w-0 items-center gap-3 border border-[#151613]/10 bg-[#fffefa] p-2.5">
      <img
        src={vehicle.image}
        alt={`${vehicle.brand} ${vehicle.model}`}
        className="h-[65px] w-[85px] shrink-0 object-cover"
      />

      <div className="min-w-0 flex-1">
        <p className="m-0 text-[8px] font-bold uppercase tracking-[.12em] text-[#85877e]">
          {vehicle.brand}
        </p>
        <h3 className="mb-0 mt-1 truncate text-[12px] font-semibold text-[#20221e]">
          {vehicle.model}
        </h3>
        <p className="mb-0 mt-1 truncate text-[9px] text-[#77796f]">
          {vehicle.version} · {vehicle.year}
        </p>
        <p className="mb-0 mt-1 text-[10px] font-bold text-[#20221e]">
          {formatVehiclePrice(vehicle.price)}
        </p>
      </div>

      <Link
        href={getVehicleHref(vehicle)}
        className="mt-2 inline-flex items-center gap-1 text-[9px] font-semibold text-[#77796f] transition hover:text-[#9b8410]"
      >
        Ver ficha del vehículo
        <span aria-hidden="true">↗</span>
      </Link>

      <button
        type="button"
        onClick={onRemove}
        className="grid h-8 w-8 shrink-0 place-items-center border border-[#151613]/10 text-[15px] text-[#77796f] transition hover:border-[#151613] hover:text-[#151613]"
        aria-label={`Quitar ${vehicle.brand} ${vehicle.model}`}
      >
        ×
      </button>
    </article>
  );
}

export default function VersusPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const categories = useMemo(
    () =>
      Array.from(new Set(vehicles.map((vehicle) => vehicle.category))).sort(),
    [],
  );

  const selectedVehicles = useMemo(
    () =>
      selectedIds
        .map((id) => vehicles.find((vehicle) => vehicle.id === id))
        .filter((vehicle): vehicle is Vehicle => Boolean(vehicle)),
    [selectedIds],
  );

  function toggleVehicle(id: number) {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.filter((selectedId) => selectedId !== id);
      }

      if (current.length >= 3) return current;

      return [...current, id];
    });
  }

  function clearSelection() {
    setSelectedIds([]);
  }

  function goToComparison() {
    document.getElementById("comparacion")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <div className="min-h-screen bg-[#f2f1ed] text-[#151613]">
      <VersusHero />

      <div className="mx-auto max-w-[1500px] px-5 py-9 sm:px-9 sm:py-12 lg:px-[max(5.5vw,28px)]">
        <VehicleSearch
          vehicles={vehicles}
          selectedIds={selectedIds}
          query={query}
          category={category}
          categories={categories}
          onQueryChange={setQuery}
          onCategoryChange={setCategory}
          onToggle={toggleVehicle}
        />

        <section className="mt-5 border border-[#151613]/10 bg-[#e8e7e1] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
                TU SELECCIÓN
              </p>
              <h2 className="m-0 text-[20px] font-semibold tracking-[-.045em] text-[#20221e]">
                Vehículos para comparar
              </h2>
            </div>

            {selectedVehicles.length > 0 && (
              <button
                type="button"
                onClick={clearSelection}
                className="text-[9px] font-semibold text-[#77796f] underline underline-offset-4 hover:text-[#151613]"
              >
                Limpiar selección
              </button>
            )}
          </div>

          {selectedVehicles.length > 0 ? (
            <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {selectedVehicles.map((vehicle) => (
                <SelectedVehicle
                  key={vehicle.id}
                  vehicle={vehicle}
                  onRemove={() => toggleVehicle(vehicle.id)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-5 border border-dashed border-[#151613]/20 px-4 py-7 text-center">
              <p className="m-0 text-[11px] text-[#77796f]">
                Todavía no seleccionaste ningún vehículo.
              </p>
              <p className="mb-0 mt-2 text-[9px] text-[#999a91]">
                Elegí al menos dos para comenzar la comparación.
              </p>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#151613]/10 pt-5">
            <p className="m-0 text-[10px] text-[#77796f]">
              {selectedVehicles.length < 2
                ? `Te falta seleccionar ${2 - selectedVehicles.length} vehículo${
                    2 - selectedVehicles.length === 1 ? "" : "s"
                  }.`
                : "Tu comparación está lista."}
            </p>

            <button
              type="button"
              disabled={selectedVehicles.length < 2}
              onClick={goToComparison}
              className="inline-flex h-[45px] items-center gap-5 bg-[#f5c400] px-5 text-[10px] font-bold text-[#151613] transition hover:bg-[#ffda36] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Comparar vehículos
              <span className="text-base" aria-hidden="true">
                ↓
              </span>
            </button>
          </div>
        </section>

        {selectedVehicles.length >= 2 ? (
          <div className="mt-12">
            <ComparisonDashboard vehicles={selectedVehicles} />
          </div>
        ) : (
          <section className="mt-12 border border-[#151613]/10 bg-[#fffefa] px-6 py-12 text-center">
            <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
              TU PRÓXIMA DECISIÓN
            </p>
            <h2 className="m-0 text-[25px] font-semibold tracking-[-.055em] text-[#20221e]">
              Primero, elegí qué vehículos querés comparar.
            </h2>
            <p className="mx-auto mb-0 mt-3 max-w-[470px] text-[11px] leading-[1.8] text-[#77796f]">
              Cuando selecciones dos o tres vehículos, vas a poder analizar
              sus precios, años, kilometrajes y diferencias en un solo lugar.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}