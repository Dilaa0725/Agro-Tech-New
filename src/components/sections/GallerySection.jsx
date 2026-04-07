import React from 'react';
import { Link } from 'react-router-dom';

// --- Swiper React Components & Modules ---
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

// --- Swiper CSS ---
import 'swiper/css';

// --- Asset Imports ---
// Ensure these paths are correct for your project structure
import projectLine from '../../assets/img/home-3/project-line.png';
import leftShape from '../../assets/img/home-3/gallery/left-shape.png';
import rightShape from '../../assets/img/home-3/gallery/right-shape.png';
import subTitleIcon from '../../assets/img/sub-title.svg';
import galleryImg1 from '../../assets/img/home-3/gallery/gallery-01.jpg';
import galleryImg2 from '../../assets/img/home-3/gallery/gallery-02.jpg';
import galleryImg3 from '../../assets/img/home-3/gallery/gallery-03.jpg';
import galleryImg4 from '../../assets/img/home-3/gallery/gallery-04.jpg';

// --- NEW: Imports for the decorative images at the end ---
import projectLine2 from '../../assets/img/home-3/project-line2.png';
import riceFlower2 from '../../assets/img/home-3/rice-flower2.png';


// --- Gallery Data ---
const galleryData = [
  { id: 1, img: galleryImg1, title: 'Eco and Agriculture' },
  { id: 2, img: galleryImg2, title: 'Eco and Agriculture' },
  { id: 3, img: galleryImg3, title: 'Eco and Agriculture' },
  { id: 4, img: galleryImg4, title: 'Eco and Agriculture' },
  { id: 5, img: galleryImg1, title: 'Eco and Agriculture' },
  { id: 6, img: galleryImg2, title: 'Eco and Agriculture' },
];

// --- Gallery Slide Sub-Component ---
const GallerySlide = ({ item }) => (
  <div className="gallery-image-box-3">
    <img src={item.img} alt={item.title} />
    <div className="content">
      <p>Gallery</p>
      <h3><Link to="/project-details">{item.title}</Link></h3>
    </div>
  </div>
);

// --- Main Gallery Section Component ---
const GallerySection = () => {
  return (
    <>
      <div className="gallery-line">
        <img src={projectLine} alt="line" />
      </div>

      <section className="gallery-section-3 fix section-padding">
        <div className="left-shape d-none d-xl-block float-bob-x">
          <img src={leftShape} alt="shape" />
        </div>
        <div className="right-shape d-none d-xl-block float-bob-y">
          <img src={rightShape} alt="shape" />
        </div>

        <div className="container">
          <div className="section-title text-center">
            <span className="wow fadeInUp">
              <img src={subTitleIcon} alt="icon" />
              Our Gallery Image
            </span>
            <h2 className="text-anim">Gallery of our Products</h2>
            <p className="mt-3 wow fadeInUp" data-wow-delay=".2s">
              Amet, porro quisquam, qui dolor ipsum quia dolor sit amet, adipisci <br />
              velit, sed quia non numquam. Amet, porro quisquam, qui dolor <br />
              ipsum quia dolor
            </p>
          </div>
        </div>

        <div className="gallery-wrapper-3">
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={'auto'}
            loop={true}
            speed={4000}
            autoplay={{
              delay: 1,
              disableOnInteraction: false,
            }}
            className="gallery-slide-3"
          >
            {galleryData.map((item) => (
              <SwiperSlide key={item.id} style={{ width: '365px' }}>
                <GallerySlide item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* --- NEW: Added the two decorative images at the end --- */}
      <div className="gallery-line2">
        <img src={projectLine2} alt="line" />
      </div>

      <div 
        className="section-animation-shape1-1 animation-infinite-test line-shape-animation animation-infinite rice-flower2" 
        style={{ backgroundImage: `url(${riceFlower2})` }}
      >
      </div>
    </>
  );
};

export default GallerySection;
