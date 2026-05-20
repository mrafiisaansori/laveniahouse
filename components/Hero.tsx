"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Play, Sparkles } from "lucide-react";

import { heroStats, siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section id="home" className="section-shell relative overflow-hidden px-4 pb-20 pt-32 md:px-6 md:pb-28 md:pt-36">
      <div className="section-orb section-orb-blue left-0 top-16 h-72 w-72 rounded-full" />
      <div className="section-orb section-orb-purple right-[-5%] top-20 h-80 w-80 rounded-full" />
      <div className="noise-overlay" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.06fr_0.94fr]">
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm text-cyan-100"
          >
            <Sparkles className="h-4 w-4 text-cyan-300" />
            Hunian Modern & Strategis
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] tracking-tight text-white md:text-7xl"
          >
            Temukan Hunian Impian yang <span className="text-gradient">Modern</span>, Strategis,
            dan Bernilai Investasi Tinggi
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl"
          >
            Lavenia House menghadirkan koleksi properti premium dengan desain futuristik,
            kualitas terkurasi, dan lokasi yang dipilih untuk menunjang kenyamanan hidup serta
            pertumbuhan nilai aset Anda.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="#properti"
              aria-label="Lihat daftar properti Lavenia House"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold !text-slate-950 shadow-[0_18px_40px_rgba(255,255,255,0.12)] transition hover:scale-[1.02] hover:bg-slate-100"
            >
              Lihat Properti
              <ArrowRight className="h-4 w-4 !text-slate-950" />
            </Link>
            <Link
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/12 bg-white/8 px-7 py-4 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/12"
            >
              <MessageCircle className="h-4 w-4" />
              Hubungi WhatsApp
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 grid gap-4 sm:grid-cols-3"
          >
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="glow-ring rounded-[28px] border border-white/10 bg-white/6 px-5 py-5 backdrop-blur-xl"
              >
                <p className="text-3xl font-semibold text-white md:text-4xl">{stat.value}</p>
                <p className="mt-2 text-sm text-slate-300">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative z-10"
        >
          <div className="glow-ring glass-panel relative overflow-hidden rounded-[36px] p-4">
            <div className="absolute inset-x-8 top-0 h-24 rounded-b-full bg-cyan-300/20 blur-3xl" />
            <div className="relative aspect-[4/4.7] overflow-hidden rounded-[28px] border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80"
                alt="Visual properti modern Lavenia House"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040712]/92 via-[#040712]/12 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full border border-white/16 bg-slate-950/50 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-100 backdrop-blur-md">
                Signature Collection
              </div>
              <div className="absolute bottom-5 left-5 right-5 glass-panel rounded-[28px] p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-100">
                      Highlight Project
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">
                      Smart living dengan sentuhan resort premium
                    </h3>
                  </div>
                  <div className="hidden h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white sm:flex">
                    <Play className="h-5 w-5 fill-current" />
                  </div>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Detail fasad yang tegas, pencahayaan alami yang berlimpah, dan ruang yang
                  dirancang untuk keluarga modern serta investor visioner.
                </p>
              </div>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="glass-panel absolute -left-4 bottom-8 max-w-[220px] rounded-[28px] p-4 md:-left-10"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Prime Access</p>
            <p className="mt-2 text-lg font-semibold text-white">8 menit ke tol & pusat komersial</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="glass-panel absolute -right-2 top-10 rounded-[28px] p-4 md:-right-8"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">Value Growth</p>
            <p className="mt-2 text-3xl font-semibold text-white">+18%</p>
            <p className="text-sm text-slate-300">Potensi kenaikan nilai area berkembang</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
