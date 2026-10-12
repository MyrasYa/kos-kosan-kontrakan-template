export type FacilityCategory = "umum" | "kamar";

export type FacilityItem = {
  id: string;
  name: string;
  category: FacilityCategory;
  shortDescription: string;
  detailDescription: string;
  iconName: string;
  image?: string;
  specs?: string[];
};

export const facilities: FacilityItem[] = [
  {
    id: "wifi",
    name: "Wi-Fi Berkecepatan Tinggi",
    category: "umum",
    shortDescription:
      "Internet stabil & cepat hingga ke seluruh penjuru kamar.",
    detailDescription:
      "Jaringan Wi-Fi fiber optic dengan router terdistribusi di setiap lantai untuk memastikan koneksi lancar saat belajar, meeting online, maupun streaming hiburan.",
    iconName: "LuWifi",
    image: "/images/facility-wifi.jpg",
    specs: [
      "Kecepatan hingga 50 Mbps",
      "Router di tiap lantai",
      "Tanpa kuota (unlimited)",
    ],
  },
  {
    id: "dapur",
    name: "Dapur Bersama Lengkap",
    category: "umum",
    shortDescription: "Dilengkapi kompor gas, wastafel cuci, dan dispenser.",
    detailDescription:
      "Dapur bersih bersama yang dapat digunakan oleh seluruh penghuni kos. Dilengkapi kompor gas 2 tungku, tabung gas terisi, tempat cuci piring, dan dispenser air minum galon higienis.",
    iconName: "LuUtensils",
    image: "/images/facility-kitchen.jpg",
    specs: [
      "Kompor gas 2 tungku",
      "Dispenser air minum panas & dingin",
      "Wastafel & rak piring bersih",
    ],
  },
  {
    id: "laundry",
    name: "Area Laundry & Jemuran",
    category: "umum",
    shortDescription: "Mesin cuci otomatis dan area jemur berkanopi.",
    detailDescription:
      "Fasilitas mesin cuci otomatis top-load untuk mencuci pakaian harian secara mandiri, lengkap dengan area jemuran beratap kanopi transparan agar cucian cepat kering dan terlindung dari hujan.",
    iconName: "LuShirt",
    image: "/images/facility-laundry.jpg",
    specs: [
      "Mesin cuci otomatis",
      "Area jemur beratap kanopi",
      "Sirkulasi udara terbuka",
    ],
  },
  {
    id: "parkir",
    name: "Area Parkir Motor & Mobil",
    category: "umum",
    shortDescription: "Halaman parkir berkanopi khusus penghuni.",
    detailDescription:
      "Lahan parkir paving luas tepat di dalam pagar hunian. Dilengkapi atap kanopi kokoh untuk melindungi motor dan mobil dari terik matahari dan hujan deras.",
    iconName: "LuCar",
    image: "/images/facility-parking.jpg",
    specs: [
      "Kapasitas 12 motor & 2 mobil",
      "Atap kanopi pelindung",
      "Terkunci di malam hari",
    ],
  },
  {
    id: "keamanan",
    name: "Keamanan 24 Jam & CCTV",
    category: "umum",
    shortDescription: "CCTV pengawas aktif dan pagar gerbang terkunci.",
    detailDescription:
      "Lingkungan aman dengan sistem CCTV pengawas di akses gerbang utama, lorong kamar, dan area parkir. Pintu gerbang utama terkunci demi privasi dan kenyamanan penghuni.",
    iconName: "LuShieldCheck",
    image: "/images/facility-security.jpg",
    specs: [
      "Kamera CCTV 24 jam",
      "Akses gerbang tertutup",
      "Penerangan malam hari terang",
    ],
  },
  {
    id: "ruang-santai",
    name: "Ruang Santai & Balkon",
    category: "umum",
    shortDescription: "Area komunal asri untuk bersantai dan menerima tamu.",
    detailDescription:
      "Balkon dan area duduk bersama berudara sejuk dengan deretan tanaman hias. Tempat nyaman untuk rehat sejenak, ngobrol santai bersama sesama penghuni, atau membaca buku.",
    iconName: "LuArmchair",
    image: "/images/facility-lounge.jpg",
    specs: [
      "Meja & bangku duduk santai",
      "Tanaman hijau asri",
      "Sirkulasi angin alami",
    ],
  },
];
