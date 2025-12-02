import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Capital() {
  return (
    <section id="capital" className="py-24 scroll-mt-28 bg-primary text-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
              Flexible Funding
            </h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-8 font-heading text-white">
              Capital & Investor Partners
            </h3>
          </motion.div>

          <div className="space-y-6 text-lg text-gray-300 leading-relaxed mb-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Oakwood invests our own capital and, when needed, partners with a small group of trusted investors who share our long-term, people-first approach. This group includes self-funded entrepreneurs, independent sponsor investors, and operators who have built and led businesses themselves.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Because these relationships are already in place, we can move with confidence and clarity when a great opportunity appears—without turning your business into a fundraising project.
            </motion.p>
          </div>

          <motion.ul
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            <li className="flex items-start gap-4">
              <div className="mt-1 w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 text-secondary" />
              </div>
              <span className="text-gray-200">Capital that supports the agreed growth and transition plan.</span>
            </li>
            <li className="flex items-start gap-4">
              <div className="mt-1 w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 text-secondary" />
              </div>
              <span className="text-gray-200">Flexible structures: minority or majority equity, depending on your goals.</span>
            </li>
            <li className="flex items-start gap-4">
              <div className="mt-1 w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 text-secondary" />
              </div>
              <span className="text-gray-200">A small, aligned group of investors—not a large, anonymous fund.</span>
            </li>
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
