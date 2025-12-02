import { motion } from "framer-motion";
import { Check } from "lucide-react";

const options = [
  {
    title: "Stay On and Grow Together",
    bullets: [
      "You remain actively involved in leadership and strategy.",
      "We partner with you to modernize operations and drive growth.",
      "Over time, we can plan a gradual step-back if and when you're ready.",
    ],
    bestFor: "Best for owners who still love the work but want a partner and some liquidity.",
  },
  {
    title: "Gradual Step-Back",
    bullets: [
      "You stay on in a defined role for a set period of time.",
      "We take on more responsibility for day-to-day leadership as the business grows.",
      "Your transition timeline is agreed upon up front and revisited together.",
    ],
    bestFor: "Best for owners who want to see the next chapter take shape before fully exiting.",
  },
  {
    title: "Clean Exit",
    bullets: [
      "You transition out of the business more quickly after a defined handoff period.",
      "We step in to lead the business and support employees and customers.",
      "You stay in the loop as much—or as little—as you'd like after the transition.",
    ],
    bestFor: "Best for owners ready to focus on retirement, other ventures, or family.",
  },
];

export default function Succession() {
  return (
    <section id="succession" className="py-24 scroll-mt-28 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 md:text-center max-w-3xl mx-auto">
          <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
            Your Transition, Your Way
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-heading">
            Succession Options for Owners
          </h3>
          <p className="text-lg text-gray-600">
            There is no one right way to transition a business. Oakwood works with you to choose a path that matches your goals, your timeline, and your level of day-to-day involvement.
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
              className="bg-white rounded-2xl p-8 border border-gray-100 relative overflow-hidden group hover:border-primary/20 hover:shadow-lg transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-primary/10 group-hover:bg-primary transition-colors" />
              
              <div className="mb-6">
                <h4 className="text-2xl font-bold text-primary font-heading">
                  {option.title}
                </h4>
              </div>

              <ul className="space-y-4 mb-8">
                {option.bullets.map((bullet, bulletIndex) => (
                  <li key={bulletIndex} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-gray-600 leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-gray-100">
                <p className="text-sm text-primary font-medium">
                  {option.bestFor}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
