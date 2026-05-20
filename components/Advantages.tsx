"use client";

import { ArrowUpRight, Coins, FileCheck2, Gem, Map, MessageSquareText, Trees, TrendingUp } from "lucide-react";

import { advantages } from "@/data/site";
import { AnimatedCard } from "@/components/AnimatedCard";
import { SectionHeading } from "@/components/SectionHeading";

const advantageIcons = [Gem, TrendingUp, Coins, FileCheck2, MessageSquareText, ArrowUpRight, Trees, Map];

export function Advantages() {
  return (
    <section id="keunggulan" className="section-shell relative px-4 py-20 md:px-6 md:py-28">
      <div className="section-orb section-orb-gold right-0 top-14 h-60 w-60 rounded-full" />
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Keunggulan"
          title="Alasan mengapa Lavenia House terasa lebih siap, lebih elegan, dan lebih menjual."
          description="Kami menyatukan faktor desain, akses, legalitas, dan strategi penjualan agar setiap properti tidak hanya indah dilihat, tetapi juga kuat secara nilai."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {advantages.map((advantage, index) => {
            const Icon = advantageIcons[index];

            return (
              <AnimatedCard
                key={advantage}
                delay={index * 0.06}
                className="glass-panel glow-ring rounded-[30px] p-6"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">{advantage}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Pendekatan terkurasi yang membuat keputusan pembelian menjadi lebih mantap dan
                  penuh keyakinan.
                </p>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
