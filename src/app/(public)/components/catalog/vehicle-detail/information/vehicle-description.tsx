import { formatVehicleMileage, type Vehicle } from "../../vehicles-data";

export default function VehicleDescription({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  return (
    <section className="mt-9 border-t border-[#151613]/10 pt-7 sm:mt-12 sm:pt-9">
      <p className="mb-3 text-[9px] font-bold tracking-[.16em] text-[#85877e]">
        SOBRE ESTE VEHÍCULO
      </p>

      <h2 className="m-0 text-[25px] font-medium tracking-[-.055em] text-[#20221e] sm:text-[30px]">
        Conocé todos sus detalles.
      </h2>

      <p className="mb-0 mt-4 max-w-[760px] text-[12px] leading-[2] text-[#696b63]">
        Estás viendo el {vehicle.brand} {vehicle.model} {vehicle.version}, año{" "}
        {vehicle.year}. Tiene {formatVehicleMileage(vehicle.mileage)} kilómetros
        y pertenece a la categoría {vehicle.category.toLowerCase()}. Para
        conocer más detalles, consultar su estado o coordinar una visita,
        ponete en contacto con nuestro equipo.
      </p>
    </section>
  );
}