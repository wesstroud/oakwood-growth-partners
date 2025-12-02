import { motion } from "framer-motion";
import textureBg from "@assets/generated_images/subtle_abstract_background_texture.png";

export default function OurStory() {
  return (
    <section id="our-story" className="py-24 scroll-mt-28 bg-white relative overflow-hidden">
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
              About Us
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-8 font-heading">
              Our Story
            </h3>
          </motion.div>

          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Oakwood Growth Partners was founded to give business owners a different kind of option when they start thinking about what's next. Instead of choosing between a financial buyer focused on returns or a strategic buyer focused on synergies, Oakwood offers a hands-on partner who cares deeply about the people, customers, and communities behind the numbers.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Our founder, Wes Stroud, has spent his career helping businesses grow using digital marketing, analytics, and operational improvements. He has built pricing tools, redesigned customer journeys, and worked closely with teams to turn messy data into clear decisions. Oakwood is the vehicle he created to bring that same practical toolset to owner-led businesses that are ready for their next stage of growth.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              For us, business is personal. We want to understand what your business means to you, what you want for your employees, and how you'd like your own role to evolve. Then we design a growth and transition plan around those goals.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
