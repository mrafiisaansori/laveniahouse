"use client";

import { Star } from "lucide-react";

import { testimonials } from "@/data/testimonials";
import { AnimatedCard } from "@/components/AnimatedCard";
import { SectionHeading } from "@/components/SectionHeading";

export function Testimonials() {
  return (
    <section id="testimoni" className="section-shell relative px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Testimoni"
          title="Kepercayaan client dibangun dari pengalaman membeli yang terasa premium."
          description="Ulasan berikut menggambarkan bagaimana Lavenia House membantu calon pembeli menemukan properti yang tepat dengan proses yang lebih tenang dan profesional."
          align="center"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <AnimatedCard
              key={testimonial.name}
              delay={index * 0.06}
              className="glass-panel glow-ring rounded-[30px] p-6"
            >
              <div className="flex items-center gap-1 text-[var(--accent-gold)]">
                {Array.from({ length: testimonial.rating }).map((_, starIndex) => (
                  <Star key={`${testimonial.name}-${starIndex}`} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-base leading-8 text-slate-200">“{testimonial.message}”</p>
              <div className="mt-8 border-t border-white/10 pt-5">
                <h3 className="text-lg font-semibold text-white">{testimonial.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{testimonial.location}</p>
                <p className="mt-3 inline-flex rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs uppercase tracking-[0.24em] text-cyan-100">
                  {testimonial.propertyType}
                </p>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
