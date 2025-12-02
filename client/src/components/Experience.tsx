import { motion } from "framer-motion";

const experiences = [
  {
    company: "Red Ventures",
    description: "Digital marketing and performance growth experience at a massive scale.",
  },
  {
    company: "Bankrate",
    description: "Product strategy, analytics, and customer acquisition for a leading financial marketplace.",
  },
  {
    company: "Condé Nast",
    description: "Collaborated on digital media strategies and audience growth initiatives.",
  },
  {
    company: "Oakwood Outfitters",
    description: "Founder-led venture that built real repeat customers and sustainable operations.",
  },
  {
    company: "Shore Community Services",
    description: "Board experience supporting nonprofit governance and community impact.",
  },
  {
    company: "GRE Insider",
    description: "Built and scaled new digital initiatives from the ground up.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 scroll-mt-28 bg-primary text-white relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-overlay"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl mb-12">
          <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
            Experience & Background
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-6 font-heading text-white">
            Brands We’ve Helped Grow
          </h3>
          <p className="text-lg text-gray-300 leading-relaxed">
            Oakwood is backed by deep experience building and growing digital and operational capabilities at well-known technology companies and real-world SMBs. We bring big-company digital tools to owner-led businesses.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-colors duration-300"
            >
              <h4 className="text-xl font-bold text-secondary mb-2 font-heading">
                {exp.company}
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                {exp.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
