import React, { useEffect } from 'react';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';
import heroImage from '../assets/img/Tech 1.png';
import droneImage from '../assets/img/Tech 2.png';
import sensorImage from '../assets/img/Tech 3.png';
import teaEstateImage from '../assets/img/Tech 4.png';
import paddyFieldImage from '../assets/img/Tech 5.png';
import soilTrainingImage from '../assets/img/Tech 6.png';
import droneTrainingImage from '../assets/img/Tech 7.png';
import analyticsTrainingImage from '../assets/img/Tech 8.png';
import '../AgryTech.css';

const infrastructureCards = [
	{
		icon: 'fas fa-helicopter',
		title: 'Autonomous Drones',
		description: 'Multi-spectral imaging and automated crop spraying systems with sub-meter accuracy.',
		points: ['Yield mapping', 'Targeted spraying', 'NDVI analysis'],
	},
	{
		icon: 'fas fa-tint',
		title: 'Smart Irrigation',
		description: 'LoRaWAN enabled moisture sensors and variable rate irrigation controllers for water efficiency.',
		points: ['Real-time hydration', 'Leak detection', 'Nutrient injection'],
	},
	{
		icon: 'fas fa-microscope',
		title: 'AI Diagnostics',
		description: 'Neural networks trained on local pest variants and nutrient deficiency patterns.',
		points: ['Pest recognition', 'Early blight warning', 'Yield forecasting'],
	},
];

const assessmentCards = [
	{
		name: 'AgriDrone X-50',
		rating: '★★★★★',
		image: droneImage,
		imageFit: 'contain',
		imagePosition: 'center center',
		description: 'The X-50 excels in complex terrain. Our field tests in Nuwara Eliya showed a 30% reduction in chemical waste through its precision nozzle system.',
		quote: 'Best-in-class stabilization for highland wind resistance.',
		price: 'LKR 845,000.00',
		accent: 'lime',
	},
	{
		name: 'SoilSense Pro',
		rating: '★★★★★',
		image: sensorImage,
		imageFit: 'cover',
		imagePosition: 'center center',
		description: 'This gold standard for multi-depth moisture tracking lets growers act on high-fidelity field conditions with confidence.',
		quote: 'The NPK sensing accuracy is within 2% of lab results.',
		price: 'LKR 42,500.00',
		accent: 'sand',
	},
];

const benchmarkRows = [
	{ model: 'AgriDrone X-50', rating: 92, coverageValue: '15.0', coverageUnit: 'ACRES/hr', priceValue: '845,000.00' },
	{ model: 'SprayBot Mk-II', rating: 85, coverageValue: '8.5', coverageUnit: 'ACRES/hr', priceValue: '560,000.00' },
	{ model: 'IrrigaFlow Pro', rating: 98, coverageValue: '50.0', coverageUnit: 'ACRES/site', priceValue: '1,200,000.00' },
];

const chronicleCards = [
	{
		tag: 'Tea Estate ROI',
		title: 'Kandy Highland Tea Export',
		image: teaEstateImage,
		metrics: [
			{ value: '+24%', label: 'Yield increase' },
			{ value: '-40%', label: 'Water usage' },
			{ value: '14mo', label: 'Payback period' },
		],
		description: 'By integrating 12 SoilSense Pro nodes and an AgriDrone X-50, this 50-acre estate optimized nitrogen levels, resulting in premium grade harvest increase of 24.50 kg per acre.',
	},
	{
		tag: 'Paddy Optimization',
		title: 'Polonnaruwa Organic Collective',
		image: paddyFieldImage,
		metrics: [
			{ value: '+18%', label: 'Yield volume' },
			{ value: '-32%', label: 'Cost/acre' },
			{ value: '9mo', label: 'Payback period' },
		],
		description: 'The collective deployed AI Diagnostics for early blast detection. Total input costs dropped by LKR 12,000.00 per acre while ensuring organic certification integrity.',
	},
];

