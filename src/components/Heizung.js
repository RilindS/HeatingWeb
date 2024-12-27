import React from 'react';
import '../assets/styles/Heizung.css';
// Import the CSS file for styling

const Heizung = () => {
    return (
        <div className="heizung-container">
            <h1>Heizung</h1>
            <p>Professionelle Heizsystemlösungen für Neubauten und Sanierung.</p>
            
            <div className="image-gallery">
                <img src="../../images/Haizung1.png" alt="Heizung Bild 1" className="responsive-image" />
                <img src="../../images/Haizung2.png" alt="Heizung Bild 2" className="responsive-image" />
                <img src="../../images/Heating2.jpg" alt="Heizung Bild 3" className="responsive-image" />
                
            </div>

           
        </div>
    );
};

export default Heizung;
