import img1 from '../img/hd-1.jpg';
import img2 from '../img/hd-2.jpg';
import img3 from '../img/hd-3.jpg';
import img4 from '../img/hd-4.jpg';
import img5 from '../img/hd-5.jpg';
import img6 from '../img/hd-6.jpg';

export const projects = [
  {
    id: 101,
    title: 'ARMotoBoost',
    category: 'Web Application',
    year: '2025',
    desc: 'Sistem penjualan dan inventarisasi sparepart motor berbasis web dengan laporan transaksi real-time.',
    fullDesc: 'Aplikasi berbasis web untuk memudahkan proses penjualan dan inventarisasi sparepart motor. Fitur mencakup manajemen stok barang, riwayat transaksi, dan laporan penjualan bulanan. Dibangun untuk mempercepat proses bisnis toko sparepart.',
    image: img1,
    tech: ['Laravel', 'MySQL', 'Bootstrap'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 103,
    title: 'Optik Aaliyah',
    category: 'Company Profile & Catalog',
    year: '2025',
    desc: 'Website toko optik yang menampilkan katalog produk, informasi layanan, dan formulir konsultasi.',
    fullDesc: 'Website responsif untuk toko optik Aaliyah yang menampilkan katalog produk lengkap, informasi layanan, dan formulir kontak yang mudah digunakan.',
    image: img2,
    tech: ['React', 'Next.js', 'OpenAI API', 'Express', 'CSS'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 102,
    title: 'Aplikasi Keuangan',
    category: 'Personal Finance Tool',
    year: '2024',
    desc: 'Platform pencatatan pemasukan dan pengeluaran pribadi lengkap dengan visualisasi arus kas bulanan.',
    fullDesc: 'Platform sederhana namun powerful untuk mencatat setiap arus kas, baik pemasukan maupun pengeluaran. Terdapat fitur visualisasi data menggunakan Chart.js yang memudahkan pengguna memantau kondisi keuangan mereka setiap bulan.',
    image: img3,
    tech: ['Laravel', 'Chart.js', 'MySQL'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 104,
    title: 'Sajiku Mama',
    category: 'Web Interface',
    year: '2024',
    desc: 'Website pemesanan katering rumahan dengan tampilan yang ramah pengguna.',
    fullDesc: 'Proyek pengembangan antarmuka web untuk aplikasi pemesanan makanan katering rumahan. Fokus utama adalah menciptakan alur pemesanan yang mudah dipahami dan tampilan yang menggugah selera.',
    image: img4,
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 105,
    title: 'Task Management App',
    category: 'Productivity App',
    year: '2024',
    desc: 'Alat manajemen tugas kolaboratif dengan pembaruan waktu nyata, papan kanban, dan ruang kerja tim.',
    fullDesc: 'Alat manajemen tugas kolaboratif dengan pembaruan waktu nyata, papan kanban seret dan lepas, serta ruang kerja tim.',
    image: img5,
    tech: ['React', 'Firebase', 'Tailwind', 'Redux'],
    demoUrl: '#',
    githubUrl: '#'
  },
  {
    id: 106,
    title: 'AI Image Generator',
    category: 'Creative Tool',
    year: '2024',
    desc: 'Aplikasi berbasis AI untuk menghasilkan visual dari deskripsi teks menggunakan model generatif.',
    fullDesc: 'Aplikasi inovatif yang memanfaatkan API OpenAI untuk menghasilkan gambar berkualitas tinggi berdasarkan prompt teks pengguna. Platform ini menawarkan galeri gambar yang dihasilkan komunitas, kemampuan untuk mengunduh karya, dan desain responsif.',
    image: img6,
    tech: ['React', 'OpenAI API', 'Express', 'CSS'],
    demoUrl: '#',
    githubUrl: '#'
  }
];
