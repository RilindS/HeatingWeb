import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import React from 'react';
import '../assets/styles/responsive.css';
import '../assets/styles/style.css';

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
              <div className="img-box">
                <img src="images/slider-img.png" alt="" />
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
                <svg height="512" viewBox="0 0 511.995 511.995" width="512" xmlns="http://www.w3.org/2000/svg"></svg>
              </div>
              <h5 className="name">Repair</h5>
            </div>
            <div className="box active">
              <div className="img-box">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512">
                  <path d="M" />
                </svg>
              </div>
              <h5 className="name">Improve</h5>
            </div>
            <div className="box">
              <div className="img-box">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="512" height="512">
                  <path d="M62" />
                  <path d="M" />
                  <path d="" />
                </svg>
              </div>
              <h5 className="name">Maintain</h5>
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
                <p>dasdas</p>
                <a href="#">Read More</a>
              </div>
            </div>
            <div className="col-lg-7 col-md-6">
              <div className="img-box">
                <img src="images/about-img.jpg" alt="" />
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
                <img src="images/professional-img.png" alt="" />
              </div>
            </div>
            <div className="col-md-6">
              <div className="detail-box">
                <h2>
                  We Provide Professional <br />
                  Home Services.
                </h2>
                <p>dasdada</p>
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
                  <img src="images/s1.png" alt="" />
                </div>
                <div className="detail-box">
                  <h5>Maintenance</h5>
                  <p>when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal</p>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 mx-auto">
              <div className="box">
                <div className="img-box">
                  <img src="images/s2.png" alt="" />
                </div>
                <div className="detail-box">
                  <h5>Electrical</h5>
                  <p>when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal</p>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 mx-auto">
              <div className="box">
                <div className="img-box">
                  <img src="images/s3.png" alt="" />
                </div>
                <div className="detail-box">
                  <h5>Plumbing</h5>
                  <p>when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal</p>
                </div>
              </div>
            </div>
          </div>
          <div className="btn-box">
            <a href="#">View More</a>
          </div>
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
                      chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of
                      over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem
                      Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition,
                      injected humour, or non-characteristic words etc.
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
                      chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of
                      over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem
                      Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition,
                      injected humour, or non-characteristic words etc.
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
                      chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of
                      over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem
                      Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition,
                      injected humour, or non-characteristic words etc.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact_section layout_padding-bottom">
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
      </section>

      <footer className="footer_section">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-lg-3 footer-col">
              <div className="footer_contact">
                <h4>Reach at..</h4>
                <div className="contact_link_box">
                  <a href="#">
                    <i className="fa fa-map-marker" aria-hidden="true"></i>
                    <span>Location</span>
                  </a>
                  <a href="#">
                    <i className="fa fa-phone" aria-hidden="true"></i>
                    <span>Call +01 1234567890</span>
                  </a>
                  <a href="#">
                    <i className="fa fa-envelope" aria-hidden="true"></i>
                    <span>demo@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 footer-col">
              <div className="footer_detail">
                <h4>About</h4>
                <p>
                  Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures.
                </p>
                <div className="footer_social">
                  <a href="#">
                    <i className="fa fa-facebook" aria-hidden="true"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-twitter" aria-hidden="true"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-linkedin" aria-hidden="true"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-instagram" aria-hidden="true"></i>
                  </a>
                  <a href="#">
                    <i className="fa fa-pinterest" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 footer-col">
              <div className="map_container">
                <div className="map-responsive">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.871780692726!2d-74.00601508459363!3d40.712775779331155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a3167c95b65%3A0x2e35a04f591e32f2!2sFinancial%20District%2C%20New%20York%2C%20NY%2010007!5e0!3m2!1sen!2sus!4v1629279222550!5m2!1sen!2sus"
                    width="400"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Google Maps"
                  ></iframe>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-lg-3 footer-col">
              <div className="footer_form">
                <h4>Sign Up for Newsletter</h4>
                <form action="#">
                  <input type="email" placeholder="Enter your email" />
                  <button type="submit">Subscribe</button>
                </form>
              </div>
            </div>
          </div>
          <div className="footer-info">
            <p>
              &copy; <span id="displayYear"></span> All Rights Reserved By
              <a href="#">Free Html Templates</a>
            </p>
            <p>
              &copy; <span id="displayYear"></span> Distributed By
              <a href="#">Themewagon</a>
            </p>
          </div>
        </div>
      </footer>

      <script type="text/javascript" src="js/jquery-3.4.1.min.js"></script>
      <script type="text/javascript" src="js/bootstrap.js"></script>
      <script type="text/javascript" src="js/custom.js"></script>
    </>
  );
};

export default IndexPage;