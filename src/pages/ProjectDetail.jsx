import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import { projects } from '../data/projects';

const ProjectDetail = () => {
  const { id } = useParams();
  const currentIndex = projects.findIndex((p) => p.id === parseInt(id, 10));
  const project = projects[currentIndex];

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

  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <main className="project-detail">
      <div className="container">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} /> Back to Selected Work
        </Link>

        <header className="detail-header">
          <div className="detail-kicker mono">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
          <h1 className="detail-title">{project.title}</h1>
          {project.subtitle && (
            <p className="detail-subtitle">{project.subtitle}</p>
          )}
          <p className="detail-lead">{project.desc}</p>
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
            {project.role && (
              <div className="detail-meta-item">
                <div className="detail-meta-label">Role</div>
                <div className="detail-meta-val">{project.role}</div>
              </div>
            )}
            {project.hardware && (
              <div className="detail-meta-item">
                <div className="detail-meta-label">Hardware</div>
                <div className="detail-meta-val">{project.hardware}</div>
              </div>
            )}
            {project.focus && (
              <div className="detail-meta-item">
                <div className="detail-meta-label">Focus</div>
                <div className="detail-meta-val">{project.focus}</div>
              </div>
            )}
            <div className="detail-meta-item">
              <div className="detail-meta-label">Tech Stack</div>
              <div className="tech-tags-inline">
                {project.tech.map((tech, index) => (
                  <span className="tech-tag" key={index}>{tech}</span>
                ))}
              </div>
            </div>
          </aside>

          <div className="detail-main">
            <div className="detail-block">
              <h2 className="detail-section-label mono">Overview</h2>
              <p className="detail-paragraph">
                {project.fullDesc || project.desc}
              </p>
            </div>

            {project.features && project.features.length > 0 && (
              <div className="detail-block">
                <h2 className="detail-section-label mono">Key Features &amp; Scope</h2>
                <ul className="detail-feature-list">
                  {project.features.map((feat, idx) => (
                    <li key={idx}>
                      <span className="detail-feature-num mono">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="detail-actions">
              {project.demoUrl && project.demoUrl !== '#' && (
                <a href={project.demoUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Live Demo <ArrowUpRight size={16} />
                </a>
              )}
              {project.githubUrl && project.githubUrl !== '#' && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
                  <Github size={16} /> Source Code
                </a>
              )}
              {(!project.demoUrl || project.demoUrl === '#') &&
                (!project.githubUrl || project.githubUrl === '#') && (
                  <Link to="/#contact" className="btn btn-primary">
                    Discuss This Project <ArrowUpRight size={16} />
                  </Link>
                )}
            </div>
          </div>
        </div>

        <nav className="detail-pager" aria-label="Project navigation">
          {prevProject ? (
            <Link to={`/project/${prevProject.id}`} className="pager-link">
              <span className="pager-dir mono">
                <ArrowLeft size={14} /> Previous
              </span>
              <span className="pager-title">{prevProject.title}</span>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link to={`/project/${nextProject.id}`} className="pager-link pager-next">
              <span className="pager-dir mono">
                Next <ArrowRight size={14} />
              </span>
              <span className="pager-title">{nextProject.title}</span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </main>
  );
};

export default ProjectDetail;
