import noteCoverImg from '../img/note-cover.jpg';
import collabStudioImg from '../img/collab-studio.jpg';
import hd1Img from '../img/hd-1.jpg';

export const notes = [
  {
    id: 'why-clarity-beats-decoration',
    title: 'Mengapa Kejelasan Desain Lebih Penting dari Dekorasi Berlebihan',
    category: 'Web Craft',
    date: 'Nov 2025',
    image: hd1Img,
    content:
      'Saat mengerjakan proyek seperti ARMotoBoost dan Sajiku Mama, pelajaran terbesar yang saya dapat adalah pengguna tidak peduli seberapa rumit animasi atau gradien di layar—mereka hanya ingin menyelesaikan tugasnya dengan cepat dan nyaman. Tipografi yang rapi, kontras yang jelas, dan ruang kosong yang cukup jauh lebih efektif membangun kepercayaan daripada elemen dekoratif yang ramai.'
  },
  {
    id: 'lessons-from-ppkl',
    title: 'Catatan dari PPKL: Menjembatani Frontend, Database, dan Fitur AI',
    category: 'Engineering',
    date: 'Okt 2025',
    image: collabStudioImg,
    content:
      'Selama Pra Praktek Kerja Lapangan di CV Optik Aaliyah Indonesia, saya belajar bagaimana kode yang ditulis di sekolah berbeda dengan sistem produksi yang dipakai tim setiap hari. Memperbaiki bug di Next.js, menjaga konsistensi query SQL, serta mengintegrasikan fitur AI mengajarkan pentingnya kode yang mudah dibaca dan di-maintain.'
  },
  {
    id: 'wireframe-to-clean-code',
    title: 'Dari Perencanaan Struktur ke Kode Produksi yang Terstruktur',
    category: 'Workflow',
    date: 'Agu 2025',
    image: noteCoverImg,
    content:
      'Merancang struktur komponen dan alur data sebelum membuka code editor membantu saya memetakan layout, jarak, dan hierarki informasi sejak awal. Ketika arsitektur sudah matang, proses implementasi di React atau Laravel menjadi jauh lebih terarah dan minim revisi di tengah jalan.'
  }
];
