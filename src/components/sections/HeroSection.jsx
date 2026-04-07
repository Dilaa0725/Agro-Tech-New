import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCreative, Pagination, Navigation } from 'swiper/modules';

// Swiper CSS
import 'swiper/css';
import 'swiper/css/effect-creative'; 
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'animate.css';

// Image imports
import heroBg from '../../assets/img/home-3/hero-bg.jpg';
import farmerImg from '../../assets/img/home-3/farmer-heor.png';
import heroLine from '../../assets/img/home-3/hero-line.png';
import heroShape from '../../assets/img/home-3/hero-shape.png';
import heroShape2 from '../../assets/img/home-3/hero-shape-2.png';

const HeroSection = () => {
  useEffect(() => {
    if (window.WOW) {
      const wow = new window.WOW({
        boxClass: 'wow',
        animateClass: 'animated',
        offset: 0,
        mobile: true,
        live: false
      });
      wow.init();
    }

    
    const timer = setTimeout(() => {
      const wowElements = document.querySelectorAll('.wow');
      wowElements.forEach(el => {
       
        el.classList.remove('wow');
      });
    }, 2000); 

    return () => clearTimeout(timer);
  }, []);

 

  return (
    <div className="home-hero-container">
      <Swiper
      modules={[Autoplay, EffectCreative, Pagination, Navigation]}
      effect="creative" 
      loop={true}
      speed={1200} 
      autoplay={{
        delay: 6000,
        disableOnInteraction: false,
      }}
      creativeEffect={{
        prev: {
          shadow: true,
          translate: ['-20%', 0, -1], 
          scale: 0.9,                
          opacity: 0,
        },
        next: {
          translate: ['100%', 0, 0], 
          opacity: 1,
        },
      }}
      className="hero-swiper"
    >
      {/* --- SLIDE 1 --- */}
      <SwiperSlide>
        <section
          className="hero-section-3 hero-3 bg-cover"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-lg-6">
                <div className="hero-content">
                  <h1 className="text-anim wow fadeInDown" data-wow-delay=".2s">
                    Healthy Life With Fresh Products
                  </h1>

                  <p className="wow fadeInUp" data-wow-delay=".4s">
                    We are a vertically integrated agro-industrial holding in Agrile
                  </p>

                  <div className="hero-button wow fadeInUp" data-wow-delay=".6s">
                    <Link to="/shop" className="theme-btn">
                      View Our Products
                      <i className="far fa-arrow-right"></i>
                    </Link>
                    <Link to="/service" className="theme-btn style-2">
                      Our Services
                      <i className="far fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-5 mt-4 mt-lg-0 wow fadeInUp" data-wow-delay=".8s">
                <div className="hero-image">
                  <img src={farmerImg} alt="Farmer" />
                </div>
              </div>
            </div>
          </div>

          <div className="hero-line">
            <img src={heroLine} alt="Line" />
          </div>
          <div className="hero-shape float-bob-y">
            <img src={heroShape} alt="Shape 1" />
          </div>
          <div className="hero-shape2 float-bob-x">
            <img src={heroShape2} alt="Shape 2" />
          </div>
        </section>
      </SwiperSlide>

      {/* --- SLIDE 2 --- */}
      <SwiperSlide>
        <section
          className="hero-section-3 hero-3 bg-cover"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="container">
            <div className="row justify-content-between align-items-center">
              <div className="col-lg-6">
                <div className="hero-content">
                  <h1 className="text-anim wow fadeInDown" data-wow-delay=".2s">
                    100% Organic & Natural Foods
                  </h1>

                  <p className="wow fadeInUp" data-wow-delay=".4s">
                    Discover the best quality agricultural products delivered daily
                  </p>

                  <div className="hero-button wow fadeInUp" data-wow-delay=".6s">
                    <Link to="/shop" className="theme-btn">
                      View Our Products
                      <i className="far fa-arrow-right"></i>
                    </Link>
                    <Link to="/service" className="theme-btn style-2">
                      Our Services
                      <i className="far fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="col-lg-5 mt-4 mt-lg-0 wow fadeInUp" data-wow-delay=".8s">
                <div className="hero-image">
                  <img src={farmerImg} alt="Farmer" />
                </div>
              </div>
            </div>
          </div>

          
          <div className="hero-shape float-bob-y">
            <img src={heroShape} alt="Shape 1" />
          </div>
          <div className="hero-shape2 float-bob-x">
            <img src={heroShape2} alt="Shape 2" />
          </div>
        </section>
      </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HeroSection;