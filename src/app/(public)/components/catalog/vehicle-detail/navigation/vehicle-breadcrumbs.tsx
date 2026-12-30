import Link from "next/link";
import type { Vehicle } from "../../vehicles-data";

export default function VehicleBreadcrumbs({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  const brandUrl = `/vehicles?brand=${encodeURIComponent(vehicle.brand)}`;
  const modelUrl = `${brandUrl}&model=${encodeURIComponent(vehicle.model)}`;
  const yearUrl = `${modelUrl}&year=${vehicle.year}`;

  return (
    <nav
      aria-label="Ruta de navegación"
      className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-2 text-[10px]"
    >
      <Link
        href="/vehicles"
        className="mr-1 font-semibold text-[#77796f] transition hover:text-[#151613]"
      >
        ← Volver
      </Link>

      <span className="text-[#b5b6ac]">|</span>

      <Link href="/vehicles" className="text-[#77796f] hover:text-[#151613]">
        Autos
      </Link>

      <span className="text-[#b5b6ac]">›</span>

      <Link href={brandUrl} className="text-[#77796f] hover:text-[#151613]">
        {vehicle.brand}
      </Link>

      <span className="text-[#b5b6ac]">›</span>

      <Link href={modelUrl} className="text-[#77796f] hover:text-[#151613]">
        {vehicle.model}
      </Link>

      <span className="text-[#b5b6ac]">›</span>

      <Link
        href={yearUrl}
        className="font-semibold text-[#151613] hover:text-[#9b8410]"
      >
        {vehicle.year}
      </Link>
    </nav>
  );
}