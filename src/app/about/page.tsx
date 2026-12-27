import type { Metadata } from "next";
import Navbar from "../(public)/components/layout/navbar";
import Footer from "../(public)/components/layout/footer";
import Hero from "../(public)/components/about/hero";

export const metadata: Metadata = {
  title: "Sobre nosotros | Virtual Cars",
  description:
    "Conocé Virtual Cars, un espacio para encontrar tu próximo vehículo con una atención cercana y personalizada.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f2f1ed] pt-[140px] text-[#151613]">
      <Navbar />
      <Hero />
      <Footer />
    </main>
  );
}