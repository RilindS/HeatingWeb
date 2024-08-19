import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import React from 'react';
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import '../assets/styles/responsive.css';
import '../assets/styles/style.css';


const IndexPage = () => {
  return (
    <>
      

      <section className="slider_section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="detail-box">
                
                <h1>
                Ihr zuverlässiger <br />
                Partner für Heizung <br />
                und Sanitär! 
                </h1>
                <p>
                Ganz gleich, ob es sich um Neubauten, Renovierungen oder Wartungsarbeiten handelt - ich stehe Ihnen zur Verfügung! Ich offeriere Ihnen maßgeschneiderte Lösungen im Bereich Heizung und Sanitärtechnik.
                </p>
                <a href="/about">kontaktieren Sie uns!</a>
              </div>

              
            </div>
            <div className="col-md-6">
              <div className="img-box-section">
                 <img src="../../images/logoMain.jpg" alt=""/> 
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="feature_section">
        <div className="container">
          <div className="feature_container">
            <div className="box">
              <div className="img-box">
              <img src="../../images/heater.png" alt=""/>
              </div>
              <h5 className="name" href="/about">HEIZUNG</h5>
            </div>
              
            <div className="box">
              <div className="img-box">
              <img src="../../images/air-conditioner.png" alt=""/>
              </div>
              <h5 className="name">KLIMATECHNIK</h5>
            </div>
            <div className="box">
              <div className="img-box">
               <img src='../../images/s3.png' alt=''/>
              </div>
              <h5 className="name">Sanitär</h5>
            </div>
          </div>
        </div>
      </section>

      <section className="about_section layout_padding-bottom">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-6">
              <div className="detail-box">
                <h2>Über uns</h2>
                <p>Bei Firma Simnica sind wir auf die Wartung und Reparatur von Heizungen und Sanitäranlagen spezialisiert. Unser Meister sorgt das ganze Jahr über mit zuverlässigem und effizientem Service für Ihren Komfort und Ihre Sicherheit.</p>
                <a href="/about">Erfahren Sie mehr</a>
              </div>
            </div>
            <div className="col-lg-7 col-md-6">
              <div className="img-box">
                <img src="../../images/about-img.jpg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="professional_section layout_padding">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="img-box">
                <img src="../../images/professional-img.png" alt="" />
              </div>
            </div>
            <div className="col-md-6">
              <div className="detail-box">
                <h2>
                  We Provide Professional <br />
                  Home Services.
                </h2>
                <p>We specialize in professional home services for maintaining heaters, air conditioning, and water systems. Our skilled technicians ensure your systems run efficiently and reliably. We are committed to providing top-notch service and ensuring your home remains comfortable all year round. Trust us for all your maintenance needs.</p>
                <a href="/services">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/*  */}

      {/* <section className="client_section">
        <div className="container">
          <div className="heading_container heading_center">
            <h2>What Our Clients Say</h2>
          </div>
          <div className="carousel-wrap layout_padding2-top">
            <div className="owl-carousel">
              <div className="item">
                <div className="box">
                  <div className="client_id">
                    <div className="img-box">
                      <img src="images/client-1.jpg" alt="" />
                    </div>
                    <div className="client_detail">
                      <div className="client_info">
                        <h6>Jorch morik</h6>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                      </div>
                      <i className="fa fa-quote-left" aria-hidden="true"></i>
                    </div>
                  </div>
                  <div className="client_text">
                    <p>
                      My problem with air conditioning at my house got fixed thanks to the agile and professional team from Simnica. Great job!
                    </p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="box">
                  <div className="client_id">
                    <div className="img-box">
                      <img src="images/client-2.jpg" alt="" />
                    </div>
                    <div className="client_detail">
                      <div className="client_info">
                        <h6>Jorch morik</h6>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                      </div>
                      <i className="fa fa-quote-left" aria-hidden="true"></i>
                    </div>
                  </div>
                  <div className="client_text">
                    <p>
                      Excellent work from the team.
                    </p>
                  </div>
                </div>
              </div>
              <div className="item">
                <div className="box">
                  <div className="client_id">
                    <div className="img-box">
                      <img src="images/client-3.jpg" alt="" />
                    </div>
                    <div className="client_detail">
                      <div className="client_info">
                        <h6>Jorch morik</h6>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                        <i className="fa fa-star" aria-hidden="true"></i>
                      </div>
                      <i className="fa fa-quote-left" aria-hidden="true"></i>
                    </div>
                  </div>
                  <div className="client_text">
                    <p>
                      Very friendly and professional from the team.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

     

<section className="info_section">
        <div className="container">
          <h4>Get In Touch</h4>
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <div className="info_items">
                <div className="row">
                  <div className="col-md-4">
                    <a href="">
                      <div className="item">
                        <div className="img-box">
                          <i className="fa fa-map-marker" aria-hidden="true"></i>
                        </div>
                        <p>August-Lämmle-Straße 21, 72766 Reutlingen</p>
                      </div>
                    </a>
                  </div>
                  <div className="col-md-4">
                    <a href="">
                      <div className="item">
                        <div className="img-box">
                          <i className="fa fa-phone" aria-hidden="true"></i>
                        </div>
                        <p>+49 15754652558</p>
                      </div>
                    </a>
                  </div>
                  <div className="col-md-4">
                    <a href="">
                      <div className="item">
                        <div className="img-box">
                          <i className="fa fa-envelope" aria-hidden="true"></i>
                        </div>
                        <p>simnica-shk@web.de</p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
          {/* <div className="social-box">
            <h4>Follow Us</h4>
            <div className="box">
              <a href="">
                <i className="fa fa-facebook" aria-hidden="true"></i>
              </a>
              <a href="">
                <i className="fa fa-twitter" aria-hidden="true"></i>
              </a>
              <a href="">
                <i className="fa fa-youtube" aria-hidden="true"></i>
              </a>
              <a href="">
                <i className="fa fa-instagram" aria-hidden="true"></i>
              </a>
            </div>
          </div> */}
      </section>

      <script type="text/javascript" src="js/jquery-3.4.1.min.js"></script>
      <script type="text/javascript" src="js/bootstrap.js"></script>
      <script type="text/javascript" src="js/custom.js"></script>
    </>
  );
};

export default IndexPage;