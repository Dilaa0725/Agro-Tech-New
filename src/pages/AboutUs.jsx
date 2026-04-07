import React, { useEffect } from 'react';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';
import aboutImageOne from '../assets/img/aboutus 1.png';
import aboutImageTwo from '../assets/img/aboutus 2.png';
import aboutImageThree from '../assets/img/aboutus 3.png';
import aboutImageFour from '../assets/img/aboutus 4.png';
import missionImage from '../assets/img/Modern agricultural tech.png';
import teamImageOne from '../assets/img/inner-page/team/team-01.jpg';
import teamImageTwo from '../assets/img/inner-page/team/team-02.jpg';
import teamImageThree from '../assets/img/inner-page/team/team-03.jpg';
import teamImageFour from '../assets/img/inner-page/team/team-details-01.jpg';
import '../AboutUs.css';

const heroStats = [
	{ value: '15+', label: 'Global patents' },
	{ value: '200+', label: 'Daily lab assays', accent: 'olive' },
	{ value: '50k', label: 'Farmer network', accent: 'gold' },
	{ value: '99%', label: 'Purity score' },
];

const ecosystemCards = [
	{
		title: 'The Professional Grower',
		description: 'Managing commercial-scale operations across tea, spice, and horticulture clusters with precision oversight.',
		points: ['Yield forecasting', 'IoT soil monitoring'],
		icon: 'fas fa-tractor',
	},
	{
		title: 'Impact Investors',
		description: 'Looking for ESG-compliant agricultural assets in emerging markets with transparent performance data.',
		points: ['ESG reporting', 'Asset traceability'],
		icon: 'fas fa-coins',
		featured: true,
	},
	{
		title: 'Global Retailers',
		description: 'Sourcing bulk organic tea, spices, and grains with guaranteed ethical standards and export-grade visibility.',
		points: ['Direct marketplace', 'Purity guarantee'],
		icon: 'fas fa-basket-shopping',
	},
];

const teamMembers = [
	{
		name: 'Dr. Ruwan Perera',
		role: 'Managing Director, Trex Labs',
		image: teamImageOne,
	},
	{
		name: 'Ananya Silva',
		role: 'Head of Agri-Tech Systems',
		image: teamImageTwo,
	},
	{
		name: 'Kavinda Jayasuriya',
		role: 'Lead Biological Agronomist',
		image: teamImageThree,
	},
	{
		name: 'Sarah Wickramasinghe',
		role: 'Director, Global Operations',
		image: teamImageFour,
	},
];

