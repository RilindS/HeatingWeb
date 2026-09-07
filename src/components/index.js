import 'font-awesome/css/font-awesome.min.css';
import { useNavigate } from 'react-router-dom';
import '../assets/styles/style.css';

const IndexPage = () => {
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <>
      <section
        className="slider_section"
        style={{
          backgroundImage: 'url(../../images/hero-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="hero-overlay">
          <div className="container">
            <div className="row align-items-center hero-row">
              <div className="col-lg-7 col-md-12">
                <div className="detail-box reveal">
                  <span className="eyebrow">Firma Simnica · Reutlingen</span>
                  <h1>Zuverlässiger Partner für Heizungs-. Sanitär- und Klimatechnik </h1>
                  <p>Ob Neubauten, Renovierungen oder Wartungsarbeiten - maßgeschneiderte Lösungen im Bereich Heizungs-. Sanitär- und Klimatechnik.</p>
                  <div className="hero-actions">
                    <button onClick={() => handleNavigation('/pfullingen')} className="btn btn-danger btn-lg">
                      <i className="fa fa-phone" aria-hidden="true"></i>
                      Für eine kostenlose Erstberatung kontaktieren sie uns
                    </button>
                    <button onClick={() => handleNavigation('/bäder')} className="btn btn-ghost hero-ghost">
                      Dienstleistungen
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 col-md-12 text-center reveal">
                <img
                  src="../../images/logoMain.jpg"
                  className="img-fluid hero-logo"
                  alt="Company Logo"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services_section">
        <div className="container">
          <div className="section-intro text-center">
            <span className="eyebrow">Leistungen</span>
            <h2>Unsere Dienstleistungen</h2>
          </div>
          <div className="row">
            <div className="col-md-4">
              <div
                className="service-card"
                onClick={() => handleNavigation('/heizung')}
                onKeyDown={(e) => e.key === 'Enter' && handleNavigation('/heizung')}
                role="link"
                tabIndex={0}
              >
                <img src="../../images/heater.png" alt="Heizung" />
                <h5>HEIZUNG</h5>
                <p>Professionelle Heizsystemlösungen für Neubauten und Wartung.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div
                className="service-card"
                onClick={() => handleNavigation('/sanitär')}
                onKeyDown={(e) => e.key === 'Enter' && handleNavigation('/sanitär')}
                role="link"
                tabIndex={0}
              >
                <img src="../../images/s3.png" alt="Sanitär" />
                <h5>Sanitär</h5>
                <p>Effiziente Sanitärlösungen für komfortables Wohnen.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div
                className="service-card"
                onClick={() => handleNavigation('/reutlingen')}
                onKeyDown={(e) => e.key === 'Enter' && handleNavigation('/reutlingen')}
                role="link"
                tabIndex={0}
              >
                <img src="../../images/s1.png" alt="Wartung" />
                <h5>Wartung</h5>
                <p>Zuverlässige Wartung für eine lange Lebensdauer Ihrer Systeme.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about_section">
        <div className="container">
          <div className="row align-items-center about-split">
            <div className="col-lg-5">
              <div className="detail-box">
                <span className="eyebrow">Unternehmen</span>
                <h2>Über uns</h2>
                <p>
                  Firma Simnica ist Ihr Experte für die Wartung und Reparatur von
                  Heizungs- und Sanitäranlagen.
                </p>
                <button
                  onClick={() => handleNavigation('/notdienst')}
                  className="btn btn-primary"
                >
                  <i className="fa fa-info-circle" aria-hidden="true"></i> Erfahren Sie mehr
                </button>
              </div>
            </div>
            <div className="col-lg-7">
              <div className="about-photos">
  <div className="image-card">
    <img src="/images/logoMain.jpg" className="logo-img" alt="Company Logo" />
  </div>

  <div className="image-card team-card">
    <img
      src="/images/together-image1.jpg"
      className="team-img"
      alt="Team"
    />
  </div>
</div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container text-center">
          <span className="eyebrow" style={{ color: '#fdba74' }}>Kontakt</span>
          <h2>Für eine kostenlose Erstberatung kontaktieren sie uns</h2>
          <p>Hermann-Kurz-Straße 25, 72762 Reutlingen · info@simnica-rt.de</p>
          <button onClick={() => handleNavigation('/pfullingen')} className="btn btn-danger">
            Kontaktieren Sie uns
          </button>
        </div>
      </section>
    </>
  );
};

export default IndexPage;
