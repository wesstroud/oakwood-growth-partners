import { motion } from "framer-motion";

const comparisonData = [
  {
    category: "Focus",
    oakwood: "Grow and modernize a small number of owner-led businesses.",
    pe: "Scale multiple platforms and hit fund return targets.",
    strategic: "Integrate your business into a larger corporate strategy.",
  },
  {
    category: "Time Horizon",
    oakwood: "Flexible and long-term, driven by what's right for the business.",
    pe: "Defined fund timelines and exit windows.",
    strategic: "Driven by corporate priorities and budget cycles.",
  },
  {
    category: "Employees & Culture",
    oakwood: "Protect and strengthen the team that built the business.",
    pe: "Efficiency and restructuring may come first.",
    strategic: "Culture often absorbed into the parent company.",
  },
  {
    category: "Owner's Role",
    oakwood: "Several paths—from staying on and growing together to a clean exit.",
    pe: "Often requires management rollover and aggressive performance targets.",
    strategic: "Owner may be replaced or phased out quickly.",
  },
  {
    category: "Decision-Making",
    oakwood: "Collaborative, transparent, and close to the ground.",
    pe: "Board- and model-driven, often from a distance.",
    strategic: "Decisions made within a large corporate structure.",
  },
];

export default function WhyOakwood() {
  return (
    <section id="why-oakwood" className="py-24 scroll-mt-28 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
            A Different Approach
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-heading">
            Why Oakwood Instead of a Traditional Buyer?
          </h3>
          <p className="text-lg text-gray-600">
            Owners often feel stuck choosing between a traditional private equity fund and a large strategic buyer. Oakwood is intentionally different. We combine an operator's mindset with ready access to capital, and we keep the focus on the health of the business and the people who make it work.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[800px] bg-white rounded-2xl shadow-lg overflow-hidden">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="p-6 text-left text-sm font-bold text-gray-500 uppercase tracking-wider w-1/4">
                  
                </th>
                <th className="p-6 text-left bg-primary/5">
                  <span className="text-lg font-bold text-primary">Oakwood Growth Partners</span>
                </th>
                <th className="p-6 text-left">
                  <span className="text-lg font-bold text-gray-700">Traditional Private Equity</span>
                </th>
                <th className="p-6 text-left">
                  <span className="text-lg font-bold text-gray-700">Strategic Buyer</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr key={index} className="border-b border-gray-50 last:border-0">
                  <td className="p-6 font-semibold text-gray-800">
                    {row.category}
                  </td>
                  <td className="p-6 bg-primary/5 text-gray-700">
                    {row.oakwood}
                  </td>
                  <td className="p-6 text-gray-600">
                    {row.pe}
                  </td>
                  <td className="p-6 text-gray-600">
                    {row.strategic}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-lg text-gray-600 mt-12 max-w-3xl mx-auto"
        >
          Oakwood is built for owners who want their life's work to keep growing in capable, hands-on care.
        </motion.p>
      </div>
    </section>
  );
}
