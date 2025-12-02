import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, MonitorSmartphone, Settings, Users } from "lucide-react";

const services = [
  {
    icon: TrendingUp,
    title: "Flexible Equity Investment",
    description:
      "Growth capital, recapitalizations, or succession solutions for owners who want liquidity and a long-term partner. We structure deals that fit your timeline.",
  },
  {
    icon: MonitorSmartphone,
    title: "Digital Growth & Acquisition",
    description:
      "Deep experience in SEO, paid media, analytics, and conversion optimization—helping bring digital discipline to traditional businesses to drive revenue.",
  },
  {
    icon: Settings,
    title: "Operational Excellence",
    description:
      "Building reporting, pricing tools, dashboards, and process automation to support better decisions and scalable operations without adding bureaucracy.",
  },
  {
    icon: Users,
    title: "Strategic Support",
    description:
      "Helping owners professionalize planning, KPIs, and leadership without losing the unique culture that made the business successful in the first place.",
  },
];

export default function Services() {
  return (
    <section id="what-we-do" className="py-24 scroll-mt-28 bg-gray-50">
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
            Blending Capital, Digital, and Operations
          </h3>
          <p className="text-lg text-gray-600">
            We bring more than just a check. Our team integrates directly with yours to solve growth challenges and modernize operations.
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
              <Card className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white group">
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
      </div>
    </section>
  );
}
