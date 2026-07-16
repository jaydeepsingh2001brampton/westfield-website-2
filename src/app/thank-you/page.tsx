import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Header from "@/components/Header";
import ConversionTracker from "@/components/ConversionTracker";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thank You | Westfield by Great Gulf",
  description: "Your registration has been received. A new home specialist will contact you shortly.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: getSiteUrl("/thank-you"),
  },
};

export default function ThankYouPage() {
  return (
    <main className="flex flex-col min-h-screen bg-cream">
      <ConversionTracker />
      <Header />

      <section className="flex-1 flex items-center justify-center pt-28 pb-20 px-4">
        <div className="w-full max-w-lg text-center">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-50 border border-green-200 mb-6">
              <CheckCircle2 className="w-8 h-8 text-green-600" aria-hidden />
            </div>

            <h1 className="font-serif text-3xl md:text-4xl text-primary mb-4">Thank You!</h1>
            <p className="text-stone mb-2">
              Your request has been received.
            </p>
            <p className="text-stone/80 mb-8">
              A new home specialist will contact you shortly with the latest price list, floorplans,
              and priority booking details for Westfield by Great Gulf.
            </p>

            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white font-semibold py-3 px-8 rounded-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Homepage
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-foreground text-stone py-8 text-sm">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <p className="text-white/30">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
