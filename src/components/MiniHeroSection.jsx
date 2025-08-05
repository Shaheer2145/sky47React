import React, { useEffect } from 'react';
const MiniHeroSection = ({data}) => {


    return (
        <section className="hero-banner" style={{ backgroundImage: `url(${data?.banner_image})` }}>
            <div className="hero-container">
                <h1 className="hero-heading">{data?.banner_main_heading}</h1>
            </div>
        </section>
    );

};

export default MiniHeroSection;
