import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../assets/styles/Sanitar.css';

const Sanitar = () => {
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
    '../../images/Wasser1.jpg',
    '../../images/Waster1.jpg',
  ];

  return (
    <div className="sanitar-container work-page">
      <Link to="/weißhaupt" className="back-link">
        ← Zurück
      </Link>

      <div className="page-hero">
        <span className="eyebrow">Sanitär</span>
        <h1>Sanitär</h1>
        <p>
          Wir sind ihr zuverlässiger partner, wenn es um die Planung und Montage von Badezimmer geht.
        </p>
      </div>

      <div className="image-gallery gallery-grid">
        <img
          src="../../images/Sanitar9.jpg"
          alt="Sanitar Bild 1"
          className="responsive-image"
          loading="lazy"
          role="button"
          tabIndex={0}
          onClick={() => handleShowModal(imagesGroup1)}
          onKeyDown={(e) => e.key === 'Enter' && handleShowModal(imagesGroup1)}
        />
        <img
          src="../../images/Sanitar8.jpg"
          alt="Sanitar Bild 2"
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

export default Sanitar;
