import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import VersusPage from "../components/versus/versus-page";

export default function VersusRoute() {
  return (
    <main className="min-h-screen bg-[#f2f1ed] pt-[140px] text-[#151613]">
      <Navbar />
      <VersusPage />
      <Footer />
    </main>
  );
}