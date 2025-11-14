import React from 'react';
import './Hero.css'; 
import Slides from './Slides'
const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-container">
                {/* Left Side */}
                <div className="hero-text">
                    <div className="hero-text-wrapper">
                        {/* Heading */}
                        <h1 className="hero-heading">
                            PRENEZ LE CONTRȎLE<br />
                            DE VOS DÉPLACEMENTS<br />
                            AVEC ECOZEM
                        </h1>
                        {/* Description */}
                        <p className="hero-description">
                            Commande d’un taxi éco-responsable en quelques clics. Des chauffeurs professionnels à votre service, des trajets sûrs, transparents et respectueux de l'environnement.
                        </p>
                        {/* CTA Button */}
                        <h3 className="cta-button">
                            Télécharger maintenant
                        </h3>
                        {/* Bottom Images */}
                        <div className="image-container">
                            <div>
                                <img src="./assets/images/pngegg.png" alt="Feature 1" className="w-full h-auto" />
                            </div>
                            <div>
                                <img src="./assets/images/pngegg (1).png" alt="Feature 2" className="w-full h-auto" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side */}
                <div className="hero-image">
                    <div className="image-wrapper">
                        <img src="./assets/images/Frame 13203.png" alt="Ecozem Hero" className="full-height-image" />
                    </div>
                </div>
            </div>
        {/* Slider Images */}
        <Slides/>
        </section>
    );
};

export default Hero;
