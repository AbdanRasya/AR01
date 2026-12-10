import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { FaGithub as Github, FaLinkedin as Linkedin, FaWhatsapp as Whatsapp, FaInstagram as Instagram } from 'react-icons/fa';
import { useReveal } from '../hooks/useReveal';

const EMAIL = 'rasyaira25@gmail.com';

const Contact = () => {
  const [from, setFrom] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [ref, isVisible] = useReveal();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalSubject = encodeURIComponent(subject || 'Portfolio Inquiry');
    const bodyText = from ? `From: ${from}\n\n${message}` : message;
    const finalBody = encodeURIComponent(bodyText);
    window.location.href = `mailto:${EMAIL}?subject=${finalSubject}&body=${finalBody}`;
  };

  return (
    <section id="contact" className="contact-section">
      <div className={`container reveal ${isVisible ? 'is-visible' : ''}`} ref={ref}>
        <h2 className="contact-headline">
          Building something
          <br />
          new? Let&apos;s talk.
        </h2>

        <form className="composer-card" onSubmit={handleSubmit}>
          <div className="composer-row">
            <span className="composer-label">To</span>
            <span className="composer-static">{EMAIL}</span>
            <button type="button" className="copy-btn" onClick={handleCopy}>
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="composer-row">
            <label htmlFor="contact-from" className="composer-label">From</label>
            <input
              id="contact-from"
              type="email"
              className="composer-input"
              placeholder="you@example.com"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>

          <div className="composer-row">
            <label htmlFor="contact-subject" className="composer-label">Subject</label>
            <input
              id="contact-subject"
              type="text"
              className="composer-input"
              placeholder="Project collaboration"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="composer-message-row">
            <textarea
              id="contact-message"
              className="composer-textarea"
              placeholder="Message"
              aria-label="Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className="composer-send-btn">
            Send
          </button>
        </form>

        <div className="social-icons-center">
          <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <Whatsapp size={18} />
          </a>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <Instagram size={18} />
          </a>
          <a href={`mailto:${EMAIL}`} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
