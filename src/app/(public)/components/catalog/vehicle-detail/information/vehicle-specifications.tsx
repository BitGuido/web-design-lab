import { formatVehicleMileage, type Vehicle } from "../../vehicles-data";

export default function VehicleSpecifications({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  const details = [
    { label: "Marca", value: vehicle.brand },
    { label: "Modelo", value: vehicle.model },
    { label: "Versión", value: vehicle.version },
    { label: "Año", value: String(vehicle.year) },
    {
      label: "Kilometraje",
      value: `${formatVehicleMileage(vehicle.mileage)} km`,
    },
    { label: "Categoría", value: vehicle.category },
  ];

  return (
    <section className="mt-9 border-t border-[#151613]/10 pt-7 sm:mt-12 sm:pt-9">
      <p className="mb-3 text-[9px] font-bold tracking-[.16em] text-[#85877e]">
        INFORMACIÓN
      </p>

      <h2 className="m-0 text-[25px] font-medium tracking-[-.055em] text-[#20221e] sm:text-[30px]">
        Características principales.
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
        {details.map((detail) => (
          <div
            key={detail.label}
            className="flex items-center justify-between gap-4 border-b border-[#151613]/10 py-4"
          >
            <span className="text-[10px] text-[#85877e]">
              {detail.label}
            </span>
            <span className="text-right text-[11px] font-semibold text-[#20221e]">
              {detail.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}