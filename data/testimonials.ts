export type Testimonial = {
  name: string;
  location: string;
  message: string;
  rating: number;
  propertyType: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Dian Pratama",
    location: "Jakarta Selatan",
    message:
      "Dari awal konsultasi sampai serah terima, tim Lavenia House sangat responsif. Pilihan unitnya matang, legalitas jelas, dan prosesnya terasa premium.",
    rating: 5,
    propertyType: "Rumah keluarga",
  },
  {
    name: "Nabila Syahputri",
    location: "Tangerang",
    message:
      "Saya suka karena desain rumahnya modern dan tidak pasaran. Area klasternya juga rapi, nyaman, dan cocok untuk keluarga muda.",
    rating: 5,
    propertyType: "Cluster modern",
  },
  {
    name: "Rizky Mahendra",
    location: "Bekasi",
    message:
      "Lavenia House membantu saya memilih unit yang juga bagus untuk investasi. Presentasi data lokasi dan prospek areanya sangat meyakinkan.",
    rating: 5,
    propertyType: "Rumah investasi",
  },
  {
    name: "Silvia Kartika",
    location: "Depok",
    message:
      "Skema pembelian dijelaskan dengan detail dan transparan. Saya merasa aman karena semua tahapan pembelian dijelaskan sejak awal.",
    rating: 4,
    propertyType: "Rumah ready stock",
  },
  {
    name: "Aldo Kurniawan",
    location: "Bogor",
    message:
      "Kualitas desain dan finishing-nya terasa lebih premium dibanding proyek lain di kelas harga yang sama. Sangat worth it untuk jangka panjang.",
    rating: 5,
    propertyType: "Villa premium",
  },
  {
    name: "Maya Lestari",
    location: "Bandung",
    message:
      "Saya tertarik karena lokasinya strategis dan cocok untuk disewakan kembali. Tim marketing-nya komunikatif dan membantu tanpa terasa memaksa.",
    rating: 5,
    propertyType: "Properti investasi",
  },
];
