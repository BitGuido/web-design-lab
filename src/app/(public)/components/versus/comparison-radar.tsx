import type { Vehicle } from "../catalog/vehicles-data";

const COLORS = [
  "var(--vc-chart-1)",
  "var(--vc-chart-2)",
  "var(--vc-chart-3)",
];

const METRICS = [
  { slug: "potencia", label: "Potencia", unit: "CV" },
  { slug: "torque", label: "Torque", unit: "Nm" },
  { slug: "cilindrada", label: "Cilindrada", unit: "cc" },
  { slug: "consumo-mixto", label: "Consumo", unit: "L/100 km", lowerIsBetter: true },
  { slug: "capacidad-tanque", label: "Tanque", unit: "L" },
];

function getValue(vehicle: Vehicle, slug: string): number | null {
  const feature = vehicle.features.find((item) => item.slug === slug);
  if (!feature) return null;

  if (feature.dataType === "NUMBER") return feature.numberValue;
  if (feature.dataType === "DECIMAL") return feature.decimalValue;

  return null;
}

function polarPoint(
  index: number,
  total: number,
  value: number,
  radius: number,
) {
  const angle = -Math.PI / 2 + (index * Math.PI * 2) / total;
  return {
    x: 190 + Math.cos(angle) * radius * value,
    y: 170 + Math.sin(angle) * radius * value,
  };
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("es-AR", {
    maximumFractionDigits: 1,
  }).format(value);
}

export default function ComparisonRadar({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  const availableMetrics = METRICS.filter((metric) => {
    const count = vehicles.filter(
      (vehicle) => getValue(vehicle, metric.slug) !== null,
    ).length;

    return count >= 2;
  });

  if (availableMetrics.length < 3) {
    return (
      <article className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
        <p className="mb-2 text-[9px] font-bold tracking-[.13em] text-[#85877e]">
          COMPARACIÓN MULTIDIMENSIONAL
        </p>

        <h3 className="m-0 text-[15px] font-semibold text-[#20221e]">
          Perfil técnico de los vehículos
        </h3>

        <div className="mt-5 flex min-h-[190px] flex-col items-center justify-center border border-dashed border-[#151613]/15 bg-[#f8f7f3] px-5 text-center">
          <span className="text-3xl text-[#b99b18]">⌁</span>
          <p className="mb-0 mt-3 text-[12px] font-semibold text-[#20221e]">
            Todavía no hay suficientes datos
          </p>
          <p className="mb-0 mt-2 max-w-[380px] text-[10px] leading-5 text-[#85877e]">
            Para generar el radar necesitamos al menos tres métricas técnicas
            comparables entre dos o más vehículos. No completamos los valores
            faltantes automáticamente.
          </p>
        </div>

        <p className="mb-0 mt-4 text-[9px] leading-5 text-[#85877e]">
          Métricas comparables disponibles: {availableMetrics.length} de {METRICS.length}.
        </p>
      </article>
    );
  }

  const ranges = availableMetrics.map((metric) => {
    const values = vehicles
      .map((vehicle) => getValue(vehicle, metric.slug))
      .filter((value): value is number => value !== null);

    return {
      min: Math.min(...values),
      max: Math.max(...values),
    };
  });

  const normalized = vehicles.map((vehicle) =>
    availableMetrics.map((metric, index) => {
      const value = getValue(vehicle, metric.slug);
      if (value === null) return null;

      const { min, max } = ranges[index];
      if (max === min) return 0.5;

      const relative = (value - min) / (max - min);
      return metric.lowerIsBetter ? 1 - relative : relative;
    }),
  );

  const center = { x: 190, y: 170 };
  const radius = 115;
  const total = availableMetrics.length;

  return (
    <article className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <p className="mb-2 text-[9px] font-bold tracking-[.13em] text-[#85877e]">
        COMPARACIÓN MULTIDIMENSIONAL
      </p>

      <h3 className="m-0 text-[15px] font-semibold text-[#20221e]">
        Perfil técnico de los vehículos
      </h3>

      <p className="mb-0 mt-2 max-w-[500px] text-[10px] leading-5 text-[#85877e]">
        Comparación relativa de las métricas disponibles. Cada eje tiene su
        propia escala: no se deben interpretar como valores absolutos.
      </p>

      <div className="mt-5">
        <svg
          viewBox="0 0 380 350"
          className="mx-auto w-full max-w-[460px]"
          role="img"
          aria-label="Radar comparativo de características técnicas"
        >
          {[0.25, 0.5, 0.75, 1].map((level) => {
            const points = availableMetrics
              .map((_, index) => {
                const point = polarPoint(index, total, level, radius);
                return `${point.x},${point.y}`;
              })
              .join(" ");

            return (
              <polygon
                key={level}
                points={points}
                fill="none"
                stroke="var(--vc-chart-grid)"
                strokeWidth="1"
              />
            );
          })}

          {availableMetrics.map((metric, index) => {
            const point = polarPoint(index, total, 1, radius);
            const labelPoint = polarPoint(index, total, 1.28, radius);

            return (
              <g key={metric.slug}>
                <line
                  x1={center.x}
                  y1={center.y}
                  x2={point.x}
                  y2={point.y}
                  stroke="var(--vc-chart-axis)"
                />
                <text
                  x={labelPoint.x}
                  y={labelPoint.y}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="9"
                  fontWeight="600"
                  fill="var(--vc-chart-axis)"
                >
                  {metric.label}
                </text>
              </g>
            );
          })}

          {vehicles.map((vehicle, vehicleIndex) => {
            const points = normalized[vehicleIndex]
              .map((value, metricIndex) => {
                const point = polarPoint(
                  metricIndex,
                  total,
                  value ?? 0,
                  radius,
                );
                return `${point.x},${point.y}`;
              })
              .join(" ");

            return (
              <polygon
                key={vehicle.id}
                points={points}
                fill={COLORS[vehicleIndex % COLORS.length]}
                fillOpacity="0.13"
                stroke={COLORS[vehicleIndex % COLORS.length]}
                strokeWidth="2"
                strokeLinejoin="round"
              />
            );
          })}

          {vehicles.map((vehicle, vehicleIndex) =>
            normalized[vehicleIndex].map((value, metricIndex) => {
              if (value === null) return null;

              const point = polarPoint(
                metricIndex,
                total,
                value,
                radius,
              );

              return (
                <circle
                  key={`${vehicle.id}-${metricIndex}`}
                  cx={point.x}
                  cy={point.y}
                  r="3.5"
                  fill={COLORS[vehicleIndex % COLORS.length]}
                  stroke="var(--vc-chart-point)"
                  strokeWidth="1"
                />
              );
            }),
          )}
        </svg>
      </div>

      <div className="mt-2 flex flex-wrap justify-center gap-x-5 gap-y-3">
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

      <div className="mt-5 border-t border-[#151613]/10 pt-4">
        <p className="m-0 text-[9px] font-semibold text-[#55574f]">
          Cómo interpretar el gráfico
        </p>
        <p className="mb-0 mt-1 text-[9px] leading-5 text-[#85877e]">
          Una extensión mayor indica un valor relativamente superior en ese
          eje. Para consumo, la escala está invertida: una extensión mayor
          indica menor consumo. Si dos vehículos tienen el mismo valor,
          comparten el nivel del eje.
        </p>
      </div>
    </article>
  );
}