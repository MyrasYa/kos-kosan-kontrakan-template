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
];
