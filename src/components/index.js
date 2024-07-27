import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import React from 'react';
import '../assets/styles/responsive.css';
import '../assets/styles/style.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const IndexPage = () => {
  return (
    <>
      {/* <header className="header_section">
        <div className="header_top">
          <div className="container-fluid">
            <div className="contact_nav">
              <a href="#">
                <i className="fa fa-phone" aria-hidden="true"></i>
                <span>Call : +01 123455678990</span>
              </a>
              <a href="#">
                <i className="fa fa-envelope" aria-hidden="true"></i>
                <span>Email : demo@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
        <div className="header_bottom">
          <div className="container-fluid">
            <nav className="navbar navbar-expand-lg custom_nav-container">
              <a className="navbar-brand" href="index.html">
                <span>Inance</span>
              </a>
              <button
                className="navbar-toggler"
                type="button"
                data-toggle="collapse"
                data-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span></span>
              </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav">
                  <li className="nav-item active">
                    <a className="nav-link" href="index.html">
                      Home <span className="sr-only">(current)</span>
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="about.html">About</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="service.html">Services</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="contact.html">Contact Us</a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </header> */}

      <section className="slider_section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="detail-box">
                
                <h1>
                  Repair and <br />
                  Maintenance <br />
                  Services
                </h1>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui harum voluptatem adipisci. Quos molestiae saepe dicta nobis pariatur, tempora iusto, ad possimus soluta hic praesentium mollitia consequatur beatae, aspernatur culpa.
                </p>
                <a href="#">Contact Us</a>
              </div>

              
            </div>
            <div className="col-md-6">
              <div className="img-box-section">
                <img src="../../images/slider-img.png" alt=""/>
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
              <h5 className="name">HEATING</h5>
            </div>
              
            <div className="box">
              <div className="img-box">
              <img src="../../images/air-conditioner.png" alt=""/>
              </div>
              <h5 className="name">AIR CONDITIONER</h5>
            </div>
            <div className="box">
              <div className="img-box">
               <img src='../../images/s3.png' alt=''/>
              </div>
              <h5 className="name">WATER</h5>
            </div>
          </div>
        </div>
      </section>

      <section className="about_section layout_padding-bottom">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-6">
              <div className="detail-box">
                <h2>About us</h2>
                <p>At Firma Simnica, we specialize in maintaining and repairing heating, air conditioning, and water systems. Our expert team ensures your comfort and safety year-round with reliable and efficient service. Trust us to keep your home or business running smoothly.</p>
                <a href="About.js">Read More</a>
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
                <a href="#">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </section>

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

      <section className="client_section">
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
      </section>

      {/* <section className="contact_section layout_padding-bottom">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-6 px-0">
              <div className="map_container">
                <div className="map-responsive">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.871780692726!2d-74.00601508459363!3d40.712775779331155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a3167c95b65%3A0x2e35a04f591e32f2!2sFinancial%20District%2C%20New%20York%2C%20NY%2010007!5e0!3m2!1sen!2sus!4v1629279222550!5m2!1sen!2sus"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allow
                    loading="lazy"
                    title="Google Maps"
                  ></iframe>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="contact_form-container">
                <div className="heading_container">
                  <h2>Contact Us</h2>
                </div>
                <form action="">
                  <div>
                    <input type="text" placeholder="Full Name" />
                  </div>
                  <div>
                    <input type="email" placeholder="Email" />
                  </div>
                  <div>
                    <input type="text" placeholder="Phone Number" />
                  </div>
                  <div>
                    <input type="text" className="message-box" placeholder="Message" />
                  </div>
                  <div className="d-flex">
                    <button type="submit">Send</button>
                  </div>
                </form>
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

      <script type="text/javascript" src="js/jquery-3.4.1.min.js"></script>
      <script type="text/javascript" src="js/bootstrap.js"></script>
      <script type="text/javascript" src="js/custom.js"></script>
    </>
  );
};

export default IndexPage;