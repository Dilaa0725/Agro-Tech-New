import React from 'react';
import { Link } from 'react-router-dom';

// --- Asset Imports ---
// Make sure these paths are correct for your project structure
import subTitleIcon from '../../assets/img/sub-title.svg';
import leftShape from '../../assets/img/home-3/delivery/left-shape.png';
import rightShape from '../../assets/img/home-3/delivery/right-shape.png';
import bottomShape from '../../assets/img/home-3/delivery/bottom-shape.png';
import productImg1 from '../../assets/img/home-3/delivery/product-01.png';
import productImg2 from '../../assets/img/home-3/delivery/product-02.png';
import productImg3 from '../../assets/img/home-3/delivery/product-03.png';
import productImg4 from '../../assets/img/home-3/delivery/product-04.png';

// --- Delivery Products Data ---
// Storing data in an array is the standard React practice
const deliveryProductsData = [
  {
    id: 1,
    img: productImg1,
    category: 'Fruits, Egg',
    title: 'Organic Egg-for Every Day Healthy Life',
    price: 32.99,
    oldPrice: 42.99,
    delay: '.3s',
  },
  {
    id: 2,
    img: productImg2,
    category: 'Fruits, Egg',
    title: 'Organic Egg-for Every Day Healthy Life',
    price: 32.99,
    oldPrice: 42.99,
    delay: '.5s',
  },
  {
    id: 3,
    img: productImg3,
    category: 'Fruits, Egg',
    title: 'Organic Egg-for Every Day Healthy Life',
    price: 32.99,
    oldPrice: 42.99,
    delay: '.3s',
  },
  {
    id: 4,
    img: productImg4,
    category: 'Fruits, Egg',
    title: 'Organic Egg-for Every Day Healthy Life',
    price: 32.99,
    oldPrice: 42.99,
    delay: '.5s',
  },
];

// --- Product Card Sub-Component ---
// This component represents a single product card
const DeliveryProductCard = ({ product }) => {
  const wowStyle = {
    visibility: 'visible',
    animationDelay: product.delay,
    animationName: 'fadeInUp',
  };

  return (
    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay={product.delay} style={wowStyle}>
      <div className="delivery-products-box-items-3">
        <div className="products-img">
          <img src={product.img} alt={product.title} />
        </div>
        <div className="product-content">
          <span>{product.category}</span>
          <h4><Link to="/shop-details">{product.title}</Link></h4>
          <ul>
            <li>${product.price}</li>
            <li><del>${product.oldPrice}</del></li>
          </ul>
          <Link to="/shop-cart" className="theme-btn">
            Add To Cart <i className="fas fa-shopping-basket"></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

// --- Main Delivery Section Component ---
const DeliverySection = () => {
  return (
    <section className="delivery-section-3 section-padding fix section-bg">
      <div className="left-shape d-none d-xl-block float-bob-x">
        <img src={leftShape} alt="img" />
      </div>
      <div className="right-shape d-none d-xl-block float-bob-y">
        <img src={rightShape} alt="img" />
      </div>
      <div className="bottom-shape float-bob-x">
        <img src={bottomShape} alt="img" />
      </div>
      <div className="container">
        <div className="section-title text-center">
          <span className="wow fadeInUp">
            <img src={subTitleIcon} alt="img" />
            Delivery Products
          </span>
          <h2 className="text-anim">Delivered We Product</h2>
          <p className="mt-2 wow fadeInUp" data-wow-delay=".2s">
            Amet, porro quisquam, qui dolor ipsum quia dolor sit amet, adipisci <br />
            velit, sed quia non numquam. Amet, porro quisquam, qui dolor <br />
            ipsum quia dolor
          </p>
        </div>
        <div className="row">
          {deliveryProductsData.map((product) => (
            <DeliveryProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DeliverySection;
