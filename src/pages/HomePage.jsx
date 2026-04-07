import React from 'react';
import { Header, HeroSection } from '../components';
import BrandSection from '../components/sections/BrandSection';
import AboutSection from '../components/sections/AboutSection';
import ServiceSection from '../components/sections/ServiceSection';
import ChooseUsSection from '../components/sections/ChooseUsSection';
import CounterSection from '../components/sections/CounterSection';
import ShopSection from '../components/sections/ShopSection';
import FeatureInfoSection from '../components/sections/FeatureInfoSection';
import GallerySection from '../components/sections/GallerySection';
import TeamSection from '../components/sections/TeamSection';
import DeliverySection from '../components/sections/DeliverySection';
import CtaDiscountSection from '../components/sections/CtaDiscountSection';
import TestimonialSection from '../components/sections/TestimonialSection';
import NewsSection from '../components/sections/NewsSection';
import ContactSection from '../components/sections/ContactSection';
import Footer from '../components/layout/Footer';
import CtaBestSellerSection from '../components/sections/CtaBestSellerSection';
import HeaderTwo from '../components/layout/HeaderTwo';

const HomePage = () => {
  return (
    <>
      <HeaderTwo />
      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <CtaBestSellerSection />
      <CounterSection />
      <ShopSection />
      <TeamSection />
      <CtaDiscountSection />
      <TestimonialSection />
      <NewsSection />
      <ContactSection />
      <Footer />
    </>
  )
}

export default HomePage
