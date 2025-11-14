import React from 'react';
import './Services.css'; // Import custom CSS

const services = [
    {
        id: 1,
        imgSrc: "./assets/images/mdi_car.png",
        title: "Location de voitures",
        description: "électriques pour particulier",
    },
    {
        id: 2,
        imgSrc: "./assets/images/material-symbols_travel-explore.png",
        title: "Transport à la demande",
        description: "pour tourisme",
    },
    {
        id: 3,
        imgSrc: "./assets/images/material-symbols_enterprise.png",
        title: "Abonnements pour les",
        description: "entreprises",
    },
];

const Services = () => {
    return (
        <>
        <section className='services-section'>
            <header className='services-header'>
                <div className="flex justify-center gap-2">
                    <div className="icon-circle"></div>
                    <h2 className="heading">Nos Services</h2>
                </div>
            </header>
            <div className="services-grid">
                {services.map(service => (
                    <div key={service.id} className="service-card">
                        <header className='service-icon'>
                            <img src={service.imgSrc} alt={service.title} />
                        </header>
                        <footer className='service-description'>
                            <p>{service.title}<br />{service.description}</p>
                        </footer>
                    </div>
                ))}
            </div>
            <div className="flex justify-center mt-6">
            <div className="border border-[#2B96A1] rounded p-1">
              <button className='text-[#0F3538] flex items-center justify-center'>
               <span>En savoir plus</span> 
               <img src="./assets/images/arrow-right.svg" alt="" />
                </button>
            </div>
        </div>
        </section>
        
        </>
    );
}

export default Services;
