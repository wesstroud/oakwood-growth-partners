import { motion } from "framer-motion";
import founderImg from "@assets/generated_images/professional_headshot_for_founder_bio.png";

export default function Founder() {
  return (
    <section id="founder" className="py-24 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/3"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-secondary/20 translate-x-4 translate-y-4 rounded-2xl -z-10" />
              <img
                src={founderImg}
                alt="Wes Stroud"
                className="w-full aspect-[4/5] object-cover rounded-2xl shadow-xl grayscale-[10%] hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-2/3"
          >
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
              Meet Our Founder
            </h2>
            <h3 className="text-4xl font-bold text-primary mb-2 font-heading">
              Wes Stroud
            </h3>
            <p className="text-lg text-gray-500 font-medium mb-6">Founder, Oakwood Growth Partners</p>

            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Wes brings a unique blend of digital marketing expertise, analytical rigor, and operational experience to the world of small business investing. He has spent his career helping companies improve their digital presence, optimize customer journeys, and streamline internal processes to drive real growth.
              </p>
              <p>
                Currently pursuing his MBA at Northwestern’s Kellogg School of Management with a focus on finance and entrepreneurship, Wes is combining academic discipline with practical, hands-on execution. He understands that spreadsheets don't run businesses—people do.
              </p>
              <p>
                His motivation is simple: partnering with business owners to build lasting, values-driven companies. Wes is dedicated to shouldering the responsibility of day-to-day leadership when appropriate, ensuring that the legacy you've built continues to thrive. With deep roots in the Southeast, he values integrity, hard work, and long-term relationships above all else.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
