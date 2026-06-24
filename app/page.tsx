import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Solutions from "@/components/Solutions";
import Process from "@/components/Process";
import CaseStudy from "@/components/CaseStudy";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonial from "@/components/Testimonial";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Solutions />
        <Process />
        <CaseStudy />
        <WhyChooseUs />
        <Testimonial />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
