"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import logoImage from "@/app/logo.png";

import { navItems, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-6">
      <div
        className={cn(
          "mx-auto max-w-7xl rounded-full border px-4 py-3 transition-all duration-300 md:px-6",
          scrolled
            ? "glass-panel border-white/14"
            : "border-white/10 bg-white/6 backdrop-blur-md",
        )}
      >
        <div className="flex items-center justify-between gap-4">
          <Link href="#home" className="flex items-center gap-3" aria-label="Kembali ke Home">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/10">
              <Image
                src={logoImage}
                alt="Logo Lavenia House"
                width={34}
                height={34}
                className="h-auto w-auto"
                priority
              />
            </span>
            <div className="hidden sm:block">
              <p className="font-display text-2xl leading-none text-white">Lavenia House</p>
              <p className="mt-1 text-xs uppercase tracking-[0.3em] text-slate-300">
                Premium Real Estate
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold !text-slate-950 transition hover:scale-[1.02]"
            >
              <MessageCircle className="h-4 w-4" />
              Konsultasi Gratis
            </Link>
          </div>

          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/8 text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open ? (
          <div className="mt-4 rounded-3xl border border-white/10 bg-slate-950/92 p-5 lg:hidden">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-3 py-2 text-sm text-slate-200 transition hover:bg-white/8"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold !text-slate-950"
                onClick={() => setOpen(false)}
              >
                Konsultasi Gratis
              </Link>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}
