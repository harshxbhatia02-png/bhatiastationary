import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LegacyBanner from "@/components/LegacyBanner";
import Services from "@/components/Services";
import ContactActions from "@/components/ContactActions";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <LegacyBanner />
      <Services />
      <ContactActions />
      <Footer />
    </main>
  );
}
