import React from 'react';

const experiences = [
  {
    title: 'Pra Praktek Kerja Lapangan (PPKL)',
    organization: 'CV OPTIK AALIYAH Indonesia',
    period: 'Jul 2025 – Des 2025',
    description: 'Membantu pengembangan sistem internal perusahaan menggunakan Next.js dan SQL. Berkolaborasi dengan tim untuk memperbaiki bug dan menambahkan fitur AI pada aplikasi internal.'
  },
  {
    title: 'Programmer & Web Developer',
    organization: 'DTP SMK Telkom Sidoarjo',
    period: '2024 – 2025',
    description: 'Mengembangkan dan merawat website sekolah menggunakan HTML, CSS, JavaScript, dan PHP.'
  },
  {
    title: 'UKL',
    organization: 'SMK Telkom Sidoarjo',
    period: '2024, 2025',
    description: 'Membuat aplikasi berbasis web lengkap dengan database untuk keperluan UKL menggunakan HTML, CSS, JavaScript, dan PHP.'
  },
  {
    title: 'Freelance Web Developer',
    organization: 'Freelance',
    period: '2023 – Now',
    description: 'Mengembangkan dan merawat website untuk berbagai klien menggunakan HTML, CSS, JavaScript, dan PHP.'
  }
];

const Experience = () => {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Pengalaman & Organisasi</h2>
          <span className="section-label">Timeline</span>
        </div>

        <div className="editorial-list">
          {experiences.map((exp, index) => (
            <div className="editorial-row" key={index}>
              <div className="editorial-period">{exp.period}</div>
              <div>
                <h3 className="editorial-role">{exp.title}</h3>
                <p className="editorial-org">{exp.organization}</p>
              </div>
              <p className="editorial-desc">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
