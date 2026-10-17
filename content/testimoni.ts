export type TestimonialItem = {
  id: string;
  name: string;
  role: string;
  unit: string;
  rating: number;
  content: string;
};

export const testimonials: TestimonialItem[] = [
  {
    id: "1",
    name: "Andi Pratama",
    role: "Mahasiswa",
    unit: "Penyewa Kamar Standar",
    rating: 5,
    content:
      "Tempatnya nyaman, fasilitas lengkap, dan lokasinya strategis dekat kampus. Pemiliknya juga ramah dan responnya cepat saat mau survey.",
  },
  {
    id: "2",
    name: "Siti Nurhaliza",
    role: "Karyawati",
    unit: "Penyewa Kamar Deluxe",
    rating: 5,
    content:
      "Lingkungan bersih dan aman. Keamanan terjaga dengan CCTV dan gerbang tertutup. Fasilitas dapur bersama dan jemuran sangat membantu berhemat.",
  },
  {
    id: "3",
    name: "Rizky Febriansyah",
    role: "Pekerja Swasta",
    unit: "Penyewa Kamar Deluxe",
    rating: 5,
    content:
      "Sudah 6 bulan tinggal di sini, sangat nyaman untuk istirahat dan WFH. Suasananya tidak berisik, Wi-Fi kencang, dan parkir motor aman berkanopi.",
  },
  {
    id: "4",
    name: "Budi Santoso",
    role: "Software Engineer",
    unit: "Penyewa Kamar Premium",
    rating: 5,
    content:
      "Koneksi internet sangat stabil untuk meeting online setiap hari. Kamarnya luas, meja kerja kayu kokoh, dan sirkulasi udara sangat segar.",
  },
  {
    id: "5",
    name: "Diah Permata",
    role: "Mahasiswi",
    unit: "Penyewa Kamar Standar",
    rating: 4,
    content:
      "Sangat tenang untuk belajar malam hari. Akses gerbang terkunci 24 jam membuat merasa aman saat harus pulang larut karena tugas kampus.",
  },
  {
    id: "6",
    name: "Hendra Wijaya",
    role: "Kepala Keluarga",
    unit: "Penyewa Kontrakan 2 Kamar",
    rating: 5,
    content:
      "Mengontrak di sini bersama keluarga sangat pas. Air bersih lancar, listrik token sendiri, dan tetangga sekitar sangat ramah dan tertib.",
  },
  {
    id: "7",
    name: "Maya Anggraini",
    role: "Digital Marketer",
    unit: "Penyewa Kamar Premium",
    rating: 5,
    content:
      "Paling suka kamar mandi dalam yang bersih dan adanya kulkas mini pribadi. Pengelola kos sangat tanggap dan bertanggung jawab.",
  },
];

/**
 * Menghitung rata-rata rating review secara dinamis dari data testimoni.
 */
export function getAverageRating() {
  if (testimonials.length === 0) {
    return {
      score: "5.0",
      maxScore: "/5.0",
      totalReviews: 0,
      stars: 5,
    };
  }

  const sum = testimonials.reduce((acc, t) => acc + t.rating, 0);
  const avg = sum / testimonials.length;

  return {
    score: avg.toFixed(1),
    maxScore: "/5.0",
    totalReviews: testimonials.length,
    stars: Math.round(avg),
  };
}
