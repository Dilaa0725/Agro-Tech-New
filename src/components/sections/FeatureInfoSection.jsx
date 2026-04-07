import React from 'react';

// --- Asset Imports ---
// Make sure this path is correct for your project structure
import yellowBgShape from '../../assets/img/home-3/feature/yellow-bg-shape.png';

// --- Data for the Feature Items ---
// Storing the data in an array makes the code cleaner and easier to update
const featuresData = [
  {
    id: 1,
    iconClass: 'flaticon-discount',
    title: 'Member Discount',
    description: 'Back guarantee under 7 days',
    delay: '.2s',
  },
  {
    id: 2,
    iconClass: 'flaticon-box',
    title: 'Free Shipping',
    description: 'Free shipping on all order',
    delay: '.4s',
  },
  {
    id: 3,
    iconClass: 'flaticon-return-of-investment',
    title: 'Money Return',
    description: 'Support online 24 hours a day',
    delay: '.6s',
  },
  {
    id: 4,
    iconClass: 'flaticon-online-support',
    title: 'Online Support',
    description: 'Back guarantee under 7 days',
    delay: '.8s',
  },
];

// --- Feature Item Sub-Component ---
// This component represents a single feature box
const FeatureItem = ({ feature }) => {
  const wowStyle = {
    visibility: 'visible',
    animationDelay: feature.delay,
    animationName: 'fadeInUp',
  };

  return (
    <div className="col-xl-3 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={feature.delay} style={wowStyle}>
      <div className="feature-info-area">
        <div className="circle-bg-icon">
          <img src={yellowBgShape} alt="img" />
          <div className="icon">
            <i className={feature.iconClass}></i>
          </div>
        </div>
        <div className="feature-content">
          <h5>{feature.title}</h5>
          <p>{feature.description}</p>
        </div>
      </div>
    </div>
  );
};

// --- Main Feature Information Section Component ---
const FeatureInfoSection = () => {
  return (
    <section className="feature-info-section-3 section-padding fix pt-0">
      <div className="container">
        <div className="row g-4">
          {featuresData.map((feature) => (
            <FeatureItem key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureInfoSection;
