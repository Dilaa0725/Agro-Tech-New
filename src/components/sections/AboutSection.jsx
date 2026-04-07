import React from 'react';
import { Link } from 'react-router-dom'; // Assuming you use React Router for navigation

// Import the circular progress bar library and its styles
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

// --- Asset Imports ---
// NOTE: Create these asset files in the specified paths for the code to work.
import shape1 from '../../assets/img/home-3/about/shape-1.png';
import shape2 from '../../assets/img/home-3/about/shape-2.png';
import aboutImg1 from '../../assets/img/home-3/about/about-01.png';
import aboutImg2 from '../../assets/img/home-3/about/about-02.png';
import subTitleIcon from '../../assets/img/sub-title.svg';

const AboutSection = () => {
  // Values for the progress bars
  const organicProductsPercentage = 90;
  const modernHealthyPercentage = 88;

  return (
    <section className="about-section-3 section-padding fix section-bg-2 pb-0">
      <div className="shape-1 float-bob-x">
        <img src={shape1} alt="shape" />
      </div>
      <div className="shape-2 float-bob-x">
        <img src={shape2} alt="shape" />
      </div>
      <div className="container">
        <div className="about-wrapper-3">
          <div className="row g-4">
            {/* --- Image Section --- */}
            <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
              <div className="about-image-items">
                <div className="image-1">
                  <img src={aboutImg2} alt="about-img" />
                </div>
                <div className="image-2">
                  <img src={aboutImg1} alt="about-img" />
                </div>
              </div>
            </div>

            {/* --- Content Section --- */}
            <div className="col-lg-6">
              <div className="about-content">
                <div className="section-title mb-0">
                  <span className="wow fadeInUp">
                    <img src={subTitleIcon} alt="icon" />
                    About Our Company
                  </span>
                  <h2 className="wow fadeInUp" data-wow-delay=".3s">
                    Agron is the Largest Global Organic Farm.
                  </h2>
                </div>
                <p className="about-text wow fadeInUp" data-wow-delay=".5s">
                  Lorem ipsum dolor sit amet, porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt.
                </p>
                
                {/* --- Features List --- */}
                <div className="list-items wow fadeInUp" data-wow-delay=".7s">
                  <ul>
                    <li><i className="far fa-check"></i>Real-Time Tracking</li>
                    <li><i className="far fa-check"></i>Customizable Fruits Solut</li>
                  </ul>
                  <ul>
                    <li><i className="far fa-check"></i>On-Time Delivery</li>
                    <li><i className="far fa-check"></i>24/7 Custom Support</li>
                  </ul>
                </div>

                {/* --- Progress Bars --- */}
                <div className="circle-progress-bar-wrapper">
                  <div className="single-circle-bar wow fadeInUp" data-wow-delay=".3s">
                    <div style={{ width: 100, height: 100 }}>
                      <CircularProgressbar
                        value={organicProductsPercentage}
                        text={`${organicProductsPercentage}%`}
                        styles={buildStyles({
                          textColor: '#0A2803',
                          pathColor: '#5B8C51',
                          trailColor: '#E5E5E5',
                        })}
                      />
                    </div>
                    <div className="content">
                      <h6>90% Organic Products</h6>
                    </div>
                  </div>
                  <div className="single-circle-bar wow fadeInUp" data-wow-delay=".5s">
                    <div style={{ width: 100, height: 100 }}>
                      <CircularProgressbar
                        value={modernHealthyPercentage}
                        text={`${modernHealthyPercentage}%`}
                        styles={buildStyles({
                          textColor: '#0A2803',
                          pathColor: '#5B8C51',
                          trailColor: '#E5E5E5',
                        })}
                      />
                    </div>
                    <div className="content">
                      <h6>Modern and Healthy</h6>
                    </div>
                  </div>
                </div>

                {/* --- Bottom Area --- */}
                <div className="about-bottom-area wow fadeInUp" data-wow-delay=".7s">
                  <Link to="/about" className="theme-btn">
                    More About Us <i className="far fa-arrow-right"></i>
                  </Link>
                  <div className="phone-box-items">
                    <div className="icon">
                      <i className="fas fa-phone-alt"></i>
                    </div>
                    <div className="content">
                      <p>Phone:</p>
                      <a href="tel:704555-0127">(704) 555-0127</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
