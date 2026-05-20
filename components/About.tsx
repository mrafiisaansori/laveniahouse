"use client";

import { Building2, Landmark, MapPinned, Sparkles } from "lucide-react";

import { aboutValues } from "@/data/site";
import { AnimatedCard } from "@/components/AnimatedCard";
import { SectionHeading } from "@/components/SectionHeading";

const icons = [Landmark, MapPinned, Sparkles, Building2];

export function About() {
  return (
    <section id="tentang" className="section-shell relative px-4 py-20 md:px-6 md:py-28">
      <div className="section-orb section-orb-purple right-0 top-16 h-64 w-64 rounded-full" />
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Tentang Lavenia House"
            title="Partner properti premium yang memadukan kualitas, kenyamanan, dan arah investasi."
            description="Kami membangun pengalaman membeli properti yang terasa lebih cerdas, lebih aman, dan lebih relevan untuk kebutuhan keluarga modern maupun investor yang menuntut nilai jangka panjang."
          />
          <div className="mt-8 space-y-6 text-base leading-8 text-slate-300">
            <p>
              Lavenia House berfokus pada pengembangan dan pemasaran hunian modern yang memiliki
              identitas desain kuat, lokasi strategis, dan kualitas bangunan yang dirancang untuk
              tetap relevan dalam jangka panjang.
            </p>
            <p>
              Setiap proyek dipilih dengan mempertimbangkan legalitas, aksesibilitas, potensi
              pertumbuhan area, dan kenyamanan hidup sehari-hari. Hasilnya adalah portofolio
              properti yang siap dipresentasikan dengan percaya diri kepada keluarga, buyer
              premium, maupun calon investor.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {aboutValues.map((value, index) => {
            const Icon = icons[index];

            return (
              <AnimatedCard
                key={value.title}
                delay={index * 0.08}
                className="glass-panel glow-ring rounded-[30px] p-6"
              >
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-cyan-200">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-white">{value.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{value.description}</p>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
