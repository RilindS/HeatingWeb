import emailjs from 'emailjs-com';
import React, { useState } from 'react';
import '../assets/styles/contactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const [emailStatus, setEmailStatus] = useState('');
  const [isSending, setIsSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs.send(
      'service_wouzi2x',
      'template_c2ndk4l',
      formData,
      'Ruk3976HBPcOZ8R2k'
    ).then((result) => {
        console.log('E-mail u dërgua me sukses!', result.status, result.text);
        setEmailStatus('E-mail u dërgua me sukses!');
        setFormData({ name: '', phone: '', email: '', message: '' });
        setIsSending(false);
      }, (error) => {
        console.log('Dërgimi i e-mailit dështoi.', error);
        setEmailStatus('Dërgimi i e-mailit dështoi.');
        setIsSending(false);
      });
  };

  return (
    <div>
      <section className="contact_section layout_padding">
        <div className="container">
          <div className="heading_container">
            <span className="eyebrow">Kontakt</span>
            <h2>Kontaktieren Sie uns</h2>
          </div>
          <div className="row align-items-stretch contact-layout">
            <div className="col-lg-7">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    className="form-control"
                    placeholder="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    autoComplete="name"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="phone">Telefon</label>
                  <input
                    id="phone"
                    type="text"
                    className="form-control"
                    placeholder="Telefon"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    autoComplete="tel"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    autoComplete="email"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="message">Nachricht</label>
                  <textarea
                    id="message"
                    className="form-control"
                    placeholder="Nachricht"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                  ></textarea>
                </div>
                <div className="d-flex">
                  <button type="submit" className="btn btn-primary" disabled={isSending}>
                    {isSending ? 'Senden…' : 'Senden'}
                  </button>
                </div>
              </form>
              {emailStatus && (
                <p className={`email_status ${emailStatus.includes('dështoi') ? 'error' : ''}`} role="status">
                  {emailStatus}
                </p>
              )}
            </div>
            <div className="col-lg-5">
              <aside className="contact-aside">
                <h3>Get In Touch</h3>
                <p>
                  <a href="https://www.google.com/maps/place/Hermann-Kurz-Stra%C3%9Fe+25,+72762+Reutlingen,+Germany">
                    Hermann-Kurz-Straße 25, 72762 Reutlingen
                  </a>
                </p>
                <p><a href="tel:+4915754652558">+49 15754652558</a></p>
                <p><a href="mailto:info@simnica-rt.de">info@simnica-rt.de</a></p>
                <p>
                  <a href="https://wa.me/4915754652558" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                  {' · '}
                  <a href="https://www.instagram.com/simnica.shk/">Instagram</a>
                </p>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
