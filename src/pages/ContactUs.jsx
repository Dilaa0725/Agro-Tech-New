import React, { useState } from 'react';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';
import contactHeroImage from '../assets/img/ContactUs.png';
import '../ContactUs.css';

const inquiryTopics = [
	'General Inquiry',
	'Organic Consultancy',
	'Agri-Tech Support',
	'Commercial Cultivation',
	'Pricing and Plans',
];

const channelItems = [
	{
		icon: 'far fa-envelope',
		label: 'Email Support',
		value: 'support@agron.lk',
		href: 'mailto:support@agron.lk',
	},
	{
		icon: 'fas fa-phone-alt',
		label: 'Phone line',
		value: '+94 11 234 5678',
		href: 'tel:+94112345678',
	},
];

const supportCards = [
	{
		icon: 'far fa-flag',
		title: 'Consultancy',
		description: 'Professional advice for commercial scale organic certification and soil recovery.',
	},
	{
		icon: 'fas fa-cog',
		title: 'Tech Support',
		description: 'Available 24/7 for troubleshooting IoT sensors and Agri-Tech installations.',
	},
	{
		icon: 'fas fa-cart-arrow-down',
		title: 'Order Tracking',
		description: 'Quick status updates for your commercial tool deliveries and organic supplies.',
	},
];

const ContactUs = () => {
	const [formData, setFormData] = useState({
		fullName: '',
		email: '',
		topic: inquiryTopics[0],
		message: '',
	});
	const [isSubmitted, setIsSubmitted] = useState(false);

	const handleChange = (event) => {
		const { name, value } = event.target;

		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = (event) => {
		event.preventDefault();
		setIsSubmitted(true);
		setFormData({
			fullName: '',
			email: '',
			topic: inquiryTopics[0],
			message: '',
		});
	};

	return (
		<>
			<HeaderTwo showSearch={false} />

			<main className="contact-page-shell">
				<section className="contact-hero-section">
					<div className="contact-page-container">
						<div className="contact-hero-grid">
							<div className="contact-hero-copy">
								<span className="contact-hero-kicker">Get In Touch</span>
								<h1>
									Let&apos;s Grow
									<br />
									<span>Something</span>
									<br />
									<span>Great.</span>
								</h1>
								<p>
									Connect with our team of digital agronomists to transform your organic farming journey through
									precision technology and sustainable practices.
								</p>
							</div>

							<div className="contact-hero-visual">
								<div className="contact-hero-image-card">
									<img src={contactHeroImage} alt="Contact us card" />
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="contact-main-section">
					<div className="contact-page-container">
						<div className="contact-content-grid">
							<div className="contact-form-panel">
								<div className="contact-panel-heading">
									<h2>Send us a message</h2>
									<p>Tell us what you need and we&apos;ll route your request to the right agronomy or support team.</p>
								</div>

								<form className="contact-custom-form" onSubmit={handleSubmit}>
									<div className="contact-form-row">
										<label>
											<span>Full Name</span>
											<input
												type="text"
												name="fullName"
												placeholder="Amal Kumara"
												value={formData.fullName}
												onChange={handleChange}
												required
											/>
										</label>

										<label>
											<span>Email Address</span>
											<input
												type="email"
												name="email"
												placeholder="support@agron.lk"
												value={formData.email}
												onChange={handleChange}
												required
											/>
										</label>
									</div>

									<label>
										<span>Topic</span>
										<div className="contact-select-wrap">
											<select name="topic" value={formData.topic} onChange={handleChange}>
												{inquiryTopics.map((topic) => (
													<option key={topic} value={topic}>
														{topic}
													</option>
												))}
											</select>
											<span className="contact-select-arrow">
												<i className="fas fa-chevron-down"></i>
											</span>
										</div>
									</label>

									<label>
										<span>Message</span>
										<textarea
											name="message"
											placeholder="How can we help your garden thrive?"
											value={formData.message}
											onChange={handleChange}
											rows="6"
											required
										/>
									</label>

									<button type="submit" className="contact-submit-button">
										Send Inquiry
									</button>

									{isSubmitted ? (
										<p className="contact-form-status">Your inquiry has been queued. Our team will reach out shortly.</p>
									) : null}
								</form>
							</div>

							<aside className="contact-sidebar-stack">
								<div className="contact-info-card contact-info-card--accent">
									<h3>Direct Channels</h3>
									<div className="contact-channel-list">
										{channelItems.map((item) => (
											<a key={item.label} href={item.href} className="contact-channel-item">
												<span className="contact-channel-icon">
													<i className={item.icon}></i>
												</span>
												<span>
													<small>{item.label}</small>
													<strong>{item.value}</strong>
												</span>
											</a>
										))}
									</div>
								</div>

								<div className="contact-info-card">
									<div className="contact-location-head">
										<div>
											<h3>Headquarters</h3>
											<p>
												456 Organic Lane<br />
												Cinnamon Gardens,<br />
												Colombo 00700,<br />
												Sri Lanka
											</p>
										</div>
										<span className="contact-location-pin">
											<i className="fas fa-map-marker-alt"></i>
										</span>
									</div>

									<div className="contact-map-frame">
										<iframe
											title="Agron headquarters map"
											src="https://www.google.com/maps?q=Cinnamon%20Gardens%2C%20Colombo%20007%2C%20Sri%20Lanka&z=14&output=embed"
											loading="lazy"
											referrerPolicy="no-referrer-when-downgrade"
										></iframe>
									</div>

									<a
										className="contact-directions-link"
										href="https://www.google.com/maps/search/?api=1&query=Cinnamon+Gardens+Colombo+07+Sri+Lanka"
										target="_blank"
										rel="noreferrer"
									>
										Get Directions <i className="fas fa-external-link-alt"></i>
									</a>
								</div>

								<div className="contact-follow-card">
									<span>Follow Us On</span>
									<div className="contact-follow-links">
										<a href="#" aria-label="Facebook">
											<i className="fab fa-facebook-f"></i>
										</a>
										<a href="#" aria-label="Instagram">
											<i className="fab fa-instagram"></i>
										</a>
										<a href="#" aria-label="YouTube">
											<i className="fab fa-youtube"></i>
										</a>
									</div>
								</div>
							</aside>
						</div>
					</div>
				</section>

				<section className="contact-support-section">
					<div className="contact-page-container">
						<div className="contact-support-grid">
							{supportCards.map((card) => (
								<article key={card.title} className="contact-support-card">
									<span className="contact-support-icon">
										<i className={card.icon}></i>
									</span>
									<h3>{card.title}</h3>
									<p>{card.description}</p>
								</article>
							))}
						</div>
					</div>
				</section>
			</main>

			<Footer />
		</>
	);
};

export default ContactUs;
