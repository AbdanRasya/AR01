import img1 from '../img/hd-1.jpg';
import img2 from '../img/hd-2.jpg';
import img3 from '../img/hd-3.jpg';
import img4 from '../img/hd-4.jpg';
import img5 from '../img/hd-5.jpg';
import img6 from '../img/hd-6.jpg';
import imgPusaka from '../img/hd-pusaka.jpg';
import imgAssignment from '../img/hd-assignment.jpg';
import imgSipmbg from '../img/hd-sipmbg.jpg';
import imgNeokriya from '../img/hd-neokriya.jpg';
import imgSmartToilet from '../img/hd-smart-toilet.jpg';

export const projects = [
  {
    id: 205,
    title: 'Smart Toilet',
    subtitle: 'IoT Monitoring System — Project Unggulan',
    category: 'IoT Development · Web Dashboard',
    year: '2025',
    role: 'IoT & Web Developer',
    hardware: 'HC-SR04, MQ-2, KY-038, LED, Buzzer',
    focus: 'IoT development, sensor integration, embedded programming, web dashboard',
    desc: 'Sistem monitoring toilet sekolah berbasis ESP32 dan MicroPython untuk mendeteksi indikasi asap rokok, suara, serta keberadaan orang secara real-time.',
    fullDesc:
      'Smart Toilet adalah sistem monitoring IoT unggulan untuk lingkungan sekolah yang dirancang guna mendeteksi indikasi asap rokok, tingkat kebisingan suara, dan keberadaan orang di dalam ruangan.\n\nSeluruh sensor terhubung ke mikrokontroler ESP32 yang diprogram menggunakan MicroPython dan berjalan melalui jaringan Wi-Fi Access Point, mengirimkan data ke dashboard web berbasis HTML, CSS, dan JavaScript secara real-time sekaligus memicu indikator LED dan buzzer saat terdeteksi anomali.',
    features: [
      'Deteksi keberadaan pengguna secara akurat menggunakan sensor ultrasonik HC-SR04.',
      'Deteksi indikasi asap rokok dan kualitas udara menggunakan sensor gas MQ-2.',
      'Pemantauan tingkat suara dan anomali kebisingan melalui sensor suara KY-038.',
      'Peringatan lokal otomatis menggunakan indikator LED dan Buzzer berbasis ESP32 + MicroPython.',
      'Dashboard web real-time (HTML, CSS, JavaScript) yang dapat diakses langsung melalui Wi-Fi Access Point.'
    ],
    image: imgSmartToilet,
    tech: ['MicroPython', 'ESP32', 'HTML', 'CSS', 'JavaScript', 'Wi-Fi AP'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 201,
    title: 'PUSAKA',
    subtitle: 'Pusat Pengadaan & Akreditasi Supplier Nusantara',
    category: 'Full-Stack Development · B2B Platform',
    year: '2025',
    role: 'Full-Stack Web Developer',
    desc: 'Platform B2B yang menghubungkan perusahaan besar dengan supplier UMKM terpercaya berdasarkan lokasi, kapasitas produksi, sertifikasi, dan MOQ.',
    fullDesc:
      'PUSAKA (Pusat Pengadaan & Akreditasi Supplier Nusantara) adalah platform B2B yang dirancang untuk menjembatani perusahaan besar dengan supplier UMKM terverifikasi di Indonesia.\n\nMelalui sistem pencarian dan penyaringan terstruktur, tim pengadaan dapat menemukan mitra supplier yang tepat secara cepat berdasarkan lokasi geografis, kapasitas produksi, kelengkapan sertifikasi, Minimum Order Quantity (MOQ), serta spesifikasi kebutuhan pengadaan.',
    features: [
      'Pencarian & filter supplier multi-parameter (lokasi, kapasitas produksi, sertifikasi, dan MOQ).',
      'Profil akreditasi UMKM terstruktur untuk mempermudah proses kurasi vendor B2B.',
      'Integrasi database cloud serverless menggunakan Neon PostgreSQL dengan performa query cepat.',
      'Antarmuka web responsif berbasis Next.js dan React.js untuk pengalaman pengadaan yang efisien.'
    ],
    image: imgPusaka,
    tech: ['Next.js', 'React.js', 'Neon PostgreSQL'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 202,
    title: 'Student Assignment Manager',
    subtitle: 'Web & REST API Assignment System',
    category: 'Full-Stack Development · REST API',
    year: '2025',
    role: 'Full-Stack Web Developer',
    desc: 'Aplikasi pengelolaan tugas siswa yang menyediakan sistem manajemen assignment melalui aplikasi web dan REST API terintegrasi database.',
    fullDesc:
      'Student Assignment Manager adalah aplikasi manajemen tugas akademik yang menggabungkan antarmuka web modern dengan layanan REST API yang terstruktur.\n\nDibangun di atas Next.js 16 dan React 19 serta Prisma ORM yang terhubung ke Neon PostgreSQL, aplikasi ini mendukung operasi CRUD penuh untuk data tugas siswa dengan validasi dan persistensi data yang andal.',
    features: [
      'Arsitektur Full-Stack modern menggunakan Next.js 16 dan React 19.',
      'Integrasi REST API terstruktur untuk manajemen data assignment secara real-time.',
      'Skema database relasional dan query type-safe menggunakan Prisma ORM.',
      'Penyimpanan data terpusat pada PostgreSQL berbasis cloud di Neon.'
    ],
    image: imgAssignment,
    tech: ['Next.js 16', 'React 19', 'Prisma ORM', 'PostgreSQL', 'Neon'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 203,
    title: 'SIPMBG',
    subtitle: 'Sistem Informasi Program Makan Bergizi Gratis',
    category: 'Frontend Development · Information System',
    year: '2025',
    role: 'Frontend Web Developer',
    desc: 'Aplikasi informasi program MBG yang menyajikan menu makanan, informasi nutrisi, dan jadwal program makan bergizi untuk siswa dan masyarakat.',
    fullDesc:
      'SIPMBG (Sistem Informasi Program Makan Bergizi Gratis) merupakan portal informasi publik yang dirancang untuk menghadirkan transparansi dan kemudahan akses data program makan bergizi.\n\nSiswa, orang tua, maupun masyarakat dapat memantau daftar menu harian, kandungan gizi dan nutrisi, serta jadwal pelaksanaan program secara jelas melalui antarmuka React.js yang ringan.',
    features: [
      'Katalog menu harian lengkap dengan rincian informasi nutrisi dan porsi.',
      'Tampilan jadwal program makan bergizi yang mudah dibaca oleh siswa dan orang tua.',
      'Antarmuka interaktif berbasis React.js yang cepat dan responsif di berbagai perangkat.',
      'Pengelolaan data lokal yang efisien menggunakan SQLite.'
    ],
    image: imgSipmbg,
    tech: ['React.js', 'SQLite'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 102,
    title: 'Rupia',
    subtitle: 'Personal Finance App · Project UKL (Ujian Kenaikan Level)',
    category: 'Full-Stack Development · Financial Application',
    year: '2024',
    role: 'Full-Stack Web Developer (UKL)',
    desc: 'Aplikasi pencatatan keuangan pribadi untuk project UKL (Ujian Kenaikan Level) di sekolah, mengelola pemasukan dan pengeluaran secara terstruktur.',
    fullDesc:
      'Rupia adalah aplikasi web pencatatan keuangan pribadi yang dibangun sebagai proyek UKL (Ujian Kenaikan Level) di SMK Telkom Sidoarjo untuk membantu pengguna mengontrol arus kas harian maupun bulanan.\n\nDibangun menggunakan PHP dan framework Laravel dengan database MySQL pada lingkungan XAMPP, aplikasi ini mencatat setiap transaksi pemasukan dan pengeluaran serta menyajikan ringkasan aktivitas keuangan secara rapi.',
    features: [
      'Dikembangkan sebagai proyek resmi UKL (Ujian Kenaikan Level) di SMK Telkom Sidoarjo.',
      'Pencatatan transaksi pemasukan dan pengeluaran dengan kategori yang jelas.',
      'Ringkasan saldo dan rekapitulasi aktivitas keuangan berkala.',
      'Arsitektur MVC menggunakan PHP & Laravel dengan penyimpanan data terstruktur di MySQL.'
    ],
    image: img3,
    tech: ['PHP', 'Laravel', 'MySQL', 'XAMPP'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 101,
    title: 'ARMotoBoost',
    subtitle: 'Automotive Parts & Modification Marketplace',
    category: 'Web Development · Marketplace',
    year: '2025',
    role: 'Web Developer',
    desc: 'Eksplorasi platform marketplace otomotif yang berfokus pada produk, aksesori, dan kebutuhan modifikasi kendaraan bermotor.',
    fullDesc:
      'ARMotoBoost adalah eksplorasi platform marketplace otomotif berbasis web yang berfokus pada penjualan sparepart, aksesori, dan kebutuhan modifikasi kendaraan bermotor.\n\nDibangun dengan PHP dan MySQL, platform ini dirancang untuk mengelola katalog produk otomotif, stok barang, serta alur transaksi dengan cepat dan terorganisir.',
    features: [
      'Katalog produk sparepart dan aksesori modifikasi kendaraan bermotor.',
      'Manajemen inventaris dan ketersediaan stok barang berbasis MySQL.',
      'Alur pencatatan transaksi dan riwayat pesanan yang terstruktur.',
      'Dibangun menggunakan PHP native/backend yang ringan dan mudah dikembangkan.'
    ],
    image: img1,
    tech: ['PHP', 'MySQL'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 204,
    title: 'Neo-Kriya',
    subtitle: 'B2B Digital Craft & Supplier Platform',
    category: 'Web Development · B2B Platform',
    year: '2025',
    role: 'Web Developer',
    desc: 'Platform B2B digital Neo-Kriya yang dibangun menggunakan Next.js untuk menghubungkan pelaku usaha dan mitra bisnis secara terstruktur.',
    fullDesc:
      'Neo-Kriya adalah proyek pengembangan platform B2B digital yang memanfaatkan Next.js sebagai fondasi utama arsitektur aplikasinya.\n\nDirancang untuk mendukung kebutuhan bisnis antarmitra (B2B) dengan performa rendering yang cepat, struktur routing yang rapi, serta fondasi kode modular yang siap dikembangkan untuk ekosistem pengadaan dan kolaborasi produk kriya.',
    features: [
      'Arsitektur platform B2B berbasis Next.js dengan struktur halaman dan alur mitra yang terorganisir.',
      'Optimasi performa rendering dan navigasi antar halaman katalog maupun layanan bisnis.',
      'Komponen modular yang mudah diperluas untuk kebutuhan transaksi dan kemitraan B2B lanjutan.'
    ],
    image: imgNeokriya,
    tech: ['Next.js'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 103,
    title: 'Optik Aaliyah',
    subtitle: 'Optical Store Catalog & Service Portal',
    category: 'Company Profile & Catalog',
    year: '2025',
    role: 'Web Developer',
    desc: 'Website toko optik yang menampilkan katalog produk, informasi layanan, dan formulir konsultasi.',
    fullDesc:
      'Website responsif untuk toko optik Aaliyah yang menampilkan katalog produk lengkap, informasi layanan pemeriksaan mata, serta formulir konsultasi pelanggan yang mudah digunakan.',
    features: [
      'Katalog koleksi kacamata dan lensa dengan tampilan editorial yang bersih.',
      'Informasi layanan optik dan formulir konsultasi pelanggan.',
      'Desain responsif yang nyaman diakses melalui desktop maupun ponsel.'
    ],
    image: img2,
    tech: ['React', 'Next.js', 'OpenAI API', 'Express', 'CSS'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 104,
    title: 'Sajiku Mama',
    subtitle: 'Home Catering Web Ordering Interface',
    category: 'Web Interface',
    year: '2024',
    role: 'Frontend Web Developer',
    desc: 'Website pemesanan katering rumahan dengan tampilan yang ramah pengguna.',
    fullDesc:
      'Proyek pengembangan antarmuka web untuk aplikasi pemesanan makanan katering rumahan. Fokus utama adalah menciptakan alur pemesanan yang mudah dipahami dan tampilan menu yang menggugah selera.',
    features: [
      'Etalase menu katering harian yang mudah dijelajahi.',
      'Alur pemesanan sederhana yang ramah bagi pengguna non-teknis.',
      'Tata letak responsif dengan HTML, CSS, dan JavaScript.'
    ],
    image: img4,
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 105,
    title: 'Task Management App',
    subtitle: 'Collaborative Kanban Workspace',
    category: 'Productivity App',
    year: '2024',
    role: 'Frontend Web Developer',
    desc: 'Alat manajemen tugas kolaboratif dengan pembaruan waktu nyata, papan kanban, dan ruang kerja tim.',
    fullDesc:
      'Alat manajemen tugas kolaboratif dengan pembaruan waktu nyata, papan kanban seret dan lepas, serta ruang kerja tim untuk memantau progres pekerjaan secara visual.',
    features: [
      'Papan Kanban interaktif dengan status tugas yang jelas.',
      'Sinkronisasi pembaruan data secara real-time menggunakan Firebase.',
      'Manajemen state aplikasi yang terstruktur dengan Redux.'
    ],
    image: img5,
    tech: ['React', 'Firebase', 'Tailwind', 'Redux'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 106,
    title: 'AI Image Generator',
    subtitle: 'Generative Visual Web Tool',
    category: 'Creative Tool',
    year: '2024',
    role: 'Full-Stack Web Developer',
    desc: 'Aplikasi berbasis AI untuk menghasilkan visual dari deskripsi teks menggunakan model generatif.',
    fullDesc:
      'Aplikasi web yang memanfaatkan API OpenAI untuk menghasilkan gambar berkualitas tinggi berdasarkan prompt teks pengguna, lengkap dengan galeri hasil dan fitur unduh.',
    features: [
      'Input prompt teks untuk menghasilkan visual secara otomatis via OpenAI API.',
      'Galeri hasil visual dengan opsi pratinjau dan unduhan.',
      'Backend Express.js yang menghubungkan frontend React dengan layanan AI.'
    ],
    image: img6,
    tech: ['React', 'OpenAI API', 'Express', 'CSS'],
    demoUrl: '#',
    githubUrl: '#'
  }
];