const trainingVideos = [
	{
		title: 'Configuring IoT Soil Nodes',
		description: 'Step-by-step calibration guide for the SoilSense ecosystem.',
		image: soilTrainingImage,
		duration: '3:26',
		videoUrl: 'https://www.youtube-nocookie.com/embed/eq_2VhcXxfI?autoplay=1&rel=0',
	},
	{
		title: 'Drone Calibration Guide',
		description: 'Optimal flight pattern settings for diverse Sri Lankan topography.',
		image: droneTrainingImage,
		duration: '9:02',
		videoUrl: 'https://www.youtube-nocookie.com/embed/7cDHth5TMdA?autoplay=1&rel=0',
	},
	{
		title: 'Advanced Yield Analytics',
		description: 'Interpreting multi-seasonal data for seasonal planning.',
		image: analyticsTrainingImage,
		duration: '15:40',
		videoUrl: 'https://www.youtube-nocookie.com/embed/okclK7AzCBQ?autoplay=1&rel=0',
	},
];

const AgryTechPage = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const handleScrollTo = (sectionId) => {
		const target = document.getElementById(sectionId);
		if (target) {
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	};

	const handleOpenVideo = (videoUrl) => {
		window.open(videoUrl, '_blank', 'noopener,noreferrer,width=1280,height=720');
	};

	return (
		<>
			<HeaderTwo showSearch={false} />
			<main className="agry-tech-page">
				<section className="agry-tech-hero">
					<div className="agry-tech-container agry-tech-hero-grid">
						<div className="agry-tech-hero-copy">
							<span className="agry-tech-kicker">Precision Intelligence</span>
							<h1>The Digital Agronomist</h1>
							<p>
								Revolutionizing Sri Lankan agriculture with high-fidelity analytics and autonomous systems. Engineered for yield, optimized for the earth.
							</p>
							<div className="agry-tech-hero-actions">
								<button type="button" className="agry-tech-primary-button" onClick={() => handleScrollTo('agry-tech-infrastructure')}>
									Deploy Precision Tech <i className="far fa-arrow-right" aria-hidden="true"></i>
								</button>
								<button type="button" className="agry-tech-secondary-button" onClick={() => handleScrollTo('agry-tech-benchmarks')}>
									View Field Analytics
								</button>
							</div>
						</div>
						<div className="agry-tech-hero-media">
							<div className="agry-tech-hero-image-frame">
								<img src={heroImage} alt="Agricultural drone over a corn field" />
							</div>
						</div>
					</div>
				</section>

				<section className="agry-tech-section" id="agry-tech-infrastructure">
					<div className="agry-tech-container">
						<div className="agry-tech-section-head">
							<div>
								<h2>Core Infrastructure</h2>
								<p>Specialized hardware categories for modern cultivation.</p>
							</div>
							<button type="button" className="agry-tech-inline-link" onClick={() => handleScrollTo('agry-tech-vault')}>
								View All Categories <i className="far fa-arrow-right" aria-hidden="true"></i>
							</button>
						</div>
						<div className="agry-tech-infrastructure-grid">
							{infrastructureCards.map((card) => (
								<article className="agry-tech-infrastructure-card" key={card.title}>
									<div className="agry-tech-card-icon">
										<i className={card.icon} aria-hidden="true"></i>
									</div>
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

				<section className="agry-tech-section agry-tech-section--warm">
					<div className="agry-tech-container">
						<div className="agry-tech-section-center">
							<h2>Expert Field Assessments</h2>
						</div>
						<div className="agry-tech-assessment-grid">
							{assessmentCards.map((card) => (
								<article className={`agry-tech-assessment-card agry-tech-assessment-card--${card.accent}`} key={card.name}>
									<div className={`agry-tech-assessment-image agry-tech-assessment-image--${card.imageFit}`}>
										<img src={card.image} alt={card.name} style={{ objectPosition: card.imagePosition }} />
									</div>
									<div className="agry-tech-assessment-content">
										<div className="agry-tech-rating-row">
											<h3>{card.name}</h3>
											<span>{card.rating}</span>
										</div>
										<p>{card.description}</p>
										<div className="agry-tech-quote-box">
											<span>Expert Insight</span>
											<strong>{card.quote}</strong>
										</div>
										<div className="agry-tech-assessment-footer">
											<div>
												<small>LKR</small>
												<strong>{card.price.replace('LKR ', '')}</strong>
											</div>
											<button type="button">Read Full Review</button>
										</div>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className="agry-tech-section" id="agry-tech-benchmarks">
					<div className="agry-tech-container">
						<div className="agry-tech-section-center">
							<h2>Hardware Benchmarks</h2>
							<p>Compare technical specifications and operational efficiency across our top-tier agricultural fleet.</p>
						</div>
						<div className="agry-tech-benchmark-table">
							<div className="agry-tech-benchmark-head">
								<span>Hardware Model</span>
								<span>Efficiency Rating</span>
								<span>Max Coverage</span>
								<span>Unit Price</span>
								<span>Investment</span>
							</div>
							{benchmarkRows.map((row) => (
								<div className="agry-tech-benchmark-row" key={row.model}>
									<strong className="agry-tech-benchmark-model">{row.model}</strong>
									<div className="agry-tech-progress-wrap">
										<div className="agry-tech-progress-bar">
											<span style={{ width: `${row.rating}%` }}></span>
										</div>
										<small>{row.rating}%</small>
									</div>
									<span className="agry-tech-benchmark-coverage">
										<strong>{row.coverageValue}</strong>
										<small>{row.coverageUnit}</small>
									</span>
									<span className="agry-tech-benchmark-price">
										<small>LKR</small>
										<strong>{row.priceValue}</strong>
									</span>
									<button type="button" className="agry-tech-buy-button">Buy Now</button>
								</div>
							))}
						</div>
					</div>
				</section>

				<section className="agry-tech-section agry-tech-section--dark">
					<div className="agry-tech-container">
						<div className="agry-tech-section-head agry-tech-section-head--light">
							<div>
								<h2>Success Chronicles</h2>
								<p>Proven ROI from commercial deployments across the island.</p>
							</div>
						</div>
						<div className="agry-tech-chronicle-grid">
							{chronicleCards.map((card) => (
								<article className="agry-tech-chronicle-card" key={card.title}>
									<span className="agry-tech-chronicle-tag">{card.tag}</span>
									<img src={card.image} alt={card.title} />
									<div className="agry-tech-chronicle-content">
										<h3>{card.title}</h3>
										<div className="agry-tech-metric-row">
											{card.metrics.map((metric) => (
												<div key={`${card.title}-${metric.label}`}>
													<strong>{metric.value}</strong>
													<span>{metric.label}</span>
												</div>
											))}
										</div>
										<p>{card.description}</p>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className="agry-tech-section" id="agry-tech-vault">
					<div className="agry-tech-container">
						<div className="agry-tech-section-center">
							<h2>Technical Training Vault</h2>
						</div>
						<div className="agry-tech-vault-grid">
							{trainingVideos.map((video) => (
								<article className="agry-tech-vault-card" key={video.title}>
									<button
										type="button"
										className="agry-tech-vault-image"
										onClick={() => handleOpenVideo(video.videoUrl)}
										aria-label={`Play ${video.title} on YouTube`}
									>
										<img src={video.image} alt={video.title} />
										<span className="agry-tech-play-button" aria-hidden="true">
											<i className="fas fa-play" aria-hidden="true"></i>
										</span>
										<span className="agry-tech-duration">{video.duration}</span>
									</button>
									<h3>{video.title}</h3>
									<p>{video.description}</p>
									<button type="button" className="agry-tech-video-link" onClick={() => handleOpenVideo(video.videoUrl)}>
										Watch on YouTube <i className="fab fa-youtube" aria-hidden="true"></i>
									</button>
								</article>
							))}
						</div>
						<div className="agry-tech-vault-action">
							<button type="button" className="agry-tech-library-button">Access Full Library</button>
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
};

export default AgryTechPage;
