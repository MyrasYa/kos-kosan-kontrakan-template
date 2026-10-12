export type RoomCategory = "kos" | "kontrakan";
export type RoomStatus = "tersedia" | "penuh";

export type RoomItem = {
  slug: string;
  tipe: string;
  kategori: RoomCategory;
  kapasitas: string;
  hargaPerBulan: number;
  hargaFormatted: string;
  status: RoomStatus;
  statusLabel: string;
  ukuran: string;
  tipeKasur: string;
  kamarMandi: string;
  deskripsi: string;
  fasilitas: string[];
  peraturan: string[];
  fotoUtama: string;
  galeri: string[];
  featured?: boolean;
};

export const rooms: RoomItem[] = [
  {
    slug: "kamar-standar",
    tipe: "Kamar Standar",
    kategori: "kos",
    kapasitas: "1 Orang",
    hargaPerBulan: 750000,
    hargaFormatted: "Rp 750.000",
    status: "tersedia",
    statusLabel: "Tersedia",
    ukuran: "3 x 3 m",
    tipeKasur: "Single Bed (100x200)",
    kamarMandi: "Kamar Mandi Dalam",
    deskripsi:
      "Kamar kos standar yang bersih, rapi, dan tenang dengan pencahayaan alami yang baik. Dilengkapi kasur nyaman, meja belajar, lemari pakaian, dan kamar mandi dalam. Sangat cocok bagi mahasiswa maupun pekerja yang mencari hunian fungsional dan terjangkau.",
    fasilitas: [
      "Kasur single bersih",
      "Kipas angin dinding",
      "Meja belajar & kursi",
      "Lemari pakaian 2 pintu",
      "Kamar mandi dalam",
      "Wi-Fi internet stabil",
      "Ventilasi jendela alami",
    ],
    peraturan: [
      "Khusus penyewa perorangan",
      "Tamu berkunjung maksimal pukul 22.00 WIB",
      "Dilarang merokok di dalam kamar",
      "Menjaga kebersihan dan ketenangan bersama",
    ],
    fotoUtama: "/images/room-standar-1.jpg",
    galeri: ["/images/room-standar-1.jpg", "/images/bathroom-1.jpg"],
  },
  {
    slug: "kamar-deluxe",
    tipe: "Kamar Deluxe",
    kategori: "kos",
    kapasitas: "1-2 Orang",
    hargaPerBulan: 1200000,
    hargaFormatted: "Rp 1.200.000",
    status: "tersedia",
    statusLabel: "Tersedia",
    ukuran: "3.5 x 4 m",
    tipeKasur: "Queen Bed (160x200)",
    kamarMandi: "Kamar Mandi Dalam (Shower)",
    deskripsi:
      "Kamar deluxe dengan ukuran lebih luas dan sirkulasi udara optimal. Dilengkapi pendingin ruangan AC hemat daya, kasur empuk ukuran queen, meja kerja luas, dan kamar mandi dalam shower. Menjamin kenyamanan maksimal untuk belajar, bekerja WFH, maupun istirahat berkualitas.",
    fasilitas: [
      "Kasur ukuran Queen (160x200)",
      "AC pendingin ruangan split",
      "Kamar mandi dalam shower",
      "Meja kerja luas & kursi",
      "Lemari pakaian besar",
      "Wi-Fi internet berkecepatan tinggi",
      "Stopkontak dekat meja kerja",
    ],
    peraturan: [
      "Kapasitas maksimal 2 orang (pasangan resmi / muhrim)",
      "Tamu berkunjung melapor pengelola",
      "Dilarang membawa hewan peliharaan",
      "Pembayaran sewa tepat waktu di awal bulan",
    ],
    fotoUtama: "/images/room-deluxe-1.jpg",
    galeri: [
      "/images/room-deluxe-1.jpg",
      "/images/bathroom-1.jpg",
      "/images/facility-lounge.jpg",
    ],
    featured: true,
  },
  {
    slug: "kamar-premium",
    tipe: "Kamar Premium",
    kategori: "kos",
    kapasitas: "1-2 Orang",
    hargaPerBulan: 1500000,
    hargaFormatted: "Rp 1.500.000",
    status: "tersedia",
    statusLabel: "Tersedia",
    ukuran: "4 x 4.5 m",
    tipeKasur: "Queen Bed Headboard Kayu",
    kamarMandi: "Kamar Mandi Dalam (Shower & Wastafel)",
    deskripsi:
      "Kamar kos premium paling lega dengan interior kayu hangat minimalis. Dilengkapi kulkas mini pribadi, pendingin ruangan AC, area kerja terpisah, serta kamar mandi dalam berkeramik bersih. Suasana privat dan tenang untuk kenyamanan jangka panjang.",
    fasilitas: [
      "Kasur queen springbed empuk",
      "Kulkas mini pribadi di kamar",
      "AC pendingin ruangan",
      "Meja kerja kayu solid & kursi",
      "Lemari pakaian jati 2 pintu",
      "Kamar mandi dalam bersih",
      "Krei kayu minimalis & jendela luas",
      "Wi-Fi internet prioritas",
    ],
    peraturan: [
      "Kapasitas maksimal 2 orang",
      "Menjaga ketenangan dan kebersihan lingkungan",
      "Tidak diperkenankan merokok di dalam kamar",
      "Iuran sampah & kebersihan sudah termasuk",
    ],
    fotoUtama: "/images/room-premium-1.jpg",
    galeri: [
      "/images/room-premium-1.jpg",
      "/images/bathroom-1.jpg",
      "/images/facility-lounge.jpg",
    ],
  },
  {
    slug: "kontrakan-2-kamar",
    tipe: "Kontrakan 2 Kamar",
    kategori: "kontrakan",
    kapasitas: "Keluarga / 3-4 Orang",
    hargaPerBulan: 2500000,
    hargaFormatted: "Rp 2.500.000",
    status: "penuh",
    statusLabel: "Penuh",
    ukuran: "6 x 8 m (48 m²)",
    tipeKasur: "2 Kamar Tidur Terpisah",
    kamarMandi: "1 Kamar Mandi + Dapur Pribadi",
    deskripsi:
      "Unit rumah kontrakan mandiri dengan 2 kamar tidur terpisah, ruang tamu berkeramik putih bersih, dapur pribadi dengan wastafel cuci piring, serta teras depan. Sirkulasi udara sangat baik dengan ventilasi alami. Sangat cocok untuk keluarga kecil atau hunian bersama.",
    fasilitas: [
      "2 Kamar tidur terpisah",
      "Ruang tamu & keluarga luas",
      "Dapur pribadi dengan wastafel cuci piring",
      "Kamar mandi pribadi bersih",
      "Teras depan pribadi",
      "Listrik token mandiri (1300 VA)",
      "Parkir motor & mobil di halaman",
    ],
    peraturan: [
      "Kapasitas untuk keluarga / maksimal 4 orang",
      "Penggunaan listrik mandiri sesuai token",
      "Wajib menyertakan fotokopi KTP/KK",
      "Deposit sewa 1 bulan dikembalikan di akhir masa sewa",
    ],
    fotoUtama: "/images/kontrakan-1.jpg",
    galeri: ["/images/kontrakan-1.jpg", "/images/facility-parking.jpg"],
  },
];

export function getRoomBySlug(slug: string): RoomItem | undefined {
  return rooms.find((room) => room.slug === slug);
}
