export type PropertyStatus = "Ready Stock" | "Terjual" | "Coming Soon";
export type PropertyCategory = "Rumah" | "Villa" | "Cluster";

export type Property = {
  id: number;
  name: string;
  location: string;
  price: string;
  status: PropertyStatus;
  category: PropertyCategory;
  landArea: string;
  buildingArea: string;
  bedrooms: number;
  bathrooms: number;
  facilities: string[];
  image: string;
  highlight: string;
};

export const propertyFilters = [
  "Semua",
  "Ready Stock",
  "Coming Soon",
  "Terjual",
  "Rumah",
  "Villa",
  "Cluster",
] as const;

export const properties: Property[] = [
  {
    id: 1,
    name: "Lavenia Grand Residence",
    location: "BSD City, Tangerang Selatan",
    price: "Mulai Rp1,45 Miliar",
    status: "Ready Stock",
    category: "Rumah",
    landArea: "90 m2",
    buildingArea: "128 m2",
    bedrooms: 3,
    bathrooms: 3,
    facilities: ["Smart lock", "Rooftop lounge", "Carport 2 mobil"],
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    highlight: "Pilihan tepat untuk keluarga modern di pusat kawasan berkembang.",
  },
  {
    id: 2,
    name: "Lavenia Hills Estate",
    location: "Sentul, Bogor",
    price: "Mulai Rp2,1 Miliar",
    status: "Coming Soon",
    category: "Villa",
    landArea: "140 m2",
    buildingArea: "176 m2",
    bedrooms: 4,
    bathrooms: 3,
    facilities: ["View perbukitan", "Private garden", "Club house"],
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    highlight: "Nuansa resort premium dengan udara sejuk dan akses cepat ke tol.",
  },
  {
    id: 3,
    name: "Lavenia Urban Living",
    location: "Cibubur, Jakarta Timur",
    price: "Mulai Rp1,18 Miliar",
    status: "Ready Stock",
    category: "Cluster",
    landArea: "72 m2",
    buildingArea: "96 m2",
    bedrooms: 3,
    bathrooms: 2,
    facilities: ["One gate system", "Children playground", "CCTV 24 jam"],
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    highlight: "Hunian efisien bergaya urban untuk mobilitas tinggi dan hidup praktis.",
  },
  {
    id: 4,
    name: "Lavenia Green Valley",
    location: "Bekasi Timur",
    price: "Mulai Rp980 Juta",
    status: "Ready Stock",
    category: "Rumah",
    landArea: "84 m2",
    buildingArea: "102 m2",
    bedrooms: 3,
    bathrooms: 2,
    facilities: ["Taman hijau", "Canopy modern", "Kitchen set"],
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=80",
    highlight: "Keseimbangan ideal antara kenyamanan keluarga dan nilai investasi.",
  },
  {
    id: 5,
    name: "Lavenia Prime House",
    location: "Depok, Jawa Barat",
    price: "Mulai Rp1,32 Miliar",
    status: "Terjual",
    category: "Rumah",
    landArea: "78 m2",
    buildingArea: "115 m2",
    bedrooms: 3,
    bathrooms: 3,
    facilities: ["Void living room", "Solar water heater", "Area komersial dekat"],
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
    highlight: "Favorit keluarga muda karena desain lapang dan lokasi serba dekat.",
  },
  {
    id: 6,
    name: "Lavenia Smart Cluster",
    location: "Bintaro, Tangerang Selatan",
    price: "Mulai Rp1,75 Miliar",
    status: "Coming Soon",
    category: "Cluster",
    landArea: "88 m2",
    buildingArea: "136 m2",
    bedrooms: 4,
    bathrooms: 3,
    facilities: ["Home automation", "EV charging", "Jogging track"],
    image:
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=1200&q=80",
    highlight: "Cluster masa depan dengan sentuhan smart living dan keamanan optimal.",
  },
  {
    id: 7,
    name: "Lavenia Garden Residence",
    location: "Serpong, Tangerang",
    price: "Mulai Rp1,24 Miliar",
    status: "Ready Stock",
    category: "Cluster",
    landArea: "80 m2",
    buildingArea: "108 m2",
    bedrooms: 3,
    bathrooms: 2,
    facilities: ["Landscape premium", "Community hall", "Akses tol 10 menit"],
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
    highlight: "Cluster hijau yang memberikan pengalaman tinggal lebih tenang dan eksklusif.",
  },
  {
    id: 8,
    name: "Lavenia Signature Villa",
    location: "Lembang, Bandung Barat",
    price: "Mulai Rp2,85 Miliar",
    status: "Terjual",
    category: "Villa",
    landArea: "180 m2",
    buildingArea: "210 m2",
    bedrooms: 4,
    bathrooms: 4,
    facilities: ["Infinity balcony", "Sky deck", "Private plunge pool"],
    image:
      "https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?auto=format&fit=crop&w=1200&q=80",
    highlight: "Signature villa untuk lifestyle premium dan aset investasi jangka panjang.",
  },
  {
    id: 9,
    name: "Lavenia City View",
    location: "Pondok Cabe, Tangerang Selatan",
    price: "Mulai Rp1,58 Miliar",
    status: "Ready Stock",
    category: "Rumah",
    landArea: "96 m2",
    buildingArea: "142 m2",
    bedrooms: 4,
    bathrooms: 3,
    facilities: ["Balcony city view", "Private workspace", "Row jalan lebar"],
    image:
      "https://images.unsplash.com/photo-1605146769289-440113cc3d00?auto=format&fit=crop&w=1200&q=80",
    highlight: "Rumah modern dengan karakter kuat untuk keluarga aktif dan produktif.",
  },
];
