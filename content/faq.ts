export type FaqItem = {
  question: string;
  answer: string;
  category?: string;
};

export const faqs: FaqItem[] = [
  {
    question: "Bagaimana cara menjadwalkan survey kamar atau kontrakan?",
    answer:
      "Anda dapat langsung menekan tombol 'Jadwalkan Survey via WhatsApp' di website ini. Tentukan hari dan jam kunjungan yang Anda inginkan (antara pukul 08.00 - 20.00 WIB). Pengelola kami akan mengonfirmasi dan menemani Anda melihat unit secara langsung.",
    category: "Survey",
  },
  {
    question: "Berapa lama batas minimal durasi sewa?",
    answer:
      "Untuk kamar kos, minimal durasi sewa adalah 1 (satu) bulan. Untuk unit kontrakan 2 kamar, minimal durasi sewa adalah 3 (tiga) bulan atau 1 (satu) tahun dengan harga khusus yang dapat dinegosiasikan via WhatsApp.",
    category: "Sewa",
  },
  {
    question: "Apakah dikenakan biaya deposit saat pertama kali masuk?",
    answer:
      "Untuk kamar kos, terdapat deposit jaminan kebersihan dan kunci sebesar Rp 200.000 yang akan dikembalikan utuh saat masa sewa selesai. Untuk kontrakan, deposit sebesar 1 bulan sewa sebagai jaminan perawatan unit.",
    category: "Biaya",
  },
  {
    question: "Apakah biaya sewa sudah termasuk listrik dan air?",
    answer:
      "Untuk kamar kos standar & deluxe, biaya air bersih, Wi-Fi, dan sampah sudah termasuk dalam biaya bulanan (pemakaian elektronik watt tinggi konfirmasi pengelola). Untuk kontrakan, air sudah termasuk dan listrik menggunakan meteran token prabayar mandiri.",
    category: "Fasilitas",
  },
  {
    question:
      "Apakah diperbolehkan membawa tamu menginap atau hewan peliharaan?",
    answer:
      "Tamu kunjungan diperbolehkan hingga pukul 22.00 WIB demi kenyamanan bersama. Untuk menginap harus seizin pengelola. Demi menjaga kenyamanan, alergi, dan kebersihan penghuni lain, hewan peliharaan saat ini tidak diperkenankan.",
    category: "Aturan",
  },
  {
    question: "Bagaimana sistem dan jadwal pembayaran sewa bulanan?",
    answer:
      "Pembayaran sewa dapat dilakukan melalui transfer bank (BCA/Mandiri) atau QRIS resmi pengelola, dibayarkan paling lambat tanggal jatuh tempo setiap bulannya.",
    category: "Pembayaran",
  },
];
