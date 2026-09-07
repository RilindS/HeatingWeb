import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../assets/styles/Wartung.css';

const Wartung = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedImages, setSelectedImages] = useState([]);

  const handleShowModal = (images) => {
    setSelectedImages(images);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedImages([]);
  };

  const imagesGroup1 = [
    '../../images/Wartung4.jpg',
    '../../images/Wartung6.jpg',
    '../../images/Wartung7.png',
  ];

  return (
    <div className="wartung-container work-page">
      <Link to="/weißhaupt" className="back-link">
        ← Zurück
      </Link>

      <div className="page-hero">
        <span className="eyebrow">Wartung</span>
        <h1>Wartung</h1>
        <p>Firma Simnica ist Ihr Experte für die Wartung und Reparatur von Heizungs- und Sanitäranlagen.</p>
      </div>

      <div className="image-gallery gallery-grid">
        <img
          src="../../images/Wartung4.jpg"
          alt="Wartung Bild 1"
          className="responsive-image"
          loading="lazy"
          role="button"
          tabIndex={0}
          onClick={() => handleShowModal(imagesGroup1)}
          onKeyDown={(e) => e.key === 'Enter' && handleShowModal(imagesGroup1)}
        />
        <img
          src="../../images/Wartung6.jpg"
          alt="Wartung Bild 2"
          className="responsive-image"
          loading="lazy"
          role="button"
          tabIndex={0}
          onClick={() => handleShowModal(imagesGroup1)}
          onKeyDown={(e) => e.key === 'Enter' && handleShowModal(imagesGroup1)}
        />
        <img
          src="../../images/Wartung7.png"
          alt="Wartung Bild 3"
          className="responsive-image"
          loading="lazy"
          role="button"
          tabIndex={0}
          onClick={() => handleShowModal(imagesGroup1)}
          onKeyDown={(e) => e.key === 'Enter' && handleShowModal(imagesGroup1)}
        />
      </div>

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
