import type { Metadata } from "next";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import ContactHero from "../components/contact/hero";
import ContactMethods from "../components/contact/contact-methods";
import BranchLocator from "../components/contact/branch-locator";
import ContactForm from "../components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contacto | Virtual Cars",
  description:
    "Encontrá la casa central y las sucursales de Virtual Cars. Consultá ubicaciones, horarios y medios de contacto.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f2f1ed] pt-[140px] text-[#151613]">
      <Navbar />
      <ContactHero />
      <ContactMethods />
      <BranchLocator />
      <ContactForm />
      <Footer />
    </main>
  );
}