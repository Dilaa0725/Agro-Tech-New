import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import logo from '../../assets/img/logo/black-logo.svg';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Gardening', to: '/gardening' },
  {
    label: 'Services',
    megaMenu: true,
    children: [
      {
        label: 'Commercial Cultivation',
        to: '/commercial-cultivation',
        icon: 'fas fa-seedling',
        description: 'Commercial-scale organic cultivation systems and field planning.',
      },
      {
        label: 'Marketing',
        to: '/marketing',
        icon: 'fas fa-chart-line',
        description: 'Daily price intelligence and market insights for growers.',
      },
      {
        label: 'Tools',
        to: '/tools',
        icon: 'fas fa-screwdriver-wrench',
        description: 'Useful calculators and decision tools for operational planning.',
      },
      {
        label: 'Category',
        to: '/category',
        icon: 'fas fa-layer-group',
        description: 'Commercial cultivation guides, business insights, and crop research.',
      },
      {
        label: 'Legal Center',
        to: '/privacy-policy',
        icon: 'fas fa-scale-balanced',
        description: 'Review our privacy policy, cookie policy, service terms, and compliance notes.',
      },
      {
        label: 'About Us',
        to: '/about-us',
        icon: 'fas fa-users',
        description: 'Learn about our mission, agronomy team, and organic innovation approach.',
      },
      {
        label: 'Contact Us',
        to: '/contact',
        icon: 'far fa-comments',
        description: 'Talk directly with our agronomy and support teams.',
      },
    ],
  },
  { label: 'Agry-Tech', to: '/agry-tech' },
  { label: 'Blog', to: '/blog' },
];

const serviceContactDetails = [
  {
    icon: 'fas fa-phone-alt',
    label: 'Phone line',
    value: '+94 11 234 5678',
    href: 'tel:+94112345678',
  },
  {
    icon: 'fab fa-whatsapp',
    label: 'WhatsApp',
    value: '+94 77 459 7060',
    href: 'https://wa.me/94774597060',
  },
  {
    icon: 'far fa-envelope',
    label: 'Email support',
    value: 'support@agron.lk',
    href: 'mailto:support@agron.lk',
  },
];

const searchPages = [
  { label: 'Home', to: '/', icon: 'fas fa-house', keywords: ['landing', 'homepage', 'main'] },
  { label: 'Home Gardening', to: '/gardening', icon: 'fas fa-leaf', keywords: ['gardening', 'home grow', 'plants'] },
  { label: 'Commercial Cultivation', to: '/commercial-cultivation', icon: 'fas fa-seedling', keywords: ['commercial', 'cultivation', 'enterprise'] },
  { label: 'Marketing', to: '/marketing', icon: 'fas fa-chart-line', keywords: ['market', 'prices', 'intelligence'] },
  { label: 'Tools', to: '/tools', icon: 'fas fa-screwdriver-wrench', keywords: ['calculator', 'toolkit', 'utilities'] },
  { label: 'Category', to: '/category', icon: 'fas fa-layer-group', keywords: ['guides', 'topics', 'insights'] },
  { label: 'Legal Center', to: '/privacy-policy', icon: 'fas fa-scale-balanced', keywords: ['privacy policy', 'terms of service', 'cookie policy', 'gdpr', 'legal'] },
  { label: 'About Us', to: '/about-us', icon: 'fas fa-users', keywords: ['about', 'company', 'team'] },
  { label: 'Agry-Tech', to: '/agry-tech', icon: 'fas fa-microchip', keywords: ['technology', 'agri tech', 'devices'] },
  { label: 'Contact Us', to: '/contact', icon: 'far fa-comments', keywords: ['contact', 'support', 'help'] },
  { label: 'News', to: '/news', icon: 'far fa-newspaper', keywords: ['updates', 'articles', 'news'] },
  { label: 'Blog', to: '/blog', icon: 'far fa-pen-to-square', keywords: ['blog', 'stories', 'articles'] },
  { label: 'Blog Details', to: '/blog-details', icon: 'far fa-file-lines', keywords: ['blog details', 'article details', 'single post'] },
  { label: 'News Details', to: '/news-details', icon: 'far fa-file-lines', keywords: ['news details', 'article details', 'single news'] },
];

