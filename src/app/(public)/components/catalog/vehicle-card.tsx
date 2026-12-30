import Link from "next/link";
import {
  getVehicleSlug,
  formatVehiclePrice,
  formatVehicleMileage,
  type Vehicle,
} from "./vehicles-data";

type VehicleCardProps = {
  vehicle: Vehicle;
  view?: "grid" | "wide";
};

export default function VehicleCard({
  vehicle,
  view = "grid",
}: VehicleCardProps) {
  return (
    <article
      className={`group min-w-0 overflow-hidden border border-[#151613]/[.09] bg-[#fffefa] transition duration-300 hover:-translate-y-1 hover:border-[#151613]/20 hover:shadow-[0_12px_35px_rgba(21,22,19,.08)] ${
        view === "wide" ? "flex flex-col sm:flex-row" : "flex flex-col"
      }`}
    >
      <Link
        href={`/vehicles/${getVehicleSlug(vehicle)}`}
        className={`relative block shrink-0 overflow-hidden bg-[#e5e5df] ${
          view === "wide"
            ? "aspect-[1.45] sm:aspect-auto sm:w-[43%]"
            : "aspect-[1.48] w-full"
        }`}
        aria-label={`Ver ${vehicle.brand} ${vehicle.model}`}
      >
        <img
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.model}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
        />
        {vehicle.featured && (
          <span className="absolute left-3 top-3 bg-[#f5c400] px-2.5 py-1.5 text-[8px] font-bold tracking-[.08em] text-[#151613]">
            DESTACADO
          </span>
        )}
        <span className="absolute bottom-3 right-3 bg-[#151613]/85 px-2.5 py-1.5 text-[9px] font-medium text-white">
          {vehicle.year}
        </span>
      </Link>

      <div
        className={`flex min-w-0 flex-1 flex-col ${
          view === "wide" ? "justify-center p-4 sm:p-5" : "p-4"
        }`}
      >
        <div className="min-w-0">
          <p className="m-0 text-[9px] font-semibold uppercase tracking-[.12em] text-[#85877e]">
            {vehicle.brand}
          </p>
          <h2 className="mb-0 mt-1 truncate text-[17px] font-semibold tracking-[-.045em] text-[#20221e]">
            {vehicle.model}
          </h2>
          <p className="mb-0 mt-1 truncate text-[10px] text-[#77796f]">
            {vehicle.version}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#151613]/[.09] pt-3 text-[9px] text-[#77796f]">
          <span>{formatVehicleMileage(vehicle.mileage)} km</span>
          <span className="h-1 w-1 rounded-full bg-[#b7b8ae]" />
          <span>{vehicle.category}</span>
        </div>

        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="m-0 text-[8px] tracking-[.08em] text-[#85877e]">
              PRECIO
            </p>
            <p className="mb-0 mt-1 truncate text-[15px] font-bold tracking-[-.04em] text-[#20221e]">
              {formatVehiclePrice(vehicle.price)}
            </p>
          </div>
          <Link
            href={`/vehicles/${getVehicleSlug(vehicle)}`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center bg-[#f5c400] text-[#151613] transition hover:bg-[#ffda36]"
            aria-label={`Ver detalles de ${vehicle.brand} ${vehicle.model}`}
          >
            ↗
          </Link>
        </div>
      </div>
    </article>
  );
}