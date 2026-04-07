import React from 'react';
import { Link } from 'react-router-dom'; // Assuming you use React Router for navigation

// --- Asset Imports ---
import shape1 from '../../assets/img/home-3/service/shape-1.png';
import subTitleIcon from '../../assets/img/sub-title.svg';
import serviceImg1 from '../../assets/img/home-3/service/service-01.jpg';
import serviceImg2 from '../../assets/img/home-3/service/service-02.jpg';
import serviceImg3 from '../../assets/img/home-3/service/service-03.jpg';
import serviceImg4 from '../../assets/img/home-3/service/service-04.jpg';


// --- Data for the Service Cards ---
const servicesData = [
  {
    imgSrc: serviceImg1,
    iconClass: 'flaticon-eco-friendly',
    title: 'Fresh Vegetable',
    description: 'Lorem ipsum dolor sit amet, porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
    link: '/service-details',
    delay: '.2s',
  },
  {
    imgSrc: serviceImg2,
    iconClass: 'flaticon-dairy-products',
    title: 'Dairy Products',
    description: 'Lorem ipsum dolor sit amet, porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
    link: '/service-details',
    delay: '.4s',
  },
  {
    imgSrc: serviceImg3,
    iconClass: 'flaticon-broccoli',
    title: 'Clean Vegetables',
    description: 'Lorem ipsum dolor sit amet, porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
    link: '/service-details',
    delay: '.6s',
  },
  {
    imgSrc: serviceImg4,
    iconClass: 'flaticon-agriculture',
    title: 'Agriculture Products',
    description: 'Lorem ipsum dolor sit amet, porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
    link: '/service-details',
    delay: '.8s',
  },
];

// A smaller, reusable component for each service card
const ServiceCard = ({ service }) => {
  return (
    <div className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 wow fadeInUp" data-wow-delay={service.delay}>
      <div className="service-box-items-3">
        <div className="service-thumb">
          <img src={service.imgSrc} alt={service.title} />
        </div>
        <div className="service-content">
          <div className="icon">
            <i className={service.iconClass}></i>
          </div>
          <h4><Link to={service.link}>{service.title}</Link></h4>
          <p>{service.description}</p>
          <Link to={service.link} className="link-btn">
            More Details <i className="far fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

const ServiceSection = () => {
  return (
    <section className="service-section-3 section-padding">
      <div className="shape-1 float-bob-x">
        <img src={shape1} alt="shape" />
      </div>
      <div className="container">
        <div className="section-title text-center">
          <span className="wow fadeInUp">
            <img src={subTitleIcon} alt="icon" />
            Services We Offer
          </span>
          <h2 className="wow fadeInUp" data-wow-delay=".3s">
            Services We Offer
          </h2>
          <p className="mt-2 wow fadeInUp" data-wow-delay=".5s">
            Lorem ipsum dolor sit amet, porro quisquam est, qui dolorem ipsum quia <br />
            dolor sit amet, consectetur, adipisci velit, sed quia non.
          </p>
        </div>
        <div className="row">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
      
      {/* --- Decorative Images Moved to the Bottom --- */}
      
    </section>
  );
};

export default ServiceSection;
