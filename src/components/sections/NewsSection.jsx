import React from 'react';
import { Link } from 'react-router-dom';

// --- Asset Imports ---
// Make sure to adjust the paths to where your assets are located.
import subTitleIcon from '../../assets/img/sub-title.svg';
import newsImg1 from '../../assets/img/home-3/news/news-01.jpg';
import newsImg2 from '../../assets/img/home-3/news/news-02.jpg';
import newsImg3 from '../../assets/img/home-3/news/news-03.jpg';

// --- News Data ---
// I've separated the data for the featured post and the smaller posts
// to handle the different layouts.

const featuredPost = {
  img: newsImg1,
  date: '29',
  month: 'JAN',
  title: 'Minuter highest technic clothes trainer observe country.',
  link: '/news-details',
};

const regularPosts = [
  {
    id: 1,
    img: newsImg2,
    category: 'Agricultural',
    date: '12 January, 2025',
    title: 'The Farmers Sentiment Darkens Hopes Fade',
    excerpt: 'Accelerate innovation with world-class tech teams We’ll match you',
    link: '/news-details',
    delay: '.5s',
  },
  {
    id: 2,
    img: newsImg3,
    category: 'Agricultural',
    date: '12 January, 2025',
    title: 'Holistic Healing: Exploring Techniques',
    excerpt: 'Accelerate innovation with world-class tech teams We’ll match you',
    link: '/news-details',
    delay: '.7s',
  },
];

// --- Main News Section Component ---
const NewsSection = () => {
  return (
    <section className="news-section-2 section-padding fix">
      <div className="container">
        <div className="section-title-area">
          <div className="section-title">
            <span className="wow fadeInUp">
              <img src={subTitleIcon} alt="img" />
              Our Blog & News
            </span>
            <h2 className="text-anim">
              View Our Latest News <br /> and Articles
            </h2>
          </div>
          <Link to="/news" className="theme-btn wow fadeInUp" data-wow-delay=".3s">
            View All News <i className="far fa-arrow-right"></i>
          </Link>
        </div>
        <div className="news-wrapper-3">
          <div className="row g-4">
            {/* Featured Post */}
            <div className="col-xl-6 col-lg-12 wow fadeInUp" data-wow-delay=".3s">
              <div className="news-left-items">
                <img src={featuredPost.img} alt="img" />
                <div className="content">
                  <div className="post-date">
                    <h4>{featuredPost.date}</h4>
                    <p>{featuredPost.month}</p>
                  </div>
                  <h3>
                    <Link to={featuredPost.link}>{featuredPost.title}</Link>
                  </h3>
                  <Link to={featuredPost.link} className="link-btn">
                    More Details <i className="far fa-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>

            {/* Regular Posts - Mapped from data */}
            {regularPosts.map((post) => (
              <div
                key={post.id}
                className="col-xl-3 col-lg-6 col-md-6 wow fadeInUp"
                data-wow-delay={post.delay}
              >
                <div className="news-right-box">
                  <div className="news-thumb">
                    <img src={post.img} alt="img" />
                  </div>
                  <div className="content">
                    <ul className="post-date">
                      <li>{post.category}</li>
                      <li>{post.date}</li>
                    </ul>
                    <h3>
                      <Link to={post.link}>{post.title}</Link>
                    </h3>
                    <p>{post.excerpt}</p>
                    <Link to={post.link} className="link-btn">
                      More Details <i className="far fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
