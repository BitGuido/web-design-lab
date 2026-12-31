import type { Vehicle } from "../catalog/vehicles-data";
import { formatVehicleMileage, formatVehiclePrice } from "../catalog/vehicles-data";

const COLORS = [
  "var(--vc-chart-1)",
  "var(--vc-chart-2)",
  "var(--vc-chart-3)",
];

function getNumericFeature(vehicle: Vehicle, slug: string): number | null {
  const feature = vehicle.features.find((item) => item.slug === slug);
  if (!feature) return null;

  if (feature.dataType === "NUMBER") return feature.numberValue;
  if (feature.dataType === "DECIMAL") return feature.decimalValue;

  return null;
}

function VehicleCard({
  vehicle,
  index,
}: {
  vehicle: Vehicle;
  index: number;
}) {
  return (
    <article className="overflow-hidden border border-[#151613]/10 bg-[#fffefa]">
      <div className="relative aspect-[16/9] overflow-hidden bg-[#e8e7e1]">
        <img
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.model}`}
          className="h-full w-full object-cover transition duration-500 hover:scale-[1.04]"
        />
        <span
          className="absolute left-3 top-3 grid h-7 w-7 place-items-center rounded-full text-[11px] font-bold text-white"
          style={{ backgroundColor: COLORS[index % COLORS.length] }}
        >
          {index + 1}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <p className="m-0 text-[9px] font-bold uppercase tracking-[.15em] text-[#85877e]">
          {vehicle.brand}
        </p>

        <h3 className="mb-0 mt-1 text-[19px] font-semibold tracking-[-.045em] text-[#20221e]">
          {vehicle.model}
        </h3>

        <p className="mb-0 mt-1 text-[10px] text-[#77796f]">
          {vehicle.version}
        </p>

        <div className="mt-5 border-t border-[#151613]/10 pt-4">
          <p className="m-0 text-[9px] text-[#85877e]">Precio publicado</p>
          <p className="mb-0 mt-1 text-[20px] font-semibold tracking-[-.05em] text-[#20221e]">
            {formatVehiclePrice(vehicle.price)}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <p className="m-0 text-[8px] font-bold tracking-[.1em] text-[#85877e]">
              KILOMETRAJE
            </p>
            <p className="mb-0 mt-1 text-[11px] font-semibold text-[#20221e]">
              {formatVehicleMileage(vehicle.mileage)} km
            </p>
          </div>

          <div>
            <p className="m-0 text-[8px] font-bold tracking-[.1em] text-[#85877e]">
              AÑO
            </p>
            <p className="mb-0 mt-1 text-[11px] font-semibold text-[#20221e]">
              {vehicle.year}
            </p>
          </div>
        </div>

        <div className="mt-4 border-t border-[#151613]/10 pt-3">
          <p className="m-0 text-[9px] text-[#85877e]">
            {vehicle.category}
          </p>
        </div>
      </div>
    </article>
  );
}

function Insight({
  label,
  title,
  description,
  color,
}: {
  label: string;
  title: string;
  description: string;
  color: string;
}) {
  return (
    <article className="flex gap-3 border border-[#151613]/10 bg-[#fffefa] p-4">
      <span
        className="mt-1 h-8 w-1 shrink-0"
        style={{ backgroundColor: color }}
      />
      <div className="min-w-0">
        <p className="m-0 text-[8px] font-bold tracking-[.13em] text-[#85877e]">
          {label}
        </p>
        <h3 className="mb-0 mt-2 text-[13px] font-semibold text-[#20221e]">
          {title}
        </h3>
        <p className="mb-0 mt-1 text-[9px] leading-5 text-[#77796f]">
          {description}
        </p>
      </div>
    </article>
  );
}

export default function ComparisonOverview({
  vehicles,
}: {
  vehicles: Vehicle[];
}) {
  if (vehicles.length < 2) return null;

  const cheapest = vehicles.reduce((best, current) =>
    current.price < best.price ? current : best,
  );

  const lowestMileage = vehicles.reduce((best, current) =>
    current.mileage < best.mileage ? current : best,
  );

  const highestPower = vehicles
    .map((vehicle) => ({
      vehicle,
      value: getNumericFeature(vehicle, "potencia"),
    }))
    .filter(
      (item): item is { vehicle: Vehicle; value: number } =>
        item.value !== null,
    )
    .sort((a, b) => b.value - a.value)[0];

  const lowestConsumption = vehicles
    .map((vehicle) => ({
      vehicle,
      value: getNumericFeature(vehicle, "consumo-mixto"),
    }))
    .filter(
      (item): item is { vehicle: Vehicle; value: number } =>
        item.value !== null,
    )
    .sort((a, b) => a.value - b.value)[0];

  const technicalCount = vehicles.filter(
    (vehicle) =>
      getNumericFeature(vehicle, "potencia") !== null ||
      getNumericFeature(vehicle, "torque") !== null ||
      getNumericFeature(vehicle, "consumo-mixto") !== null,
  ).length;

  return (
    <section className="mt-8">
      <div className="mb-6">
        <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
          PASO 01 · VISTA GENERAL
        </p>

        <h2 className="m-0 text-[26px] font-semibold tracking-[-.055em] text-[#20221e]">
          Los vehículos que estás comparando
        </h2>

        <p className="mb-0 mt-2 max-w-[650px] text-[11px] leading-6 text-[#77796f]">
          Una primera mirada a cada unidad antes de analizar sus diferencias
          en profundidad.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {vehicles.map((vehicle, index) => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            index={index}
          />
        ))}
      </div>

      <div className="mb-5 mt-12">
        <p className="mb-2 text-[9px] font-bold tracking-[.17em] text-[#85877e]">
          PASO 02 · RESUMEN INTELIGENTE
        </p>

        <h2 className="m-0 text-[25px] font-semibold tracking-[-.055em] text-[#20221e]">
          Lo más relevante de esta comparación
        </h2>

        <p className="mb-0 mt-2 text-[10px] leading-5 text-[#77796f]">
          Puntos destacados calculados a partir de los datos disponibles.
          No representan una recomendación ni un ganador general.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <Insight
          label="PRECIO"
          title={`${cheapest.brand} ${cheapest.model}`}
          description={`Es el vehículo con el menor precio publicado: ${formatVehiclePrice(cheapest.price)}.`}
          color="#d1a900"
        />

        <Insight
          label="KILOMETRAJE"
          title={`${lowestMileage.brand} ${lowestMileage.model}`}
          description={`Registra el menor recorrido: ${formatVehicleMileage(lowestMileage.mileage)} km.`}
          color="#647c70"
        />

        {highestPower ? (
          <Insight
            label="POTENCIA REGISTRADA"
            title={`${highestPower.vehicle.brand} ${highestPower.vehicle.model}`}
            description={`Mayor potencia entre los datos informados: ${highestPower.value} CV.`}
            color="#85877e"
          />
        ) : (
          <Insight
            label="ANÁLISIS TÉCNICO"
            title="Potencia todavía no comparable"
            description="Necesitamos datos de potencia cargados en al menos un vehículo para identificar diferencias."
            color="#85877e"
          />
        )}

        {lowestConsumption ? (
          <Insight
            label="CONSUMO REGISTRADO"
            title={`${lowestConsumption.vehicle.brand} ${lowestConsumption.vehicle.model}`}
            description={`Menor consumo mixto informado: ${lowestConsumption.value} L/100 km.`}
            color="#647c70"
          />
        ) : (
          <Insight
            label="ANÁLISIS DE CONSUMO"
            title="Sin comparación suficiente"
            description="Todavía no hay información de consumo suficiente para destacar un vehículo."
            color="#85877e"
          />
        )}

        <Insight
          label="CANTIDAD DE VEHÍCULOS"
          title={`${vehicles.length} unidades`}
          description="Todos los vehículos seleccionados están incluidos en este análisis."
          color="#d1a900"
        />

        <Insight
          label="CALIDAD DE INFORMACIÓN"
          title={`${technicalCount} de ${vehicles.length} con datos técnicos`}
          description="Solo se cuentan vehículos con al menos una métrica técnica relevante cargada."
          color="#85877e"
        />
      </div>
    </section>
  );
}