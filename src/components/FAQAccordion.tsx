"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: "What is Westfield by Great Gulf?",
    answer:
      "Westfield by Great Gulf is a master-planned Brampton community offering spacious 38' single detached homes with family-focused layouts, modern features, and access to future community amenities.",
  },
  {
    question: "Where is Westfield located?",
    answer:
      "Westfield is located in Brampton, Ontario, near major roads such as Mississauga Road, Heritage Road, Financial Drive, Embleton Road, and Rivermont Road.",
  },
  {
    question: "What types of homes are available at Westfield?",
    answer:
      "Westfield offers a limited release of 38' single detached homes, featuring spacious floorplans ranging from 4 bedroom + loft to 6 bedroom options.",
  },
  {
    question: "What is the starting price for Westfield by Great Gulf?",
    answer: "Pricing for the 38' detached homes at Westfield starts from $1,254,990*.",
  },
  {
    question: "How large are the 38' detached homes?",
    answer:
      "The homes range from approximately 2,387 to 3,200 sq. ft., providing ample space for growing families and multi-generational living.",
  },
  {
    question: "What is the deposit structure?",
    answer:
      "The total deposit is $120,000, structured as: $24,000 with offer, and $24,000 at 30, 60, 90, and 180 days.",
  },
  {
    question: "Are there finished basement options?",
    answer:
      "Yes, select 38' detached homes may include finished basement packages with a finished area, 3-piece bathroom, 5th bedroom, larger windows, and a side door entry (as grade permits).",
  },
  {
    question: "Who is the builder of Westfield?",
    answer:
      "Westfield is built by Great Gulf, a highly recognized and reputable builder known for quality construction and master-planned communities.",
  },
  {
    question: "Are lot premiums applicable?",
    answer:
      "Yes, lot premiums may apply depending on the specific lot chosen. Please speak with a sales representative for detailed lot availability and pricing.",
  },
  {
    question: "How do I get the latest price list and floorplans?",
    answer:
      "You can get the latest price list, floorplans, and lot availability by registering on our website or booking a private appointment with our new home specialists.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-border border border-border rounded-sm overflow-hidden bg-white">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={index}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full px-6 py-5 text-left flex justify-between items-start gap-4 hover:bg-muted/50 transition-colors"
              aria-expanded={isOpen}
            >
              <span className="font-serif text-lg text-primary pr-4">{faq.question}</span>
              <span className="shrink-0 mt-1 text-accent">
                {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
              </span>
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <p className="px-6 text-stone leading-relaxed">{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