const HeaderTwo = ({ showSearch = true }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('EN');
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(null);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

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

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => document.removeEventListener('mousedown', handlePointerDown);
  }, []);

  const normalizedSearchQuery = searchQuery.trim().toLowerCase();
  const filteredPages = searchPages.filter((page) => {
    if (!normalizedSearchQuery) {
      return true;
    }

    const searchableText = [page.label, page.to, ...(page.keywords || [])].join(' ').toLowerCase();
    return searchableText.includes(normalizedSearchQuery);
  });

  const visibleSearchResults = filteredPages.slice(0, normalizedSearchQuery ? 8 : 10);

  const handleSearchNavigate = (path) => {
    navigate(path);
    setSearchOpen(false);
    setSearchQuery('');
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();

    if (visibleSearchResults.length > 0) {
      handleSearchNavigate(visibleSearchResults[0].to);
    }
  };

  return (
    <header className={`header-two ${isSticky ? "sticky" : ""}`}>
      <div className="header-two-wrap">
        <div className="header-two-left">
          <Link to="/" className="header-two-logo">
            <img src={logo} alt="Agron Logo" />
          </Link>
        </div>

        <div className="header-two-center d-none d-lg-flex">
          <ul className="header-two-nav">
            {navItems.map((item) => (
              (() => {
                const hasActiveChild = item.children?.some((child) => child.to === location.pathname);
                const isDropdownOpen = desktopDropdownOpen === item.label;

                return (
              <li
                key={item.label}
                className={item.children ? 'header-two-nav-item--has-dropdown' : ''}
                onMouseEnter={item.children ? () => setDesktopDropdownOpen(item.label) : undefined}
                onMouseLeave={item.children ? () => setDesktopDropdownOpen(null) : undefined}
                onBlur={item.children ? (event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setDesktopDropdownOpen(null);
                  }
                } : undefined}
              >
                {item.children ? (
                  <>
                    <button
                      type="button"
                      className={`header-two-nav-toggle ${hasActiveChild ? 'active' : ''}`}
                      aria-haspopup="true"
                      aria-expanded={isDropdownOpen}
                      onClick={() => setDesktopDropdownOpen((prev) => (prev === item.label ? null : item.label))}
                    >
                      <span>{item.label}</span>
                      <i className={`far fa-chevron-down ${isDropdownOpen ? 'rotate' : ''}`}></i>
                    </button>
                    {item.megaMenu ? (
                      <div className={`header-two-submenu header-two-submenu--mega ${isDropdownOpen ? 'active' : ''}`}>
                        <div className="header-two-mega-grid">
                          <div className="header-two-mega-links">
                            {item.children.map((child) => (
                              <NavLink
                                key={child.label}
                                to={child.to}
                                className={({ isActive }) => `header-two-service-card ${isActive ? 'active' : ''}`}
                                onClick={() => setDesktopDropdownOpen(null)}
                              >
                                <span className="header-two-service-card-icon">
                                  <i className={child.icon} aria-hidden="true"></i>
                                </span>
                                <span className="header-two-service-card-copy">
                                  <strong>{child.label}</strong>
                                  <small>{child.description}</small>
                                </span>
                              </NavLink>
                            ))}
                          </div>

                          <aside className="header-two-mega-contact">
                            <span className="header-two-mega-kicker">Talk to Our Experts</span>
                            <h4>Need help choosing the right solution?</h4>
                            <p>Connect with our team for commercial guidance, platform support, and practical field planning.</p>

                            <div className="header-two-mega-contact-list">
                              {serviceContactDetails.map((detail) => (
                                <a key={detail.label} href={detail.href} className="header-two-mega-contact-item">
                                  <i className={detail.icon} aria-hidden="true"></i>
                                  <span>{detail.value}</span>
                                </a>
                              ))}
                            </div>

                            <div className="header-two-mega-actions">
                              <Link to="/privacy-policy" className="header-two-mega-secondary-cta" onClick={() => setDesktopDropdownOpen(null)}>
                                Legal Center <i className="far fa-arrow-right"></i>
                              </Link>
                              <Link to="/contact" className="header-two-mega-cta" onClick={() => setDesktopDropdownOpen(null)}>
                                Let&apos;s Talk <i className="far fa-arrow-right"></i>
                              </Link>
                            </div>
                          </aside>
                        </div>
                      </div>
                    ) : (
                      <ul className={`header-two-submenu ${isDropdownOpen ? 'active' : ''}`}>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <NavLink to={child.to} onClick={() => setDesktopDropdownOpen(null)}>
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <NavLink to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                    {item.label}
                  </NavLink>
                )}
              </li>
                );
              })()
            ))}
          </ul>
        </div>

        <div className="header-two-right">
          {showSearch ? (
            <form className="header-two-search" onSubmit={handleSearchSubmit} ref={searchRef}>
              <button type="submit" aria-label="Search">
                <i className="far fa-search"></i>
              </button>
              <input
                type="text"
                placeholder="Search pages ..."
                aria-label="Search pages"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setSearchOpen(true);
                }}
              />
              {searchOpen ? (
                <div className="header-two-search-panel">
                  <div className="header-two-search-panel-head">
                    <span>{normalizedSearchQuery ? 'Matching Pages' : 'All Pages'}</span>
                    <small>{visibleSearchResults.length} result{visibleSearchResults.length === 1 ? '' : 's'}</small>
                  </div>

                  <div className="header-two-search-results">
                    {visibleSearchResults.length > 0 ? (
                      visibleSearchResults.map((page) => (
                        <button
                          type="button"
                          key={`${page.label}-${page.to}`}
                          className="header-two-search-result"
                          onClick={() => handleSearchNavigate(page.to)}
                        >
                          <span className="header-two-search-result-icon">
                            <i className={page.icon} aria-hidden="true"></i>
                          </span>
                          <span className="header-two-search-result-copy">
                            <strong>{page.label}</strong>
                          </span>
                        </button>
                      ))
                    ) : (
                      <div className="header-two-search-empty">No pages match this search.</div>
                    )}
                  </div>
                </div>
              ) : null}
            </form>
          ) : null}

          <div 
            className="header-language-dropdown" 
            onMouseEnter={() => setLangDropdownOpen(true)} 
            onMouseLeave={() => setLangDropdownOpen(false)}
          >
            <div className="current-lang">
              <span className="lang-text">{currentLang}</span>
              <i className={`far fa-chevron-down ${langDropdownOpen ? 'rotate' : ''}`} style={{ fontSize: '11px', marginLeft: '2px', transition: 'transform 0.3s' }}></i>
            </div>
            <div className={`lang-menu ${langDropdownOpen ? 'active' : ''}`}>
              <span className="lang-item" onClick={() => { setCurrentLang('EN'); setLangDropdownOpen(false); }}>English</span>
              <span className="lang-item" onClick={() => { setCurrentLang('SI'); setLangDropdownOpen(false); }}>Sinhala</span>
            </div>
          </div>

          <Link to="/contact" className="header-two-cta">
            Let's Talk <i className="far fa-arrow-right" style={{ transform: 'rotate(-45deg)', marginLeft: '8px' }}></i>
          </Link>

          <button className="header-two-burger d-lg-none" onClick={() => setMobileMenuOpen((prev) => !prev)} aria-label="Toggle menu">
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={`mobile-menu-overlay ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(false)}></div>
      <div className={`mobile-menu-sidebar ${mobileMenuOpen ? 'active' : ''}`}>
        <div className="mobile-menu-header">
          <img src={logo} alt="Agron" className="mobile-logo" />
          <button className="mobile-menu-close" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>
            <i className="fas fa-times"></i>
          </button>
        </div>
        
        <div className="mobile-menu-body">
          <h2 className="mobile-menu-title">Hello There!</h2>
          <p className="mobile-menu-text">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Animi natus quasi sunt eum ducimus.
          </p>
          
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              (() => {
                const isDropdownOpen = mobileDropdownOpen === item.label;

                return (
                <li key={item.label}>
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className="mobile-nav-toggle"
                        aria-expanded={isDropdownOpen}
                        onClick={() => setMobileDropdownOpen((prev) => (prev === item.label ? null : item.label))}
                      >
                        <span>{item.label}</span>
                        <i className={`fas ${isDropdownOpen ? 'fa-minus' : 'fa-plus'}`}></i>
                      </button>
                      <ul className={`mobile-submenu ${isDropdownOpen ? 'active' : ''}`}>
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <Link
                              to={child.to}
                              onClick={() => {
                                setMobileMenuOpen(false);
                                setMobileDropdownOpen(null);
                              }}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <NavLink
                      to={item.to}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setMobileDropdownOpen(null);
                      }}
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
                );
              })()
            ))}
          </ul>
          
          <div className="mobile-social-links">
            <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
            <a href="#" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          </div>
          
          <div className="mobile-contact-info">
            <h3>Contact Us</h3>
            <div className="contact-item">
               <div className="icon"><i className="fas fa-phone-alt"></i></div>
               <div className="detail"><span>Call Us</span><br/>+49 (03) 9834 939 99</div>
            </div>
            <div className="contact-item">
               <div className="icon"><i className="fas fa-envelope"></i></div>
               <div className="detail"><span>Send Email</span><br/>yordomain@gmial.com</div>
            </div>
            <div className="contact-item">
               <div className="icon"><i className="fas fa-map-marker-alt"></i></div>
               <div className="detail"><span>Location</span><br/>Chicago 53755 NY, USA</div>
            </div>
          </div>
          
          <div className="mobile-menu-footer">
             <Link to="/contact" className="mobile-menu-btn" onClick={() => setMobileMenuOpen(false)}>
               Let's Talk <i className="far fa-arrow-right" style={{transform: 'rotate(-45deg)', marginLeft: '8px'}}></i>
             </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderTwo;


