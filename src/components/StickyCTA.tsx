"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 700);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-3 bg-cream/95 backdrop-blur-md border-t border-border">
        <a
          href="#register"
          className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-light text-white font-bold py-3.5 rounded-sm text-sm transition-colors"
        >
          Get Price List & Floor Plans
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      <a
        href="#register"
        className="hidden md:flex fixed bottom-8 right-8 z-50 items-center gap-3 bg-primary hover:bg-primary-light text-white font-semibold py-4 px-6 rounded-sm shadow-xl shadow-primary/20 transition-all hover:-translate-y-0.5"
      >
        Register for VIP Access
        <ArrowRight className="w-5 h-5" />
      </a>
    </>
  );
}
