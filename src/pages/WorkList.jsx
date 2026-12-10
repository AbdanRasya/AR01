import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';

const filters = [
  { label: 'All', match: () => true },
  { label: 'Full-Stack', match: (p) => p.category.toLowerCase().includes('full-stack') },
  { label: 'Web & B2B', match: (p) => p.category.toLowerCase().includes('web') || p.category.toLowerCase().includes('b2b') || p.category.toLowerCase().includes('catalog') || p.category.toLowerCase().includes('productivity') || p.category.toLowerCase().includes('creative') },
  { label: 'IoT', match: (p) => p.category.toLowerCase().includes('iot') }
];

const WorkList = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const currentFilter = filters.find((f) => f.label === activeFilter) || filters[0];
  const filteredProjects = projects.filter(currentFilter.match);

  return (
    <main className="work-list-page">
      <div className="container">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to Home
        </Link>

        <header className="work-list-header">
          <div>
            <span className="detail-section-label mono">
              Archive · {String(filteredProjects.length).padStart(2, '0')} Projects
            </span>
            <h1 className="detail-title" style={{ marginTop: '0.65rem' }}>
              All Work
            </h1>
            <p className="detail-lead">
              Daftar lengkap proyek pengembangan web, platform B2B, sistem informasi, hingga integrasi IoT yang pernah saya kerjakan.
            </p>
          </div>

          <div className="work-filter-row" role="tablist" aria-label="Filter projects">
            {filters.map((f) => (
              <button
                key={f.label}
                type="button"
                role="tab"
                aria-selected={activeFilter === f.label}
                className={`work-filter-btn ${activeFilter === f.label ? 'active' : ''}`}
                onClick={() => setActiveFilter(f.label)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </header>

        <div className="work-list-table">
          {filteredProjects.map((project, idx) => (
            <Link
              to={`/project/${project.id}`}
              className="work-list-row"
              key={project.id}
            >
              <span className="work-list-num mono">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <div className="work-list-thumb">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>

              <div className="work-list-info">
                <div className="work-list-title-wrap">
                  <h2 className="work-list-title">{project.title}</h2>
                  {project.subtitle && (
                    <span className="work-list-sub">{project.subtitle}</span>
                  )}
                </div>
                <p className="work-list-desc">{project.desc}</p>
              </div>

              <div className="work-list-meta">
                <span className="work-list-cat mono">{project.category}</span>
                <div className="work-list-tags">
                  {project.tech.slice(0, 3).map((t, tIdx) => (
                    <span className="tech-tag" key={tIdx}>{t}</span>
                  ))}
                </div>
              </div>

              <div className="work-list-right">
                <span className="work-list-year mono">{project.year}</span>
                <ArrowUpRight size={17} className="work-list-arrow" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
};

export default WorkList;
