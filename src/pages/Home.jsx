import React from "react";
import Navbar from "../components/Header/Navbar";
import Hero from "../components/HeroSection/Hero";
import Principle from "../components/PrincipleSection/Principle";
import Services from "../components/Services/Services";
import VedioSection from "../components/Video/VedioSection";
import Newsletter from "../components/Newsletter/Newsletter";
import ContactUs from "../components/ContactUs/ContactUs";
import Slick from "../components/Slick/Slick";
import Questions from "../components/Questions/Questions";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Principle />
      <Services />
      <VedioSection />
      <Newsletter />
      <Slick />
      <Questions />
      <ContactUs />
      <Footer />
    </>
  );
};

export default Home;
