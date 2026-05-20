"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { faqs } from "@/data/faqs";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-shell relative px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl rounded-[42px] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(245,248,255,0.88))] px-6 py-14 text-slate-950 soft-shadow md:px-10">
        <SectionHeading
          eyebrow="FAQ"
          title="Pertanyaan yang paling sering diajukan calon pembeli."
          description="Informasi penting ini membantu client memahami proses, legalitas, skema pembelian, dan kesiapan investasi secara lebih ringkas."
          align="center"
          light
        />

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-[28px] border border-slate-200 bg-white/80"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
                >
                  <span className="text-base font-semibold text-slate-950 md:text-lg">
                    {faq.question}
                  </span>
                  <span
                    className={cn(
                      "inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition",
                      isOpen && "rotate-180 bg-slate-900 text-white",
                    )}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </span>
                </button>
                <div
                  className={cn(
                    "grid transition-all duration-300",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-7 text-slate-600 md:px-6 md:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
