import Navbar from "../(public)/components/layout/navbar";
import Footer from "../(public)/components/layout/footer";
import VehicleCatalog from "../(public)/components/catalog/vehicle-catalog";

export default function VehiclesPage() {
  return (
    <main className="min-h-screen bg-[#f2f1ed] pt-[140px] text-[#151613]">
      <Navbar />
      <VehicleCatalog />
      <Footer />
    </main>
  );
}