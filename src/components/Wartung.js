import React from 'react';
import '../assets/styles/Sanitar.css';
// Import the CSS file for styling

const Wartung = () => {
    return (
        <div className="wartung-container">
            
            <h1>Wartung</h1>
            <p>Firma Simnica ist Ihr Experte für die Wartung und Reparatur von Heizungs- und Sanitäranlagen. </p>
            
            {/* Image Gallery */}
            <div className="image-gallery">
                <img src="../../images/Wartung4.jpg" alt="Heizung Bild 1" className="responsive-image" />
                <img src="../../images/Wartung6.jpg" alt="Heizung Bild 2" className="responsive-image" />
                <img src="../../images/Wartung7.png" alt="Heizung Bild 3" className="responsive-image" />
                {/* Add more images as needed */}
            </div>        
        </div>
    );
};

export default Wartung;
