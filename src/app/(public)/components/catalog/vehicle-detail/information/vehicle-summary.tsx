import {
  formatVehiclePrice,
  formatVehicleMileage,
  type Vehicle,
} from "../../vehicles-data";

export default function VehicleSummary({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  return (
    <section className="border border-[#151613]/10 bg-[#fffefa] p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="m-0 text-[9px] font-bold tracking-[.15em] text-[#85877e]">
          {vehicle.brand.toUpperCase()}
        </p>
        <span className="border border-[#151613]/15 px-2.5 py-1.5 text-[9px] text-[#696b63]">
          {vehicle.year}
        </span>
      </div>

      <h1 className="mb-0 mt-3 text-[clamp(30px,4vw,43px)] font-semibold leading-[1.02] tracking-[-.065em] text-[#20221e]">
        {vehicle.model}
      </h1>

      <p className="mb-0 mt-2 text-[12px] text-[#77796f]">
        {vehicle.version}
      </p>

      <div className="my-6 border-y border-[#151613]/10 py-5">
        <p className="m-0 text-[9px] tracking-[.1em] text-[#85877e]">
          PRECIO
        </p>
        <p className="mb-0 mt-2 text-[clamp(25px,3vw,34px)] font-bold leading-none tracking-[-.055em] text-[#20221e]">
          {formatVehiclePrice(vehicle.price)}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#f2f1ed] p-3">
          <p className="m-0 text-[8px] tracking-[.08em] text-[#85877e]">
            KILOMETRAJE
          </p>
          <p className="mb-0 mt-2 text-[12px] font-semibold text-[#20221e]">
            {formatVehicleMileage(vehicle.mileage)} km
          </p>
        </div>

        <div className="bg-[#f2f1ed] p-3">
          <p className="m-0 text-[8px] tracking-[.08em] text-[#85877e]">
            CATEGORÍA
          </p>
          <p className="mb-0 mt-2 text-[12px] font-semibold text-[#20221e]">
            {vehicle.category}
          </p>
        </div>
      </div>
    </section>
  );
}