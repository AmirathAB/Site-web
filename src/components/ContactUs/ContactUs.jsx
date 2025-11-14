/* eslint-disable no-irregular-whitespace */
/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unescaped-entities */
import React, { useState } from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, message } = formData;

    // Basic validation
    if (!name || !email || !message) {
      setError("Tous les champs sont obligatoires.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Veuillez entrer une adresse email valide.");
      return;
    }

    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        "https://api.ecozem.bj/api/v1/admin/contact",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name, email, message }),
        }
      );

      if (response.ok) {
        setSuccess(
          "Merci de nous avoir contactés ! Nous vous répondrons sous peu."
        );
        setFormData({ name: "", email: "", message: "" });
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
    <div className="bg-[#FEFCE6] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="bg-white p-8 rounded-lg shadow-lg flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Contactez-nous
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Nous sommes là pour répondre à toutes vos questions et écouter vos
            besoins. N'hésitez pas à nous contacter via le formulaire ci-dessous
            ou par les moyens suivants :
          </p>
          <div className="space-y-4">
            <div className="flex items-center text-gray-600">
              <FaPhoneAlt className="text-teal-500 h-6 w-6 mr-3" />
              <span>+229 01 67 10 51 84</span>
            </div>
            <div className="flex items-center text-gray-600">
              <FaEnvelope className="text-teal-500 h-6 w-6 mr-3" />
              <span>contact@ecozem.bj</span>
            </div>
            <div className="flex items-center text-gray-600">
              <FaMapMarkerAlt className="text-teal-500 h-6 w-6 mr-3" />
              <span>Lot 1409RFU, Houéyiho 2, Cotonou</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nom
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="mt-1 block w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500"
                rows="6"
                required
              ></textarea>
            </div>
            <div>
              {error && <p className="text-red-500 mt-2">{error}</p>}
              {success && <p className="text-green-500 mt-2">{success}</p>}
              <button
                type="submit"
                className="w-full bg-teal-600 text-white p-3 rounded-lg shadow hover:bg-teal-700 transition-colors"
              >
                Envoyer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
