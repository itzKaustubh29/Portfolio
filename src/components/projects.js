import React, { useState, useEffect } from 'react';
import './Projects.css';
import LazyImage from './LazyImage';
import Projectdetail from './Projectdetail';
import { projectDetails, projectFilters } from '../data/projectdetail';

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  const openProject = (project) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedProject]);

  const filteredProjects =
    activeFilter === 'All Projects'
      ? projectDetails
      : projectDetails.filter((project) => project.category === activeFilter);

  return (
    <section id="projects" className="projects-container">
      <div className="projects-header">
        <h1 className="projects-title">
          My <span className="highlight-text">Projects</span>
        </h1>

        <p className="projects-subtitle">
          Selected mechanical engineering, simulation, and embedded IoT work.
          <br />
          Each project pairs engineering analysis with validated results,
          <br />
          CAD, and working hardware prototypes.
        </p>
      </div>

      <div className="projects-filter-bar">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="project-card"
            onClick={() => openProject(project)}
          >
            <div className="project-image-wrapper">
              <LazyImage
                src={project.image}
                alt={project.title}
                className="project-image"
              />
            </div>

            <div className="project-content">
              <div className="project-top-row">
                <h3 className="project-card-title">{project.title}</h3>

                <div className="external-link-icon">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </div>
              </div>

              <span className="project-category">{project.category}</span>

              <p className="project-description">{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        className={`project-detail-overlay ${selectedProject ? 'active' : ''}`}
      >
        {selectedProject && (
          <>
            <button className="close-project" onClick={closeProject}>
              ✕
            </button>

            <Projectdetail
              project={selectedProject}
              closeProject={closeProject}
            />
          </>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
