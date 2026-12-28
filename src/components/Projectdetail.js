import React, { useState } from 'react';
import './Projectdetail.css';
import { getMediaSrc, isVideoMedia } from '../data/projectdetail';

const ProjectDetail = ({ project }) => {
  const initialMedia =
    project.gallery?.[0] ?? project.video ?? project.image;

  const [activeMedia, setActiveMedia] = useState(initialMedia);

  const activeSrc = getMediaSrc(activeMedia);
  const activeIsVideo = isVideoMedia(activeMedia);
  const posterSrc =
    typeof activeMedia === 'object' && activeMedia.poster
      ? activeMedia.poster
      : project.image;

  return (
    <div className="project-detail-page">
      <div className="project-hero-section">
        <div className="project-sidebar">
          <span className="project-featured">FEATURED PROJECT</span>

          <h1 className="project-main-title">{project.title}</h1>

          <div className="orange-line" />

          <p className="project-main-description">{project.longDescription}</p>

          <div className="project-meta">
            <div className="meta-item">
              <span className="meta-label">Category</span>
              <span className="meta-value">{project.category}</span>
            </div>

            <div className="meta-item">
              <span className="meta-label">Tools Used</span>
              <span className="meta-value">{project.tools?.join(', ')}</span>
            </div>

            <div className="meta-item">
              <span className="meta-label">Year</span>
              <span className="meta-value">{project.year}</span>
            </div>
          </div>
        </div>

        <div className="project-gallery">
          <div className="main-preview">
            {activeIsVideo ? (
              <video
                key={activeSrc}
                src={activeSrc}
                controls
                playsInline
                preload="none"
                poster={posterSrc}
                className="main-preview-video"
              />
            ) : (
              <img src={activeSrc} alt={project.title} loading="lazy" decoding="async" />
            )}
          </div>

          <div className="thumbnail-row">
            {project.gallery?.map((item, index) => {
              const src = getMediaSrc(item);
              const isVideo = isVideoMedia(item);
              const isActive = getMediaSrc(activeMedia) === src;

              return (
                <div
                  key={`${src}-${index}`}
                  className={`thumbnail ${isActive ? 'active-thumb' : ''} ${
                    isVideo ? 'thumbnail-video' : ''
                  }`}
                  onClick={() => setActiveMedia(item)}
                >
                  {isVideo ? (
                    <video
                      src={src}
                      muted
                      playsInline
                      preload="none"
                      poster={
                        typeof item === 'object' && item.poster
                          ? item.poster
                          : project.image
                      }
                    />
                  ) : (
                    <img src={src} alt="" loading="lazy" decoding="async" />
                  )}
                  {isVideo && <span className="thumb-play-badge">▶</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="overview-section">
        <div className="overview-card">
          <h2>Project Overview</h2>
          <p>{project.overview}</p>
        </div>

        <div className="overview-card">
          <h2>Key Highlights</h2>
          <ul>
            {project.highlights?.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
