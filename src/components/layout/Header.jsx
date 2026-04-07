import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// Image & Asset Imports
import FiImg from "../../assets/img/fi.png";
import Icon1 from "../../assets/img/icon/icon1.svg";
import Icon2 from "../../assets/img/icon/icon2.svg";
import Icon3 from "../../assets/img/icon/icon3.svg";
import Icon4 from "../../assets/img/icon/icon4.svg";
import FlagImg from "../../assets/img/flag.png";
import LogoBlack from "../../assets/img/logo/black-logo.svg";
import LogoWhite from "../../assets/img/logo/white-logo.svg";

const Header = ({ hideTopBar = false }) => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenCart = (e) => {
    e.preventDefault();
    const targetElement = document.getElementById("targetElement");
    if (targetElement) {
      targetElement.classList.remove("side_bar_hidden");
    }
  };

  const handleSidebarToggle = () => {
    const infoArea = document.querySelector(".offcanvas__info");
    const overlayArea = document.querySelector(".offcanvas__overlay");
    if (infoArea) infoArea.classList.add("info-open");
    if (overlayArea) overlayArea.classList.add("overlay-open");
  };

  return (
    <header className="header-section-3">
      {/* Top Header */}
      {!hideTopBar && (
        <div className="header-top-3">
          <div className="container-fluid">
            <div className="header-top-wrapper3">
              <p>
                <img src={FiImg} alt="img" />
                Currently we are growing and selling organic food.
              </p>
              <div className="top-line"></div>
              <div className="header-info">
                <div className="list-item">
                  <img src={Icon1} alt="img" />
                  <span>San Francisco 88/90 NY</span>
                </div>
                <div className="top-line"></div>
                <div className="list-item">
                  <img src={Icon2} alt="img" />
                  <a href="mailto:agron@gmial.com">agron@gmial.com</a>
                </div>
                <div className="top-line"></div>
                <div className="list-item">
                  <img src={Icon3} alt="img" />
                  <a href="tel:+00479394888">+00 (47) 939 4888</a>
                </div>
                <div className="top-line"></div>
                <div className="list-item">
                  <img src={Icon4} alt="img" />
                  <span>Mon - Sat: 09.00 to 06.00</span>
                </div>
              </div>
              <div className="head-right">
                <div className="flag-wrap">
                  <div className="flag">
                    <img src={FlagImg} alt="flag" />
                  </div>
                  <select className="single-select w-100" defaultValue="EN">
                    <option value="EN">EN</option>
                    <option value="AU">AU</option>
                    <option value="NZ">NZ</option>
                  </select>
                </div>
                <div className="line-shape"></div>
                <div className="social-icon">
                  <a href="#"><i className="fab fa-facebook-f"></i></a>
                  <a href="#"><i className="fab fa-twitter"></i></a>
                  <a href="#"><i className="fab fa-dribbble"></i></a>
                  <a href="#"><i className="fab fa-instagram"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Header */}
      <div className="header-wrapper3">
        <div id="header-sticky" className={`header-3 ${isSticky ? "sticky" : ""}`}>
          <div className="mega-menu-wrapper">
            <div className="header-main">
              {/* Logo */}
              <div className="header-left">
                <div className="head-logo">
                  <Link to="/" className="header-logo">
                    <img src={LogoBlack} alt="img" />
                  </Link>
                  <Link to="/" className="header-logo2 d-none">
                    <img src={LogoWhite} alt="img" />
                  </Link>
                  <span className="pxl-icon-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M0 0V28C0 15 11.5 0 27.5 0H0Z" fill="currentColor"></path>
                    </svg>
                  </span>
                  <span className="pxl-icon-item2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M0 0V28C0 15 11.5 0 27.5 0H0Z" fill="currentColor"></path>
                    </svg>
                  </span>
                </div>
                
                {/* Navigation Menu */}
                <div className="mean__menu-wrapper">
                  <div className="main-menu">
                    <nav id="mobile-menu" className="mobile-menu">
                      <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="#">Pages</Link></li>
                        <li><Link to="/service">Services</Link></li>
                        <li><Link to="/news">News</Link></li>
                        <li><Link to="/shop">Shop</Link></li>
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>

              {/* Right Side Header Action Items */}
              <div className="header-right d-flex justify-content-end align-items-center">
                <div className="header-right-icon">
                  <form action="#" className="search-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="text" placeholder="Search anything..." />
                    <button type="submit"><i className="fal fa-search"></i></button>
                  </form>
                  <button id="openButton" className="cart-icon" onClick={handleOpenCart}>
                    <i className="far fa-shopping-bag"></i>
                    <span>2</span>
                  </button>
                </div>
                
                <div className="head-button">
                  <span className="pxl-icon-item3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M0 0V28C0 15 11.5 0 27.5 0H0Z" fill="currentColor"></path>
                    </svg>
                  </span>
                  <Link to="/contact" className="theme-btn">
                    Let’s Talk
                    <i className="far fa-arrow-right"></i>
                  </Link>
                  <span className="pxl-icon-item4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <path d="M0 0V28C0 15 11.5 0 27.5 0H0Z" fill="currentColor"></path>
                    </svg>
                  </span>
                </div>

                {/* Mobile Hamburger Toggle */}
                <div className="header__hamburger my-auto d-xl-none">
                  <div className="sidebar__toggle" onClick={handleSidebarToggle}>
                    <div className="header-bar">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
