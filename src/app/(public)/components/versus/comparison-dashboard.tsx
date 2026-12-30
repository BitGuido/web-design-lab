"use client";

import { useMemo, useState } from "react";
import type { Vehicle } from "../catalog/vehicles-data";
import {
  formatVehicleMileage,
  formatVehiclePrice,
} from "../catalog/vehicles-data";
import { getFeatureDisplayValue } from "../catalog/vehicle-features";
import ComparisonVisuals from "./comparison-visuals";

type ComparisonRow = {
  key: string;
  group: string;
  groupPosition: number;
  label: string;
  values: string[];
  winnerIndex?: number;
};

const NOT_INFORMED = "No informado";

function getFeatureValue(
  vehicle: Vehicle,
  featureSlug: string,
): string {
  const feature = vehicle.features.find(
    (item) => item.slug === featureSlug,
  );

  if (!feature) return NOT_INFORMED;

  const value = getFeatureDisplayValue(feature);

  return value || NOT_INFORMED;
}

function buildRows(vehicles: Vehicle[]): ComparisonRow[] {
  const prices = vehicles.map((vehicle) => vehicle.price);
  const years = vehicles.map((vehicle) => vehicle.year);
  const mileages = vehicles.map((vehicle) => vehicle.mileage);

  const lowestPrice = Math.min(...prices);
  const newestYear = Math.max(...years);
  const lowestMileage = Math.min(...mileages);

  const basicRows: ComparisonRow[] = [
    {
      key: "brand",
      group: "Información general",
      groupPosition: -3,
      label: "Marca",
      values: vehicles.map((vehicle) => vehicle.brand),
    },
    {
      key: "model",
      group: "Información general",
      groupPosition: -3,
      label: "Modelo",
      values: vehicles.map((vehicle) => vehicle.model),
    },
    {
      key: "version",
      group: "Información general",
      groupPosition: -3,
      label: "Versión",
      values: vehicles.map(
        (vehicle) => vehicle.version || NOT_INFORMED,
      ),
    },
    {
      key: "category",
      group: "Información general",
      groupPosition: -3,
      label: "Categoría",
      values: vehicles.map(
        (vehicle) => vehicle.category || NOT_INFORMED,
      ),
    },
    {
      key: "year",
      group: "Información general",
      groupPosition: -3,
      label: "Año",
      values: vehicles.map((vehicle) => String(vehicle.year)),
      winnerIndex: years.indexOf(newestYear),
    },
    {
      key: "price",
      group: "Información económica",
      groupPosition: -2,
      label: "Precio",
      values: vehicles.map((vehicle) =>
        formatVehiclePrice(vehicle.price),
      ),
      winnerIndex: prices.indexOf(lowestPrice),
    },
    {
      key: "mileage",
      group: "Uso y recorrido",
      groupPosition: -1,
      label: "Kilometraje",
      values: vehicles.map(
        (vehicle) =>
          `${formatVehicleMileage(vehicle.mileage)} km`,
      ),
      winnerIndex: mileages.indexOf(lowestMileage),
    },
  ];

  // Reunimos todas las características presentes en los vehículos.
  // Así, una característica informada en uno también aparece en los demás.
  const featureMap = new Map<
    string,
    {
      slug: string;
      name: string;
      group: string;
      groupPosition: number;
    }
  >();

  for (const vehicle of vehicles) {
    for (const feature of vehicle.features) {
      if (!featureMap.has(feature.slug)) {
        featureMap.set(feature.slug, {
          slug: feature.slug,
          name: feature.name,
          group: feature.group.name,
          groupPosition: feature.group.position,
        });
      }
    }
  }

  const featureRows: ComparisonRow[] = Array.from(
    featureMap.values(),
  ).map((definition) => ({
    key: `feature-${definition.slug}`,
    group: definition.group,
    groupPosition: definition.groupPosition,
    label: definition.name,
    values: vehicles.map((vehicle) =>
      getFeatureValue(vehicle, definition.slug),
    ),
  }));

  return [...basicRows, ...featureRows].sort(
    (a, b) =>
      a.groupPosition - b.groupPosition ||
      a.label.localeCompare(b.label, "es"),
  );
}

function DifferenceSummary({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  const prices = vehicles.map((vehicle) => vehicle.price);
  const mileages = vehicles.map((vehicle) => vehicle.mileage);
  const years = vehicles.map((vehicle) => vehicle.year);

  const priceDifference = Math.max(...prices) - Math.min(...prices);
  const mileageDifference =
    Math.max(...mileages) - Math.min(...mileages);
  const newestYear = Math.max(...years);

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
          {formatVehicleMileage(mileageDifference)} km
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

  const rows = useMemo(
    () => buildRows(vehicles),
    [vehicles],
  );

  const differentRows = useMemo(
    () =>
      rows.filter(
        (row) => new Set(row.values).size > 1,
      ),
    [rows],
  );

  const visibleRows = onlyDifferences ? differentRows : rows;

  const groupedRows = useMemo(() => {
    const groups = new Map<string, ComparisonRow[]>();

    for (const row of visibleRows) {
      const current = groups.get(row.group) ?? [];
      current.push(row);
      groups.set(row.group, current);
    }

    return Array.from(groups.entries());
  }, [visibleRows]);

  if (vehicles.length < 2) return null;

  const priceDifference =
    Math.max(...vehicles.map((vehicle) => vehicle.price)) -
    Math.min(...vehicles.map((vehicle) => vehicle.price));

  const mileageDifference =
    Math.max(...vehicles.map((vehicle) => vehicle.mileage)) -
    Math.min(...vehicles.map((vehicle) => vehicle.mileage));

  const differences = [
    {
      label: "Precio",
      value: formatVehiclePrice(priceDifference),
      description:
        "Diferencia entre el precio más alto y el más bajo.",
    },
    {
      label: "Kilometraje",
      value: `${formatVehicleMileage(mileageDifference)} km`,
      description:
        "Diferencia entre el mayor y el menor recorrido.",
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
          onClick={() =>
            setOnlyDifferences((current) => !current)
          }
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

            {groupedRows.map(([group, groupRows]) => (
              <tbody key={group}>
                <tr className="border-t border-[#151613]/10 bg-[#f0efe9]">
                  <th
                    colSpan={vehicles.length + 1}
                    className="px-4 py-3 text-left text-[9px] font-bold tracking-[.13em] text-[#55574f]"
                  >
                    {group.toUpperCase()}
                  </th>
                </tr>

                {groupRows.map((row, index) => {
                  const isDifferent =
                    new Set(row.values).size > 1;

                  return (
                    <tr
                      key={row.key}
                      className={`border-t border-[#151613]/[.08] ${
                        index % 2 === 0
                          ? "bg-white"
                          : "bg-[#f8f7f3]"
                      }`}
                    >
                      <th
                        scope="row"
                        className="px-4 py-4 text-[10px] font-medium text-[#77796f]"
                      >
                        {row.label}
                      </th>

                      {row.values.map((value, valueIndex) => {
                        const isWinner =
                          row.winnerIndex === valueIndex &&
                          isDifferent;

                        const isMissing = value === NOT_INFORMED;

                        return (
                          <td
                            key={`${row.key}-${valueIndex}`}
                            className={`px-4 py-4 text-[11px] ${
                              isWinner
                                ? "font-bold text-[#526c5c]"
                                : isMissing
                                  ? "font-normal italic text-[#a0a197]"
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
            ))}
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
        vehículo. Los datos que no estén informados no se consideran
        ventajas ni desventajas. Los indicadores visuales no reemplazan
        la revisión técnica ni la consulta de las condiciones particulares.
      </p>
    </section>
  );
}