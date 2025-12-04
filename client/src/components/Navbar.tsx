import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Our Story", href: "#our-story" },
    { name: "Why Oakwood", href: "#why-oakwood" },
    { name: "How We Help", href: "#how-we-help" },
    { name: "Succession Options", href: "#succession" },
    { name: "Capital & Investors", href: "#capital" },
  ];

  const navigateToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    
    if (location === "/") {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.location.href = "/" + href;
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b bg-white/95 backdrop-blur-md",
        isScrolled
          ? "shadow-sm border-gray-200 py-4"
          : "border-transparent py-5"
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a
          href="/"
          className="block transition-opacity hover:opacity-80"
        >
          <img 
            src="https://oakwoodgrowthpartners.s3.us-east-2.amazonaws.com/Oakwood+Growth+Partners+Logo.png?v=resized" 
            alt="Oakwood Growth Partners" 
            className="h-14 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => navigateToSection(link.href)}
              className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
            >
              {link.name}
            </button>
          ))}
          <Button
            onClick={() => navigateToSection("#contact")}
            className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 font-medium"
          >
            Contact
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-gray-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg lg:hidden p-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => navigateToSection(link.href)}
              className="text-left text-lg font-medium text-gray-600 hover:text-primary py-2 border-b border-gray-50 last:border-0"
            >
              {link.name}
            </button>
          ))}
          <Button
            onClick={() => navigateToSection("#contact")}
            className="w-full mt-4 bg-primary text-white py-6 text-lg"
          >
            Contact
          </Button>
        </div>
      )}
    </nav>
  );
}
