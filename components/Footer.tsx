import Image from "next/image";
import Link from "next/link";
import { Camera, MessageCircle, PhoneCall } from "lucide-react";
import logoImage from "@/app/logo.png";

import { navItems, siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="px-4 pb-8 pt-6 md:px-6">
      <div className="mx-auto max-w-7xl rounded-[34px] border border-white/10 bg-white/6 p-6 backdrop-blur-xl md:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
                <Image
                  src={logoImage}
                  alt="Logo Lavenia House"
                  width={34}
                  height={34}
                  className="h-auto w-auto"
                />
              </span>
              <div>
                <p className="font-display text-2xl text-white">Lavenia House</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  Modern Premium Property
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-8 text-slate-300">
              Lavenia House menghadirkan hunian modern dengan desain elegan, lokasi strategis, dan
              potensi investasi yang terus berkembang untuk keluarga maupun investor.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <div className="mt-4 grid gap-3 text-sm text-slate-300">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="transition hover:text-white">
                  {item.label}
                </Link>
              ))}
              <Link href="/admin-preview" className="transition hover:text-white">
                Admin Preview
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white">Kontak</h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <Link
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Konsultasi
              </Link>
              <Link
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 transition hover:text-white"
              >
                <Camera className="h-4 w-4" />
                Instagram Brand
              </Link>
              <div className="flex items-center gap-3">
                <PhoneCall className="h-4 w-4" />
                {siteConfig.phoneDisplay}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/10 pt-5 text-sm text-slate-400">
          Copyright {new Date().getFullYear()} Lavenia House. Crafted for premium real estate presentation.
        </div>
      </div>
    </footer>
  );
}
