import { About } from "@/components/About";
import { Advantages } from "@/components/Advantages";
import { BuyingSteps } from "@/components/BuyingSteps";
import { Contact } from "@/components/Contact";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PromoSection } from "@/components/PromoSection";
import { PropertySection } from "@/components/PropertySection";
import { Testimonials } from "@/components/Testimonials";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <PropertySection />
      <Advantages />
      <BuyingSteps />
      <Gallery />
      <PromoSection />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
