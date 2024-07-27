import 'bootstrap/dist/css/bootstrap.min.css';
import 'font-awesome/css/font-awesome.min.css';
import React, { useEffect } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick-theme.css';
import 'slick-carousel/slick/slick.css';
import '../assets/styles/responsive.css';
import '../assets/styles/style.css';

// JavaScript for Google Maps
const loadGoogleMaps = () => {
  const script = document.createElement('script');
  script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyB5ZulwXuB6Biz6WCNpwPvbVksLywMGOoI&callback=myMap`;
  script.async = true;
  script.defer = true;
  document.body.appendChild(script);
};

const About = () => {
  useEffect(() => {
    loadGoogleMaps();

    // Update footer year dynamically
    document.getElementById('displayDateYear').textContent = new Date().getFullYear();
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="hero_area">
      {/* header section starts */}
      <header className="header_section">
        {/* <div className="header_top">
          <div className="container-fluid">
            <div className="contact_nav">
              <a href="#">
                <i className="fa fa-phone" aria-hidden="true"></i>
                <span>Call : +01 111123455678990</span>
              </a>
              <a href="#">
                <i className="fa fa-envelope" aria-hidden="true"></i>
                <span>Email : eeqdemo@gmail.com</span>
              </a>
            </div>
          </div>
        </div> */}
        <div className="header_bottom">
          <div className="container-fluid">
            <nav className="navbar navbar-expand-lg custom_nav-container">
              <a className="navbar-brand" href="index.html">
                <span>Simnica</span>
              </a>
              <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span className=""> </span>
              </button>
              <div className="collapse navbar-collapse" id="navbarSupportedContent">
                <ul className="navbar-nav">
                  {/* <li className="nav-item">
                    <a className="nav-link" href="/index">Home <span className="sr-only">(current)</span></a>
                  </li>
                  <li className="nav-item active">
                    <a className="nav-link" href="about.html">About</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="service.html">Services</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="contact.html">Contact Us</a>
                  </li> */}
                </ul>
              </div>
            </nav>
          </div>
        </div>
      </header>
      {/* end header section */}

      {/* about section */}
      <section className="about_section layout_padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 col-md-6">
              <div className="detail-box">
                <h2>About us</h2>
                <p>There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised</p>
                <a href="#">Read More</a>
              </div>
            </div>
            <div className="col-lg-7 col-md-6">
              <div className="img-box">
                <Slider {...settings}>
                  <div><img src="images/about-img.png" alt="About 1" /></div>
                  {/* <div><img src="images/about-img2.jpg" alt="About 2" /></div> */}
                  {/* Add more slides as needed */}
                </Slider>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* end about section */}

      {/* info section */}
      <section className="info_section">
        <div className="container">
          <h4>Get In Touch</h4>
          <div className="row">
            <div className="col-lg-10 mx-auto">
              <div className="info_items">
                <div className="row">
                  <div className="col-md-4">
                    <a href="#">
                      <div className="item">
                        <div className="img-box">
                          <i className="fa fa-map-marker" aria-hidden="true"></i>
                        </div>
                        <p>Lorem Ipsum is simply dummy text</p>
                      </div>
                    </a>
                  </div>
                  <div className="col-md-4">
                    <a href="#">
                      <div className="item">
                        <div className="img-box">
                          <i className="fa fa-phone" aria-hidden="true"></i>
                        </div>
                        <p>+02 1234567890</p>
                      </div>
                    </a>
                  </div>
                  <div className="col-md-4">
                    <a href="#">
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
            <a href="#"><i className="fa fa-facebook" aria-hidden="true"></i></a>
            <a href="#"><i className="fa fa-twitter" aria-hidden="true"></i></a>
            <a href="#"><i className="fa fa-youtube" aria-hidden="true"></i></a>
            <a href="#"><i className="fa fa-instagram" aria-hidden="true"></i></a>
          </div>
        </div>
      </section>
      {/* end info section */}

      {/* footer section */}
      {/* <footer className="footer_section">
        <div className="container">
          <p>&copy; <span id="displayDateYear"></span> All RRRRRights Reserved By <a href="https://html.design/">Free Html Templates</a></p>
        </div>
      </footer> */}
      {/* footer section */}
    </div>
  );
};

export default About;
