import React, { useState } from 'react';

// --- Asset Imports ---
// Make sure to adjust the paths to where your assets are located.
import subTitleIcon from '../../assets/img/sub-title.svg';
import shape1 from '../../assets/img/home-3/contact/shape-1.png';
import shape2 from '../../assets/img/home-3/contact/shape-2.png';
import shape3 from '../../assets/img/home-3/contact/shape-3.png';
import contactImg from '../../assets/img/home-3/contact/contact-01.png';

// --- Main Contact Section Component ---
const ContactSection = () => {
  // State for each form input to create controlled components
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  // Handles input changes and updates the state
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handles form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the default form submission behavior
    console.log('Form Submitted:', formData);
    // Here, you can add your logic to send the form data to a server or API
    // For example: await api.sendForm(formData);
    alert('Form submitted! Check the console for the data.');
    // Optionally, reset the form after submission
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
  };

  return (
    <section className="contact-section-3 section-padding fix section-bg">
      <div className="shape-1 d-none d-xl-block float-bob-y">
        <img src={shape1} alt="img" />
      </div>
      <div className="shape-2 d-none d-xl-block float-bob-x">
        <img src={shape2} alt="img" />
      </div>
      <div className="shape-3 d-none d-xl-block float-bob-y">
        <img src={shape3} alt="img" />
      </div>
      <div className="container">
        <div className="contact-wrapper-3">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <div className="contact-content">
                <div className="section-title mb-0">
                  <span className="wow fadeInUp">
                    <img src={subTitleIcon} alt="img" />
                    Contact With Us
                  </span>
                  <h2 className="text-anim">
                    Contact Us for Organic and Natural Products
                  </h2>
                </div>
                <form onSubmit={handleSubmit} className="contact-form-box">
                  <div className="row g-4">
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".2s">
                      <div className="form-clt">
                        <input
                          type="text"
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".4s">
                      <div className="form-clt">
                        <input
                          type="email"
                          name="email"
                          placeholder="Enter Email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".6s">
                      <div className="form-clt">
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6 wow fadeInUp" data-wow-delay=".7s">
                      <div className="form-clt">
                        <input
                          type="text"
                          name="subject"
                          placeholder="Subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-lg-12 wow fadeInUp" data-wow-delay=".8s">
                      <div className="form-clt">
                        <textarea
                          name="message"
                          placeholder="Write a message..."
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                        ></textarea>
                      </div>
                    </div>
                    <div className="col-lg-12 wow fadeInUp" data-wow-delay=".9s">
                      <div className="contact-button">
                        <button type="submit" className="theme-btn">
                          Send Your Message
                          <i className="far fa-arrow-right"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="contact-image d-none d-lg-block">
                <img src={contactImg} alt="img" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
