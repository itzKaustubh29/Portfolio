import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGithub, faInstagram, faLinkedinIn } from '@fortawesome/free-brands-svg-icons';
import './Contact.css';

const CONTACT_EMAIL = 'Kaustubhkavthekar29@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/in/kaustubh-kavthekar-4918a4328',
    icon: faLinkedinIn,
  },
  {
    name: 'GitHub',
    href: 'https://github.com',
    icon: faGithub,
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: faInstagram,
  },
];

const Contact = () => {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.get('name')?.toString().trim() || '',
          email: formData.get('email')?.toString().trim() || '',
          _subject: formData.get('subject')?.toString().trim() || 'New Portfolio Message',
          message: formData.get('message')?.toString().trim() || '',
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus('success');
        setFeedback('Message sent! I will get back to you soon.');
        form.reset();
      } else {
        setStatus('error');
        setFeedback('Could not send message right now. Please try emailing me directly.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again or email me directly.');
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        {/* LEFT SIDE */}
        <div className="contact-left">

          <p className="contact-tag">
            GET IN TOUCH
          </p>

          <h1 className="contact-title">
            Let’s build <br />
            <span>something great</span>
            <br />
            together.
          </h1>

          <p className="contact-description">
            Have a project in mind or just want to say hello?
            <br />
            Feel free to reach out. I'm always open to discussing
            new ideas, creative projects, or opportunities
            to be part of your visions.
          </p>

          <div className="contact-info">

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="info-card"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="icon-box">
                ✉
              </div>

              <div>
                <h4>Email</h4>
                <p>{CONTACT_EMAIL}</p>
              </div>
            </a>

            <div className="info-card">
              <div className="icon-box">
                📍
              </div>

              <div>
                <h4>Location</h4>
                <p>Tamil Nadu, India</p>
              </div>
            </div>

            <div className="info-card">
              <div className="icon-box">
                ⏰
              </div>

              <div>
                <h4>Response Time</h4>
                <p>Usually within 24 hours</p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="contact-right">

          <h2>Send a message</h2>

          <p className="form-subtext">
            Fill out the form below and I'll get back to you soon.
          </p>

          <form className="contact-form" onSubmit={handleSubmit}>

            <div className="input-row">
              <input type="text" name="name" placeholder="Your name" required />

              <input type="email" name="email" placeholder="Your email" required />
            </div>

            <input type="text" name="subject" placeholder="Subject" required />

            <textarea
              name="message"
              placeholder="Your message"
              rows="6"
              required
            ></textarea>

            <button type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE ↗'}
            </button>

            {feedback && (
              <p
                style={{
                  marginTop: '12px',
                  fontSize: '0.95rem',
                  color: status === 'success' ? '#10B981' : '#EF4444',
                }}
              >
                {feedback}
              </p>
            )}

          </form>
        </div>

      </div>

      {/* SOCIALS */}
      <div className="social-section">

        <p>Let's connect</p>

        <div className="social-icons">
          {socialLinks.map(({ name, href, icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
            >
              <FontAwesomeIcon icon={icon} />
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Contact;
