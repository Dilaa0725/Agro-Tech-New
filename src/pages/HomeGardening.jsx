import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';
import heroImage from '../assets/img/Home Gardening01.png';
import tipImage from '../assets/img/Home Gardening02.png';
import wisdomImage from '../assets/img/Home Gardening03.png';
import communityStoryImage from '../assets/img/Home Gardening04.png';
import communityGroupImage from '../assets/img/Home Gardening 08.png';
import balconyKitImage from '../assets/img/Home Gardening05.png';
import farmingKitImage from '../assets/img/Home Gardening06.png';
import compostKitImage from '../assets/img/Home Gardening07.png';

const storyCards = [
	{
		eyebrow: 'Gardening Tip',
		title: 'Urban Tomato Pots',
		description: 'Grow juicy heirloom tomatoes in just 2 sq. ft. of balcony space using our vertical staking technique.',
		meta: '5 min guide',
		icon: 'far fa-book-open',
		image: tipImage,
	},
	{
		eyebrow: 'Expert Wisdom',
		title: 'The pH Balance',
		description: 'Understanding Sri Lankan soil acidity. Keep your garden at a precise 6.5 pH for maximum yield.',
		meta: 'Soil Science',
		icon: 'fas fa-flask',
		image: wisdomImage,
	},
];

const kitCards = [
	{
		title: 'Elite Balcony Starter',
		subtitle: 'Covers 25 sq. ft.',
		price: '4,500.00',
		badge: 'Best Seller',
		image: balconyKitImage,
	},
	{
		title: 'Farming Master',
		subtitle: '5.00 kg capacity',
		price: '2,850.00',
		badge: 'New',
		image: farmingKitImage,
	},
	{
		title: 'Eco-Compost Master',
		subtitle: '5.00 kg capacity',
		price: '7,200.00',
		badge: 'New',
		image: compostKitImage,
	},
];

const seasonalSlots = [
	'Sept Green Chili',
	'Oct Ladies Finger',
	'Now Brinjal',
	'Dec Cabbage',
];

const HomeGardening = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<>
			<HeaderTwo />
			<main className="home-gardening-page">
				<section className="gardening-hero-shell">
					<div className="gardening-container">
						<div className="gardening-hero-card">
							<div className="gardening-hero-copy">
								<span className="gardening-eyebrow">Sri Lanka Home Gardening</span>
								<h1>
									Cultivate Your <span>Organic Oasis</span> at Home.
								</h1>
								<p>
									From balcony tomato pots to full backyard ecosystems, we provide the tools and technical wisdom to help every Sri Lankan grow pure, organic produce.
								</p>
								<div className="gardening-hero-actions">
									<Link to="/shop" className="gardening-primary-btn">
										Start Growing <i className="far fa-arrow-right"></i>
									</Link>
									<Link to="/news" className="gardening-secondary-btn">
										Browse Kits
									</Link>
								</div>
							</div>
							<div className="gardening-hero-media">
								<img src={heroImage} alt="Home gardening starter plants" />
							</div>
						</div>
					</div>
				</section>

				<section className="gardening-editorial-shell">
					<div className="gardening-container">
						<div className="gardening-editorial-grid">
							<article className="gardening-story-card">
								<span className="gardening-story-kicker">Featured Story</span>
								<h2>The Kandy Community Victory</h2>
								<p>
									How 12 families in Kandy turned a shared 500 sq. ft. wasteland into a thriving organic hub, producing over 150 kg of produce monthly.
								</p>
								<Link to="/news" className="gardening-inline-link">
									Read Success Story <i className="far fa-arrow-right"></i>
								</Link>
								<div className="gardening-story-metric">
									<strong>150 kg</strong>
									<span>Monthly organic harvest</span>
								</div>
								<div className="gardening-story-image">
									<img src={communityStoryImage} alt="Community gardening story" />
								</div>
							</article>

							{storyCards.map((card) => (
								<article className="gardening-tip-card" key={card.title}>
									<div className="gardening-tip-copy">
										<span className="gardening-mini-eyebrow">{card.eyebrow}</span>
										<h3>{card.title}</h3>
										<p>{card.description}</p>
										<span className="gardening-meta">
											<i className={card.icon}></i>
											{card.meta}
										</span>
									</div>
									<div className="gardening-tip-thumb">
										<img src={card.image} alt={card.title} />
									</div>
								</article>
							))}

							<article className="gardening-calendar-card">
								<div className="gardening-calendar-copy">
									<h3>Maha Season Planting Calendar</h3>
									<p>
										Tailored for the Southwest Monsoon cycles. Know exactly when to sow your chilies and okra.
									</p>
									<div className="gardening-calendar-slots">
										{seasonalSlots.map((slot, index) => (
											<span className={`gardening-slot ${index === 2 ? 'is-active' : ''}`} key={slot}>
												{slot}
											</span>
										))}
									</div>
								</div>
								<div className="gardening-calendar-icon">
									<i className="far fa-calendar"></i>
								</div>
							</article>
						</div>
					</div>
				</section>

				<section className="gardening-kits-shell">
					<div className="gardening-container">
						<div className="gardening-section-head">
							<div>
								<h2>Popular Growing Kits</h2>
								<p>Everything you need in a single eco-friendly box.</p>
							</div>
							<Link to="/shop" className="gardening-view-all">
								View All Kits <i className="far fa-arrow-up-right-from-square"></i>
							</Link>
						</div>
						<div className="gardening-kits-grid">
							{kitCards.map((kit) => (
								<article className="gardening-kit-card" key={kit.title}>
									<div className="gardening-kit-image">
										<img src={kit.image} alt={kit.title} />
									</div>
									<div className="gardening-kit-body">
										<div className="gardening-kit-topline">
											<div>
												<h3>{kit.title}</h3>
												<p>{kit.subtitle}</p>
											</div>
											<span className="gardening-badge">{kit.badge}</span>
										</div>
										<div className="gardening-kit-footer">
											<div>
												<span className="gardening-currency">LKR</span>
												<strong>{kit.price}</strong>
											</div>
											<button type="button" className="gardening-cart-btn" aria-label={`Add ${kit.title} to cart`}>
												<i className="far fa-cart-plus"></i>
											</button>
										</div>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className="gardening-community-shell">
					<div className="gardening-container">
						<div className="gardening-community-card">
							<div className="gardening-community-copy">
								<h2>
									Join the 5,000+ Sri Lankan <span>Home Growers</span> Community.
								</h2>
								<p>
									Weekly planting guides, pest control alerts for Colombo/Kandy regions, and member-only seed swaps.
								</p>
								<form className="gardening-community-form" onSubmit={(event) => event.preventDefault()}>
									<span className="gardening-community-form-label">Community Email</span>
									<div className="gardening-community-form-row">
										<div className="gardening-community-field">
											<div className="gardening-community-input-wrap">
												<i className="far fa-envelope" aria-hidden="true"></i>
												<input type="email" placeholder="Enter your email address" aria-label="Your email address" />
											</div>
										</div>
										<button type="submit">Join Community</button>
									</div>
								</form>
							</div>
							<div className="gardening-community-media">
								<img src={communityGroupImage} alt="Sri Lankan home growers community" />
							</div>
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
};

export default HomeGardening;
