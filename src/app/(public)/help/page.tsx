import type { Metadata } from "next";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import HelpCenter from "../components/help/help-center";
import HelpContactCta from "../components/help/help-contact-cta";

export const metadata: Metadata = {
  title: "Centro de ayuda | Virtual Cars",
  description:
    "Encontrá respuestas sobre vehículos, compras, ventas, financiación, permutas y gestión automotor en Virtual Cars.",
};

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-[#f2f1ed] pt-[140px] text-[#151613]">
      <Navbar />
      <HelpCenter />
      <HelpContactCta />
      <Footer />
    </main>
  );
}