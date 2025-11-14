import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css"; // Import the CSS file

const Footer = () => {
  return (
    <section className="footer-section">
      <div className="footer-grid">
        {/* Logo and Contact Information */}
        <div className="logo-contact">
          <img
            src="./assets/images/ecozem-logo.png"
            alt="Ecozem Logo"
            className="logo"
          />
          <div className="contact-info">
            <img src="./assets/images/Mail.svg" alt="Mail Icon" />
            <p>contact@ecozem.bj</p>
          </div>
          <div className="contact-info">
            <img
              src="./assets/images/Call.svg"
              alt="Call Icon"
              className="call-icon"
            />
            <p>+229 67 86 14 15</p>
          </div>
        </div>

        {/* Useful Links */}
        <div className="col-span-5 md:col-span-2">
          <h3 className="links-title">Liens utiles</h3>
          <ul className="links-list">
            <li>
              <Link to="/">Télécharger maintenant</Link>
            </li>
            <li>
              <Link to="/">Accueil</Link>
            </li>
            <li>
              <Link to="/cgu">CGU</Link>
            </li>
            <li>
              <Link to="/cgv">CGV</Link>
            </li>
            <li>
              <Link to="/politics">Politiques</Link>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="col-span-5 md:col-span-2">
          <h3 className="links-title">Discussion rapide</h3>
          <ul className="links-list">
            <li>
              <Link to="/contact-us">Contact</Link>
            </li>
            <li>
              <Link to="/">Carrières</Link>
            </li>
            <li>
              <Link to="/">Technologie</Link>
            </li>
            <li>
              <Link to="/">Centre de support</Link>
            </li>
            <li>
              <Link to="/">FAQ</Link>
            </li>
          </ul>
        </div>

        {/* Download Section */}
        <div className="col-span-6 md:col-span-4">
          <h1 className="download-title">Télécharger maintenant</h1>
          <div className="image-container">
            <a href="#">
              <img
                src="./assets/images/pngegg.png"
                alt="Download from Store 1"
              />
            </a>
            <a href="#">
              <img
                src="./assets/images/pngegg (1).png"
                alt="Download from Store 2"
              />
            </a>
          </div>
        </div>
      </div>
      <div className="divider"></div>

      {/* Social Media Icons and Center Product */}
      <div className=" block md:flex justify-between mt-10">
        <div className="flex gap-4">
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="h-8 w-8 rounded-full flex items-center justify-center border"
          >
            <img
              src="./assets/images/instagram.svg"
              className="h-5 w-5"
              alt="Instagram"
            />
          </a>
          <a
            href="https://www.twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="h-8 w-8 rounded-full flex items-center justify-center border"
          >
            <img
              src="./assets/images/twitter.svg"
              className="h-5 w-5"
              alt="Twitter"
            />
          </a>
          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="h-8 w-8 rounded-full flex items-center justify-center border"
          >
            <img
              src="./assets/images/facebook.svg"
              className="h-5 w-5"
              alt="Facebook"
            />
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="h-8 w-8 rounded-full flex items-center justify-center border"
          >
            <img
              src="./assets/images/youtube.svg"
              className="h-5 w-5"
              alt="YouTube"
            />
          </a>
        </div>

        {/* Center Product Section */}
        <div className="center-product">
          <h2>A Product Of</h2>
          <img
            src="./assets/images/ecozem-logo.png"
            className=" object-cover"
            alt=""
          />
        </div>

        {/* Copyright Section */}
        <div className="copyright">
          © 2024 <span> Digital Elevate.</span> Tous droits réservés.
        </div>
      </div>
    </section>
  );
};

export default Footer;
