import Link from "next/link";
import type { Vehicle } from "../../vehicles-data";

export default function VehicleContact({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  const vehicleName = `${vehicle.brand} ${vehicle.model} ${vehicle.version}`;

  return (
    <>
      <section className="bg-[#151613] p-5 text-[#fffefa] sm:p-7">
        <p className="m-0 text-[9px] font-bold tracking-[.16em] text-[#c6c6c0]">
          ¿TE INTERESA ESTE VEHÍCULO?
        </p>

        <h2 className="mb-0 mt-3 text-[25px] font-medium leading-[1.1] tracking-[-.055em]">
          Hablemos sobre este auto.
        </h2>

        <p className="mb-0 mt-3 text-[11px] leading-[1.8] text-[#c6c6c0]">
          Nuestro equipo puede brindarte más información y ayudarte con los
          próximos pasos.
        </p>

        <Link
          href={`/contact?vehicle=${encodeURIComponent(vehicleName)}`}
          className="mt-6 flex min-h-[50px] items-center justify-between gap-4 bg-[#f5c400] px-5 text-[10px] font-bold text-[#151613] transition hover:bg-[#ffda36]"
        >
          Consultar por este vehículo
          <span aria-hidden="true" className="text-base">
            ↗
          </span>
        </Link>

        <p className="mb-0 mt-4 text-[9px] leading-[1.7] text-[#bfc0b8]">
          Sin compromiso. Estamos para ayudarte.
        </p>
      </section>

      <div className="border border-[#151613]/10 bg-[#fffefa] p-5">
        <div className="flex items-start gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center bg-[#f5c400] text-[#151613]">
            ✓
          </span>

          <div>
            <h3 className="m-0 text-[12px] font-semibold text-[#20221e]">
              Te acompañamos en el proceso.
            </h3>
            <p className="mb-0 mt-2 text-[10px] leading-[1.8] text-[#77796f]">
              Te asesoramos para que puedas conocer el vehículo y avanzar con
              confianza.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}