const AboutUs = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<>
			<HeaderTwo />
			<main className="about-us-page">
				<section className="about-us-hero-shell">
					<div className="about-us-container">
						<div className="about-us-hero-card">
							<div className="about-us-hero-copy">
								<span className="about-us-kicker">A venture by Trex Labs</span>
								<h1>
									Pioneering <span>Bio-Precision</span> for Sri Lankan Soil.
								</h1>
								<p>
									Agron Organic synergizes centuries of ancestral Sri Lankan agricultural wisdom with high-throughput biotechnology to redefine the global organic standard.
								</p>
							</div>
							<div className="about-us-hero-grid">
								<div className="about-us-hero-image">
									<img src={aboutImageFour} alt="Tea fields in Sri Lanka" />
								</div>
								<div className="about-us-stat-grid">
									{heroStats.map((item) => (
										<article className={`about-us-stat-card ${item.accent ? `about-us-stat-card--${item.accent}` : ''}`} key={item.label}>
											<span className="about-us-stat-icon">
												<i className="fas fa-flask" aria-hidden="true"></i>
											</span>
											<strong>{item.value}</strong>
											<small>{item.label}</small>
										</article>
									))}
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="about-us-roots-shell">
					<div className="about-us-container">
						<div className="about-us-roots-card">
							<div className="about-us-roots-mosaic">
								<img src={aboutImageFour} alt="Tea harvest on Sri Lankan hills" className="about-us-mosaic-tall" />
								<img src={aboutImageThree} alt="Pepper cultivation" />
								<img src={aboutImageTwo} alt="Irrigation in paddy fields" />
								<img src={aboutImageOne} alt="Protected greenhouse cultivation" className="about-us-mosaic-tall" />
							</div>
							<div className="about-us-roots-copy">
								<h2>Our Roots &amp; Evolution</h2>
								<p>
									Founded in 2018 as a specialized research wing of Trex Labs, Agron Organic began with a singular focus: prove that high-yield commercial farming and organic integrity are not mutually exclusive.
								</p>
								<p>
									We started in a small lab in Colombo, analyzing soil samples from across the island. Today, we operate across nine provinces, deploying IoT-driven soil health monitoring and drone-assisted organic certification protocols that have increased average yields by 35% for our partner farmers.
								</p>
								<blockquote>
									By 2030, our goal is to transition 100,000 hectares of Sri Lankan farmland to verified tech-enabled organic status.
								</blockquote>
							</div>
						</div>
					</div>
				</section>

				<section className="about-us-mission-shell">
					<div className="about-us-container">
						<div className="about-us-mission-card">
							<div className="about-us-mission-copy">
								<span className="about-us-section-kicker">The mission</span>
								<h2>
									Bridging Heritage &amp;<br /> <span>Innovation.</span>
								</h2>
								<p>
									Our platform digitizes the organic value chain, bringing precision to the hands of traditional Sri Lankan farmers. We believe that technology should not replace the farmer, but rather empower them with data-driven insights to compete on a global stage.
								</p>
								<div className="about-us-mission-points">
									<article className="about-us-mission-point">
										<span className="about-us-mission-point-icon">
											<i className="fas fa-file-contract" aria-hidden="true"></i>
										</span>
										<div className="about-us-mission-point-copy">
											<strong>Digital Traceability</strong>
											<span>Every supply journey is recorded on immutable ledgers.</span>
										</div>
									</article>
									<article className="about-us-mission-point">
										<span className="about-us-mission-point-icon">
											<i className="fas fa-bullseye" aria-hidden="true"></i>
										</span>
										<div className="about-us-mission-point-copy">
											<strong>AI-Soil Intelligence</strong>
											<span>Predictive models flag field anomalies in real time.</span>
										</div>
									</article>
								</div>
							</div>
							<div className="about-us-mission-media">
								<div className="about-us-mission-orbit">
									<div className="about-us-mission-ring">
										<img src={missionImage} alt="Farmer using a tablet in a cultivated field" />
									</div>
								</div>
								<div className="about-us-mission-badge">
									<span>Tech adoption</span>
									<strong>82% YoY</strong>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="about-us-ecosystem-shell">
					<div className="about-us-container">
						<div className="about-us-section-head about-us-section-head--center">
							<h2>An Ecosystem Built for Growth</h2>
							<p>Bespoke digital tools tailored for every critical stakeholder in the modern agricultural lifecycle.</p>
						</div>
						<div className="about-us-ecosystem-grid">
							{ecosystemCards.map((card) => (
								<article className={`about-us-ecosystem-card ${card.featured ? 'is-featured' : ''}`} key={card.title}>
									<span className="about-us-ecosystem-icon">
										<i className={card.icon} aria-hidden="true"></i>
									</span>
									<h3>{card.title}</h3>
									<p>{card.description}</p>
									<ul>
										{card.points.map((point) => (
											<li key={point}>{point}</li>
										))}
									</ul>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className="about-us-team-shell">
					<div className="about-us-container">
						<div className="about-us-section-head">
							<div>
								<h2>The Agronomists &amp; Engineers</h2>
								<p>A multidisciplinary collective of data scientists, plant biologists, and supply chain experts dedicated to organic excellence.</p>
							</div>
							<button type="button" className="about-us-outline-button">View All Team Members</button>
						</div>
						<div className="about-us-team-grid">
							{teamMembers.map((member) => (
								<article className="about-us-team-card" key={member.name}>
									<img src={member.image} alt={member.name} />
									<h3>{member.name}</h3>
									<span>{member.role}</span>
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

export default AboutUs;
