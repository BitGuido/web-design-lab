import type { Metadata } from "next";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import ContactHero from "../components/contact/hero";
import ContactMethods from "../components/contact/contact-methods";

export const metadata: Metadata = {
  title: "Contacto | Virtual Cars",
  description:
    "Contactate con Virtual Cars. Estamos para ayudarte a encontrar tu próximo vehículo o gestionar la venta del tuyo.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f2f1ed] pt-[140px] text-[#151613]">
      <Navbar />
      <ContactHero />
      <ContactMethods />
      <Footer />
    </main>
  );
}