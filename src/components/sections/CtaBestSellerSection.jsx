import React from 'react';
import { Link } from 'react-router-dom';

// --- Asset Imports ---
// Please ensure these paths are correct for your project structure.
import ctaImg from '../../assets/img/home-2/cta-best/cta-img.png';
import subTitleIcon from '../../assets/img/sub-title.svg';

// --- Data for the list items ---
// Storing the list content in an array makes it easier to update.
const features = [
    "Sandperch flyingfish yellowfin cutthroat trout grouper whitebait horsefish bullhead shark California",
    "Sandperch flyingfish yellowfin cutthroat trout grouper whitebait horsefish bullhead shark California",
    "Sandperch flyingfish yellowfin cutthroat trout grouper whitebait horsefish bullhead shark California"
];

const CtaBestSellerSection = () => {
  return (
    <section className="cta-best-saller-section-2 section-padding">
      <div className="cta-best-img">
        <img src={ctaImg} alt="Best Seller Products" />
      </div>
      <div className="container">
        <div className="row g-4">
          <div className="col-xl-5 col-lg-7">
            <div className="cta-best-saller-content">
              <div className="section-title mb-0">
                <span className="wow fadeInUp">
                  <img src={subTitleIcon} alt="icon" />
                  Why Choose Us
                </span>
                {/* The text-anim class is preserved for your animation library to target. */}
                <h2 className="text-anim">
                  Best Products in the World
                </h2>
              </div>
              <p className="cta-text wow fadeInUp" data-wow-delay=".2s">
                Lorem ipsum dolor sit amet, porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora.
              </p>
              <ul className="wow fadeInUp" data-wow-delay=".4s">
                {features.map((feature, index) => (
                  <li key={index}>
                    <i className="far fa-check"></i>
                    <p>{feature}</p>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="theme-btn wow fadeInUp" data-wow-delay=".6s">
                Contact Today <i className="far fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBestSellerSection;
