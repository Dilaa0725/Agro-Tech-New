import React, { useRef } from 'react';
import { Link } from 'react-router-dom';

// --- Swiper React Components & Modules ---
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';

// --- Swiper CSS ---
import 'swiper/css';
import 'swiper/css/navigation';

// --- Asset Imports ---
import subTitleIcon from '../../assets/img/sub-title.svg';
import teamImg1 from '../../assets/img/home-3/team/team-01.jpg';
import teamImg2 from '../../assets/img/home-3/team/team-02.jpg';
import teamImg3 from '../../assets/img/home-3/team/team-03.jpg';
import shopLineShape from '../../assets/img/home-3/shop-line.png';

// --- Team Data ---
const teamData = [
  { id: 1, img: teamImg1, name: 'Jessica Brown', title: 'Formal Farmer' },
  { id: 2, img: teamImg2, name: 'Devid tollar', title: 'Formal Farmer' },
  { id: 3, img: teamImg3, name: 'Marking Don', title: 'Formal Farmer' },
  // Adding a few more items makes the loop feel more natural
  { id: 4, img: teamImg1, name: 'Jessica Brown', title: 'Formal Farmer' },
  { id: 5, img: teamImg2, name: 'Devid tollar', title: 'Formal Farmer' },
];

// --- Team Member Card Sub-Component ---
const TeamMemberCard = ({ member }) => (
  <div className="team-image-box-items">
    <div className="team-image">
      <img src={member.img} alt={member.name} />
      <div className="social-icon">
        <a href="#"><i className="fab fa-facebook-f"></i></a>
        <a href="#"><i className="fab fa-twitter"></i></a>
        <a href="#"><i className="fab fa-dribbble"></i></a>
        <a href="#"><i className="fab fa-instagram"></i></a>
      </div>
      <p className="text">Follow Me</p>
    </div>
    <div className="team-content">
      <p>{member.title}</p>
      <h3><Link to="/team-details">{member.name}</Link></h3>
    </div>
  </div>
);

// --- Main Team Section Component ---
const TeamSection = () => {
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null); // Create a ref for the Swiper instance

  return (
    <>
      <section className="team-section-3 section-padding fix">
        <div className="container">
          <div className="team-wrapper-3">
            <div className="row align-items-center g-4">
              <div className="col-lg-5">
                <div className="team-left-content">
                  <div className="section-title mb-0">
                    <span className="wow fadeInUp">
                      <img src={subTitleIcon} alt="icon" />
                      Our Farmer
                    </span>
                    <h2 className="text-anim">Meet with Our Farmers</h2>
                  </div>
                  <p className="team-text wow fadeInUp" data-wow-delay=".2s">
                    Lorem ipsum dolor sit amet, porro quisquam est, qui dolorem ipsum quia <br />
                    dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius <br />
                    modi tempora incidunt.
                  </p>
                  <div className="array-button">
                    <button ref={prevRef} className="array-prev">
                      <i className="far fa-arrow-left"></i>
                    </button>
                    <button ref={nextRef} className="array-next">
                      <i className="far fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div 
                  className="team-right3"
                  // --- FINAL FIX: Added mouse events to control autoplay ---
                  onMouseEnter={() => swiperRef.current?.autoplay.stop()}
                  onMouseLeave={() => swiperRef.current?.autoplay.start()}
                >
                  <Swiper
                    modules={[Navigation, Autoplay]}
                    spaceBetween={30}
                    slidesPerView={2.5}
                    loop={true}
                    autoplay={{
                      delay: 3000,
                      disableOnInteraction: true, // Set to true so manual navigation pauses autoplay
                    }}
                    onSwiper={(swiper) => {
                      swiperRef.current = swiper; // Store the swiper instance
                      // Manually set up navigation after swiper is initialized
                      swiper.params.navigation.prevEl = prevRef.current;
                      swiper.params.navigation.nextEl = nextRef.current;
                      swiper.navigation.init();
                      swiper.navigation.update();
                    }}
                    breakpoints={{
                      0: { slidesPerView: 1 },
                      768: { slidesPerView: 2 },
                      992: { slidesPerView: 2.5 },
                    }}
                    className="team-slide"
                  >
                    {teamData.map((member) => (
                      <SwiperSlide key={member.id}>
                        <TeamMemberCard member={member} />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="shop-line-shape">
        <img src={shopLineShape} alt="line" />
      </div>
    </>
  );
};

export default TeamSection;
