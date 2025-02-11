import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom'; // Import Link for navigation
import '../assets/styles/Wartung.css'; // Import the CSS file for styling

const Wartung = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);

  // Handle when an image is clicked
  const handleShowModal = (images) => {
    setSelectedImages(images);
    setShowModal(true);
  };

  // Handle closing the modal
  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedImages([]);
  };

  // Data for images in each modal (group of images per modal)
  const imagesGroup1 = [
    '../../images/Wartung4.jpg',
    '../../images/Wartung6.jpg',
    '../../images/Wartung7.png',
  ];

  return (
    <div className="wartung-container">
      {/* Left-aligned back arrow to return to home page */}
      <Link to="/weißhaupt" className="back-arrow">
        <div className="arrow-icon">←</div>
      </Link>

      <h1>Wartung</h1>
      <p>Firma Simnica ist Ihr Experte für die Wartung und Reparatur von Heizungs- und Sanitäranlagen.</p>

      <div className="image-gallery">
        {/* First image */}
        <img
          src="../../images/Wartung4.jpg"
          alt="Wartung Bild 1"
          className="responsive-image"
          onClick={() => handleShowModal(imagesGroup1)} // Open first modal
        />

        {/* Second image */}
        <img
          src="../../images/Wartung6.jpg"
          alt="Wartung Bild 2"
          className="responsive-image"
          onClick={() => handleShowModal(imagesGroup1)} // Open second modal
        />

        {/* Third image */}
        <img
          src="../../images/Wartung7.png"
          alt="Wartung Bild 3"
          className="responsive-image"
          onClick={() => handleShowModal(imagesGroup1)} // Open third modal
        />
      </div>

      {/* Modal to display the selected images */}
      <Modal show={showModal} onHide={handleCloseModal} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Bilder ansehen</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            {selectedImages.map((imgSrc, index) => (
              <div key={index} className="col-md-6 col-12">
                <img src={imgSrc} alt={`Bild ${index + 1}`} className="img-fluid" />
              </div>
            ))}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Schließen
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Wartung;
