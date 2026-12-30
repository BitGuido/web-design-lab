import type { Vehicle } from "../catalog/vehicles-data";
import { formatVehiclePrice } from "../catalog/vehicles-data";
import { getFeatureDisplayValue } from "../catalog/vehicle-features";

const COLORS = ["#d1a900", "#647c70", "#85877e"];

type Metric = {
  slug: string;
  label: string;
  unit: string;
  lowerIsBetter?: boolean;
  format?: (value: number) => string;
};

const METRICS: Metric[] = [
  {
    slug: "potencia",
    label: "Potencia",
    unit: "CV",
  },
  {
    slug: "torque",
    label: "Torque",
    unit: "Nm",
  },
  {
    slug: "cilindrada",
    label: "Cilindrada",
    unit: "cc",
  },
  {
    slug: "consumo-mixto",
    label: "Consumo mixto",
    unit: "L/100 km",
    lowerIsBetter: true,
  },
  {
    slug: "capacidad-tanque",
    label: "Capacidad del tanque",
    unit: "litros",
  },
];

function getNumericFeature(
  vehicle: Vehicle,
  slug: string,
): number | null {
  const feature = vehicle.features.find(
    (item) => item.slug === slug,
  );

  if (!feature) return null;

  if (feature.dataType === "NUMBER") {
    return feature.numberValue;
  }

  if (feature.dataType === "DECIMAL") {
    return feature.decimalValue;
  }

  return null;
}

function getEquipmentCount(
  vehicle: Vehicle,
  groupSlug: string,
): number {
  return vehicle.features.filter((feature) => {
    if (feature.group.slug !== groupSlug) return false;

    if (feature.dataType === "BOOLEAN") {
      return feature.booleanValue === true;
    }

    if (feature.dataType === "SELECT") {
      return Boolean(feature.selectedOption);
    }

    if (feature.dataType === "MULTI_SELECT") {
      return feature.selectedOptions.length > 0;
    }

    return false;
  }).length;
}

