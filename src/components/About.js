import '../assets/styles/About.css';

const About = () => {
  return (
    <div className="hero_area">
      <section className="about_section layout_padding">
        <div className="container">
          <div className="row align-items-start about-page-row">
            <div className="col-lg-6">
              <div className="detail-box reveal">
                <span className="eyebrow">Firma SIMNICA</span>
                <h2>Über uns</h2>
                <p>
                  Willkommen bei Firma SIMNICA - Ihrem zuverlässigen Partner für effiziente Heizlösungen!
                  Bei mir finden Sie die passende Lösung für Ihr Heizsystem. Firma Simnica besteht aus hochqualifizierten
                  Fachleuten, die sich leidenschaftlich für ihre Arbeit engagieren. Ich lege großen Wert auf individuelle Beratung
                  und maßgeschneiderte Lösungen, die genau auf Ihre Bedürfnisse abgestimmt sind.
                  <br /><br />
                  Kontaktieren Sie mich gerne für ein unverbindliches Beratungsgespräch. Ich freue mich darauf, Ihnen mit Rat und Tat
                  zur Seite zu stehen!
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-page-photos">
                <div className="image-card">
                  <img
                    src="/images/logoMain.jpg"
                    className="logo-img"
                    alt="Company Logo"
                  />
                </div>
                <div className="image-card">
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
    </div>
  );
};

export default About;
