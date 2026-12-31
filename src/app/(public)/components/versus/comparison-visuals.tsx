import type { Vehicle } from "../catalog/vehicles-data";
import { formatVehiclePrice } from "../catalog/vehicles-data";

const COLORS = [
  "var(--vc-chart-1)",
  "var(--vc-chart-2)",
  "var(--vc-chart-3)",
];

type Metric = {
  slug: string;
  label: string;
  unit: string;
  lowerIsBetter?: boolean;
};

const METRICS: Metric[] = [
  { slug: "potencia", label: "Potencia", unit: "CV" },
  { slug: "torque", label: "Torque", unit: "Nm" },
  { slug: "cilindrada", label: "Cilindrada", unit: "cc" },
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

function getNumericFeature(vehicle: Vehicle, slug: string): number | null {
  const feature = vehicle.features.find((item) => item.slug === slug);

  if (!feature) return null;

  if (feature.dataType === "NUMBER") return feature.numberValue;
  if (feature.dataType === "DECIMAL") return feature.decimalValue;

  return null;
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("es-AR", {
    maximumFractionDigits: 1,
  }).format(value);
}

function VehicleLegend({ vehicles }: { vehicles: Vehicle[] }) {
  return (
    <div className="flex flex-wrap gap-x-5 gap-y-3">
      {vehicles.map((vehicle, index) => (
        <span
          key={vehicle.id}
          className="flex items-center gap-2 text-[10px] text-[#55574f]"
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: COLORS[index % COLORS.length] }}
          />
          {vehicle.brand} {vehicle.model}
        </span>
      ))}
    </div>
  );
}

function QuickOverview({ vehicles }: { vehicles: Vehicle[] }) {
  const prices = vehicles.map((vehicle) => vehicle.price);
  const mileages = vehicles.map((vehicle) => vehicle.mileage);

  const cheapest = vehicles.reduce((best, vehicle) =>
    vehicle.price < best.price ? vehicle : best,
  );

  const lowestMileage = vehicles.reduce((best, vehicle) =>
    vehicle.mileage < best.mileage ? vehicle : best,
  );

  const priceDifference = Math.max(...prices) - Math.min(...prices);
  const mileageDifference = Math.max(...mileages) - Math.min(...mileages);

  const items = [
    {
      label: "MENOR PRECIO",
      value: formatVehiclePrice(cheapest.price),
      vehicle: `${cheapest.brand} ${cheapest.model}`,
      detail: "Menor valor publicado",
      icon: "↓",
    },
    {
      label: "MENOR KILOMETRAJE",
      value: `${formatNumber(lowestMileage.mileage)} km`,
      vehicle: `${lowestMileage.brand} ${lowestMileage.model}`,
      detail: "Menor recorrido registrado",
      icon: "↘",
    },
    {
      label: "DIFERENCIA DE PRECIO",
      value: formatVehiclePrice(priceDifference),
      vehicle: "Entre los vehículos",
      detail: "Distancia entre precio mínimo y máximo",
      icon: "↔",
    },
    {
      label: "DIFERENCIA DE RECORRIDO",
      value: `${formatNumber(mileageDifference)} km`,
      vehicle: "Entre los vehículos",
      detail: "Distancia entre kilometrajes",
      icon: "↔",
    },
  ];

  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((item) => (
        <article
          key={item.label}
          className="relative overflow-hidden border border-[#151613]/10 bg-[#fffefa] p-5"
        >
          <div className="flex items-center justify-between">
            <p className="m-0 text-[9px] font-bold tracking-[.13em] text-[#85877e]">
              {item.label}
            </p>
            <span className="text-[19px] text-[#b99b18]">{item.icon}</span>
          </div>

          <p className="mb-0 mt-5 break-words text-[clamp(19px,2vw,25px)] font-semibold tracking-[-.06em] text-[#20221e]">
            {item.value}
          </p>

          <p className="mb-0 mt-2 text-[10px] font-semibold text-[#55574f]">
            {item.vehicle}
          </p>

          <p className="mb-0 mt-1 text-[9px] leading-5 text-[#85877e]">
            {item.detail}
          </p>
        </article>
      ))}
    </div>
  );
}

