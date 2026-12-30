import type { Vehicle } from "../vehicles-data";

import VehicleBreadcrumbs from "./navigation/vehicle-breadcrumbs";
import VehicleActions from "./navigation/vehicle-actions";

import VehicleGallery from "./gallery/vehicle-gallery";

import VehicleSummary from "./information/vehicle-summary";
import VehicleContact from "./information/vehicle-contact";
import VehicleDescription from "./information/vehicle-description";
import VehicleSpecifications from "./information/vehicle-specifications";

import SimilarVehicles from "./similar/similar-vehicles";

export default function VehicleDetail({
  vehicle,
}: {
  vehicle: Vehicle;
}) {
  return (
    <>
      <div className="px-5 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:px-[max(5.5vw,32px)]">
        <div className="mx-auto w-full max-w-[1500px]">
          {/* NAVEGACIÓN Y ACCIONES */}
          <div className="mb-7 flex flex-col gap-4 border-b border-[#151613]/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <VehicleBreadcrumbs vehicle={vehicle} />
            <VehicleActions vehicle={vehicle} />
          </div>

          {/* CONTENIDO PRINCIPAL */}
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(330px,.85fr)] xl:gap-8">
            {/* COLUMNA IZQUIERDA */}
            <div className="min-w-0">
              <VehicleGallery vehicle={vehicle} />

              <VehicleDescription vehicle={vehicle} />

              <VehicleSpecifications vehicle={vehicle} />
            </div>

            {/* COLUMNA DERECHA */}
            <aside className="flex min-w-0 flex-col gap-5 lg:sticky lg:top-6">
              <VehicleSummary vehicle={vehicle} />
              <VehicleContact vehicle={vehicle} />
            </aside>
          </div>
        </div>
      </div>

      <SimilarVehicles current={vehicle} />
    </>
  );
}