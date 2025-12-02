import { motion } from "framer-motion";
import { Check, Clock, Handshake, ArrowRight } from "lucide-react";

const options = [
  {
    title: "Step In as Your No. 2",
    subtitle: "Earn-In Partnership",
    ownership: "Minority Investment",
    sellerRole: "Remains CEO/President",
    ourRole: "COO / Growth Lead",
    timing: "Flexible (3-7+ Years)",
    fit: "Owners who want to keep growing but need a trusted partner to handle operations and digital execution.",
  },
  {
    title: "Extended Handoff",
    subtitle: "Stay-On Transition",
    ownership: "Majority Investment",
    sellerRole: "Transitions to Board/Advisor",
    ourRole: "Steps into Leadership",
    timing: "Medium (1-3 Years)",
    fit: "Owners ready to take chips off the table but want to ensure a smooth handover and legacy preservation.",
  },
  {
    title: "Immediate Sale",
    subtitle: "Clean Exit",
    ownership: "100% Buyout",
    sellerRole: "Exits after transition",
    ourRole: "Full Management Takeover",
    timing: "Fast (3-6 Months)",
    fit: "Owners ready to retire or move on to their next chapter immediately.",
  },
];

export default function Succession() {
  return (
    <section id="succession" className="py-24 scroll-mt-28 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
            Succession Options for Owners
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-heading">
            Flexible Paths to Meet Your Goals
          </h3>
          <p className="text-lg text-gray-600">
            We don't have a one-size-fits-all playbook. Whether you want to stay involved for years or exit quickly, we design the transition around you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {options.map((option, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 border border-gray-100 relative overflow-hidden group hover:border-primary/20 hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-primary/10 group-hover:bg-primary transition-colors" />
              
              <div className="mb-6">
                <h4 className="text-2xl font-bold text-primary mb-1 font-heading">
                  {option.title}
                </h4>
                <span className="text-secondary font-medium font-mono text-sm">
                  {option.subtitle}
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 text-primary">
                    <span className="text-xs font-bold">%</span>
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">Ownership</span>
                    <span className="text-gray-700 font-medium">{option.ownership}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 text-primary">
                    <Check className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">Your Role</span>
                    <span className="text-gray-700 font-medium">{option.sellerRole}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 text-primary">
                    <Handshake className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">Our Role</span>
                    <span className="text-gray-700 font-medium">{option.ourRole}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-white border border-gray-200 flex items-center justify-center shrink-0 text-primary">
                    <Clock className="w-3 h-3" />
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-gray-400 font-semibold">Timing</span>
                    <span className="text-gray-700 font-medium">{option.timing}</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <span className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">Best Fit For</span>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {option.fit}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
