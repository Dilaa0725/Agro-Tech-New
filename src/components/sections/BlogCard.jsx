import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ image, title, link }) => {
  return (
    <div className="col-lg-4 col-md-6 wow fadeInUp">
      <div className="news-card-style">
        <div className="news-thumb">
          <img src={image} alt={title} />
        </div>
        <div className="news-content">
          <h4>
            <Link to={link}>{title}</Link>
          </h4>
          <Link to={link} className="link-btn">
            Read More <i className="far fa-arrow-right"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
