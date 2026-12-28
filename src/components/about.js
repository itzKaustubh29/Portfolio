import React from 'react';
import './About.css';
import { aboutText, skills, learningData } from '../data/skills';

const iconMap = {
  layers: '📐',
  monitor: '🐍',
  figma: '🔧',
  settings: '⚙️',
};

const About = ({ onNavigate }) => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* LEFT */}
        <div className="about-left">
          <div className="title-wrapper">
            <h1>About me</h1>
            <div className="title-line" />
          </div>

          <div className="about-text">
            {aboutText.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </div>

          <div  className="about-buttons">
            <a
              href={`${process.env.PUBLIC_URL}/cv/Kaustubh_Kavthekar_Resume.pdf`}
              download="Kaustubh_Kavthekar_Resume.pdf"
              className="primary-btn"
              style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              Download CV ↓
            </a>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => onNavigate?.('contact')}
            >
              Contact me
            </button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="about-right">
          <h2>Skills & expertise</h2>

          <div className="skills-container">
            {skills.map((skill) => (
              <div
                className="skill-card"
                key={skill.id}
                style={{ borderColor: skill.borderColor }}
              >
                <div
                  className="icon-box"
                  style={{ background: `${skill.iconColor}20` }}
                >
                  <span className="emoji-icon">{iconMap[skill.icon]}</span>
                </div>

                <div className="skill-content">
                  <h3>{skill.title}</h3>
                  <p>{skill.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="learning-card">
            <span>{learningData.label}</span>
            <p>{learningData.content}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
