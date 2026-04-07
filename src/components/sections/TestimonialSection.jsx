import React from 'react';

// --- Swiper React Components & Modules ---
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

// --- Swiper CSS ---
import 'swiper/css';

// --- Asset Imports ---
import subTitleIcon from '../../assets/img/sub-title.svg';
import clientImage from '../../assets/img/home-1/testimonial/client-image.png';
import testiBg from '../../assets/img/home-3/testimonial/testi-bg.jpg';

// --- Testimonial Data ---
const testimonialData = [
  {
    id: 1,
    quote: '“I would recommend practitioners at this center to everyone! They are great to work with and are excellent trainers. Thank you all!”',
    img: clientImage,
    name: 'Benjamin Taylor',
    title: 'Formal Farmer',
  },
  {
    id: 2,
    quote: '“I would recommend practitioners at this center to everyone! They are great to work with and are excellent trainers. Thank you all!”',
    img: clientImage,
    name: 'Benjamin Taylor',
    title: 'Formal Farmer',
  },
  {
    id: 3,
    quote: '“I would recommend practitioners at this center to everyone! They are great to work with and are excellent trainers. Thank you all!”',
    img: clientImage,
    name: 'Benjamin Taylor',
    title: 'Formal Farmer',
  },
  {
    id: 4,
    quote: '“I would recommend practitioners at this center to everyone! They are great to work with and are excellent trainers. Thank you all!”',
    img: clientImage,
    name: 'Benjamin Taylor',
    title: 'Formal Farmer',
  },
];

// --- Testimonial Card Sub-Component ---
const TestimonialCard = ({ testimonial }) => (
  <div className="testimonial-box-items-3">
    <div className="star">
      <i className="fas fa-star"></i>
      <i className="fas fa-star"></i>
      <i className="fas fa-star"></i>
      <i className="fas fa-star"></i>
      <i className="fas fa-star"></i>
    </div>
    <h4>{testimonial.quote}</h4>
    <div className="client-info-area">
      <div className="client-info">
        <div className="client-image">
          <img src={testimonial.img} alt="img" />
        </div>
        <div className="content">
          <p>{testimonial.title}</p>
          <h5>{testimonial.name}</h5>
        </div>
      </div>
      <div className="icon">
        <i className="flaticon-quote"></i>
      </div>
    </div>
  </div>
);

// --- Main Testimonial Section Component ---
const TestimonialSection = () => {
  return (
    <section
      className="testimonial-section-3 section-padding bg-cover pt-0"
      style={{ backgroundImage: `url(${testiBg})` }}
    >
      <div className="section-title text-center">
        {/* The "wow" and "fadeInUp" classes will be picked up by the global WOW.js instance */}
        <span className="wow fadeInUp">
          <img src={subTitleIcon} alt="img" />
          Our Testimonial
        </span>
        <h2 className="text-anim">
          What Our Customers Say <br /> About Agron
        </h2>
      </div>
      <div className="swiper testimonial-slide-3">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          className="swiper-wrapper"
        >
          {testimonialData.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <TestimonialCard testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialSection;
