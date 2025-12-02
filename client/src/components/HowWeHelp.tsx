import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, TrendingUp, Users, Heart } from "lucide-react";

const services = [
  {
    icon: Settings,
    title: "Modernizing Operations",
    description:
      "We help you tighten the day-to-day: clearer reporting, better KPIs, smarter pricing, and practical process improvements. The goal is a business that runs more smoothly, with fewer surprises and more confidence in the numbers.",
  },
  {
    icon: TrendingUp,
    title: "Digital Growth & Customer Acquisition",
    description:
      "We bring experience in SEO, paid media, conversion optimization, and customer journey design. That means more of the right customers finding you, and more of them turning into long-term relationships.",
  },
  {
    icon: Users,
    title: "Leadership & Strategy Support",
    description:
      "We act as a thought partner for you and your leadership team—on hiring, budgeting, strategic planning, and tough tradeoffs. You don't have to carry every decision alone.",
  },
  {
    icon: Heart,
    title: "Thoughtful Transitions",
    description:
      "Whether you want to stay in the business for years or gradually step back, we help design a transition that feels right for you, your family, and your team.",
  },
];

export default function HowWeHelp() {
  return (
    <section id="how-we-help" className="py-24 scroll-mt-28 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
            Our Expertise
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6 font-heading">
            How We Help Your Business Grow
          </h3>
          <p className="text-lg text-gray-600">
            Before we talk about deal structures or equity, we focus on the work: understanding how your business operates today and where better systems, data, and digital tools can make a real difference.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 bg-gray-50 group">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl font-bold text-primary mb-2">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-lg text-gray-600 mt-12 max-w-3xl mx-auto"
        >
          When growth or succession requires capital, we can layer in fair, straightforward equity around the plan you and we build together.
        </motion.p>
      </div>
    </section>
  );
}
