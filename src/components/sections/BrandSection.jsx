import React from 'react';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/autoplay';

// --- Asset Imports ---
// NOTE: Create these asset files in the specified paths for the code to work.
import videoBg from '../../assets/img/home-3/video-bg.jpg';
import brand1 from '../../assets/img/home-1/brand/brand-01.png';
import brand2 from '../../assets/img/home-1/brand/brand-02.png';
import brand3 from '../../assets/img/home-1/brand/brand-03.png';
import brand4 from '../../assets/img/home-1/brand/brand-04.png';
import brand5 from '../../assets/img/home-1/brand/brand-05.png';
import brand6 from '../../assets/img/home-1/brand/brand-06.png';

// --- Data for the Brand Logo Carousel ---
const brandLogos = [
  { src: brand1, alt: 'Brand 1' },
  { src: brand2, alt: 'Brand 2' },
  { src: brand3, alt: 'Brand 3' },
  { src: brand4, alt: 'Brand 4' },
  { src: brand5, alt: 'Brand 5' },
  { src: brand6, alt: 'Brand 6' },
];

const BrandSection = () => {
  // Swiper settings
  const swiperSettings = {
    modules: [Autoplay],
    loop: true,
    speed: 1000,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    spaceBetween: 30,
    // Responsive breakpoints
    breakpoints: {
      320: {
        slidesPerView: 2,
      },
      576: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 4,
      },
      992: {
        slidesPerView: 5,
      },
    },
  };

  return (
    <div className="brand-section-3 mt-5 section-padding pt-0">
      <div className="container"> {/* Assuming a container class for centering and padding */}
        <div className="row align-items-center g-4 justify-content-between">
          {/* --- Video Section --- */}
          <div className="col-xxl-4 col-xl-4 col-lg-4">
            <div
              className="video-wrapper-3 bg-cover"
              style={{ backgroundImage: `url(${videoBg})` }}
            >
              {/* NOTE: The 'video-popup' class suggests a lightbox library is needed for the popup functionality. */}
              <a href="https://www.youtube.com/watch?v=Cn4G2lZ_g2I" className="video-btn video-popup" target="_blank" rel="noopener noreferrer">
                <i className="fas fa-play"></i>
              </a>
            </div>
          </div>

          {/* --- Brand Carousel Section --- */}
          <div className="col-xxl-7 col-xl-8 col-lg-8">
            <div className="top-text text-center mb-5 wow fadeInUp">
              <p>Agron is used by over 60,000+ companies across the world</p>
            </div>
            
            <Swiper {...swiperSettings} className="brand-slide3">
              {brandLogos.map((brand, index) => (
                <SwiperSlide key={index}>
                  <div className="brand-image text-center">
                    <img src={brand.src} alt={brand.alt} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrandSection;
