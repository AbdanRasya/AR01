import React from 'react';

const certificates = [
  {
    title: 'Belajar Dasar Pemrograman Web',
    issuer: 'Dicoding Indonesia',
    year: '2024',
    description: 'Sertifikasi keahlian dasar HTML, CSS, dan Flexbox.',
  },
  {
    title: 'Belajar Dasar-Dasar AI',
    issuer: 'Elevate Indonesia',
    year: '2025',
    description: 'Sertifikasi kompetensi pembuatan aplikasi AI sederhana.',
  },
  {
    title: 'Sefest — Lomba Desain Web',
    issuer: 'Telkom University Surabaya',
    year: '2025',
    description: 'Masuk dalam jajaran 10 besar finalis lomba desain web se-Indonesia.',
  },
  {
    title: 'UI/UX Design Competition',
    issuer: 'ITENAS',
    year: '2025',
    description: 'Peserta lomba desain UI/UX se-Indonesia.',
  }
];

const Certificates = () => {
  return (
    <section id="certificates" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Sertifikat & Prestasi</h2>
          <span className="section-label">Recognition</span>
        </div>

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
