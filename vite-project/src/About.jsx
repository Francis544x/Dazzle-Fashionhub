import React from "react";
import AboutImage from './assets/Collage.jpeg';
function About({ refProp }) {
    return(
        <div className="About-us" ref={refProp}>
            <div className="Dimage"><img src={AboutImage} alt="About Dazzle Fashion Hub" /></div>
            <div className="Dtext">
                <h3>About DazzlePro Fashion Hub</h3>
                <p>
                    At Dazzle, we believe that true style is a symphony, not just a single note. Our mission goes far beyond the stitch; we are architects of confidence. From the initial spark of inspiration in our premium, hand-selected fabrics to the final bespoke seam of a red-carpet-ready gown, every detail is handled with artistic precision.
                    But we don’t stop at the silhouette. We understand that a masterpiece is only finished when it is properly framed. Explore our curated collection of artisanal jewelry, timeless headwear, and cinematic shades designed to transform a look into a statement. Whether you are stepping into a gala or commanding the room at an exclusive event, 
                    DazzlePro Fashion Hub ensures that from the first glance to the last detail, you are nothing short of unforgettable.
                </p>
                
            </div>
        </div>
    )
}

export default About;
