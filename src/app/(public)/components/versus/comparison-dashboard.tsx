"use client";

import { useMemo, useState } from "react";
import type { Vehicle } from "../catalog/vehicles-data";
import {
  formatVehicleMileage,
  formatVehiclePrice,
} from "../catalog/vehicles-data";
import ComparisonVisuals from "./comparison-visuals";

type ComparisonRow = {
  group: string;
  label: string;
  values: string[];
  winnerIndex?: number;
};

function buildRows(vehicles: Vehicle[]): ComparisonRow[] {
  const prices = vehicles.map((vehicle) => vehicle.price);
  const years = vehicles.map((vehicle) => vehicle.year);
  const mileages = vehicles.map((vehicle) => vehicle.mileage);

  const lowestPrice = Math.min(...prices);
  const newestYear = Math.max(...years);
  const lowestMileage = Math.min(...mileages);

  return [
    {
      group: "Información general",
      label: "Marca",
      values: vehicles.map((v) => v.brand),
    },
    {
      group: "Información general",
      label: "Modelo",
      values: vehicles.map((v) => v.model),
    },
    {
      group: "Información general",
      label: "Versión",
      values: vehicles.map((v) => v.version || "No informado"),
    },
    {
      group: "Información general",
      label: "Categoría",
      values: vehicles.map((v) => v.category),
    },
    {
      group: "Información general",
      label: "Año",
      values: vehicles.map((v) => String(v.year)),
      winnerIndex: years.indexOf(newestYear),
    },
    {
      group: "Información económica",
      label: "Precio",
      values: vehicles.map((v) => formatVehiclePrice(v.price)),
      winnerIndex: prices.indexOf(lowestPrice),
    },
    {
      group: "Uso y recorrido",
      label: "Kilometraje",
      values: vehicles.map(
        (v) => `${formatVehicleMileage(v.mileage)} km`,
      ),
      winnerIndex: mileages.indexOf(lowestMileage),
    },
  ];
}

function DifferenceSummary({ vehicles }: { vehicles: Vehicle[] }) {
  const minPrice = Math.min(...vehicles.map((v) => v.price));
  const maxPrice = Math.max(...vehicles.map((v) => v.price));
  const minMileage = Math.min(...vehicles.map((v) => v.mileage));
  const maxMileage = Math.max(...vehicles.map((v) => v.mileage));
  const newestYear = Math.max(...vehicles.map((v) => v.year));

  const priceDifference = maxPrice - minPrice;
  const mileageDifference = maxMileage - minMileage;

  return (
    <section className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <article className="border border-[#151613]/10 bg-[#fffefa] p-5">
        <p className="m-0 text-[9px] font-bold tracking-[.12em] text-[#85877e]">
          DIFERENCIA DE PRECIO
        </p>
        <p className="mb-0 mt-3 text-[23px] font-semibold tracking-[-.06em] text-[#20221e]">
          {formatVehiclePrice(priceDifference)}
        </p>
        <p className="mb-0 mt-2 text-[9px] text-[#77796f]">
          Entre el más económico y el más caro.
        </p>
      </article>

      <article className="border border-[#151613]/10 bg-[#fffefa] p-5">
        <p className="m-0 text-[9px] font-bold tracking-[.12em] text-[#85877e]">
          DIFERENCIA DE RECORRIDO
        </p>
        <p className="mb-0 mt-3 text-[23px] font-semibold tracking-[-.06em] text-[#20221e]">
          {new Intl.NumberFormat("es-AR").format(mileageDifference)} km
        </p>
        <p className="mb-0 mt-2 text-[9px] text-[#77796f]">
          Diferencia entre kilometrajes.
        </p>
      </article>

      <article className="border border-[#151613]/10 bg-[#fffefa] p-5">
        <p className="m-0 text-[9px] font-bold tracking-[.12em] text-[#85877e]">
          MODELO MÁS RECIENTE
        </p>
        <p className="mb-0 mt-3 text-[23px] font-semibold tracking-[-.06em] text-[#20221e]">
          {newestYear}
        </p>
        <p className="mb-0 mt-2 text-[9px] text-[#77796f]">
          Año más alto entre los seleccionados.
        </p>
      </article>

      <article className="border border-[#151613]/10 bg-[#fffefa] p-5">
        <p className="m-0 text-[9px] font-bold tracking-[.12em] text-[#85877e]">
          VEHÍCULOS COMPARADOS
        </p>
        <p className="mb-0 mt-3 text-[23px] font-semibold tracking-[-.06em] text-[#20221e]">
          {vehicles.length}
        </p>
        <p className="mb-0 mt-2 text-[9px] text-[#77796f]">
          Comparación simultánea.
        </p>
      </article>
    </section>
  );
}

