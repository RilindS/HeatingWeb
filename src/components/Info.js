import React from 'react';

const Info = ({ title, items }) => {
  return (
    <section className="info_section ">
      <div className="container">
        <h4>
          {title}
        </h4>
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <div className="info_items">
              <div className="row">
                {items.map((item, index) => (
                  <div key={index} className="col-md-4">
                    <a href="">
                      <div className="item ">
                        <div className="img-box ">
                          <i className={item.icon} aria-hidden="true"></i>
                        </div>
                        <p>
                          {item.text}
                        </p>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="social-box">
        <h4>
          Follow Us
        </h4>
        <div className="box">
          <a href="">
            <i className={items[0].icon} aria-hidden="true"></i>
          </a>
          <a href="">
            <i className={items[1].icon} aria-hidden="true"></i>
          </a>
          <a href="">
            <i className={items[2].icon} aria-hidden="true"></i>
          </a>
          <a href="">
            <i className={items[3].icon} aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Info;