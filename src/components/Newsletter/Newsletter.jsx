/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import newsletterImage from "/assets/images/newsletterImg.png";
import "./Newsletter.css";

const Newsletter = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!name || !email) {
      setError("Veuillez entrer votre nom et votre email.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Veuillez entrer une adresse email valide.");
      return;
    }

    setError("");
    setSuccess("");

    // API call
    try {
      const response = await fetch(
        "https://api.ecozem.bj/api/v1/admin/newsletter",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email }),
        }
      );

      if (response.ok) {
        setSuccess("Merci pour votre inscription !");
        setName("");
        setEmail("");
      } else {
        setError("Une erreur s'est produite. Veuillez réessayer.");
      }
    } catch (error) {
      setError(
        "Impossible de se connecter au serveur. Veuillez réessayer plus tard."
      );
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-grid">
        <div className="newsletter-left">
          <div className="newsletter-header">
            <div className="circle-icon"></div>
            <h1 className="newsletter-title">
              Inscrivez-vous à notre newsletter
            </h1>
          </div>
          <p className="newsletter-subtitle">
            Recevez les dernières nouvelles et mises à jour directement dans
            votre boîte de réception.
          </p>
          <img
            src={newsletterImage}
            alt="Newsletter"
            className="newsletter-image"
          />
        </div>
        <div className="newsletter-right">
          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="newsletter-input"
              placeholder="Votre nom"
              aria-label="Votre nom"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter-input mt-4"
              placeholder="Votre email"
              aria-label="Votre email"
            />
            {error && <p className="error-message">{error}</p>}
            {success && <p className="success-message">{success}</p>}
            <button type="submit" className="newsletter-button">
              S'inscrire
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
