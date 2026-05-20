"use client";

import { useState } from "react";

import { properties, propertyFilters } from "@/data/properties";
import { SectionHeading } from "@/components/SectionHeading";
import { PropertyCard } from "@/components/PropertyCard";
import { cn } from "@/lib/utils";

type FilterValue = (typeof propertyFilters)[number];

export function PropertySection() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("Semua");

  const filteredProperties = properties.filter((property) => {
    if (activeFilter === "Semua") {
      return true;
    }

    if (
      activeFilter === "Ready Stock" ||
      activeFilter === "Coming Soon" ||
      activeFilter === "Terjual"
    ) {
      return property.status === activeFilter;
    }

    return property.category === activeFilter;
  });

  return (
    <section id="properti" className="section-shell relative px-4 py-20 md:px-6 md:py-28">
      <div className="section-orb section-orb-blue left-[-4%] top-10 h-72 w-72 rounded-full" />
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Properti Unggulan"
            title="Portofolio hunian dan investasi yang dirancang untuk tampil menonjol."
            description="Setiap listing disusun dengan detail yang siap dipresentasikan kepada calon pembeli maupun investor. Pilih kategori yang paling relevan dengan kebutuhan Anda."
          />

          <div className="flex flex-wrap gap-3">
            {propertyFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition",
                  activeFilter === filter
                    ? "bg-white text-slate-950"
                    : "border border-white/10 bg-white/6 text-slate-200 hover:border-cyan-300/40 hover:bg-white/10",
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProperties.map((property, index) => (
            <PropertyCard key={property.id} property={property} delay={index * 0.05} />
          ))}
        </div>
      </div>
    </section>
  );
}
