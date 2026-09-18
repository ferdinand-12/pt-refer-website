import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Solutions from "@/components/Solutions";
import Process from "@/components/Process";
import FeaturedWork from "@/components/FeaturedWork";
import WhyRefer from "@/components/WhyRefer";
import Philosophy from "@/components/Philosophy";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Solutions />
        <Process />
        <FeaturedWork />
        <WhyRefer />
        <Philosophy />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
