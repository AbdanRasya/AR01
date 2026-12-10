import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { projects } from '../data/projects';

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === parseInt(id, 10));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <main className="project-detail">
        <div className="container">
          <Link to="/" className="back-link">
            <ArrowLeft size={16} /> Back to Home
          </Link>
          <h1 className="detail-title">Project not found</h1>
        </div>
      </main>
    );
  }

  return (
    <main className="project-detail">
      <div className="container">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to Selected Work
        </Link>

        <header className="detail-header">
          <div className="work-meta-line">
            <span className="work-category">{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <h1 className="detail-title">{project.title}</h1>
          <p className="hero-intro" style={{ marginBottom: 0 }}>
            {project.desc}
          </p>
        </header>

        <div className="detail-image-wrap">
          <img src={project.image} alt={project.title} />
        </div>

        <div className="detail-grid">
          <aside>
            <div className="detail-meta-item">
              <div className="detail-meta-label">Category</div>
              <div className="detail-meta-val">{project.category}</div>
            </div>
            <div className="detail-meta-item">
              <div className="detail-meta-label">Year</div>
              <div className="detail-meta-val">{project.year}</div>
            </div>
            <div className="detail-meta-item">
              <div className="detail-meta-label">Tech Stack</div>
              <div className="tech-tags-inline">
                {project.tech.map((tech, index) => (
                  <span className="tech-tag" key={index}>{tech}</span>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <span className="section-kicker">Overview</span>
            <p
              style={{
                fontSize: '1.08rem',
                color: 'var(--text-body)',
                lineHeight: 1.75,
                marginTop: '1rem',
                marginBottom: '2.25rem',
                whiteSpace: 'pre-line'
              }}
            >
              {project.fullDesc || project.desc}
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                Live Demo <ArrowUpRight size={16} />
              </a>
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                <Github size={16} /> Source Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;
