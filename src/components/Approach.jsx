import React from 'react';
import { useReveal } from '../hooks/useReveal';

const principles = [
  {
    num: '1',
    title: 'Think before building',
    desc: 'Memahami akar masalah, tujuan bisnis, dan alur pengguna sebelum menulis satu baris kode pun. Ini membantu menghindari fitur yang tidak perlu dan memastikan arah produk tetap jelas.'
  },
  {
    num: '2',
    title: 'Architecture with purpose',
    desc: 'Menyusun struktur komponen, skema database, dan alur API dengan rapi agar aplikasi mudah dikembangkan, responsif, dan nyaman digunakan.'
  },
  {
    num: '3',
    title: 'Build and iterate',
    desc: 'Mengembangkan frontend dan backend dengan kode yang bersih, lalu melakukan pengujian dan penyempurnaan bertahap agar performa tetap ringan dan stabil.'
  },
  {
    num: '4',
    title: 'Focus on real impact',
    desc: 'Dari sistem stok sparepart hingga katalog optik dan pencatatan keuangan—ukuran keberhasilan selalu kembali pada seberapa nyata produk tersebut membantu penggunanya.'
  }
];

const Approach = () => {
  const [ref, isVisible] = useReveal();

  return (
    <section id="approach" className="approach-section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <h2 className="section-heading">Approach</h2>

        <div className="approach-table">
          {principles.map((item) => (
            <div className="approach-row" key={item.num}>
              <span className="approach-num">{item.num}</span>
              <h3 className="approach-title">{item.title}</h3>
              <p className="approach-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Approach;
