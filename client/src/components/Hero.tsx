import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Multiple Overlays for Text Visibility */}
      <div className="absolute inset-0 z-0">
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-black/40 z-10" />
        {/* Gradient overlay from left for text area */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent z-10" />
        {/* Bottom gradient for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10" />
        <img
          src="https://wesstroud.s3.us-east-2.amazonaws.com/blueridgeparkway.jpg"
          alt="Blue Ridge Parkway"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6 tracking-tight font-heading drop-shadow-lg">
              Ready for Your Business's Next Chapter?
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed max-w-2xl drop-shadow-md"
          >
            Oakwood Growth Partners works alongside owner-led small and midsize businesses to strengthen operations, modernize digital capabilities, and support thoughtful ownership transitions. We're builders and operators first, and we bring flexible equity capital when it helps the plan.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              onClick={() => scrollToSection("#contact")}
              size="lg"
              className="bg-white hover:bg-gray-100 text-primary rounded-full px-8 h-14 text-lg shadow-lg hover:shadow-xl transition-all font-semibold"
            >
              Talk With Our Founder
            </Button>
            <Button
              onClick={() => scrollToSection("#how-we-help")}
              variant="outline"
              size="lg"
              className="border-2 border-white text-white hover:bg-white/10 rounded-full px-8 h-14 text-lg font-medium group"
            >
              How We Help Your Business Grow
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
