import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Succession from "@/components/Succession";
import Experience from "@/components/Experience";
import Founder from "@/components/Founder";
import Advisors from "@/components/Advisors";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Succession />
        <Experience />
        <Founder />
        <Advisors />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
