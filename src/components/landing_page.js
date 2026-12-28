import React, { useState, useEffect, useRef } from "react";
import { projects } from "../data/projects";

const LandingPage = ({ onNavigate }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const cursorRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable =
        target.tagName === 'BUTTON' ||
        target.tagName === 'LI' ||
        target.classList.contains('dot') ||
        target.closest('button') ||
        target.closest('.nav-list li');

      if (isClickable) {
        if (cursorRef.current) {
          cursorRef.current.classList.add('cursor-hover');
        }
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      const isClickable =
        target.tagName === 'BUTTON' ||
        target.tagName === 'LI' ||
        target.classList.contains('dot') ||
        target.closest('button') ||
        target.closest('.nav-list li');

      if (isClickable) {
        if (cursorRef.current) {
          cursorRef.current.classList.remove('cursor-hover');
        }
      }
    };

    const handleMouseLeave = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '0';
      }
    };

    const handleMouseEnter = () => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = '1';
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, []);

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
      }, 200);
    }, 4000);

    return () => clearInterval(interval);
  }, [isHovered]);

  // Preload the next carousel slide for smoother transitions
  useEffect(() => {
    const nextIndex = (currentIndex + 1) % projects.length;
    const img = new Image();
    img.src = projects[nextIndex].img;
  }, [currentIndex]);

  useEffect(() => {
    setFade(true);
  }, [currentIndex]);

  const handleDotClick = (index) => {
    if (index === currentIndex) return;
    setFade(false);
    setTimeout(() => {
      setCurrentIndex(index);
    }, 200);
  };

  return (
    <section id="home" className="landing">
      {/* Premium Circular Custom Cursor */}
      <div className="custom-cursor" ref={cursorRef}></div>

      {/* Blob Container */}
      <div className="pic-container">
        <div className="lower">
          <div className="upper"></div>
        </div>
      </div>

      {/* Text Content */}
      <div className="textarea">
        <h1>Hi, I'm <br /> Kaustubh</h1>
        <p className="bio-text">
          I’m a Mechanical Engineering undergraduate focused on simulation-driven
          design—combining parametric CAD, ANSYS CFD/FEA, and Python optimisation to
          solve real engineering problems.
        </p>
        <p className="bio-text two">
          Backed by hands-on prototyping in embedded control, ESP32/ESP8266 IoT
          systems, 3D printing, and 3-axis CNC machining, I bridge analysis with
          physical hardware that works.
        </p>
      </div>

      {/* Project Showcase - Automatic Carousel */}
      <div  className="showcase-wrapper">
        <h2 className="showcase-heading">Featured Projects</h2>
        <div
          className="projectshow"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className={`img ${fade ? 'fade-in' : ''}`}
            style={{ backgroundImage: `url(${projects[currentIndex].img})` }}
          ></div>

          {/* Project Info Group */}
          <div className="project-info">
            <p className={`project-label ${fade ? 'fade-in' : ''}`}>
              {projects[currentIndex].label}
            </p>

            {/* Carousel Dots */}
            <div className="carousel-dots">
              {projects.map((project, index) => (
                <span
                  key={project.id}
                  className={`dot ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => handleDotClick(index)}
                  title={project.label}
                ></span>
              ))}
            </div>
          </div>

          <button type="button" onClick={() => onNavigate?.('projects')}>
            view my work
          </button>
        </div>
      </div>
    </section>
  );
};

export default LandingPage;