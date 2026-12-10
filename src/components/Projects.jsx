import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';
import { useReveal } from '../hooks/useReveal';

const Projects = () => {
  const [ref, isVisible] = useReveal();

  const topRow = [...projects, ...projects];
  const reversed = [...projects].reverse();
  const bottomRow = [...reversed, ...reversed];

  return (
    <section id="work" className="work-section">
      <div className={`reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <div className="container">
          <div className="work-header">
            <h2 className="section-heading" style={{ marginBottom: 0 }}>Work</h2>
            <Link to={`/project/${projects[0].id}`} className="see-all-link">
              See all <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="marquee-showcase">
          <div className="marquee-row">
            <div className="marquee-track marquee-right">
              {topRow.map((project, idx) => (
                <Link
                  to={`/project/${project.id}`}
                  className="mosaic-item"
                  key={`top-${project.id}-${idx}`}
                >
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <div className="mosaic-overlay">
                    <span className="mosaic-title">{project.title}</span>
                    <span className="mosaic-year">{project.year}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="marquee-row">
            <div className="marquee-track marquee-left">
              {bottomRow.map((project, idx) => (
                <Link
                  to={`/project/${project.id}`}
                  className="mosaic-item"
                  key={`bot-${project.id}-${idx}`}
                >
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <div className="mosaic-overlay">
                    <span className="mosaic-title">{project.title}</span>
                    <span className="mosaic-year">{project.year}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
