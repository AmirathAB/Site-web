import React from 'react';
import './Video.css'; // Import the CSS file

const VedioSection = () => {
    return (
        <section className='video-section'>
            <div className="video-header">
                <div className="indicator"></div>
                <h2>Comment ça marche ?</h2>
            </div>
            <section className="video-container">
                <div>
                    <iframe
                        src="https://www.youtube.com/embed/tgbNymZ7vqY" 
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </section>
        </section>
    );
}

export default VedioSection;
