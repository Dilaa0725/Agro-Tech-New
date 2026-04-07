import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// --- Asset Imports ---
// Make sure to adjust the paths to where your assets are located.
import footerBg from '../../assets/img/home-1/footer-bg.jpg';
import whiteLogo from '../../assets/img/logo/white-logo.svg';
import footerPost1 from '../../assets/img/home-1/footer-post-1.jpg';
import footerPost2 from '../../assets/img/home-1/footer-post-2.jpg';
import footerBottomImg from '../../assets/img/home-1/footer-bottom.png';

// --- Data for Footer Links ---
const usefulLinks = [
  { to: '/about', text: 'About Company' },
  { to: '/team', text: 'Meet Member' },
  { to: '/contact', text: 'Contact Us' },
  { to: '/contact', text: '24/7 Support' },
  { to: '/faq', text: 'Our FAQs' },
  { to: '/pricing', text: 'Pricing Plan' },
];

const ourServices = [
  { to: '/service-details', text: 'Agriculture Foods' },
  { to: '/service-details', text: 'Organic Vegetables' },
  { to: '/service-details', text: 'Pond & Sea Fish' },
  { to: '/service-details', text: 'Cow Milk & Meat' },
  { to: '/service-details', text: 'Modern Equipment' },
  { to: '/service-details', text: 'Eggs & Meat' },
];

const recentNews = [
  {
    img: footerPost1,
    date: '12 January, 2025',
    title: 'Holistic Healing: Exploring Health Coaching Techniques',
    to: '/news-details',
  },
  {
    img: footerPost2,
    date: '09 May, 2025',
    title: 'How Can You Growing Your Agriculture Products',
    to: '/news-details',
  },
];

// --- Main Footer Component ---
const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribed with:', email);
    // You can add your API call logic here
    alert('Thank you for subscribing!');
    setEmail(''); // Reset input after submission
  };

  return (
    <footer
      className="footer-section-3 bg-cover pb-0"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      <div className="container">
        <div className="footer-widget-top-3">
          <Link to="/" className="footer-logo-img wow fadeInUp">
            <img src={whiteLogo} alt="img" />
          </Link>
          <div className="line"></div>
          <div className="icon-area wow fadeInUp" data-wow-delay=".2s">
            <div className="icon">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="content">
              <h5>Email us:</h5>
              <p><a href="mailto:agron@gmail.com">agron@gmail.com</a></p>
            </div>
          </div>
          <div className="line"></div>
          <div className="icon-area wow fadeInUp" data-wow-delay=".4s">
            <div className="icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div className="content">
              <h5>Location:</h5>
              <p>San Francisco 88/90 NY</p>
            </div>
          </div>
          <div className="line"></div>
          <div className="icon-area wow fadeInUp" data-wow-delay=".6s">
            <div className="icon">
              <i className="fas fa-phone-alt"></i>
            </div>
            <div className="content">
              <h5>Phone:</h5>
              <p><a href="tel:+69009494094">+69 009 494 094</a></p>
            </div>
          </div>
        </div>
        <div className="footer-widget-wrapper-3">
          <div className="row">
            <div className="col-xl-4 col-lg-6 col-md-8 wow fadeInUp" data-wow-delay=".2s">
              <div className="footer-widget-items">
                <div className="widget-head">
                  <h5>About Us</h5>
                </div>
                <div className="footer-content">
                  <p>Lorem ipsum dolor sit amet, porro quisquam est, qui dolorem ipsum quia sed dolor sit amet, consectetur</p>
                  <h3>Follow Us:</h3>
                  <div className="social-icon">
                    <a href="#"><i className="fab fa-facebook-f"></i></a>
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fab fa-dribbble"></i></a>
                    <a href="#"><i className="fab fa-instagram"></i></a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-2 col-lg-3 col-md-4 col-sm-6 col-6 wow fadeInUp" data-wow-delay=".4s">
              <div className="footer-widget-items">
                <div className="widget-head">
                  <h5>Useful Link</h5>
                </div>
                <ul className="list-area">
                  {usefulLinks.map((link, index) => (
                    <li key={index}>
                      <Link to={link.to}>
                        <i className="far fa-chevron-double-right"></i> {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-2 col-lg-3 col-md-6 col-sm-6 col-6 wow fadeInUp" data-wow-delay=".6s">
              <div className="footer-widget-items">
                <div className="widget-head">
                  <h5>Our Services</h5>
                </div>
                <ul className="list-area">
                  {ourServices.map((service, index) => (
                    <li key={index}>
                      <Link to={service.to}>
                        <i className="far fa-chevron-double-right"></i> {service.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-xl-4 col-lg-4 col-md-6 ps-xl-5 wow fadeInUp" data-wow-delay=".8s">
              <div className="footer-widget-items">
                <div className="widget-head">
                  <h5>Our News</h5>
                </div>
                <ul className="recent-post">
                  {recentNews.map((news, index) => (
                    <li key={index}>
                      <div className="thumb">
                        <img src={news.img} alt="img" />
                      </div>
                      <div className="content">
                        <p>{news.date}</p>
                        <h4><Link to={news.to}>{news.title}</Link></h4>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-subscrive wow fadeInUp" data-wow-delay=".4s">
        <div className="container">
          <div className="footer-subscrive-bottom">
            <h3>Subscribe Our Newsletter To <br /> Get More Updates</h3>
            <form onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button className="theme-btn" type="submit">
                Subscribe
                <i className="far fa-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="footer-bottom-3">
        <div className="container">
          <div className="footer-bottom-wrapper">
            <p className="text-1 wow fadeInUp">© 2025 Agron. All Rights Reserved</p>
            <div className="bottom-img wow fadeInUp" data-wow-delay=".2s">
              <img src={footerBottomImg} alt="img" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
