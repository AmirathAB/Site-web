import React from 'react';
import './Principle.css';

const Principle = () => {
    return (
        <section className="principle-section">
            {/* Heading */}
            <div className="principle-heading-container">
                <div className="principle-heading-circle"></div>
                <div>
                    <h2 className="principle-heading">Caractéristiques principales</h2>
                </div>
            </div>

            {/* Content Container */}
            <div className="principle-container">
                <div className="principle-grid">
                    {/* First Column */}
                    <div className="principle-section-wrapper">
                        {/* First Feature */}
                        <section>
                            <div className="principle-item-container">
                                <div>
                                    <div className="principle-icon-container">
                                        <img src="./assets/images/checkIcon.svg" alt="" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="principle-item-heading">Design</h3>
                                </div>
                            </div>
                            <div>
                                <p className="principle-item-description">
                                    Nous avons conçu des véhicules capables d’offrir le meilleur du confort à nos utilisateurs. Il s’agit de véhicules de taille moyenne, intérieur en cuir, avec des options comme la climatisation ou la ventilation embarquée.
                                </p>
                            </div>
                        </section>

                        {/* Second Feature */}
                        <section>
                            <div className="principle-item-container mt-8">
                                <div>
                                    <div className="principle-icon-container">
                                        <img src="./assets/images/checkIcon.svg" alt="" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="principle-item-heading">Espace</h3>
                                </div>
                            </div>
                            <div>
                                <p className="principle-item-description">
                                    Nos véhicules comportent une malle arrière, pour les bagages moyens, 02 places assises à l’arrière et une place avant optionnelle. Pour les déplacements de groupe, le véhicule ECOZEM peut porter jusqu’à un poids de 400 Kg. Technique : Les véhicules ECOZEM ont une garde au sol de 15 cm, ce qui leur permet d’accéder à tout type de route, même en saison pluvieuse ou en cas d’intempéries.
                                </p>
                            </div>
                        </section>

                        {/* Third Feature */}
                        <section>
                            <div className="principle-item-container mt-8">
                                <div>
                                    <div className="principle-icon-container">
                                        <img src="./assets/images/checkIcon.svg" alt="" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="principle-item-heading">Technique</h3>
                                </div>
                            </div>
                            <div>
                                <p className="principle-item-description">
                                    Les véhicules ECOZEM ont une garde au sol de 15 cm, ce qui leur permet d’accéder à tout type de route, même en saison pluvieuses ou en cas d’intempéries.
                                </p>
                            </div>
                        </section>
                    </div>

                    {/* First Image Section */}
                    <div className="principle-image-container lg:justify-end">
                        <img src="./assets/images/Group 8733.png" alt="" />
                    </div>

                    {/* Second Image Section */}
                    <div className="principle-image-container lg:justify-start">
                        <img src="./assets/images/Group 8734.png" alt="" />
                    </div>

                    {/* Second Column */}
                    <div className="principle-section-wrapper">
                        {/* Fourth Feature */}
                        <section>
                            <div className="principle-item-container">
                                <div>
                                    <div className="principle-icon-container">
                                        <img src="./assets/images/checkIcon.svg" alt="" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="principle-item-heading">Innovant</h3>
                                </div>
                            </div>
                            <div>
                                <p className="principle-item-description">
                                    Technologies de pointe : Utilisation de solutions technologiques pour optimiser les trajets et améliorer l'expérience client. Ouverture aux nouvelles mobilités : Intégration de modes de transport complémentaires (voitures à quatre roues, etc.).
                                </p>
                            </div>
                        </section>

                        {/* Fifth Feature */}
                        <section>
                            <div className="principle-item-container mt-8">
                                <div>
                                    <div className="principle-icon-container">
                                        <img src="./assets/images/checkIcon.svg" alt="" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="principle-item-heading">Valeurs ajoutées</h3>
                                </div>
                            </div>
                            <div>
                                <p className="principle-item-description">
                                    Réduction de l'empreinte carbone : Contribution à la lutte contre le changement climatique. Amélioration de la qualité de l'air : Création d'un environnement urbain plus sain. Promotion de la mobilité durable : Encouragement à adopter des modes de transport alternatifs. Soutien à l'économie locale : Privilégie les partenaires locaux et les circuits courts. Transparence : Information claire sur les tarifs, les impacts environnementaux et les pratiques de l'entreprise.
                                </p>
                            </div>
                        </section>

                        {/* Sixth Feature */}
                        <section>
                            <div className="principle-item-container mt-8">
                                <div>
                                    <div className="principle-icon-container">
                                        <img src="./assets/images/checkIcon.svg" alt="" />
                                    </div>
                                </div>
                                <div>
                                    <h3 className="principle-item-heading">Prix attractifs</h3>
                                </div>
                            </div>
                            <div>
                                <p className="principle-item-description">
                                    Prix attractifs : Tarifs plus compétitifs que les transports traditionnels. Flexibilité : Adaptation aux besoins et aux horaires des clients. Confort : Véhicules confortables et propres. Engagement sociétal : Contribution à des projets environnementaux.
                                </p>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Principle;
