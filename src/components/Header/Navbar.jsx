import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar ">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <img src="./assets/images/ecozem-logo.png" alt="" />
        </div>

        {/* Centered Navbar Items */}
        <div className="navbar-links">
          <Link to="/" className="navbar-link">
            Accueil
          </Link>
          <Link to="/" className="navbar-link">
            À Propos
          </Link>
          <Link to="/" className="navbar-link">
            Services
          </Link>
          <Link to="/" className="navbar-link">
            Technologie
          </Link>
          <Link to="/" className="navbar-link">
            FAQ
          </Link>
        </div>

        {/* Buttons */}
        <div className="navbar-buttons">
          <Link to="/contact-us" className="navbar-button-1">
            Contact
          </Link>
          <Link to="/" className="navbar-button-2">
            Télécharger Ecozem
          </Link>
        </div>

        {/* Hamburger Icon */}
        <div className="navbar-hamburger">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="navbar-hamburger"
          >
            <svg
              className="w-6 h-6"
              fill="white"
              stroke="white"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              ></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="navbar-mobile-menu">
          <div className="px-4 py-4 space-y-2">
            <Link to="/" className="navbar-mobile-link">
              Accueil
            </Link>
            <Link to="/" className="navbar-mobile-link">
              À Propos
            </Link>
            <Link to="/" className="navbar-mobile-link">
              Services
            </Link>
            <Link to="/" className="navbar-mobile-link">
              Technologie
            </Link>
            <Link to="/" className="navbar-mobile-link">
              FAQ
            </Link>
            <Link to="/contact-us" className="navbar-mobile-button">
              Contact
            </Link>
            <Link to="/" className="navbar-mobile-button">
              Télécharger Ecozem
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
