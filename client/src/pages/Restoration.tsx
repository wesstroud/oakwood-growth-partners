import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  Users, 
  Search, 
  MessageSquare, 
  Droplets, 
  Wind, 
  Shield,
  Home,
  Handshake,
  TrendingUp,
  Phone,
  FileCheck,
  Clock
} from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Restoration() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="max-w-4xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-heading">
                Restoration Services — Industry Focus
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Section 1: My Introduction */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-5xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-8 font-heading">
                My Introduction to the Restoration Industry
              </motion.h2>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <motion.div 
                    {...fadeIn}
                    className="bg-gray-50 rounded-xl p-6 border-l-4 border-secondary"
                  >
                    <p className="text-gray-600 leading-relaxed">
                      My interest in restoration began in 2023 when freezing weather caused a pipe to burst in my townhouse, collapsing part of the ceiling. It was my first real exposure to water damage and remediation.
                    </p>
                  </motion.div>
                  
                  <motion.div 
                    {...fadeIn}
                    className="bg-gray-50 rounded-xl p-6 border-l-4 border-primary"
                  >
                    <p className="text-gray-600 leading-relaxed">
                      Being on the customer side made a strong impression — the urgency, the confusion, and how dependent homeowners are on responsive, trustworthy professionals. That experience sparked my curiosity about how great operators create stability and reassurance for homeowners.
                    </p>
                  </motion.div>
                </div>

                <motion.div
                  {...fadeIn}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-primary/10 translate-x-3 translate-y-3 rounded-xl -z-10" />
                  <img
                    src="https://oakwoodgrowthpartners.s3.us-east-2.amazonaws.com/ceiling-collapse.jpg"
                    alt="Water damage from burst pipe causing ceiling collapse"
                    className="w-full rounded-xl shadow-lg object-cover aspect-[4/3]"
                  />
                  <p className="text-sm text-gray-500 mt-3 text-center italic">
                    The ceiling collapse that started it all — January 2023
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Background */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-4xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-4 font-heading">
                Background & Why I'm Focused on This Industry
              </motion.h2>
              
              <motion.p {...fadeIn} className="text-gray-600 text-lg mb-10 max-w-3xl">
                My background is in digital customer acquisition — SEO, paid media, customer experience, and building brands that show up when customers need help. I've worked in real estate, mortgage, and home equity (including Bankrate), and I'm a licensed real estate agent in North Carolina.
              </motion.p>

              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-sm"
                >
                  <h3 className="font-semibold text-primary mb-4 text-lg">What I've Learned</h3>
                  <div className="space-y-3">
                    {[
                      { icon: Search, text: "How homeowners search for urgent home services" },
                      { icon: Handshake, text: "What drives trust and referrals" },
                      { icon: TrendingUp, text: "How to build repeatable demand in competitive categories" },
                    ].map((item, i) => (
                      <motion.div key={i} variants={staggerItem} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-gray-600">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-white rounded-xl p-6 shadow-sm"
                >
                  <h3 className="font-semibold text-primary mb-4 text-lg">Core of Restoration</h3>
                  <div className="space-y-3">
                    {[
                      { icon: Search, text: "Local visibility" },
                      { icon: Users, text: "Strong referral relationships" },
                      { icon: MessageSquare, text: "Fast, transparent communication" },
                    ].map((item, i) => (
                      <motion.div key={i} variants={staggerItem} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                          <item.icon className="w-4 h-4 text-secondary" />
                        </div>
                        <span className="text-gray-600">{item.text}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              <motion.div 
                {...fadeIn}
                className="bg-primary/5 rounded-xl p-6 border border-primary/10"
              >
                <p className="text-gray-700 text-lg font-medium">
                  My goal is to acquire and operate a restoration company in the Southeast — bringing digital, operational, and partnership-driven growth while keeping the company's culture, people, and processes intact.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 3: Modern Approach */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-5xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-4 font-heading text-center">
                A Modern, Relationship-Driven Approach
              </motion.h2>
              <motion.p {...fadeIn} className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                My focus is on strengthening what already works while adding capabilities that produce outsized results:
              </motion.p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid md:grid-cols-3 gap-6"
              >
                {/* Card 1: Referral Networks */}
                <motion.div variants={staggerItem} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-3">Deepening Referral Networks</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Restoration is powered by relationships. I plan to expand partnerships with:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Insurance adjusters", "Real estate agents", "HVAC techs", "Plumbers", "Property managers"].map((partner) => (
                      <span key={partner} className="text-xs bg-white px-3 py-1 rounded-full text-gray-600 border">
                        {partner}
                      </span>
                    ))}
                  </div>
                </motion.div>

                {/* Card 2: Digital Visibility */}
                <motion.div variants={staggerItem} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                    <Search className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-3">Enhancing Digital Visibility</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Companies win or lose based on how they appear online during urgent situations. I can:
                  </p>
                  <div className="space-y-2">
                    {["Improve local search visibility", "Strengthen online reputation", "Build consistent inbound pipeline"].map((item) => (
                      <div key={item} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {item}
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Card 3: Customer Communication */}
                <motion.div variants={staggerItem} className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary mb-3">Improving Communication</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    Homeowners care deeply about responsiveness and clarity:
                  </p>
                  <div className="space-y-3">
                    {[
                      { icon: Clock, text: "Tighter response times" },
                      { icon: Phone, text: "Simpler touchpoints" },
                      { icon: FileCheck, text: "Easier documentation" },
                    ].map((item) => (
                      <div key={item.text} className="flex items-center gap-2 text-sm text-gray-600">
                        <item.icon className="w-4 h-4 text-primary/60" />
                        {item.text}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 4: Complementary Services */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-4xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-4 font-heading">
                Complementary Services
              </motion.h2>
              <motion.p {...fadeIn} className="text-gray-600 mb-10">
                I'm not looking to over-diversify. But a few natural extensions fit within the restoration workflow and help even out seasonality:
              </motion.p>

              <div className="grid md:grid-cols-2 gap-8">
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-4"
                >
                  <h3 className="font-semibold text-gray-700">Logical Adjacencies</h3>
                  {[
                    { icon: Wind, text: "Air duct cleaning" },
                    { icon: Droplets, text: "Dryer vent cleaning" },
                    { icon: Shield, text: "Indoor air quality solutions" },
                  ].map((item, i) => (
                    <motion.div 
                      key={i} 
                      variants={staggerItem}
                      className="flex items-center gap-4 bg-white rounded-lg p-4 shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-gray-700 font-medium">{item.text}</span>
                    </motion.div>
                  ))}
                </motion.div>

                <motion.div
                  {...fadeIn}
                  className="bg-white rounded-xl p-6 shadow-sm h-fit"
                >
                  <h3 className="font-semibold text-gray-700 mb-4">Why These Work</h3>
                  <div className="space-y-3">
                    {[
                      "Fit naturally with mold, water, and fire jobs",
                      "Use similar equipment and skillsets",
                      "Deepen connection to homeowners",
                      "Create recurring touchpoints",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                        </div>
                        <span className="text-gray-600">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500 italic">
                      This is about strengthening what already works — not changing the business.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Long-Term Relationships */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-4xl mx-auto">
              <motion.div {...fadeIn} className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 font-heading">
                  Long-Term Homeowner Relationships
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  One area I'm interested in building is homeowner education and prevention — simple, seasonal guidance that reinforces the company as a trusted partner.
                </p>
              </motion.div>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid md:grid-cols-3 gap-6"
              >
                {[
                  { 
                    icon: Home, 
                    title: "Top of Mind", 
                    desc: "Keeps the brand present before emergencies happen" 
                  },
                  { 
                    icon: Handshake, 
                    title: "Builds Trust", 
                    desc: "Establishes credibility through helpful, proactive guidance" 
                  },
                  { 
                    icon: Phone, 
                    title: "Drives Referrals", 
                    desc: "Leads to more inbound calls and word-of-mouth" 
                  },
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    variants={staggerItem}
                    className="text-center p-6 rounded-xl bg-gray-50"
                  >
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <item.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-primary mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.p {...fadeIn} className="text-center text-gray-500 mt-8 text-sm">
                A light-touch program that supports the existing business rather than adding complexity.
              </motion.p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
