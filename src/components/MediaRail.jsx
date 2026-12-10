import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '../data/projects';
import collabStudioImg from '../img/collab-studio.jpg';
import noteCoverImg from '../img/note-cover.jpg';

const railItems = [
  { type: 'project', project: projects[1] },
  { type: 'project', project: projects[0] },
  {
    type: 'quote',
    bgImage: collabStudioImg,
    quote:
      '“Ruang kutipan kolaborasi — tempat menampilkan umpan balik nyata dari mentor PPKL atau rekan tim proyek.”',
    author: 'Mentor PPKL · CV Optik Aaliyah (Placeholder)'
  },
  { type: 'project', project: projects[2] },
  { type: 'project', project: projects[3] },
  {
    type: 'quote',
    bgImage: noteCoverImg,
    avatar: '/profile.png',
    quote:
      '“Fokus pada kejelasan alur pengguna, struktur kode yang bersih, dan eksekusi web yang konsisten hingga produksi.”',
    author: 'Prinsip Kerja · Abdan Rasya'
  },
  { type: 'project', project: projects[4] },
  { type: 'project', project: projects[5] }
];

const MediaRail = () => {
  const trackRef = useRef(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) return;
    const secondCard = track.children[1];
    const centerOffset =
      secondCard.offsetLeft - (track.clientWidth - secondCard.clientWidth) / 2;
    track.scrollTo({ left: centerOffset, behavior: 'auto' });
  }, []);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const cardWidth = track.children[0].clientWidth + 24;
    track.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  };

  const handleMouseDown = (e) => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - track.offsetLeft,
      scrollLeft: track.scrollLeft,
      moved: false
    };
  };

  const handleMouseMove = (e) => {
    if (!dragState.current.isDown) return;
    const track = trackRef.current;
    if (!track) return;
    const x = e.pageX - track.offsetLeft;
    const walk = x - dragState.current.startX;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    track.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.isDown = false;
  };

  return (
    <section className="rail-section" aria-label="Featured work showcase">
      <div className="rail-wrapper">
        <div
          className="rail-track"
          ref={trackRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
        >
          {railItems.map((item, idx) => {
            if (item.type === 'quote') {
              return (
                <div className="rail-quote-card" key={`quote-${idx}`}>
                  <img
                    src={item.bgImage}
                    alt=""
                    aria-hidden="true"
                    className="rail-quote-bg"
                    loading="lazy"
                  />
                  <div className="rail-quote-scrim" />
                  <div className="rail-quote-inner">
                    <p className="rail-quote-text">{item.quote}</p>
                    <div className="rail-quote-footer">
                      {item.avatar && (
                        <img
                          src={item.avatar}
                          alt="Abdan Rasya"
                          className="rail-quote-avatar"
                          loading="lazy"
                        />
                      )}
                      <span className="rail-quote-author">{item.author}</span>
                    </div>
                  </div>
                </div>
              );
            }

            const { project } = item;
            return (
              <Link
                to={`/project/${project.id}`}
                className="rail-card"
                key={project.id}
                draggable={false}
                onClick={(e) => {
                  if (dragState.current.moved) e.preventDefault();
                }}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="rail-card-bg"
                  loading={idx < 3 ? 'eager' : 'lazy'}
                />
                <div className="rail-card-scrim" />
                <div className="rail-card-content">
                  <h2 className="rail-card-title">{project.title}</h2>
                  <p className="rail-card-sub">{project.desc}</p>
                  <div className="rail-tags">
                    {project.tech.slice(0, 3).map((tag, tagIdx) => (
                      <span className="rail-tag" key={tagIdx}>{tag}</span>
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="rail-nav">
          <button
            type="button"
            className="rail-arrow-btn"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="rail-arrow-btn"
            onClick={() => scrollByCard(1)}
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default MediaRail;
