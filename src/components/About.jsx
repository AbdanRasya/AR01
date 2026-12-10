import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const credentials = [
  { label: 'Pra Praktek Kerja Lapangan — CV Optik Aaliyah Indonesia', meta: 'Jul – Des 2025' },
  { label: 'Programmer & Web Developer (DTP) — SMK Telkom Sidoarjo', meta: '2024 – 2025' },
  { label: 'Top 10 Finalis Sefest Desain Web — Telkom University Surabaya', meta: '2025' },
  { label: 'Sertifikasi Dasar Pemrograman Web & AI — Dicoding / Elevate', meta: '2024 – 2025' }
];

const About = () => {
  const [expanded, setExpanded] = useState(false);
  const [ref, isVisible] = useReveal();

  return (
    <section id="about" className="about-section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="about-split">
          <div className="about-photo">
            <img src="/profile.png" alt="Abdan Rasya" loading="lazy" />
          </div>

          <div className="about-body">
            <h2 className="about-heading">
              Saya membantu mengubah ide menjadi website &amp; aplikasi web yang rapi, cepat, dan siap digunakan.
            </h2>
            <p>
              Saya Abdan Rasya, siswa SMK Telkom Sidoarjo jurusan Sistem Informasi Jaringan dan Aplikasi (SIJA). Selama beberapa tahun terakhir, saya fokus membangun aplikasi web menggunakan Laravel, React, Next.js, PHP, dan MySQL dengan struktur kode yang bersih.
            </p>
            <p>
              Melalui pengalaman Pra Praktek Kerja Lapangan (PPKL) di CV Optik Aaliyah Indonesia dan berbagai proyek freelance, saya terbiasa menangani pengembangan frontend hingga integrasi backend dan database—dari tahap perencanaan hingga produk siap dipakai.
            </p>

            <button
              type="button"
              className="read-more-btn"
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
            >
              <span>{expanded ? 'Show less' : 'Read more'}</span>
              <ArrowRight size={15} />
            </button>

            {expanded && (
              <div className="about-extra">
                {credentials.map((item, idx) => (
                  <div className="about-extra-row" key={idx}>
                    <span>{item.label}</span>
                    <span>{item.meta}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
