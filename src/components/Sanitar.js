import React from 'react';
import '../assets/styles/Sanitar.css';
// Import the CSS file for styling

const Sanitar = () => {
    return (
        <div className="sanitar-container">
            
            <h1>Sanitär</h1>
            <p> Wir sind ihr zuverlässiger partner, wenn es um die Planung und Monatge von Badezimmer geht.
            </p>
            
            {/* Image Gallery */}
            <div className="image-gallery">
                <img src="../../images/Wasser1.jpg" alt="Heizung Bild 1" className="responsive-image" />
                <img src="../../images/Waster1.jpg" alt="Heizung Bild 2" className="responsive-image" />
                {/* <img src="../../images/logoMain.jpg" alt="Heizung Bild 3" className="responsive-image" /> */}
                {/* Add more images as needed */}
            </div>        
        </div>
    );
};

export default Sanitar;
