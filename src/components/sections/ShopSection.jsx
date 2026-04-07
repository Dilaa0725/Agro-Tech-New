import React from 'react';
import { Link } from 'react-router-dom';

// --- Asset Imports ---
import subTitleIcon from '../../assets/img/sub-title.svg';
import shopImg1 from '../../assets/img/home-1/shop/shop-01.png';
import shopImg2 from '../../assets/img/home-1/shop/shop-02.png';
import shopImg3 from '../../assets/img/home-1/shop/shop-03.png';
import shopImg4 from '../../assets/img/home-1/shop/shop-04.png';

// --- Product Data ---
const productsData = [
    { id: 1, img: shopImg1, title: 'Natural Carrots', price: 344, oldPrice: 389, sale: true, discount: '45%' },
    { id: 2, img: shopImg2, title: 'Organic Sweet Corn', price: 344, oldPrice: 389, sale: true, discount: '56%' },
    { id: 3, img: shopImg3, title: 'Organic Carrot', price: 344, oldPrice: 389, sale: true, discount: '45%' },
    { id: 4, img: shopImg4, title: 'Organic Carrot Zin', price: 344, oldPrice: 389, sale: true, discount: '56%' },
    { id: 5, img: shopImg1, title: 'Natural Carrots', price: 344, oldPrice: 389, sale: true, discount: '45%' },
    { id: 6, img: shopImg2, title: 'Organic Sweet Corn', price: 344, oldPrice: 389, sale: true, discount: '56%' },
    { id: 7, img: shopImg3, title: 'Organic Carrot', price: 344, oldPrice: 389, sale: true, discount: '45%' },
    { id: 8, img: shopImg4, title: 'Organic Carrot Zin', price: 344, oldPrice: 389, sale: true, discount: '56%' },
];

// --- Product Card Sub-Component ---
const ProductCard = ({ product }) => (
    <div className="shop-home-card wow fadeInUp">
        <div className="shop-home-image">
            {product.sale && <span className="shop-home-sale">Sale</span>}
            {product.discount && <span className="shop-home-discount">{product.discount}</span>}
            <img src={product.img} alt={product.title} />
        </div>
        <div className="shop-home-content">
            <div className="shop-home-star">
                <i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i>
            </div>
            <h5><Link to="/shop-details">{product.title}</Link></h5>
            <div className="shop-home-price">
                <span className="current">${product.price}</span>
                <span className="old">${product.oldPrice}</span>
            </div>
        </div>
    </div>
);

// --- Main Shop Section Component ---
const ShopSection = () => {
    return (
        <section id="shop" className="shop-section-home">
            <div className="container">
                <div className="shop-home-title-area text-center">
                    <span className="wow fadeInUp"><img src={subTitleIcon} alt="icon" /> Our Products</span>
                    <h2 className="text-anim">Our Products for You</h2>
                </div>

                <div className="shop-home-grid">
                    {productsData.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="shop-home-btn-wrap text-center">
                    <Link to="/shop" className="theme-btn shop-home-btn wow fadeInUp" data-wow-delay=".2s">
                        View All Products <i className="far fa-arrow-right"></i>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ShopSection;
