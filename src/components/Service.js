import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import 'font-awesome/css/font-awesome.min.css'; // Import Font Awesome CSS
import React from 'react';
import '../assets/styles/Services.css';

const Services = () => {
  return (
    <div>
      <div className="hero_area">
       
          
      </div>

      <section className="service_section layout_padding">
        <div className="container">
          <div className="heading_container heading_center">
            <h2>Our Services</h2>
          </div>
          <div className="row">
            <div className="col-sm-6 col-md-4 mx-auto">
              <div className="box">
                <div className="img-box">
                  <img src="images/heater.png" alt="" />
                </div>
                <div className="detail-box">
                  <h5>Heating</h5>
                  <p>Our heating maintenance service ensures optimal performance and longevity for your heating system. We conduct thorough inspections and tune-ups to prevent breakdowns, enhance efficiency, and lower energy costs.</p>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 mx-auto">
              <div className="box">
                <div className="img-box">
                  <img src="images/air-conditioner.png" alt="" />
                </div>
                <div className="detail-box">
                  <h5>Air Conditioner</h5>
                  <p>We perform maintenance to keep your system running efficiently and reliably detailed inspections and tune-ups to prevent malfunctions, improve performance, and reduce energy costs. Rely on us to maintain a cool and comfortable environment in your home.</p>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 mx-auto">
              <div className="box">
                <div className="img-box">
                  <img src="images/s3.png" alt="" />
                </div>
                <div className="detail-box">
                  <h5>Water</h5>
                  <p>Our water systems service offers thorough maintenance to ensure your plumbing and water systems operate smoothly and efficiently. We conduct detailed inspections and preventative measures to avoid issues, enhance performance, and minimize repair costs.</p>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="btn-box">
            <a href="#">View More</a>
          </div> */}
        </div>
      </section>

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
                        <p>Lorem Ipsum is simply dummy text</p>
                      </div>
                    </a>
                  </div>
                  <div className="col-md-4">
                    <a href="">
                      <div className="item">
                        <div className="img-box">
                          <i className="fa fa-phone" aria-hidden="true"></i>
                        </div>
                        <p>+02 1234567890</p>
                      </div>
                    </a>
                  </div>
                  <div className="col-md-4">
                    <a href="">
                      <div className="item">
                        <div className="img-box">
                          <i className="fa fa-envelope" aria-hidden="true"></i>
                        </div>
                        <p>demo@gmail.com</p>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="social-box">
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
        </div>
      </section>
    </div>
  );
}

export default Services;
