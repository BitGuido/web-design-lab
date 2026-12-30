import type { Vehicle } from "../catalog/vehicles-data";
import { formatVehiclePrice } from "../catalog/vehicles-data";

const colors = ["#d1a900", "#647c70", "#85877e"];

function getRelativeValues(vehicles: Vehicle[], key: "year" | "price" | "mileage") {
  const values = vehicles.map((vehicle) => vehicle[key]);
  const min = Math.min(...values);
  const max = Math.max(...values);

  return vehicles.map((vehicle) => {
    if (max === min) return 75;

    const value = vehicle[key];
    const normalized = (value - min) / (max - min);

    // Año: más alto es mejor. Precio y kilometraje: menor es mejor.
    return key === "year"
      ? 35 + normalized * 65
      : 35 + (1 - normalized) * 65;
  });
}

function BarComparison({
  vehicles,
  metric,
  title,
  format,
}: {
  vehicles: Vehicle[];
  metric: "year" | "price" | "mileage";
  title: string;
  format: (value: number) => string;
}) {
  const max = Math.max(...vehicles.map((vehicle) => vehicle[metric]), 1);

  return (
    <div className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <h3 className="m-0 text-[13px] font-semibold text-[#20221e]">
        {title}
      </h3>

      <div className="mt-6 flex flex-col gap-5">
        {vehicles.map((vehicle, index) => {
          const value = vehicle[metric];
          const width = Math.max((value / max) * 100, 3);

          return (
            <div key={vehicle.id}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <span className="truncate text-[10px] font-semibold text-[#55574f]">
                  {vehicle.brand} {vehicle.model}
                </span>
                <span className="shrink-0 text-[10px] font-bold text-[#20221e]">
                  {format(value)}
                </span>
              </div>

              <div className="h-[9px] overflow-hidden bg-[#e9e8e2]">
                <div
                  className="h-full transition-all duration-500"
                  style={{
                    width: `${width}%`,
                    backgroundColor: colors[index],
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RadarComparison({ vehicles }: { vehicles: Vehicle[] }) {
  const axes = [
    { label: "Año", key: "year" as const, angle: -90 },
    { label: "Precio", key: "price" as const, angle: 30 },
    { label: "Kilometraje", key: "mileage" as const, angle: 150 },
  ];

  const indexes = {
    year: getRelativeValues(vehicles, "year"),
    price: getRelativeValues(vehicles, "price"),
    mileage: getRelativeValues(vehicles, "mileage"),
  };

  const point = (angle: number, value: number) => {
    const radians = (angle * Math.PI) / 180;
    const radius = (value / 100) * 105;

    return {
      x: 130 + Math.cos(radians) * radius,
      y: 130 + Math.sin(radians) * radius,
    };
  };

  return (
    <div className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <h3 className="m-0 text-[13px] font-semibold text-[#20221e]">
        Perfil relativo
      </h3>
      <p className="mb-0 mt-2 text-[9px] leading-5 text-[#85877e]">
        Comparación visual normalizada. No es una calificación general del
        vehículo.
      </p>

      <div className="mt-4 flex flex-col items-center">
        <svg
          viewBox="0 0 260 260"
          className="w-full max-w-[300px]"
          role="img"
          aria-label="Gráfico radar de comparación relativa de año, precio y kilometraje"
        >
          {[35, 65, 100].map((radius) => (
            <polygon
              key={radius}
              points={axes
                .map((axis) => {
                  const p = point(axis.angle, radius);
                  return `${p.x},${p.y}`;
                })
                .join(" ")}
              fill="none"
              stroke="#d8d7d0"
              strokeWidth="1"
            />
          ))}

          {axes.map((axis) => {
            const end = point(axis.angle, 100);
            return (
              <line
                key={axis.key}
                x1="130"
                y1="130"
                x2={end.x}
                y2={end.y}
                stroke="#d8d7d0"
              />
            );
          })}

          {vehicles.map((vehicle, index) => {
            const points = axes
              .map((axis) => {
                const p = point(axis.angle, indexes[axis.key][index]);
                return `${p.x},${p.y}`;
              })
              .join(" ");

            return (
              <polygon
                key={vehicle.id}
                points={points}
                fill={colors[index]}
                fillOpacity="0.12"
                stroke={colors[index]}
                strokeWidth="2"
              />
            );
          })}

          <text x="130" y="13" textAnchor="middle" fontSize="10" fill="#55574f">
            Año
          </text>
          <text x="242" y="202" textAnchor="end" fontSize="10" fill="#55574f">
            Precio
          </text>
          <text x="18" y="202" textAnchor="start" fontSize="10" fill="#55574f">
            Km
          </text>
        </svg>

        <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-2">
          {vehicles.map((vehicle, index) => (
            <span
              key={vehicle.id}
              className="flex items-center gap-2 text-[9px] text-[#55574f]"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: colors[index] }}
              />
              {vehicle.brand} {vehicle.model}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScatterComparison({ vehicles }: { vehicles: Vehicle[] }) {
  const maxMileage = Math.max(...vehicles.map((v) => v.mileage), 1);
  const maxPrice = Math.max(...vehicles.map((v) => v.price), 1);

  return (
    <div className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-6">
      <h3 className="m-0 text-[13px] font-semibold text-[#20221e]">
        Precio frente a kilometraje
      </h3>
      <p className="mb-0 mt-2 text-[9px] text-[#85877e]">
        Cada punto representa uno de los vehículos seleccionados.
      </p>

      <svg
        viewBox="0 0 340 230"
        className="mt-5 w-full"
        role="img"
        aria-label="Gráfico de dispersión de precio y kilometraje"
      >
        <line x1="42" y1="12" x2="42" y2="190" stroke="#c9c8c0" />
        <line x1="42" y1="190" x2="324" y2="190" stroke="#c9c8c0" />

        {[0.25, 0.5, 0.75, 1].map((fraction) => (
          <g key={fraction}>
            <line
              x1="42"
              x2="324"
              y1={190 - fraction * 170}
              y2={190 - fraction * 170}
              stroke="#e8e7e1"
              strokeDasharray="3 4"
            />
          </g>
        ))}

        {vehicles.map((vehicle, index) => {
          const x = 42 + (vehicle.mileage / maxMileage) * 270;
          const y = 190 - (vehicle.price / maxPrice) * 165;

          return (
            <g key={vehicle.id}>
              <circle
                cx={x}
                cy={y}
                r="6"
                fill={colors[index]}
                stroke="#fffefa"
                strokeWidth="2"
              />
              <text
                x={x}
                y={y - 12}
                textAnchor="middle"
                fontSize="9"
                fill="#55574f"
              >
                {vehicle.brand}
              </text>
            </g>
          );
        })}

        <text x="180" y="220" textAnchor="middle" fontSize="10" fill="#77796f">
          Kilometraje →
        </text>
        <text
          x="10"
          y="105"
          transform="rotate(-90 10 105)"
          textAnchor="middle"
          fontSize="10"
          fill="#77796f"
        >
          Precio →
        </text>
      </svg>
    </div>
  );
}

export default function ComparisonVisuals({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  if (vehicles.length < 2) return null;

  return (
    <section className="mt-10">
      <div className="mb-5">
        <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
          ANÁLISIS VISUAL
        </p>
        <h2 className="m-0 text-[25px] font-semibold tracking-[-.055em] text-[#20221e]">
          Los datos, de un vistazo
        </h2>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <BarComparison
          vehicles={vehicles}
          metric="price"
          title="Comparación de precios"
          format={(value) => formatVehiclePrice(value)}
        />
        <BarComparison
          vehicles={vehicles}
          metric="mileage"
          title="Comparación de kilometraje"
          format={(value) => `${new Intl.NumberFormat("es-AR").format(value)} km`}
        />
        <BarComparison
          vehicles={vehicles}
          metric="year"
          title="Comparación de año"
          format={(value) => String(value)}
        />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <RadarComparison vehicles={vehicles} />
        <ScatterComparison vehicles={vehicles} />
      </div>
    </section>
  );
}