import React from 'react';

const Header = ({ title }) => {
  return (
    <header className="header_section">
      <div className="header_top">
        <div className="container-fluid">
          <div className="contact_nav">
            <a href="tel:+1234567890">
              {/* <i className="fa fa-phone" aria-hidden="true"></i> */}
              <span>
                FIRMA SIMNICA
              </span>
            </a>
            <a href="mailto:simnica-shk@web.de">
              <i className="fa fa-envelope" aria-hidden="true"></i>
              <span>
                simnica-shk@web.de
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className="header_bottom">
        <div className="container-fluid">
          <nav className="navbar navbar-expand-lg custom_nav-container">
            <a className="navbar-brand" href="index.html">
              <span>
                {title}
              </span>
            </a>

            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span className=""> </span>
            </button>

            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link" href="/index">Home <span className="sr-only">(current)</span></a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/about">Über uns</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/services">Dienstleistungen</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/contact">Kontakt</a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;