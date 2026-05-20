"use client";

import Image from "next/image";

import { galleryItems } from "@/data/gallery";
import { AnimatedCard } from "@/components/AnimatedCard";
import { SectionHeading } from "@/components/SectionHeading";

export function Gallery() {
  return (
    <section id="galeri" className="section-shell relative px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Galeri"
          title="Visual yang memperkuat rasa premium, nyaman, dan layak dimiliki."
          description="Rangkaian image showcase ini membantu client membayangkan kualitas desain, atmosfer kawasan, dan pengalaman tinggal bersama Lavenia House."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {galleryItems.map((item, index) => (
            <AnimatedCard
              key={item.id}
              delay={index * 0.05}
              className={index === 0 || index === 5 ? "md:col-span-2" : ""}
            >
              <div className="glass-panel glow-ring group relative overflow-hidden rounded-[30px]">
                <div className={index === 0 || index === 5 ? "aspect-[16/9]" : "aspect-[4/5]"}>
                  <Image src={item.src} alt={item.alt} fill className="object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#040712]/88 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs uppercase tracking-[0.28em] text-cyan-100">{item.tag}</p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">{item.title}</h3>
                </div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
