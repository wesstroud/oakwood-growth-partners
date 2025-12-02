import { useEffect } from "react";

export default function Contact() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <section id="contact" className="py-24 scroll-mt-28 bg-white">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold tracking-widest text-secondary uppercase mb-4">
              Get In Touch
            </h2>
            <h3 className="text-4xl font-bold text-primary mb-6 font-heading">
              Let's Talk
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
              Whether you're just starting to think about your next chapter or actively exploring options, we're happy to be a sounding board. There's no obligation and no pressure—just a straightforward conversation about your business, your goals, and how we might help.
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/wesstroud/schedule-a-call"
              style={{ minWidth: "320px", height: "700px" }}
            />
          </div>

          <div className="mt-8 text-center">
            <p className="text-gray-500 font-medium mb-2">Prefer email? You can reach us at</p>
            <a 
              href="mailto:wes@oakwoodgrowthpartners.com" 
              className="text-xl font-bold text-primary hover:text-secondary transition-colors"
            >
              wes@oakwoodgrowthpartners.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
