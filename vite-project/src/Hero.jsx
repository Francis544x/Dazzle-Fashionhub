import React from 'react';
import HeroImage from './assets/Branddesign.jpeg';
function Hero() {

    return (
        <section className="hero">
            <div className="hero-content">
                <div className="hero-text">
                    <h2>
                    Welcome to DazzlePro Fashion  
                    </h2>
                    <p>
                    Discover the latest trends in fashion and elevate your style with our exclusive collections. Whether you're looking for casual wear or formal attire, Dazzle Fasshion has something for everyone. Explore now and dazzle the world with your unique fashion sense!
                    </p>
                    <button><a href="https://linktr.ee/DazzleFashionHub">Contact Us</a></button>
                    </div>
                <div className="hero-image"><img src={HeroImage} alt="Hero" /></div>
            </div>
        </section>
    );
}

export default Hero;
