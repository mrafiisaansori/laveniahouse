"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bath, BedDouble, CircleDollarSign, MapPin, Ruler, ShieldCheck } from "lucide-react";

import type { Property } from "@/data/properties";
import { createWhatsAppPropertyLink } from "@/data/site";
import { AnimatedCard } from "@/components/AnimatedCard";
import { cn } from "@/lib/utils";

type PropertyCardProps = {
  property: Property;
  delay?: number;
};

const statusClasses: Record<Property["status"], string> = {
  "Ready Stock": "bg-emerald-400/16 text-emerald-200 border-emerald-300/20",
  "Coming Soon": "bg-cyan-400/16 text-cyan-100 border-cyan-300/20",
  Terjual: "bg-amber-400/16 text-amber-100 border-amber-300/20",
};

export function PropertyCard({ property, delay = 0 }: PropertyCardProps) {
  return (
    <AnimatedCard
      delay={delay}
      className="group glass-panel glow-ring flex h-full flex-col overflow-hidden rounded-[32px]"
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <Image
          src={property.image}
          alt={property.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040712]/90 via-[#040712]/15 to-transparent" />
        <div className="absolute left-5 right-5 top-5 flex items-start justify-between gap-3">
          <span
            className={cn(
              "rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em]",
              statusClasses[property.status],
            )}
          >
            {property.status}
          </span>
          <span className="rounded-full border border-white/14 bg-slate-950/50 px-3 py-2 text-xs uppercase tracking-[0.22em] text-slate-100">
            {property.category}
          </span>
        </div>
        <div className="absolute bottom-5 left-5 right-5">
          <p className="text-xs uppercase tracking-[0.28em] text-cyan-100">{property.location}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{property.name}</h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <MapPin className="h-4 w-4 text-cyan-300" />
          {property.location}
        </div>

        <div className="mt-4 flex items-center gap-2 text-xl font-semibold text-white">
          <CircleDollarSign className="h-5 w-5 text-[var(--accent-gold)]" />
          {property.price}
        </div>

        <p className="mt-4 text-sm leading-7 text-slate-300">{property.highlight}</p>

        <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-slate-200">
          <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Tipe</p>
            <p className="mt-2 font-medium text-white">{property.category}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Luas Tanah</p>
            <p className="mt-2 font-medium text-white">{property.landArea}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Luas Bangunan</p>
            <p className="mt-2 font-medium text-white">{property.buildingArea}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Fokus</p>
            <p className="mt-2 font-medium text-white">{property.status}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-300">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2">
            <BedDouble className="h-4 w-4 text-cyan-300" />
            {property.bedrooms} KT
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2">
            <Bath className="h-4 w-4 text-cyan-300" />
            {property.bathrooms} KM
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2">
            <Ruler className="h-4 w-4 text-cyan-300" />
            {property.buildingArea}
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {property.facilities.map((facility) => (
            <span
              key={facility}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-2 text-xs text-slate-200"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              {facility}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="#kontak"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold !text-slate-950 transition hover:scale-[1.02]"
          >
            Lihat Detail
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href={createWhatsAppPropertyLink(property)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/12 bg-white/6 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
          >
            Tanya via WhatsApp
          </Link>
        </div>
      </div>
    </AnimatedCard>
  );
}
