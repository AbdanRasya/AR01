import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>&copy; COPYRIGHT {new Date().getFullYear()}</span>
        <div className="footer-links">
          <a href="/#about">ABOUT</a>
          <a href="/#work">WORK</a>
          <a href="/#notes">NOTES</a>
          <a href="/#contact">CONTACT</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