export default function ComparisonDashboard({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  const rows = useMemo(() => buildRows(vehicles), [vehicles]);

  const differentRows = rows.filter(
    (row) => new Set(row.values).size > 1,
  );

  const visibleRows = onlyDifferences ? differentRows : rows;

  const differences = [
    {
      label: "Precio",
      value: formatVehiclePrice(
        Math.max(...vehicles.map((v) => v.price)) -
          Math.min(...vehicles.map((v) => v.price)),
      ),
      description: "Diferencia entre el precio más alto y el más bajo.",
    },
    {
      label: "Kilometraje",
      value: `${new Intl.NumberFormat("es-AR").format(
        Math.max(...vehicles.map((v) => v.mileage)) -
          Math.min(...vehicles.map((v) => v.mileage)),
      )} km`,
      description: "Diferencia entre el mayor y el menor recorrido.",
    },
  ];

  return (
    <section id="comparacion" className="scroll-mt-[155px]">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
            PASO 02
          </p>
          <h2 className="m-0 text-[25px] font-semibold tracking-[-.055em] text-[#20221e]">
            Comparación de vehículos
          </h2>
          <p className="mb-0 mt-2 text-[11px] text-[#77796f]">
            Analizá los datos y encontrá las diferencias.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setOnlyDifferences((current) => !current)}
          aria-pressed={onlyDifferences}
          className={`border px-4 py-3 text-[10px] font-semibold transition ${
            onlyDifferences
              ? "border-[#151613] bg-[#151613] text-white"
              : "border-[#151613]/20 bg-transparent text-[#55574f] hover:border-[#151613]"
          }`}
        >
          {onlyDifferences
            ? "✓ Mostrando diferencias"
            : "Mostrar solo diferencias"}
        </button>
      </div>

      <DifferenceSummary vehicles={vehicles} />

      <ComparisonVisuals vehicles={vehicles} />

      <div className="mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
              DATOS DETALLADOS
            </p>
            <h3 className="m-0 text-[21px] font-semibold tracking-[-.045em] text-[#20221e]">
              Ficha comparativa
            </h3>
          </div>
          <span className="text-[9px] text-[#85877e]">
            {visibleRows.length} características visibles
          </span>
        </div>

        <div className="overflow-x-auto border border-[#151613]/10 bg-[#fffefa]">
          <table className="w-full min-w-[620px] border-collapse text-left">
            <thead>
              <tr className="bg-[#e8e7e1]">
                <th className="w-[175px] px-4 py-4 text-[9px] font-bold tracking-[.12em] text-[#77796f]">
                  CARACTERÍSTICA
                </th>
                {vehicles.map((vehicle) => (
                  <th
                    key={vehicle.id}
                    className="min-w-[145px] px-4 py-4 text-[10px] font-bold text-[#20221e]"
                  >
                    {vehicle.brand} {vehicle.model}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {visibleRows.map((row, index) => {
                const isDifferent = new Set(row.values).size > 1;

                return (
                  <tr
                    key={`${row.group}-${row.label}`}
                    className={`border-t border-[#151613]/[.08] ${
                      index % 2 === 0 ? "bg-white" : "bg-[#f8f7f3]"
                    }`}
                  >
                    <th
                      scope="row"
                      className="px-4 py-4 text-[10px] font-medium text-[#77796f]"
                    >
                      {row.label}
                      {row.group && (
                        <span className="mt-1 block text-[8px] font-normal text-[#a0a197]">
                          {row.group}
                        </span>
                      )}
                    </th>

                    {row.values.map((value, valueIndex) => {
                      const isWinner =
                        row.winnerIndex === valueIndex && isDifferent;

                      return (
                        <td
                          key={`${row.label}-${valueIndex}`}
                          className={`px-4 py-4 text-[11px] ${
                            isWinner
                              ? "font-bold text-[#526c5c]"
                              : "font-medium text-[#20221e]"
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            {value}
                            {isWinner && (
                              <span
                                className="text-[9px]"
                                title="Valor destacado en esta característica"
                              >
                                ↑
                              </span>
                            )}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {onlyDifferences && differentRows.length === 0 && (
          <p className="mt-3 text-[10px] text-[#77796f]">
            No hay diferencias en los datos disponibles.
          </p>
        )}
      </div>

      <div className="mt-10">
        <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
          RESUMEN DE DIFERENCIAS
        </p>
        <h3 className="m-0 text-[21px] font-semibold tracking-[-.045em] text-[#20221e]">
          Lo que cambia entre ellos
        </h3>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {differences.map((item) => (
            <article
              key={item.label}
              className="flex items-center justify-between gap-4 border border-[#151613]/10 bg-[#fffefa] p-5"
            >
              <div>
                <p className="m-0 text-[11px] font-semibold text-[#20221e]">
                  {item.label}
                </p>
                <p className="mb-0 mt-2 text-[9px] text-[#85877e]">
                  {item.description}
                </p>
              </div>
              <strong className="shrink-0 text-[14px] text-[#20221e]">
                {item.value}
              </strong>
            </article>
          ))}
        </div>
      </div>

      <p className="mb-0 mt-8 border-l-2 border-[#f5c400] bg-[#e8e7e1]/60 px-4 py-4 text-[10px] leading-[1.8] text-[#77796f]">
        La comparación se realiza sobre la información disponible de cada
        vehículo. Los datos que no estén informados no se consideran ventajas
        ni desventajas. Los indicadores visuales no reemplazan la revisión
        técnica ni la consulta de las condiciones particulares.
      </p>
    </section>
  );
}