function MetricComparison({
  vehicles,
  metric,
}: {
  vehicles: Vehicle[];
  metric: Metric;
}) {
  const values = vehicles.map((vehicle) =>
    getNumericFeature(vehicle, metric.slug),
  );

  const valid = values.filter((value): value is number => value !== null);

  if (valid.length < 2) return null;

  const min = Math.min(...valid);
  const max = Math.max(...valid);
  const range = max - min;

  return (
    <article className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="m-0 text-[13px] font-semibold text-[#20221e]">
            {metric.label}
          </h3>
          <p className="mb-0 mt-1 text-[9px] text-[#85877e]">
            Comparación de valores registrados
          </p>
        </div>

        <span className="bg-[#f0efe9] px-2 py-1 text-[9px] text-[#77796f]">
          {valid.length} de {vehicles.length}
        </span>
      </div>

      <div className="mt-7 space-y-5">
        {vehicles.map((vehicle, index) => {
          const value = values[index];

          const percentage =
            value === null
              ? 0
              : range === 0
                ? 100
                : metric.lowerIsBetter
                  ? ((max - value) / range) * 100
                  : ((value - min) / range) * 100;

          return (
            <div key={vehicle.id}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="truncate text-[10px] font-semibold text-[#55574f]">
                  {vehicle.brand} {vehicle.model}
                </span>

                <span className="shrink-0 text-[11px] font-bold text-[#20221e]">
                  {value === null
                    ? "Sin datos"
                    : `${formatNumber(value)} ${metric.unit}`}
                </span>
              </div>

              <div className="h-3 overflow-hidden rounded-sm bg-[#e9e8e2]">
                {value !== null && (
                  <div
                    className="h-full rounded-sm transition-all duration-500"
                    style={{
                      width: `${Math.max(percentage, 3)}%`,
                      backgroundColor: COLORS[index % COLORS.length],
                    }}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mb-0 mt-5 border-t border-[#151613]/10 pt-3 text-[9px] leading-5 text-[#85877e]">
        {metric.lowerIsBetter
          ? "Una barra mayor indica un consumo menor."
          : "Una barra mayor indica un valor superior."}{" "}
        Escala relativa a los vehículos seleccionados.
      </p>
    </article>
  );
}

function PriceMileageChart({ vehicles }: { vehicles: Vehicle[] }) {
  const minPrice = Math.min(...vehicles.map((vehicle) => vehicle.price));
  const maxPrice = Math.max(...vehicles.map((vehicle) => vehicle.price));
  const minMileage = Math.min(...vehicles.map((vehicle) => vehicle.mileage));
  const maxMileage = Math.max(...vehicles.map((vehicle) => vehicle.mileage));

  const x = (value: number) =>
    55 +
    ((value - minMileage) / Math.max(maxMileage - minMileage, 1)) * 280;

  const y = (value: number) =>
    190 -
    ((value - minPrice) / Math.max(maxPrice - minPrice, 1)) * 145;

  return (
    <article className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <div>
        <p className="mb-2 text-[9px] font-bold tracking-[.13em] text-[#85877e]">
          RELACIÓN ENTRE VARIABLES
        </p>

        <h3 className="m-0 text-[15px] font-semibold text-[#20221e]">
          Precio y kilometraje
        </h3>

        <p className="mb-0 mt-2 max-w-[480px] text-[10px] leading-5 text-[#85877e]">
          Observá cómo se distribuyen los vehículos según su precio y
          recorrido. Cada punto representa una unidad.
        </p>
      </div>

      <div className="mt-5">
        <svg
          viewBox="0 0 390 245"
          className="w-full"
          role="img"
          aria-label="Gráfico de dispersión de precio y kilometraje"
        >
          {[0, 0.25, 0.5, 0.75, 1].map((fraction) => (
            <g key={fraction}>
              <line
                x1="55"
                x2="335"
                y1={190 - fraction * 145}
                y2={190 - fraction * 145}
                stroke="var(--vc-chart-grid)"
                strokeDasharray="4 5"
              />
              <text
                x="46"
                y={194 - fraction * 145}
                textAnchor="end"
                fontSize="8"
                fill="var(--vc-chart-axis)"
              >
                {formatNumber(minPrice + (maxPrice - minPrice) * fraction)}
              </text>
            </g>
          ))}

          <line x1="55" y1="35" x2="55" y2="190" stroke="var(--vc-chart-axis)" />
          <line x1="55" y1="190" x2="335" y2="190" stroke="var(--vc-chart-axis)" />

          {vehicles.map((vehicle, index) => (
            <g key={vehicle.id}>
              <circle
                cx={x(vehicle.mileage)}
                cy={y(vehicle.price)}
                r="8"
                fill={COLORS[index % COLORS.length]}
                stroke="var(--vc-chart-point)"
                strokeWidth="2"
              >
                <title>
                  {vehicle.brand} {vehicle.model}: {formatVehiclePrice(vehicle.price)} ·{" "}
                  {formatNumber(vehicle.mileage)} km
                </title>
              </circle>
            </g>
          ))}

          <text x="55" y="207" fontSize="8" fill="var(--vc-chart-axis)">
            {formatNumber(minMileage)}
          </text>

          <text
            x="335"
            y="207"
            textAnchor="end"
            fontSize="8"
            fill="var(--vc-chart-axis)"
          >
            {formatNumber(maxMileage)}
          </text>

          <text
            x="195"
            y="231"
            textAnchor="middle"
            fontSize="10"
            fill="var(--vc-chart-axis)"
          >
            Kilometraje (km) →
          </text>

          <text
            x="12"
            y="112"
            transform="rotate(-90 12 112)"
            textAnchor="middle"
            fontSize="9"
            fill="var(--vc-chart-axis)"
          >
            Precio (ARS)
          </text>
        </svg>
      </div>

      <VehicleLegend vehicles={vehicles} />

      <p className="mb-0 mt-4 border-t border-[#151613]/10 pt-3 text-[9px] leading-5 text-[#85877e]">
        El gráfico muestra una relación entre dos datos, no determina por sí
        solo cuál vehículo es mejor.
      </p>
    </article>
  );
}

function DataAvailability({ vehicles }: { vehicles: Vehicle[] }) {
  const total = vehicles.reduce(
    (sum, vehicle) => sum + vehicle.features.length,
    0,
  );

  return (
    <article className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <p className="mb-2 text-[9px] font-bold tracking-[.13em] text-[#85877e]">
        TRANSPARENCIA DE DATOS
      </p>

      <h3 className="m-0 text-[15px] font-semibold text-[#20221e]">
        Información técnica disponible
      </h3>

      <p className="mb-0 mt-2 text-[10px] leading-5 text-[#85877e]">
        Revisá cuántas características técnicas tiene cargadas cada vehículo.
        Una cantidad menor no significa que tenga menos equipamiento.
      </p>

      <div className="mt-6 space-y-5">
        {vehicles.map((vehicle, index) => {
          const count = vehicle.features.length;
          const percentage = total > 0 ? (count / Math.max(...vehicles.map((item) => item.features.length), 1)) * 100 : 0;

          return (
            <div key={vehicle.id}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="truncate text-[10px] font-semibold text-[#55574f]">
                  {vehicle.brand} {vehicle.model}
                </span>

                <span className="shrink-0 text-[10px] font-bold text-[#20221e]">
                  {count} características
                </span>
              </div>

              <div className="h-2 overflow-hidden bg-[#e9e8e2]">
                <div
                  className="h-full"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: COLORS[index % COLORS.length],
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <p className="mb-0 mt-5 border-t border-[#151613]/10 pt-3 text-[9px] leading-5 text-[#85877e]">
        Se contabilizan únicamente características registradas. No se
        interpreta la falta de información como ausencia de equipamiento.
      </p>
    </article>
  );
}

function EquipmentComparison({ vehicles }: { vehicles: Vehicle[] }) {
  const groups = [
    { slug: "seguridad", label: "Seguridad" },
    { slug: "confort", label: "Confort" },
    { slug: "entretenimiento", label: "Tecnología" },
    { slug: "exterior", label: "Exterior" },
    { slug: "interior", label: "Interior" },
  ];

  const availableGroups = groups.filter((group) => {
    const vehiclesWithData = vehicles.filter((vehicle) =>
      vehicle.features.some((feature) => feature.group.slug === group.slug),
    );

    return vehiclesWithData.length >= 2;
  });

  if (availableGroups.length === 0) return null;

  return (
    <article className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <p className="mb-2 text-[9px] font-bold tracking-[.13em] text-[#85877e]">
        EQUIPAMIENTO
      </p>

      <h3 className="m-0 text-[15px] font-semibold text-[#20221e]">
        Características por categoría
      </h3>

      <p className="mb-0 mt-2 text-[10px] leading-5 text-[#85877e]">
        Cantidad de características positivas registradas. No es una
        puntuación de calidad ni de seguridad.
      </p>

      <div className="mt-6 space-y-7">
        {availableGroups.map((group) => {
          const counts = vehicles.map((vehicle) => {
            const features = vehicle.features.filter(
              (feature) => feature.group.slug === group.slug,
            );

            if (features.length === 0) return null;

            return features.filter((feature) => {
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
          });

          const max = Math.max(...counts.filter((value): value is number => value !== null), 1);

          return (
            <div key={group.slug}>
              <h4 className="mb-4 text-[11px] font-semibold text-[#55574f]">
                {group.label}
              </h4>

              <div className="space-y-4">
                {vehicles.map((vehicle, index) => {
                  const count = counts[index];

                  return (
                    <div key={vehicle.id}>
                      <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="truncate text-[9px] text-[#77796f]">
                          {vehicle.brand} {vehicle.model}
                        </span>
                        <span className="text-[10px] font-bold text-[#20221e]">
                          {count === null ? "Sin datos" : count}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden bg-[#e9e8e2]">
                        {count !== null && (
                          <div
                            className="h-full"
                            style={{
                              width: `${(count / max) * 100}%`,
                              backgroundColor: COLORS[index % COLORS.length],
                            }}
                          />
                        )}
                      </div>
                    </div>
                  );
                })}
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
      (vehicle) => getNumericFeature(vehicle, metric.slug) !== null,
    ).length >= 2,
  );

  return (
    <section className="mt-10">
      <div className="mb-6">
        <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
          ANÁLISIS VISUAL
        </p>

        <h2 className="m-0 text-[26px] font-semibold tracking-[-.055em] text-[#20221e]">
          Entendé las diferencias de un vistazo
        </h2>

        <p className="mb-0 mt-2 max-w-[650px] text-[11px] leading-6 text-[#77796f]">
          Datos económicos, recorrido y características técnicas en una
          comparación visual. Los gráficos se adaptan a la información
          realmente disponible.
        </p>
      </div>

      <QuickOverview vehicles={vehicles} />

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <PriceMileageChart vehicles={vehicles} />
        <DataAvailability vehicles={vehicles} />

        {availableMetrics.map((metric) => (
          <MetricComparison
            key={metric.slug}
            vehicles={vehicles}
            metric={metric}
          />
        ))}

        <EquipmentComparison vehicles={vehicles} />
      </div>

      <p className="mb-0 mt-5 border-l-2 border-[#f5c400] bg-[#e8e7e1]/60 px-4 py-4 text-[9px] leading-6 text-[#77796f]">
        Los gráficos comparan únicamente valores informados. Las barras
        representan escalas relativas y no constituyen una calificación
        general. Para evaluar un vehículo también deben considerarse su
        estado, mantenimiento, versión y condiciones particulares.
      </p>
    </section>
  );
}