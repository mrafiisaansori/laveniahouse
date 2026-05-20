import type { Property } from "@/data/properties";

export const siteConfig = {
  name: "Lavenia House",
  description:
    "Lavenia House menghadirkan hunian modern dengan desain elegan, lokasi strategis, dan potensi investasi yang terus berkembang.",
  siteUrl: "https://lavenia-house.web.id",
  logoUrl: "https://lavenia-house.web.id/theme/logo-dark.png",
  instagramUrl: "https://www.instagram.com/lavenia.house/",
  whatsappNumber: "6287894452873",
  whatsappUrl:
    "https://wa.me/6287894452873?text=Halo%20Lavenia%20House%2C%20saya%20ingin%20konsultasi%20properti.",
  phoneDisplay: "0878-9445-2873",
  province: "Jawa Tengah",
  address:
    "Jl. Angkatan 45, Sawah, Pelutan, Kec. Pemalang, Kabupaten Pemalang, Jawa Tengah 52312",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Tentang", href: "#tentang" },
  { label: "Properti", href: "#properti" },
  { label: "Keunggulan", href: "#keunggulan" },
  { label: "Galeri", href: "#galeri" },
  { label: "Testimoni", href: "#testimoni" },
  { label: "FAQ", href: "#faq" },
  { label: "Kontak", href: "#kontak" },
];

export const heroStats = [
  { value: "120+", label: "Unit Terjual" },
  { value: "8+", label: "Lokasi Strategis" },
  { value: "98%", label: "Klien Puas" },
];

export const aboutValues = [
  {
    title: "Legalitas Aman",
    description: "Setiap proyek dipersiapkan dengan dokumen yang jelas dan proses pembelian yang transparan.",
  },
  {
    title: "Lokasi Strategis",
    description: "Dekat akses utama, area berkembang, fasilitas publik, dan pusat aktivitas harian.",
  },
  {
    title: "Desain Modern",
    description: "Arsitektur kontemporer dengan layout nyaman, pencahayaan natural, dan tampilan premium.",
  },
  {
    title: "Harga Kompetitif",
    description: "Nilai properti disusun untuk tetap menarik bagi end user maupun investor jangka panjang.",
  },
];

export const advantages = [
  "Desain rumah modern",
  "Area berkembang",
  "Cicilan fleksibel",
  "Legalitas jelas",
  "Konsultasi gratis",
  "Nilai investasi tinggi",
  "Lingkungan nyaman",
  "Akses mudah",
];

export const buyingSteps = [
  "Konsultasi kebutuhan",
  "Pilih unit",
  "Survey lokasi",
  "Booking unit",
  "Proses dokumen",
  "Serah terima rumah",
];

export const contactCards = [
  {
    title: "WhatsApp Marketing",
    value: "0878-9445-2873",
    description: "Respon cepat untuk konsultasi unit, harga, dan jadwal survey.",
  },
  {
    title: "Instagram",
    value: "@lavenia.house",
    description: "Lihat update proyek, inspirasi desain, dan promo terbaru.",
  },
  {
    title: "Alamat Kantor Pemasaran",
    value: "Jl. Angkatan 45, Sawah, Pelutan, Pemalang",
    description: "Kabupaten Pemalang, Jawa Tengah 52312. Siap melayani presentasi project dan konsultasi properti.",
  },
];

export const createWhatsAppPropertyLink = (property: Property) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Halo Lavenia House, saya tertarik dengan ${property.name} di ${property.location}. Boleh minta detail lengkapnya?`,
  )}`;
