"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LeadForm({ location = "hero" }: { location?: "hero" | "footer" }) {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const formData = new FormData(e.currentTarget);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          isRealtor: formData.get("realtor"),
          buyerType: formData.get("buyerType"),
          timeline: formData.get("timeline"),
          message: formData.get("message"),
          formSource: location,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit");
      }

      router.push(`/thank-you?source=${location}`);
    } catch (err) {
      console.error("Lead submission failed:", err);
      setErrorMessage("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-100 relative z-20">
      {location === "hero" && (
        <div className="mb-6 text-center lg:text-left">
          <div className="inline-block bg-primary/5 text-primary text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider border border-primary/10">Priority Registration</div>
          <h3 className="text-2xl md:text-3xl font-extrabold text-primary mb-2">Get VIP Access</h3>
          <p className="text-sm md:text-base text-gray-600">Register now for the latest price list, floorplans, and priority booking.</p>
        </div>
      )}
      {location === "footer" && (
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-primary mb-2">Register for Access</h3>
          <p className="text-sm text-gray-500">Complete the form below to receive the full buyer package.</p>
        </div>
      )}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-1">
          <label htmlFor={`name-${location}`} className="sr-only">Full Name</label>
          <input 
            type="text" 
            id={`name-${location}`}
            name="name" 
            required 
            placeholder="Full Name *" 
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
          />
        </div>
        
        <div className="sm:col-span-1">
          <label htmlFor={`phone-${location}`} className="sr-only">Phone Number</label>
          <input 
            type="tel" 
            id={`phone-${location}`}
            name="phone" 
            required 
            placeholder="Phone Number *" 
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`email-${location}`} className="sr-only">Email Address</label>
          <input 
            type="email" 
            id={`email-${location}`}
            name="email" 
            required 
            placeholder="Email Address *" 
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
          />
        </div>

        {location === "footer" && (
          <div className="sm:col-span-1">
            <label htmlFor={`buyerType-${location}`} className="sr-only">Buyer Type</label>
            <select 
              id={`buyerType-${location}`}
              name="buyerType"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
            >
              <option value="">I am a... (Optional)</option>
              <option value="first-time">First-time buyer</option>
              <option value="upgrading">Upgrading</option>
              <option value="investor">Investor</option>
              <option value="realtor">Realtor</option>
              <option value="other">Other</option>
            </select>
          </div>
        )}

        {location === "hero" && (
          <div className="sm:col-span-1">
            <label htmlFor={`realtor-${location}`} className="sr-only">Are you a realtor?</label>
            <select 
              id={`realtor-${location}`}
              name="realtor"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
            >
              <option value="">Are you a realtor?</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        )}

        {location === "footer" && (
          <div className="sm:col-span-2">
            <label htmlFor={`timeline-${location}`} className="sr-only">Timeline to Purchase</label>
            <select 
              id={`timeline-${location}`}
              name="timeline"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
            >
              <option value="">Timeline to Purchase (Optional)</option>
              <option value="immediate">Immediately</option>
              <option value="1-3-months">1-3 Months</option>
              <option value="3-6-months">3-6 Months</option>
              <option value="6-plus-months">6+ Months</option>
            </select>
          </div>
        )}

        {location === "hero" && (
          <div className="sm:col-span-2">
            <label htmlFor={`message-${location}`} className="sr-only">Message</label>
            <textarea 
              id={`message-${location}`}
              name="message"
              placeholder="Message (Optional)"
              rows={2}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all resize-none"
            ></textarea>
          </div>
        )}
      </div>

      {errorMessage ? (
        <p className="text-sm text-red-600 text-center mt-4" role="alert">{errorMessage}</p>
      ) : null}
      
      <button 
        type="submit" 
        disabled={status === "submitting"}
        className="w-full bg-gradient-to-r from-primary to-primary-light text-white font-bold py-4 px-6 rounded-lg hover:from-primary-light hover:to-primary transition-all disabled:opacity-70 mt-6 shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
      >
        {status === "submitting" ? "Submitting..." : (
          <>
            Get Price List & Floor Plans
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </>
        )}
      </button>
      
      <p className="text-xs text-gray-400 text-center mt-4">
        By submitting, you agree to receive updates about Westfield by Great Gulf. You can unsubscribe at any time.
      </p>
    </form>
  );
}
