import React, { useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import '../assets/styles/Heizung.css';

const Heizung = () => {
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
    '../../images/Haizung5.jpg',
  ];

  const imagesGroup2 = [
    '../../images/Haizung5.jpg',
  ];

  const imagesGroup3 = [
    '../../images/Haizung5.jpg',
  ];

  return (
    <div className="heizung-container work-page">
      <Link to="/weißhaupt" className="back-link">
        ← Zurück
      </Link>

      <div className="page-hero">
        <span className="eyebrow">Heizung</span>
        <h1>Heizung</h1>
        <p>Professionelle Heizsystemlösungen für Neubauten und Sanierung.</p>
      </div>

      <div className="image-gallery gallery-grid">
          <img
            src="../../images/Haizung1.png"
            alt="Heizung Bild 1"
            className="responsive-image"
            role="button"
          tabIndex={0}
          loading="lazy"
          onClick={() => handleShowModal(imagesGroup1)}
          onKeyDown={(e) => e.key === 'Enter' && handleShowModal(imagesGroup1)}
        />
          <img
            src="../../images/Haizung2.png"
            alt="Heizung Bild 2"
            className="responsive-image"
            loading="lazy"
            role="button"
            tabIndex={0}
            onClick={() => handleShowModal(imagesGroup2)}
            onKeyDown={(e) => e.key === 'Enter' && handleShowModal(imagesGroup2)}
          />
          <img
            src="../../images/Heating2.jpg"
            alt="Heizung Bild 3"
            className="responsive-image"
            loading="lazy"
            role="button"
            tabIndex={0}
            onClick={() => handleShowModal(imagesGroup3)}
            onKeyDown={(e) => e.key === 'Enter' && handleShowModal(imagesGroup3)}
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

export default Heizung;
