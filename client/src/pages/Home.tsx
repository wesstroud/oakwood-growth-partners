import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import OurStory from "@/components/OurStory";
import WhyOakwood from "@/components/WhyOakwood";
import HowWeHelp from "@/components/HowWeHelp";
import Succession from "@/components/Succession";
import Capital from "@/components/Capital";
import Founder from "@/components/Founder";
import Brands from "@/components/Brands";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <OurStory />
        <WhyOakwood />
        <HowWeHelp />
        <Succession />
        <Capital />
        <Founder />
        <Brands />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
