import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileText, ShieldCheck, Briefcase } from "lucide-react";

export default function Advisors() {
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="advisors" className="py-24 scroll-mt-28 bg-gray-50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
          <div className="p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
                For Advisors & Brokers
              </h2>
              <h3 className="text-3xl font-bold text-primary font-heading">
                A Reliable Partner for Your Clients
              </h3>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mb-10">
              <div className="text-center p-4">
                <div className="w-12 h-12 mx-auto bg-primary/5 rounded-full flex items-center justify-center mb-4 text-primary">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-primary mb-2">Serious Buyer</h4>
                <p className="text-sm text-gray-600">
                  Well-prepared and committed. We don't waste time and we treat every deal with professional diligence.
                </p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 mx-auto bg-primary/5 rounded-full flex items-center justify-center mb-4 text-primary">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-primary mb-2">Flexible Structure</h4>
                <p className="text-sm text-gray-600">
                  Comfortable with SBA-backed deals, seller notes, and creative terms that meet client needs.
                </p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 mx-auto bg-primary/5 rounded-full flex items-center justify-center mb-4 text-primary">
                  <FileText className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-primary mb-2">Operator Mindset</h4>
                <p className="text-sm text-gray-600">
                  We look for opportunities where digital ops can move the needle—service biz, niche B2B, and more.
                </p>
              </div>
            </div>

            <div className="bg-primary/5 rounded-xl p-8 text-center">
              <h4 className="text-xl font-bold text-primary mb-3">
                Have a deal in mind?
              </h4>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                We are actively looking for healthy SMBs with strong foundations. Let's discuss how we can work together to find the right transition for your client.
              </p>
              <Button
                onClick={scrollToContact}
                className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6 text-lg"
              >
                Share a Deal With Us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
