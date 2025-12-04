import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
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
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 font-heading">
                Restoration Services — Industry Focus
              </h1>
              <p className="text-xl text-white/80">
                A focused overview for business owners and brokers
              </p>
            </motion.div>
          </div>
        </section>

        {/* Section 1: My Introduction */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 font-heading">
                My Introduction to the Restoration Industry
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  My interest in restoration began in 2023 when freezing weather caused a pipe to burst in my townhouse, collapsing part of the ceiling. It was my first real exposure to water damage and remediation.
                </p>
                <p>
                  Being on the customer side made a strong impression — the urgency, the confusion, and how dependent homeowners are on responsive, trustworthy professionals in moments like that. That experience sparked a long-term curiosity about the restoration industry and how great operators create stability and reassurance for homeowners.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 2: Background */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 font-heading">
                Background & Why I'm Focused on This Industry
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  Professionally, my background is in digital customer acquisition — SEO, paid media, customer experience, and building brands that consistently show up when customers need help. I've spent the last several years working in the real estate, mortgage, and home equity categories (including on Bankrate), and I'm also a licensed real estate agent in North Carolina.
                </p>
                <p>Because of that, I've developed a deep understanding of:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>How homeowners search for urgent home services</li>
                  <li>What drives trust and referrals</li>
                  <li>How to build repeatable demand in competitive, time-sensitive categories</li>
                </ul>
                <p>This blends naturally with restoration, where:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Local visibility</li>
                  <li>Strong referral relationships</li>
                  <li>Fast, transparent communication</li>
                </ul>
                <p>are the core of the business.</p>
                <p>
                  My goal is to acquire and operate a restoration company in the Southeast and bring an additional layer of digital, operational, and partnership-driven growth — while keeping the company's culture, people, and processes intact.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 3: Modern Approach */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 font-heading">
                A Modern, Relationship-Driven Restoration Approach
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-6">
                <p>
                  If given the opportunity to own and operate a company, my focus is on strengthening what already works while adding specific capabilities that tend to produce outsized results in this industry:
                </p>

                <div className="space-y-8 mt-8">
                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">Deepening Referral Networks</h3>
                    <p>
                      Restoration is powered by relationships. I plan to expand and formalize partnerships with:
                    </p>
                    <ul className="list-disc pl-6 space-y-1 mt-2">
                      <li>Insurance adjusters</li>
                      <li>Real estate agents</li>
                      <li>HVAC technicians</li>
                      <li>Plumbers</li>
                      <li>Property managers</li>
                    </ul>
                    <p className="mt-3">
                      These relationships drive predictable, high-quality deal flow and reinforce brand strength in the market.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">Enhancing Digital Visibility</h3>
                    <p>
                      Many restoration companies win or lose business based on how they appear online during urgent situations. My experience in digital marketing allows me to:
                    </p>
                    <ul className="list-disc pl-6 space-y-1 mt-2">
                      <li>Improve local search visibility</li>
                      <li>Strengthen the company's online reputation</li>
                      <li>Build a consistent inbound pipeline</li>
                    </ul>
                    <p className="mt-3">
                      This pairs well with referral-driven growth to create balanced demand sources.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-primary mb-3">Improving Customer Communication</h3>
                    <p>
                      Homeowners care deeply about responsiveness and clarity. I intend to build on existing processes by:
                    </p>
                    <ul className="list-disc pl-6 space-y-1 mt-2">
                      <li>Tightening response time</li>
                      <li>Simplifying communication touchpoints</li>
                      <li>Making documentation easier for customers and adjusters</li>
                    </ul>
                    <p className="mt-3">
                      These improvements reduce friction and drive more repeat and referral business.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 4: Complementary Services */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 font-heading">
                Complementary Services That Strengthen Core Restoration Work
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  To be clear — I am not looking to over-diversify or take the company in unrelated directions. But there are a few natural extensions that fit squarely within the restoration workflow and can help even out seasonality or expand customer lifetime value:
                </p>
                <p className="font-medium text-gray-700">Logical adjacencies include:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Air duct cleaning</li>
                  <li>Dryer vent cleaning</li>
                  <li>Indoor air quality solutions (filters, purification, moisture control)</li>
                </ul>
                <p>These services:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Fit naturally with mold, water, and fire jobs</li>
                  <li>Use similar equipment and skillsets</li>
                  <li>Deepen the company's connection to homeowners</li>
                  <li>Create recurring or seasonal touchpoints</li>
                </ul>
                <p className="font-medium text-gray-700 mt-4">
                  This is not about changing the business — it's about strengthening what already works.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 5: Long-Term Relationships */}
        <section className="py-16 md:py-20 bg-white">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 font-heading">
                A Focus on Long-Term Homeowner Relationships
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  One area I'm interested in building upon is homeowner education and prevention. Offering simple, seasonal guidance — such as freeze-prep checklists, moisture control tips, and leak-prevention reminders — helps homeowners avoid costly damage and reinforces the company as a trusted partner.
                </p>
                <p>This type of engagement:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Keeps the brand top-of-mind</li>
                  <li>Builds trust before emergencies happen</li>
                  <li>Leads to more inbound calls and referrals</li>
                </ul>
                <p>
                  It's a light-touch program that supports the existing business rather than adding complexity.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section 6: My Goal */}
        <section className="py-16 md:py-20 bg-primary/5">
          <div className="container mx-auto px-6 md:px-12">
            <motion.div {...fadeIn} className="max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6 font-heading">
                My Goal with This Page
              </h2>
              <div className="prose prose-lg text-gray-600 space-y-4">
                <p>
                  This page is meant to provide brokers and owners with a clear view of why I'm pursuing acquisition in restoration, how my background aligns with the industry, and how I think about continuity and growth.
                </p>
                <p>
                  I have deep respect for founders and operators in this space, and my intention is to build on the legacy they've created — not overhaul it.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
