import React, { useState, useEffect, useCallback } from 'react';
import './Projectdetail.css';
import { getMediaSrc, isVideoMedia } from '../data/projectdetail';

const ProjectDetail = ({ project }) => {
  const gallery =
    project.gallery?.length
      ? project.gallery
      : [project.video || project.image].filter(Boolean);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project.id]);

  const hasMultiple = gallery.length > 1;

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  }, [gallery.length, hasMultiple]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  }, [gallery.length, hasMultiple]);

  useEffect(() => {
    if (!hasMultiple) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goPrev, goNext, hasMultiple]);

  const activeMedia = gallery[activeIndex] ?? gallery[0];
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
                autoPlay
                muted
                loop
                controls
                playsInline
                preload="metadata"
                poster={posterSrc}
                className="main-preview-video"
              />
            ) : (
              <img
                src={activeSrc}
                alt={`${project.title} — ${activeIndex + 1} of ${gallery.length}`}
                loading="lazy"
                decoding="async"
                className={hasMultiple ? 'gallery-tappable' : ''}
                onClick={hasMultiple ? goNext : undefined}
                title={hasMultiple ? 'Tap or click to view next image' : undefined}
              />
            )}

            {hasMultiple && (
              <>
                <button
                  type="button"
                  className="gallery-nav-btn gallery-nav-prev"
                  onClick={goPrev}
                  aria-label="Previous image"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="gallery-nav-btn gallery-nav-next"
                  onClick={goNext}
                  aria-label="Next image"
                >
                  ›
                </button>
                <span className="gallery-counter">
                  {activeIndex + 1} / {gallery.length}
                </span>
              </>
            )}
          </div>

          {hasMultiple && (
            <div className="thumbnail-row">
              {gallery.map((item, index) => {
                const src = getMediaSrc(item);
                const isVideo = isVideoMedia(item);
                const isActive = index === activeIndex;

                return (
                  <div
                    key={`${src}-${index}`}
                    className={`thumbnail ${isActive ? 'active-thumb' : ''} ${
                      isVideo ? 'thumbnail-video' : ''
                    }`}
                    onClick={() => setActiveIndex(index)}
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
          )}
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
