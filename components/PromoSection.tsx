"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import { siteConfig } from "@/data/site";
import { AnimatedCard } from "@/components/AnimatedCard";

export function PromoSection() {
  return (
    <section className="section-shell relative px-4 py-20 md:px-6">
      <div className="section-orb section-orb-blue left-[10%] top-10 h-48 w-48 rounded-full" />
      <div className="section-orb section-orb-purple right-[10%] top-16 h-56 w-56 rounded-full" />
      <div className="mx-auto max-w-7xl">
        <AnimatedCard hover={false} className="glow-ring overflow-hidden rounded-[40px]">
          <div className="relative bg-[linear-gradient(135deg,#091128_0%,#12204e_42%,#2f1f67_100%)] px-6 py-14 md:px-12 md:py-16">
            <div className="grid-fade absolute inset-0 opacity-50" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <p className="inline-flex rounded-full border border-white/14 bg-white/8 px-4 py-2 text-xs uppercase tracking-[0.3em] text-cyan-100">
                  Investment Opportunity
                </p>
                <h2 className="mt-6 font-display text-4xl leading-tight text-white md:text-6xl">
                  Mulai Investasi Properti Bersama Lavenia House
                </h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
                  Bangun langkah besar Anda dengan properti yang dirancang untuk tampil premium,
                  bernilai, dan relevan bagi kebutuhan pasar masa kini.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
                <Link
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold !text-slate-950 transition hover:scale-[1.02]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Sekarang
                </Link>
                <Link
                  href="#properti"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/14 bg-white/8 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/12"
                >
                  Lihat Katalog
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
}
