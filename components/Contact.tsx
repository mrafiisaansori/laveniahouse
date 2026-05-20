"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Camera, MapPin, MessageCircle, PhoneCall } from "lucide-react";

import { properties } from "@/data/properties";
import { contactCards, siteConfig } from "@/data/site";
import { AnimatedCard } from "@/components/AnimatedCard";
import { SectionHeading } from "@/components/SectionHeading";

type FormState = {
  name: string;
  email: string;
  whatsapp: string;
  interest: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  whatsapp: "",
  interest: properties[0]?.name ?? "",
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setNotice("Terima kasih. Form preview berhasil dikirim dan siap dihubungkan ke backend atau CRM.");
    setForm(initialState);
  };

  return (
    <section id="kontak" className="section-shell relative px-4 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Kontak"
          title="Mulai percakapan yang tepat untuk hunian keluarga atau strategi investasi Anda."
          description="Silakan isi form berikut untuk simulasi lead capture. Pada tahap berikutnya, form ini bisa langsung dihubungkan ke WhatsApp, email, CRM, atau dashboard admin."
        />

        <div className="mt-12 grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <AnimatedCard className="glass-panel glow-ring rounded-[34px] p-6 md:p-8">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-200">Nama</span>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
                    placeholder="Nama lengkap"
                    required
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-200">Email</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
                    placeholder="email@anda.com"
                    required
                  />
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-200">Nomor WhatsApp</span>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(event) => setForm({ ...form, whatsapp: event.target.value })}
                    className="w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
                    placeholder="+62 8xx xxxx xxxx"
                    required
                  />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-200">Minat Properti</span>
                  <select
                    value={form.interest}
                    onChange={(event) => setForm({ ...form, interest: event.target.value })}
                    className="w-full rounded-2xl border border-white/10 bg-[var(--background-soft)] px-4 py-3 text-white outline-none transition focus:border-cyan-300/60"
                  >
                    {properties.map((property) => (
                      <option key={property.id} value={property.name}>
                        {property.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-200">Pesan</span>
                <textarea
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  rows={5}
                  className="w-full rounded-[26px] border border-white/10 bg-white/6 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60"
                  placeholder="Ceritakan kebutuhan Anda: untuk hunian keluarga, investasi, lokasi favorit, atau range budget."
                  required
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-semibold !text-slate-950 transition hover:scale-[1.01]"
              >
                Kirim Konsultasi
                <ArrowRight className="h-4 w-4" />
              </button>

              {notice ? (
                <p className="rounded-2xl border border-emerald-300/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
                  {notice}
                </p>
              ) : null}
            </form>
          </AnimatedCard>

          <div className="space-y-6">
            <div className="grid gap-5 md:grid-cols-3 xl:grid-cols-1">
              {contactCards.map((card, index) => (
                <AnimatedCard
                  key={card.title}
                  delay={index * 0.05}
                  className="glass-panel glow-ring rounded-[30px] p-6"
                >
                  <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 text-base text-cyan-100">{card.value}</p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{card.description}</p>
                </AnimatedCard>
              ))}
            </div>

            <AnimatedCard className="overflow-hidden rounded-[34px] bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(246,248,255,0.88))] p-6 text-slate-950 soft-shadow md:p-8">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Maps Placeholder</p>
                  <h3 className="mt-3 font-display text-3xl text-slate-950">Kawasan strategis yang dekat pusat mobilitas.</h3>
                </div>
                <div className="rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white">
                  Preview Lokasi
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="rounded-[28px] bg-[radial-gradient(circle_at_top_left,#9edcff_0%,#d9e5ff_36%,#eff3ff_100%)] p-6">
                  <div className="grid gap-3">
                    <div className="rounded-2xl bg-white/70 p-4">
                      <MapPin className="h-5 w-5 text-slate-900" />
                      <p className="mt-3 text-sm leading-7 text-slate-700">{siteConfig.address}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-950 p-4 text-white">
                      <p className="text-xs uppercase tracking-[0.24em] text-slate-400">Provinsi</p>
                      <p className="mt-2 text-lg font-semibold">{siteConfig.province}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Link
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-white p-4 transition hover:-translate-y-1"
                  >
                    <MessageCircle className="h-5 w-5 text-emerald-600" />
                    <div>
                      <p className="font-semibold text-slate-950">Chat via WhatsApp</p>
                      <p className="text-sm text-slate-600">Respon cepat untuk jadwal survey.</p>
                    </div>
                  </Link>
                  <Link
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-white p-4 transition hover:-translate-y-1"
                  >
                    <Camera className="h-5 w-5 text-fuchsia-600" />
                    <div>
                      <p className="font-semibold text-slate-950">Instagram Lavenia House</p>
                      <p className="text-sm text-slate-600">Referensi visual dan update project.</p>
                    </div>
                  </Link>
                  <div className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-white p-4">
                    <PhoneCall className="h-5 w-5 text-sky-600" />
                    <div>
                      <p className="font-semibold text-slate-950">{siteConfig.phoneDisplay}</p>
                      <p className="text-sm text-slate-600">Konsultasi gratis dan presentasi proyek.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-[24px] border border-slate-200 bg-white p-4">
                    <MapPin className="h-5 w-5 text-amber-600" />
                    <div>
                      <p className="font-semibold text-slate-950">Pemalang, Jawa Tengah</p>
                      <p className="text-sm text-slate-600">Lokasi kantor pemasaran dan titik konsultasi Lavenia House.</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedCard>
          </div>
        </div>
      </div>
    </section>
  );
}
