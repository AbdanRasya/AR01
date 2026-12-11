import React from 'react';
import { useReveal } from '../hooks/useReveal';

const certificates = [
  {
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    year: '2024',
    description: 'Sertifikasi keahlian dasar HTML, CSS, dan Flexbox.'
  },
  {
    title: 'Belajar Dasar-Dasar AI',
    issuer: 'Elevate Indonesia',
    year: '2025',
    description: 'Sertifikasi kompetensi pembuatan aplikasi AI sederhana.'
  },
  {
    title: 'Sefest — Lomba Desain Web',
    issuer: 'Telkom University Surabaya',
    year: '2025',
    description: 'Masuk dalam jajaran 5 besar finalis lomba desain web se-Indonesia.'
  },
  {
    title: 'UI/UX Design Competition',
    issuer: 'ITENAS',
    year: '2025',
    description: 'Peserta lomba desain UI/UX se-Indonesia.'
  }
];

const Certificates = () => {
  const [ref, isVisible] = useReveal();

  return (
    <section id="certificates" className="cert-section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <h2 className="section-heading">Sertifikat &amp; Prestasi</h2>

        <div className="cert-grid">
          {certificates.map((cert, index) => (
            <div className="cert-card" key={index}>
              <div className="cert-top">
                <span>{cert.issuer}</span>
                <span>{cert.year}</span>
              </div>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-desc">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
