import type { Metadata } from "next";
import Navbar from "../(public)/components/layout/navbar";
import Footer from "../(public)/components/layout/footer";
import Hero from "../(public)/components/about/hero";
import OurWay from "../(public)/components/about/our-way";
import Deliveries from "../(public)/components/about/deliveries";
import AboutCTA from "../(public)/components/about/cta";

export const metadata: Metadata = {
  title: "Sobre nosotros | Virtual Cars",
  description:
    "Conocé Virtual Cars, una agencia de gestión automotor que te acompaña en la venta de tu vehículo y se ocupa de los trámites.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f2f1ed] pt-[140px] text-[#151613]">
      <Navbar />
      <Hero />
      <OurWay />
      <Deliveries />
      <AboutCTA />
      <Footer />
    </main>
  );
}