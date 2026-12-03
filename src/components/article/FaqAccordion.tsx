"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Faq } from "@/data/articles/types";

/**
 * Every answer is always rendered into the HTML (collapsed ones are only
 * visually hidden), so search engines and AI crawlers can read all of them.
 */
export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  return (
    <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.07] bg-charcoal">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-faq-${i}`;
        return (
          <div key={f.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-semibold text-cream">{f.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-sand transition-transform duration-300 ease-expo ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-expo motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden" aria-hidden={!isOpen}>
                <p className="px-5 pb-5 text-sm leading-relaxed text-cream/65">{f.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
