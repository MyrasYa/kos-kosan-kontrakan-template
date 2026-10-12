export type LocationPlace = {
  id: string;
  category: string;
  name: string;
  timeEstimate: string;
  description: string;
  image: string;
};

export const locationData = {
  title: "Lokasi Strategis & Lingkungan Sekitar",
  subtitle:
    "Berada di kawasan permukiman yang tenang di Tangerang, namun sangat dekat dengan kampus, pusat perbelanjaan, dan akses transportasi umum.",
  address: "Jl. Melati No. 12, Tangerang, Banten 15111",
  mapEmbedHint:
    "Lokasi dapat diakses menggunakan motor maupun mobil. Dekat dengan jalan raya utama.",
  nearbyPlaces: [
    {
      id: "kampus",
      category: "Kampus & Pendidikan",
      name: "Kampus & Perguruan Tinggi",
      timeEstimate: "5 menit",
      description:
        "Akses cepat ke beberapa universitas dan politeknik terdekat.",
      image: "/images/surrounding-campus.jpg",
    },
    {
      id: "market",
      category: "Pusat Perbelanjaan & Kuliner",
      name: "Minimarket, Pasar & Warung Makan",
      timeEstimate: "3 menit",
      description:
        "Beragam minimarket 24 jam dan deretan warung kuliner terjangkau.",
      image: "/images/surrounding-market.jpg",
    },
    {
      id: "transit",
      category: "Transportasi Umum",
      name: "Halte Bus & Stasiun Commuter",
      timeEstimate: "7 menit",
      description: "Memudahkan mobilitas harian menuju Jakarta dan sekitarnya.",
      image: "/images/surrounding-transit.jpg",
    },
    {
      id: "clinic",
      category: "Layanan Kesehatan",
      name: "Klinik 24 Jam & Rumah Sakit",
      timeEstimate: "10 menit",
      description:
        "Dekat dengan apotek, klinik pratama, dan fasilitas rumah sakit umum.",
      image: "/images/surrounding-clinic.jpg",
    },
  ] satisfies LocationPlace[],
};
