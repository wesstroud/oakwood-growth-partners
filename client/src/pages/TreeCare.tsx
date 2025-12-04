import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  TreePine, 
  Shield, 
  Users, 
  TrendingUp,
  Search,
  Target,
  Clock,
  Star,
  Wrench,
  Heart,
  Building,
  MapPin,
  CheckCircle,
  Calendar,
  Truck,
  MessageSquare,
  Award,
  Mail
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

export default function TreeCare() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-16 bg-primary">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="max-w-4xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight font-heading">
                Tree Care Industry Focus
              </h1>
            </motion.div>
          </div>
        </section>

        {/* Intro Section */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-4xl mx-auto">
              <motion.div {...fadeIn} className="grid md:grid-cols-2 gap-8">
                <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-primary">
                  <p className="text-gray-600 leading-relaxed">
                    Oakwood Growth Partners is my vehicle to acquire and operate one great small business for the long term. I'm particularly excited about the tree care industry — especially well-run, safety-focused businesses serving residential and light commercial customers in growing markets.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 border-l-4 border-secondary">
                  <p className="text-gray-600 leading-relaxed">
                    My name is Wes Stroud. I'm originally from North Carolina and have spent most of my career helping customers make high-stakes decisions online — things like mortgages, home equity, and other large financial products. Now, I'm looking to take that experience and apply it to a local service business I can grow for decades.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* My Tree Care Story */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-5xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-8 font-heading">
                My Introduction to Tree Care
              </motion.h2>
              
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <motion.div 
                    {...fadeIn}
                    className="bg-white rounded-xl p-6 border-l-4 border-secondary"
                  >
                    <p className="text-gray-600 leading-relaxed">
                      A few years ago, my wife and I bought a home with a massive oak tree dominating the backyard — the kind that makes you stop immediately and say, "Oh my gosh, look at that tree." It was a beautiful, towering canopy that shaded the entire yard, kept our house noticeably cooler in the summer, and became a huge part of the character of the home.
                    </p>
                  </motion.div>
                  
                  <motion.div 
                    {...fadeIn}
                    className="bg-white rounded-xl p-6 border-l-4 border-primary"
                  >
                    <p className="text-gray-600 leading-relaxed">
                      But with a tree that size also came a different feeling: constant responsibility. I was always wondering if it was healthy, whether it needed pruning, if a big storm could put stress on it, and how to make sure it had the water and care it needed to thrive for decades. That firsthand experience was one of the earliest sparks for my interest in the tree care industry — the realization that homeowners deeply value their trees, rely on professionals to keep them safe, and want long-term confidence rather than one-off fixes.
                    </p>
                  </motion.div>
                </div>

                <motion.div
                  {...fadeIn}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-primary/10 translate-x-3 translate-y-3 rounded-xl -z-10" />
                  <img
                    src="https://oakwoodgrowthpartners.s3.us-east-2.amazonaws.com/backyard-oak-tree.jpg"
                    alt="Massive oak tree in backyard"
                    className="w-full rounded-xl shadow-lg object-cover aspect-[4/3]"
                  />
                  <p className="text-sm text-gray-500 mt-3 text-center italic">
                    The oak tree that started it all
                  </p>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Why I'm Excited About Tree Care */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-5xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-4 font-heading text-center">
                Why I'm Excited About Tree Care
              </motion.h2>
              <motion.p {...fadeIn} className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                Tree care checks a lot of boxes for me as both an operator and a long-term owner:
              </motion.p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-6"
              >
                {[
                  {
                    icon: TreePine,
                    title: "Essential Service",
                    desc: "Trees aren't going away. Storms, aging trees, and safety concerns make professional tree care a \"must have,\" not a \"nice to have.\""
                  },
                  {
                    icon: Shield,
                    title: "High-Trust, High-Ticket Work",
                    desc: "Customers are making big decisions that impact their home, their family's safety, and their wallet — very similar to my prior work in mortgages."
                  },
                  {
                    icon: TrendingUp,
                    title: "Strong Market Dynamics",
                    desc: "In many markets, there's steady demand driven by population growth, mature tree stock, and more extreme weather events."
                  },
                  {
                    icon: Star,
                    title: "Opportunities for Differentiation",
                    desc: "Many great operators are busy working in the business. There's often room to stand out on digital presence, customer experience, and proactive communication."
                  },
                ].map((item, i) => (
                  <motion.div 
                    key={i} 
                    variants={staggerItem}
                    className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow flex gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-primary mb-2">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                {...fadeIn}
                className="mt-10 bg-primary/5 rounded-xl p-6 border border-primary/10 text-center"
              >
                <p className="text-gray-700 font-medium">
                  I'm not looking to be a "quick flipper" or build a massive roll-up. I'm looking for one great company to steward, invest in, and grow.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* How My Background Translates */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-5xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-10 font-heading">
                How My Background Translates to Tree Care
              </motion.h2>

              <div className="grid md:grid-cols-2 gap-8 mb-10">
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-xl p-6"
                >
                  <h3 className="font-semibold text-primary mb-4 text-lg">My Prior Experience</h3>
                  <div className="space-y-3">
                    {[
                      "Led SEO, growth, and product work for mortgage and home-equity businesses",
                      "Built online funnels that helped anxious customers understand options and feel confident",
                      "Worked with sales and ops teams to route leads and measure performance",
                    ].map((item, i) => (
                      <motion.div key={i} variants={staggerItem} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-gray-600 text-sm">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-xl p-6"
                >
                  <h3 className="font-semibold text-primary mb-4 text-lg">Tree Care Has a Similar Shape</h3>
                  <div className="space-y-3">
                    {[
                      "Jobs are often high-ticket and time-sensitive (storm damage, hazardous removals)",
                      "Customers need to quickly find, trust, and select a provider",
                      "The business can be improved by better lead handling, scheduling, and communication",
                    ].map((item, i) => (
                      <motion.div key={i} variants={staggerItem} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <CheckCircle className="w-4 h-4 text-secondary" />
                        </div>
                        <span className="text-gray-600 text-sm">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              <motion.p {...fadeIn} className="text-gray-600 text-center max-w-3xl mx-auto">
                My goal is to pair a strong existing tree care operation with a modern, disciplined approach to digital marketing and operations so that the business can grow without losing what already makes it special.
              </motion.p>
            </div>
          </div>
        </section>

        {/* What I Look For */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-5xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-4 font-heading text-center">
                What I Look For in a Tree Care Business
              </motion.h2>
              <motion.p {...fadeIn} className="text-gray-600 text-center mb-12">
                For brokers and owners, here's what I'm most interested in:
              </motion.p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {[
                  {
                    icon: Wrench,
                    title: "Service Focus",
                    items: [
                      "Residential and light commercial tree care",
                      "Strong reputation for safety and professionalism",
                      "Shows up when promised"
                    ]
                  },
                  {
                    icon: Users,
                    title: "Team",
                    items: [
                      "Core team that wants to stay",
                      "At least one ISA-certified arborist",
                      "Owner who cares about the crew"
                    ]
                  },
                  {
                    icon: TrendingUp,
                    title: "Financial Profile",
                    items: [
                      "Consistent revenue and cash flow",
                      "Repeat customers and referrals",
                      "HOA/property manager relationships"
                    ]
                  },
                  {
                    icon: Star,
                    title: "Reputation",
                    items: [
                      "Solid reviews and word-of-mouth",
                      "Pride in quality and safety",
                      "Strong local presence"
                    ]
                  },
                ].map((card, i) => (
                  <motion.div 
                    key={i} 
                    variants={staggerItem}
                    className="bg-white rounded-xl p-6 shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <card.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-primary mb-3">{card.title}</h3>
                    <ul className="space-y-2">
                      {card.items.map((item, j) => (
                        <li key={j} className="text-gray-600 text-sm flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </motion.div>

              <motion.p {...fadeIn} className="text-gray-500 text-center mt-8 text-sm">
                I'm flexible on exact size and geography, with a natural affinity for the Southeast and growing metro areas.
              </motion.p>
            </div>
          </div>
        </section>

        {/* How I'd Grow a Tree Care Company */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-5xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-4 font-heading text-center">
                How I'd Grow a Tree Care Company
              </motion.h2>
              <motion.p {...fadeIn} className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
                My focus is on sustainable, people-friendly growth — not squeezing every dollar in the short term.
              </motion.p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-6"
              >
                {[
                  {
                    icon: Search,
                    title: "Improve Digital Presence",
                    items: [
                      "Modern, clear website explaining services and safety standards",
                      "Strong Google Business Profile and reviews strategy",
                      "Fast, thoughtful responses to inbound inquiries"
                    ]
                  },
                  {
                    icon: Clock,
                    title: "Better Lead Handling & Scheduling",
                    items: [
                      "Systems to prioritize high-value and time-sensitive jobs",
                      "More efficient routing for crews",
                      "Clear pricing, timelines, and follow-up for customers"
                    ]
                  },
                  {
                    icon: Calendar,
                    title: "Introduce Recurring Offerings",
                    items: [
                      "Annual tree health and safety inspections",
                      "Plant Health Care programs for disease/pest management",
                      "Storm-readiness and priority response programs"
                    ]
                  },
                  {
                    icon: Award,
                    title: "Invest in Team & Equipment",
                    items: [
                      "Continued training and certifications",
                      "Keeping equipment safe, reliable, and productive",
                      "Building a culture where people are proud of their work"
                    ]
                  },
                ].map((card, i) => (
                  <motion.div 
                    key={i} 
                    variants={staggerItem}
                    className="bg-gray-50 rounded-xl p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <card.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-primary">{card.title}</h3>
                    </div>
                    <ul className="space-y-2 pl-13">
                      {card.items.map((item, j) => (
                        <li key={j} className="text-gray-600 text-sm flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div 
                {...fadeIn}
                className="mt-10 bg-primary/5 rounded-xl p-6 border border-primary/10 text-center"
              >
                <p className="text-gray-700">
                  The goal is a business that's more stable, safer, and more valuable over time — for employees, customers, and any future stakeholders.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* What This Means for Owners & Teams */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-6 md:px-12">
            <div className="max-w-4xl mx-auto">
              <motion.h2 {...fadeIn} className="text-2xl md:text-3xl font-bold text-primary mb-10 font-heading text-center">
                What This Means for Owners & Teams
              </motion.h2>

              <div className="grid md:grid-cols-2 gap-8">
                <motion.div
                  {...fadeIn}
                  className="bg-white rounded-xl p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Building className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-primary text-lg">For Owners</h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      "I'm looking for one company to run, not a portfolio of many",
                      "I care deeply about honoring the legacy you've built",
                      "Open to flexible deal structures and creative involvement options"
                    ].map((item, i) => (
                      <li key={i} className="text-gray-600 flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  {...fadeIn}
                  className="bg-white rounded-xl p-6 shadow-sm"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                      <Users className="w-5 h-5 text-secondary" />
                    </div>
                    <h3 className="font-semibold text-primary text-lg">For the Team</h3>
                  </div>
                  <ul className="space-y-3">
                    {[
                      "A place where good people can build long careers",
                      "Clear communication and fair pay",
                      "Investment in safety and opportunities to grow"
                    ].map((item, i) => (
                      <li key={i} className="text-gray-600 flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-20 bg-primary">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-heading">
                Interested in Talking?
              </h2>
              <p className="text-white/80 mb-8">
                If you're a broker representing a tree care company, or an owner curious about what a transition might look like, I'd be happy to connect.
              </p>
              <div className="bg-white/10 backdrop-blur rounded-xl p-6 inline-block">
                <p className="text-white font-semibold text-lg mb-1">Wes Stroud</p>
                <p className="text-white/80 text-sm mb-3">Owner, Oakwood Growth Partners</p>
                <a 
                  href="mailto:wes@oakwoodgrowthpartners.com"
                  className="inline-flex items-center gap-2 text-white hover:text-secondary transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  wes@oakwoodgrowthpartners.com
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
