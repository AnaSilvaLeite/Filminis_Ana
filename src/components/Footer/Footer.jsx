import React from 'react';
import { FaWhatsapp, FaInstagram, FaFacebookF, FaFilm } from 'react-icons/fa';
import './Footer.css';
import Logo from "../../assets/icon_logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-logo">
          <img className="logo" src={Logo} alt="Logo Filminis" />
        </div>
      </div>
      
      <hr className="footer-divider" />
      
      <div className="footer-bottom">
        <div className="social-icons">
          <a href="#" aria-label="WhatsApp" className="social-link">
            <FaWhatsapp />
          </a>
          <a href="#" aria-label="Instagram" className="social-link">
            <FaInstagram />
          </a>
          <a href="#" aria-label="Facebook" className="social-link">
            <FaFacebookF />
          </a>
        </div>
        <p className="copyright">©Todos os Direitos Reservados</p>
      </div>
    </footer>
  );
};

export default Footer;