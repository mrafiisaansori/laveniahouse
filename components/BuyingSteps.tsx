"use client";

import { CheckCircle2 } from "lucide-react";

import { buyingSteps } from "@/data/site";
import { AnimatedCard } from "@/components/AnimatedCard";
import { SectionHeading } from "@/components/SectionHeading";

export function BuyingSteps() {
  return (
    <section className="section-shell relative px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Alur Pembelian"
          title="Proses pembelian yang terstruktur, transparan, dan mudah dipahami."
          description="Kami merancang alur yang profesional agar calon pembeli merasa terarah sejak konsultasi awal sampai serah terima rumah."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {buyingSteps.map((step, index) => (
            <AnimatedCard
              key={step}
              delay={index * 0.07}
              hover={false}
              className="glass-panel relative rounded-[30px] p-6"
            >
              <div className="absolute left-8 top-8 h-full w-px bg-gradient-to-b from-cyan-300/40 to-transparent lg:hidden" />
              <div className="relative flex items-start gap-4">
                <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <span className="text-lg font-semibold">0{index + 1}</span>
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs uppercase tracking-[0.24em] text-cyan-200">
                    <CheckCircle2 className="h-4 w-4" />
                    Tahap {index + 1}
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-white">{step}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    Pendampingan profesional pada setiap tahap agar keputusan pembelian terasa
                    aman, terukur, dan nyaman.
                  </p>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
