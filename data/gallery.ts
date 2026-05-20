export type GalleryItem = {
  id: number;
  src: string;
  alt: string;
  title: string;
  tag: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80",
    alt: "Eksterior rumah modern premium",
    title: "Facade Futuristik",
    tag: "Exterior",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80",
    alt: "Ruang tamu dengan interior elegan",
    title: "Living Area",
    tag: "Interior",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1200&q=80",
    alt: "Area dapur modern dengan pencahayaan natural",
    title: "Open Kitchen",
    tag: "Interior",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1200&q=80",
    alt: "Kawasan cluster yang tertata rapi",
    title: "Kawasan Premium",
    tag: "Area",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80",
    alt: "Kamar tidur utama bernuansa hangat",
    title: "Master Bedroom",
    tag: "Interior",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80",
    alt: "Halaman belakang rumah modern",
    title: "Private Garden",
    tag: "Lifestyle",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80",
    alt: "Ruang keluarga dengan jendela besar",
    title: "Family Lounge",
    tag: "Interior",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    alt: "Detail area kamar tidur modern minimalis",
    title: "Comfort Detail",
    tag: "Interior",
  },
];
