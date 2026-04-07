import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';

// Images
import HeroImg from '../assets/img/Lush organic farmland.png';
import SoilSensors from '../assets/img/Soil sensors.png';
import GreenCrops from '../assets/img/Green crops.png';
import BlogCard1 from '../assets/img/BlogCard1.png';
import BlogCard2 from '../assets/img/BlogCard2.png';
import BlogCard3 from '../assets/img/BlogCard3.png';
import contactShape2 from '../assets/img/home-3/contact/shape-2.png';
import contactShape3 from '../assets/img/home-3/contact/shape-3.png';
import serviceShape1 from '../assets/img/home-3/service/shape-1.png';

const BlogDetailsPage = () => {

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <HeaderTwo />
      
      {/* Blog Details Title Area */}
      <section className="blog-details-header">
        <div className="blog-details-shape shape-corn float-bob-y">
          <img src={contactShape2} alt="Decorative corn outline" />
        </div>
        <div className="blog-details-shape shape-wheat float-bob-x">
          <img src={contactShape3} alt="Decorative wheat outline" />
        </div>
        <div className="blog-details-container">
          <div className="blog-details-meta">
            <span className="badge">LATEST INSIGHTS</span>
            <span className="date">October 14, 2024</span>
          </div>
          <h1 className="blog-details-title">
            Harvesting the Future: How AI is Transforming Organic Soil Health
          </h1>
          <p className="blog-details-subtitle">
            Beyond the plow and the compost pile, a digital revolution is taking root in the very ground beneath our feet.
          </p>
          <div className="blog-details-hero-img">
            <img src={HeroImg} alt="Lush organic farmland" />
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="blog-details-content-section">
        <div className="blog-details-container">
          <div className="row">
            {/* Sidebar / Left Column */}
            <div className="col-lg-3 col-md-12">
              <div className="blog-sidebar">
                <div className="stat-box">
                  <span className="stat-label" style={{color: '#63ab52'}}>IMPACT SCORE</span>
                  <h2 style={{fontSize: '2.5rem', fontWeight: '800', marginBottom: '15px'}}>+42%</h2>
                  <p style={{fontSize: '13px', lineHeight: '1.6'}}>Average increase in soil microbial diversity using AI-monitored regenerative cycles.</p>
                </div>
                
                <div className="toc-box-plain">
                  <h4 className="toc-title" style={{fontSize: '1rem', marginBottom: '25px', display: 'flex', alignItems: 'center', gap: '8px'}}>
                    Article Navigator
                  </h4>
                  <ul className="toc-list" style={{listStyle: 'none', padding: 0, margin: 0}}>
                    <li style={{marginBottom: '15px'}}><a href="#data-driven" style={{color: '#666', fontSize: '12px', textDecoration: 'none'}}>The Data-Driven Frontier</a></li>
                    <li style={{marginBottom: '15px'}}><a href="#microbiome" style={{color: '#666', fontSize: '12px', textDecoration: 'none'}}>Microbiome Monitoring</a></li>
                    <li><a href="#scaling" style={{color: '#666', fontSize: '12px', textDecoration: 'none'}}>Scaling Sustainability</a></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Main Article Body / Right Column */}
            <div className="col-lg-9 col-md-12">
              <div className="blog-body">
                <div className="gist-box" id="gist">
                  <h5><i className="far fa-lightbulb"></i> The Gist</h5>
                  <p>The marriage of ancient organic wisdom and cutting-edge artificial intelligence is creating a "precision agriculture" model that doesn't just sustain the land, but actively regenerates it through real-time data analysis.</p>
                </div>

                <div className="content-breakout">
                  <p className="large-p" style={{fontSize: '16px', color: '#444', lineHeight: '1.8', marginBottom: '25px'}}>
                    <span className="drop-cap">T</span>
                    he traditional image of organic farming often evokes a sense of manual labor—tilling by hand, smelling the damp earth, and relying on generational intuition. While these elements remain at the heart of our practice, a new layer is being added: the invisible pulse of digital data. AI is no longer a tool reserved for industrial monocultures; it is becoming the greatest ally of the organic steward.
                  </p>
                </div>

                <h2 id="data-driven">The New Frontier of Data-Driven Compost</h2>
                <p style={{fontSize: '16px', color: '#444', lineHeight: '1.8', marginBottom: '25px'}}>
                  Composting is an art, but AI is turning it into a precise science. By utilizing networked sensors within the compost heap, we can now track decomposition at a molecular level. These sensors measure temperature, moisture, and CO2 emissions, feeding the data into machine learning models that predict exactly when a pile needs turning for optimal microbial growth.
                </p>

                <div className="inline-image-row">
                  <div className="inline-img-main">
                    <img src={SoilSensors} alt="Soil Sensor" />
                  </div>
                  <div className="inline-stat-card">
                    <div className="stat-icon"><i className="fas fa-chart-line"></i></div>
                    <h4 style={{fontSize: '1.2rem', fontWeight: '800', color: '#1a2b13', margin: '15px 0'}}>Predictive Analysis</h4>
                    <p>Algorithms now identify the "Peak Maturity" of organic fertilizers with 98% accuracy, ensuring maximum nutrient bioavailability for the crop.</p>
                  </div>
                </div>

                <h2 id="microbiome">Real-Time Microbiome Monitoring</h2>
                <p>
                  The soil is a living organism. Underneath a single square meter of organic arable land exists a bustling, complex network of fungal strands and bacterial colonies. Historically, monitoring the health of this network meant sending samples to a lab and waiting weeks for results.
                </p>
                <p>
                  Today, sensor imaging combined with AI vision systems allows farmers to "see" microbial networks in real-time. If a specific patch of land runs low on vital fungi, the AI flags it instantly, allowing for micro-dosing of organic amendments precisely where needed.
                </p>

                <blockquote className="custom-quote">
                  "We aren't just feeding the plant; we are curating an underground ecosystem with the precision of a master watchmaker."
                </blockquote>

                <h2 id="scaling">Scaling Sustainability</h2>
                <p>
                  The most significant hurdle for organic farming has historically been scalability. Handling massive tracts of land without chemical shortcuts requires immense manual labor and oversight. AI bridges this gap. By automating the data collection and analysis, large organic operations can maintain the intimate, holistic care of a small family farm at scale.
                </p>

                <div className="full-width-inline-img">
                  <img src={GreenCrops} alt="Green Crops" />
                  <div className="img-caption">Sensor arrays hidden within crop rows monitor chlorophyll levels and water transpiration entirely autonomously.</div>
                </div>

                <hr className="author-divider" />

                <div className="author-box">
                  <div className="author-avatar">
                     <i className="fas fa-user-circle"></i>
                  </div>
                  <div className="author-info">
                    <h4>Dr. Samarakoon</h4>
                    <span className="author-title">Director of Agronomic Innovation</span>
                    <p>Alastair has spent two decades at the intersection of soil microbiology and computer science. He leads our "Digital Earth" initiative, helping organic growers integrate modern technology without losing their agrarian soul.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Journals Section */}
      <section className="related-journals-section">
        <div className="blog-details-shape shape-cloud float-bob-x">
          <img src={serviceShape1} alt="Decorative cloud outline" />
        </div>
        <div className="blog-details-container">
          <h3 className="related-title">Related Journals</h3>
          <div className="row">
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="related-card border-radius-custom">
                <div className="related-img">
                  <img src={BlogCard1} alt="Tractor" />
                </div>
                <div className="related-content">
                  <span className="cat">SUPPLY CHAIN</span>
                  <h4>The Zero-Waste Supply Chain: From Field to Fork</h4>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="related-card border-radius-custom">
                <div className="related-img">
                  <img src={BlogCard2} alt="Wheat Field" />
                </div>
                <div className="related-content">
                  <span className="cat">CLIMATE MATTERS</span>
                  <h4>Why Regenerative Beekeeping is at the Heart of Agron</h4>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
              <div className="related-card border-radius-custom">
                <div className="related-img">
                  <img src={BlogCard3} alt="Green Hills" />
                </div>
                <div className="related-content">
                  <span className="cat">IRRIGATION</span>
                  <h4>Precision Irrigation: Using 30% Less Water for Better Yields</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default BlogDetailsPage;
