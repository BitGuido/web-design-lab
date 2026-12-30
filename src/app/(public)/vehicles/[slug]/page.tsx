import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Navbar from "../../components/layout/navbar";
import Footer from "../../components/layout/footer";

import VehicleDetail from "../../components/catalog/vehicle-detail/vehicle-detail";
import { getVehicleBySlug } from "../../components/catalog/vehicles-data";

type VehiclePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: VehiclePageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);

  if (!vehicle) {
    return {
      title: "Vehículo no encontrado | Virtual Cars",
    };
  }

  return {
    title: `${vehicle.brand} ${vehicle.model} ${vehicle.version} ${vehicle.year} | Virtual Cars`,
    description: `Conocé el ${vehicle.brand} ${vehicle.model} ${vehicle.version}, año ${vehicle.year}, con ${vehicle.mileage.toLocaleString("es-AR")} km. Consultá en Virtual Cars.`,
  };
}

export default async function VehiclePage({ params }: VehiclePageProps) {
  const { slug } = await params;
  const vehicle = getVehicleBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#f2f1ed] pt-[140px] text-[#151613]">
      <Navbar />
      <VehicleDetail vehicle={vehicle} />
      <Footer />
    </main>
  );
}