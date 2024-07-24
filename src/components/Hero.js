import React from 'react';

const Hero = ({ title, subtitle, image }) => {
  return (
    <div className="hero_area">
      <div className="hero_section">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="detail-box">
                <h1>
                  {title}
                </h1>
                <p>
                  {subtitle}
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="img-box">
                <img src={image} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;