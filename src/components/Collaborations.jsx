import React from 'react';
import { useReveal } from '../hooks/useReveal';

const collaborations = [
  {
    quote:
      '“Ruang kutipan kolaborasi — siap diisi dengan ulasan asli dari mentor PPKL atau rekan tim setelah proyek selesai.”',
    name: 'Mentor / Rekan Tim PPKL',
    role: 'CV Optik Aaliyah Indonesia · Placeholder'
  },
  {
    quote:
      '“Ruang testimonial klien — tempat menampilkan kesan dan dampak nyata dari proyek web atau UI/UX yang telah dikerjakan bersama.”',
    name: 'Klien Proyek Freelance',
    role: 'Web & UI/UX Collaboration · Placeholder'
  }
];

const Collaborations = () => {
  const [ref, isVisible] = useReveal();

  return (
    <section id="collaborations" className="section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="section-header">
          <div>
            <span className="section-kicker">Collaborations</span>
            <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
              Kata Rekan &amp; Kolaborasi
            </h2>
          </div>
          <span className="section-meta">Notes from Partners</span>
        </div>

        <div className="collab-grid">
          {collaborations.map((item, idx) => (
            <blockquote className="collab-item" key={idx}>
              <p className="collab-quote">{item.quote}</p>
              <footer>
                <div className="collab-author-name">{item.name}</div>
                <div className="collab-author-role">{item.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Collaborations;
