import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div>
            <img 
              src="https://oakwoodgrowthpartners.s3.us-east-2.amazonaws.com/Oakwood+Growth+Partners+Logo.png?v=resized" 
              alt="Oakwood Growth Partners" 
              className="h-10 w-auto object-contain mb-4 brightness-0 invert opacity-90"
            />
            <p className="text-gray-400 max-w-md">
              Helping small and midsize businesses grow with modern operations, digital execution, and thoughtful transitions.
            </p>
          </div>
          
          <Button
            onClick={scrollToTop}
            variant="outline"
            size="icon"
            className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-white"
          >
            <ArrowUp className="h-5 w-5" />
          </Button>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Oakwood Growth Partners. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