function MetricBars({
  vehicles,
  title,
  description,
  values,
  format,
  lowerIsBetter = false,
}: {
  vehicles: Vehicle[];
  title: string;
  description: string;
  values: (number | null)[];
  format: (value: number) => string;
  lowerIsBetter?: boolean;
}) {
  const validValues = values.filter(
    (value): value is number => value !== null,
  );

  if (validValues.length < 2) return null;

  const min = Math.min(...validValues);
  const max = Math.max(...validValues);
  const range = max - min;

  return (
    <article className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="m-0 text-[13px] font-semibold text-[#20221e]">
            {title}
          </h3>
          <p className="mb-0 mt-2 text-[9px] leading-5 text-[#85877e]">
            {description}
          </p>
        </div>

        <span className="shrink-0 bg-[#f2f1ed] px-2 py-1 text-[8px] text-[#77796f]">
          {validValues.length}/{vehicles.length}
        </span>
      </div>

      <div className="mt-7 flex flex-col gap-5">
        {vehicles.map((vehicle, index) => {
          const value = values[index];
          const normalized =
            value === null
              ? 0
              : range === 0
                ? 100
                : lowerIsBetter
                  ? ((max - value) / range) * 100
                  : ((value - min) / range) * 100;

          return (
            <div key={vehicle.id}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="truncate text-[10px] font-semibold text-[#55574f]">
                  {vehicle.brand} {vehicle.model}
                </span>

                <span className="shrink-0 text-[10px] font-bold text-[#20221e]">
                  {value === null ? "Sin datos" : format(value)}
                </span>
              </div>

              <div className="h-[9px] overflow-hidden bg-[#e9e8e2]">
                {value !== null && (
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${Math.max(normalized, 4)}%`,
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mb-0 mt-5 border-t border-[#151613]/[.08] pt-3 text-[8px] leading-5 text-[#85877e]">
        {lowerIsBetter
          ? "Una barra mayor representa un valor más bajo."
          : "Una barra mayor representa un valor más alto."}
        {" "}La escala es relativa a los vehículos seleccionados.
      </p>
    </article>
  );
}

function PriceMileageChart({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  if (vehicles.length < 2) return null;

  const minPrice = Math.min(...vehicles.map((v) => v.price));
  const maxPrice = Math.max(...vehicles.map((v) => v.price));
  const minMileage = Math.min(...vehicles.map((v) => v.mileage));
  const maxMileage = Math.max(...vehicles.map((v) => v.mileage));

  const x = (value: number) =>
    48 +
    ((value - minMileage) /
      Math.max(maxMileage - minMileage, 1)) *
      270;

  const y = (value: number) =>
    180 -
    ((value - minPrice) /
      Math.max(maxPrice - minPrice, 1)) *
      145;

  return (
    <article className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <h3 className="m-0 text-[13px] font-semibold text-[#20221e]">
        Precio frente a kilometraje
      </h3>

      <p className="mb-0 mt-2 text-[9px] leading-5 text-[#85877e]">
        Cada punto representa un vehículo. Permite detectar diferencias
        entre precio y recorrido.
      </p>

      <div className="mt-5 overflow-hidden">
        <svg
          viewBox="0 0 350 225"
          className="w-full"
          role="img"
          aria-label="Gráfico de precio y kilometraje"
        >
          {[0, 0.25, 0.5, 0.75, 1].map((fraction) => (
            <line
              key={fraction}
              x1="48"
              x2="318"
              y1={180 - fraction * 145}
              y2={180 - fraction * 145}
              stroke="#e8e7e1"
              strokeDasharray="3 4"
            />
          ))}

          <line x1="48" y1="25" x2="48" y2="180" stroke="#c9c8c0" />
          <line x1="48" y1="180" x2="318" y2="180" stroke="#c9c8c0" />

          {vehicles.map((vehicle, index) => (
            <g key={vehicle.id}>
              <circle
                cx={x(vehicle.mileage)}
                cy={y(vehicle.price)}
                r="7"
                fill={COLORS[index % COLORS.length]}
                stroke="#fffefa"
                strokeWidth="2"
              />

              <text
                x={x(vehicle.mileage)}
                y={y(vehicle.price) - 12}
                textAnchor="middle"
                fontSize="9"
                fill="#55574f"
              >
                {vehicle.brand}
              </text>
            </g>
          ))}

          <text x="180" y="213" textAnchor="middle" fontSize="10" fill="#77796f">
            Kilometraje →
          </text>

          <text
            x="12"
            y="105"
            transform="rotate(-90 12 105)"
            textAnchor="middle"
            fontSize="10"
            fill="#77796f"
          >
            Precio →
          </text>
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
        {vehicles.map((vehicle, index) => (
          <span
            key={vehicle.id}
            className="flex items-center gap-2 text-[9px] text-[#55574f]"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: COLORS[index % COLORS.length],
              }}
            />
            {vehicle.brand} {vehicle.model}
          </span>
        ))}
      </div>
    </article>
  );
}

function EquipmentComparison({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  const groups = [
    {
      slug: "seguridad",
      label: "Seguridad",
    },
    {
      slug: "confort",
      label: "Confort",
    },
    {
      slug: "entretenimiento",
      label: "Tecnología",
    },
    {
      slug: "exterior",
      label: "Exterior",
    },
    {
      slug: "interior",
      label: "Interior",
    },
  ];

  const availableGroups = groups.filter((group) =>
    vehicles.some((vehicle) =>
      vehicle.features.some(
        (feature) => feature.group.slug === group.slug,
      ),
    ),
  );

  if (availableGroups.length === 0) return null;

  return (
    <article className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <h3 className="m-0 text-[13px] font-semibold text-[#20221e]">
        Equipamiento disponible
      </h3>

      <p className="mb-0 mt-2 text-[9px] leading-5 text-[#85877e]">
        Cantidad de características positivas informadas por categoría.
        No representa una calificación de calidad.
      </p>

      <div className="mt-6 space-y-6">
        {availableGroups.map((group) => {
          const values = vehicles.map((vehicle) =>
            getEquipmentCount(vehicle, group.slug),
          );

          const max = Math.max(...values, 1);

          return (
            <div key={group.slug}>
              <p className="mb-3 text-[10px] font-semibold text-[#55574f]">
                {group.label}
              </p>

              <div className="space-y-3">
                {vehicles.map((vehicle, index) => (
                  <div
                    key={vehicle.id}
                    className="flex items-center gap-3"
                  >
                    <span className="w-[105px] shrink-0 truncate text-[9px] text-[#77796f]">
                      {vehicle.brand} {vehicle.model}
                    </span>

                    <div className="h-[8px] flex-1 overflow-hidden bg-[#e9e8e2]">
                      <div
                        className="h-full"
                        style={{
                          width: `${(values[index] / max) * 100}%`,
                          backgroundColor: COLORS[index % COLORS.length],
                        }}
                      />
                    </div>

                    <span className="w-5 text-right text-[9px] font-bold text-[#20221e]">
                      {values[index]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

export default function ComparisonVisuals({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  if (vehicles.length < 2) return null;

  const availableMetrics = METRICS.filter((metric) =>
    vehicles.filter(
      (vehicle) =>
        getNumericFeature(vehicle, metric.slug) !== null,
    ).length >= 2,
  );

  return (
    <section className="mt-10">
      <div className="mb-5">
        <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
          ANÁLISIS VISUAL
        </p>

        <h2 className="m-0 text-[25px] font-semibold tracking-[-.055em] text-[#20221e]">
          Comparación de características
        </h2>

        <p className="mb-0 mt-2 max-w-[650px] text-[11px] leading-6 text-[#77796f]">
          Gráficos construidos a partir de los datos técnicos disponibles.
          Las características sin información suficiente no se muestran.
        </p>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <MetricBars
          vehicles={vehicles}
          title="Precio"
          description="Comparación económica de los vehículos."
          values={vehicles.map((vehicle) => vehicle.price)}
          format={formatVehiclePrice}
          lowerIsBetter
        />

        <MetricBars
          vehicles={vehicles}
          title="Kilometraje"
          description="Recorrido registrado de cada vehículo."
          values={vehicles.map((vehicle) => vehicle.mileage)}
          format={(value) =>
            `${new Intl.NumberFormat("es-AR").format(value)} km`
          }
          lowerIsBetter
        />

        {availableMetrics.map((metric) => (
          <MetricBars
            key={metric.slug}
            vehicles={vehicles}
            title={metric.label}
            description={`Comparación de ${metric.label.toLowerCase()}.`}
            values={vehicles.map((vehicle) =>
              getNumericFeature(vehicle, metric.slug),
            )}
            format={(value) => `${value} ${metric.unit}`}
            lowerIsBetter={metric.lowerIsBetter}
          />
        ))}

        <PriceMileageChart vehicles={vehicles} />
        <EquipmentComparison vehicles={vehicles} />
      </div>

      <p className="mb-0 mt-5 border-l-2 border-[#f5c400] bg-[#e8e7e1]/60 px-4 py-4 text-[9px] leading-6 text-[#77796f]">
        Los gráficos no asignan ventajas a datos desconocidos. La cantidad
        de equipamiento informado no equivale a una evaluación de seguridad
        ni de calidad.
      </p>
    </section>
  );
}