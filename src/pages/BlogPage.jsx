import React, { useState } from 'react';
import { Link } from 'react-router-dom';

// --- Layout Component Imports ---

import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';

// --- Sub-component Imports ---
import BlogCard from '../components/sections/BlogCard';

// --- Asset Imports ---
import BlogHero from '../assets/img/BlogHero.png';
import BlogSecond from '../assets/img/BlogSecond.png';
import BlogCard1 from '../assets/img/BlogCard1.png';
import BlogCard2 from '../assets/img/BlogCard2.png';
import BlogCard3 from '../assets/img/BlogCard3.png';
import BlogCard4 from '../assets/img/BlogCard4.png';
import BlogCard5 from '../assets/img/BlogCard5.png';
import BlogCard6 from '../assets/img/BlogCard6.png';
import contactShape2 from '../assets/img/home-3/contact/shape-2.png';
import contactShape3 from '../assets/img/home-3/contact/shape-3.png';
import serviceShape1 from '../assets/img/home-3/service/shape-1.png';

// --- Data for the page ---

const expertiseData = [
    { icon: 'fas fa-leaf', title: 'Organic Farming', description: 'Pioneering sustainable practices that work in harmony with nature.' },
    { icon: 'fas fa-cogs', title: 'Modern Tech', description: 'Harnessing the power of innovation for smarter, more efficient farming.' },
    { icon: 'fas fa-check-circle', title: 'Quality Assurance', description: 'Ensuring every product meets the highest standards of excellence.' },
];

// LatestUpdateCard component (must be outside BlogPage)
function LatestUpdateCard({ image, category, title, desc, link = "/blog-details" }) {
  return (
    <Link to={link || "/blog-details"} className="latest-update-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit', cursor: 'pointer' }}>
      <div className="latest-update-img-wrap">
        <img src={image} alt={title} />
      </div>
      <div className="latest-update-meta">{category}</div>
      <div className="latest-update-title">{title}</div>
      <div className="latest-update-desc">{desc}</div>
    </Link>
  );
}

const BlogPage = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribed with:', email);
    alert('Thank you for subscribing!');
    setEmail('');
  };

  return (
    <>
      <HeaderTwo />

      {/* --- Hero Section --- */}
      <section className="hero-section-blog" style={{ backgroundImage: `url(${BlogHero})` }}>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">VOLUME 24. ISSUE 01</div>
            <h1 className="wow fadeInUp">Harvesting the <span>Future.</span></h1>
            <p className="wow fadeInUp" data-wow-delay=".2s">
              Redefining the relationship between technology and the soil. Join us in cultivating an organic tomorrow through precision agronomy.
            </p>
            <Link to="/news" className="theme-btn wow fadeInUp" data-wow-delay=".4s">
              Read Latest Issue <i className="far fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* --- Featured Article Section --- */}
      <section className="featured-article-section-custom">
        <div className="blog-page-shape shape-corn float-bob-y">
          <img src={contactShape2} alt="Decorative corn outline" />
        </div>
        <div className="blog-page-shape shape-wheat float-bob-x">
          <img src={contactShape3} alt="Decorative wheat outline" />
        </div>
        <div className="featured-article-card">
          <div className="featured-article-flex">
            <div className="featured-article-image-col">
              <div className="featured-article-image-custom">
                <img src={BlogSecond} alt="Picking a strawberry" />
              </div>
            </div>
            <div className="featured-article-content-col">
              <div className="featured-article-badge">POLICY & INNOVATION</div>
              <h2 className="featured-article-title">The Tipping Point for Global Organic Policy</h2>
              <p className="featured-article-desc">
                As international trade frameworks shift, organic farming is no longer a niche preference but a regulatory imperative. We dive deep into the new 2024 directives that are reshaping how food moves across borders and what it means for your local yield.
              </p>
              <div className="featured-article-quote">
                "The soil is the great connector of lives, the source and destination of all."
              </div>
              <Link to="/news-details" className="featured-article-link">
                Explore Full Report <i className="far fa-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* --- Latest Updates Section --- */}
      <section className="latest-updates-section-custom">
        <div className="blog-page-shape shape-cloud float-bob-x">
          <img src={serviceShape1} alt="Decorative cloud outline" />
        </div>
        <div className="latest-updates-container">
          <div className="latest-updates-header">
            <div>
              <h2 className="latest-updates-title">Latest Updates</h2>
              <div className="latest-updates-sub">Real-time intelligence from the field.</div>
            </div>
            <Link to="/news" className="latest-updates-all-btn">View All Articles</Link>
          </div>
          <div className="latest-updates-grid">
            {/* Example categories for demo, you can add to your data */}
            <LatestUpdateCard
              image={BlogCard1}
              category="SUSTAINABILITY"
              title="Soil Health in 2024: Beyond Basic NPK"
              desc="Exploring the microbiome of our fields and the regenerative techniques leading the charge this year."
              link="/news-details"
            />
            <LatestUpdateCard
              image={BlogCard2}
              category="TECHNOLOGY"
              title="Precision Farming Tech: The AI Harvest"
              desc="How computer vision and localized data sensors are reducing waste by 40% in organic setups."
              link="/news-details"
            />
            <LatestUpdateCard
              image={BlogCard3}
              category="COMMUNITY"
              title="Community Stewardship: Local Networks"
              desc="Building resilient food circles through shared knowledge and regional seed sovereignty."
              link="/news-details"
            />
            <LatestUpdateCard
              image={BlogCard4}
              category="ECOLOGY"
              title="Biodiversity in Modern Orchards"
              desc="How mixed planting is revitalizing soil health and local ecosystems."
              link="/news-details"
            />
            <LatestUpdateCard
              image={BlogCard5}
              category="HARVEST"
              title="Precision Harvesting Techniques"
              desc="The role of AI-driven automation in reducing post-harvest waste."
              link="/news-details"
            />
            <LatestUpdateCard
              image={BlogCard6}
              category="RENEWABLES"
              title="Solar Integration in Field Rows"
              desc="Exploring the benefits of agrivoltaics for sustainable power generation."
              link="/news-details"
            />
          </div>
        </div>
      </section>


      {/* --- Agron Expertise Section --- */}
      <section className="expertise-section-custom">
        <div className="expertise-container">
          <div className="expertise-title-wrap">
            <h2 className="expertise-title">Agron Expertise</h2>
            <div className="expertise-underline"></div>
          </div>
          <div className="expertise-cards">
            {expertiseData.map((item) => (
              <div key={item.title} className="expertise-card">
                <div className="expertise-icon-wrap">
                  <i className={item.icon}></i>
                </div>
                <div className="expertise-card-title">{item.title}</div>
                <div className="expertise-card-desc">{item.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Newsletter CTA Section --- */}
      <section className="newsletter-cta-section-custom">
        <div className="newsletter-cta-bg">
          <div className="newsletter-cta-content">
            <div className="newsletter-cta-left">
              <h2 className="newsletter-cta-title">Stay Planted in<br />the Loop.</h2>
              <div className="newsletter-cta-desc">
                Receive our monthly journal featuring the latest in agrarian tech, policy shifts, and organic success stories.
              </div>
            </div>
            <form onSubmit={handleSubscribe} className="newsletter-cta-form">
              <input
                type="email"
                className="newsletter-cta-input"
                placeholder="Your professional email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="newsletter-cta-btn">
                Subscribe to Journal
              </button>
              <div className="newsletter-cta-note">No spam. Only growth. Unsubscribe anytime.</div>
            </form>
            <div className="newsletter-cta-bgicon"></div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default BlogPage;
