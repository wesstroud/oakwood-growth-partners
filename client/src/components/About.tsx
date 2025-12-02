import { motion } from "framer-motion";
import textureBg from "@assets/generated_images/subtle_abstract_background_texture.png";

export default function About() {
  return (
    <section id="about" className="py-24 scroll-mt-28 bg-white relative overflow-hidden">
      {/* Decorative texture for background accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none">
        <img src={textureBg} className="w-full h-full object-cover" alt="" />
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
              About Oakwood
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-8 font-heading">
              We are operator-investors, not just capital providers.
            </h3>
          </motion.div>

          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Oakwood Growth Partners is an independent investment and growth firm that partners exclusively with small and midsize, owner-led businesses. We understand that building a business is a life’s work, and we approach every partnership with the respect that legacy deserves.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We provide minority or majority equity investments combined with hands-on digital and operational support. Unlike traditional private equity, we don’t just manage from the boardroom. We work side-by-side with management teams, bringing practical, digital-first tools instead of just spreadsheets and slide decks.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Our approach is values-driven, long-term, and people-first. We believe that sustainable growth comes from empowering teams, optimizing operations, and serving customers better—not from financial engineering.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
