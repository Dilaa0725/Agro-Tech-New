import React from 'react';
import { Link } from 'react-router-dom';

// --- Asset Imports ---
// Make sure these paths are correct for your project structure
import ctaLine2 from '../../assets/img/home-3/cta-line2.png';
import ctaBgImage from '../../assets/img/home-3/cta-discount/cta-bg-image.jpg';
import shape1 from '../../assets/img/home-3/cta-discount/shape-1.png';
import whiteCircle from '../../assets/img/home-3/cta-discount/white-circle.png';
import subTitleIcon from '../../assets/img/sub-title.svg';

// --- Main CTA Discount Section Component ---
const CtaDiscountSection = () => {
  // JSX style object for the background image
  const ctaWrapperStyle = {
    backgroundImage: `url(${ctaBgImage})`,
  };

  return (
    <>
      <section className="cta-discount-section-3 section-padding section-bg pt-0">
        <div className="cta-line">
          <img src={ctaLine2} alt="line" />
        </div>
        <div className="container">
          <div className="cta-wrapper-3 bg-cover" style={ctaWrapperStyle}>
            <div className="shape-1 float-bob-y">
              <img src={shape1} alt="img" />
            </div>
            <div className="cta-discount-area">
              <div className="circle-bg-icon wow fadeInUp animated" style={{ visibility: 'visible', animationName: 'cir36' }}>
                <img src={whiteCircle} alt="img" />
                <div className="icon">
                  <i className="flaticon-discount"></i>
                </div>
              </div>
              <div className="section-title wow fadeInUp" data-wow-delay=".3s" style={{ visibility: 'visible', animationDelay: '0.3s', animationName: 'fadeInUp' }}>
                <span className="text-white">
                  <img src={subTitleIcon} alt="img" />
                  Discount Offer
                </span>
                {/* The complex animated h2 is simplified for React */}
                <h2 className="text-white text-anim">
                  Don’t Miss Out – <br /> Enjoy Up to 50% Off!
                </h2>
              </div>
            </div>
            <Link to="/about" className="theme-btn wow fadeInUp" data-wow-delay=".5s" style={{ visibility: 'visible', animationDelay: '0.5s', animationName: 'fadeInUp' }}>
              Discover More <i className="far fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default CtaDiscountSection;
