import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import CaseStudies from "@/components/sections/CaseStudies";
import GhostLaunch from "@/components/sections/GhostLaunch";
import PreRegister from "@/components/sections/PreRegister";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main style={{ background: "#05050F", minHeight: "100vh" }}>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Testimonials />
      <CaseStudies />
      <GhostLaunch />
      <PreRegister />
      <WhyChooseUs />
      <Contact />
      <Footer />
    </main>
  );
}
