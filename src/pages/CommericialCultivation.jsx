import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';
import heroImage from '../assets/img/cc1.png';
import paddyImage from '../assets/img/cc2.png';
import coconutImage from '../assets/img/cc3.png';
import teaImage from '../assets/img/cc4.png';
import tractorImage from '../assets/img/cc5.png';
import machineryImage from '../assets/img/cc6.png';
import soilHubImage from '../assets/img/cc7.png';
import '../CommericialCultivation.css';

const commodityCards = [
	{
		title: 'Sri Lankan Paddy',
		description: 'Organic Keeri Samba and Suwandel varieties prepared for premium export channels.',
		badge: 'High export potential',
		image: paddyImage,
		featured: true,
	},
	{
		title: 'Coconut',
		description: 'Inter-cropping and husk-density planting models for resilient estate production.',
		badge: 'Estate crop',
		image: coconutImage,
	},
	{
		title: 'Ceylon Tea',
		description: 'Single-origin plantation configurations with traceable organic certification.',
		badge: 'Highland crop',
		image: teaImage,
	},
];

const lifecyclePhases = [
	{
		id: '01',
		label: 'Soil Restoration & Certification',
		title: 'Soil Restoration Strategy',
		description:
			'Before commercial planting, land must undergo a three-month mineralization process. We use microbial inoculants to restore indigenous soil biomes disrupted by conventional fertilizer cycles.',
		points: ['pH level optimization (6.0 - 7.5 range)', 'Nitrogen fixation via leguminous cover crops', 'Heavy metal remediation protocol'],
		metrics: [
			{ label: 'Organic Matter', value: '5.2%', progress: 52 },
			{ label: 'Phosphorus (P)', value: '26 mg/kg', progress: 73 },
			{ label: 'Moisture Retention', value: '42%', progress: 42 },
		],
	},
	{
		id: '02',
		label: 'Precision Input Management',
		title: 'Input Efficiency Blueprint',
		description:
			'Commercial acreage requires measured organic inputs at the right cadence. Our plans combine foliar schedules, fertigation timings, and biological pest controls to stabilize field health without chemical drift.',
		points: ['Compost tea dosing calendar', 'Biological pest control release windows', 'Weather-aware irrigation scheduling'],
		metrics: [
			{ label: 'Input Accuracy', value: '91%', progress: 91 },
			{ label: 'Water Efficiency', value: '34%', progress: 34 },
			{ label: 'Loss Prevention', value: '68%', progress: 68 },
		],
	},
	{
		id: '03',
		label: 'IoT Integrated Monitoring',
		title: 'Live Field Intelligence',
		description:
			'Sensor clusters and drone scouting create a live operational layer for your plantation. That means moisture anomalies, canopy stress, and nutrient drift are flagged before yield loss compounds across the estate.',
		points: ['Remote sensor mesh for soil and climate', 'Drone-based crop health scanning', 'Weekly anomaly reporting with agronomy review'],
		metrics: [
			{ label: 'Sensor Coverage', value: '87%', progress: 87 },
			{ label: 'Alert Response', value: '3.2 hrs', progress: 64 },
			{ label: 'Yield Forecast Confidence', value: '89%', progress: 89 },
		],
	},
	{
		id: '04',
		label: 'Post-Harvest Automation',
		title: 'Processing & Dispatch Control',
		description:
			'After harvest, profitability depends on grading speed, traceability, and waste reduction. We align sorting, packing, and dispatch operations to preserve value through export-ready post-harvest handling.',
		points: ['Optical grading line setup', 'Batch traceability for each shipment', 'Low-impact packing and dispatch workflow'],
		metrics: [
			{ label: 'Grade Consistency', value: '94%', progress: 94 },
			{ label: 'Waste Reduction', value: '21%', progress: 21 },
			{ label: 'Dispatch Readiness', value: '76%', progress: 76 },
		],
	},
];

const financeRows = [
	{ stream: 'Premium Organic Paddy', yield: '14,200.00 kg', price: '380.00', total: '5,396,000.00' },
	{ stream: 'Bio-Waste (Feed Grade)', yield: '3,500.00 kg', price: '45.00', total: '157,500.00' },
	{ stream: 'Inter-crop (Mung Beans)', yield: '850.00 kg', price: '620.00', total: '527,000.00' },
];

const equipmentCards = [
	{
		title: 'Terra-X Low-Impact Tractor',
		description: 'Designed for fragile organic soils with high moisture content. Features non-pneumatic tracks to prevent topsoil compaction.',
		price: '4,800,000',
		image: tractorImage,
		imageClassName: 'is-cover',
	},
	{
		title: 'Spectra-Sort Pro',
		description: 'Optical grain sorting using multispectral imaging to identify and remove discolored or pest-affected grains without chemicals.',
		price: '2,150,000',
		image: machineryImage,
		imageClassName: 'is-contain',
	},
	{
		title: 'Nexus-Soil IoT Hub',
		description: 'Real-time monitoring of NPK levels, moisture, and soil temperature. 12 sensor nodes cover up to 50 acres.',
		price: '450,000',
		image: soilHubImage,
		imageClassName: 'is-contain',
	},
];

const CommericialCultivation = () => {
	const [activePhase, setActivePhase] = useState(lifecyclePhases[0]);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<>
			<HeaderTwo showSearch={false} />
			<main className="commercial-cultivation-page">
				<section className="commercial-hero-section">
					<div className="commercial-page-container">
						<div className="commercial-hero-grid">
							<div className="commercial-hero-copy">
								<span className="commercial-hero-kicker">Commercial Enterprise Division</span>
								<h1>
									Precision Organic
									<span>At Scale.</span>
								</h1>
								<p>
									Transforming Sri Lankan hectare crops into high-yield commercial assets. We provide the scientific frameworks, financial projections, and technical equipment required for industrial-grade organic cultivation.
								</p>
								<div className="commercial-hero-actions">
									<Link to="/contact" className="commercial-primary-button">
										Download Prospectus <i className="far fa-arrow-down" aria-hidden="true"></i>
									</Link>
									<Link to="/contact" className="commercial-secondary-button">
										Speak to an Agronomist
									</Link>
								</div>
							</div>

							<div className="commercial-hero-visual">
								<div className="commercial-hero-image-card">
									<img src={heroImage} alt="Drone spraying an organic field" />
									<div className="commercial-benchmark-card">
										<span>Current Market Benchmark</span>
										<strong>18.5%</strong>
										<small>Yield Growth</small>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="commercial-commodities-section">
					<div className="commercial-page-container">
						<div className="commercial-section-heading">
							<h2>Core Commodities</h2>
							<p>Select a sector to view technical guides and financial models.</p>
						</div>
						<div className="commercial-commodities-grid">
							{commodityCards.map((card) => (
								<article className={`commercial-commodity-card ${card.featured ? 'is-featured' : ''}`} key={card.title}>
									<img src={card.image} alt={card.title} />
									<div className="commercial-commodity-overlay">
										<span>{card.badge}</span>
										<h3>{card.title}</h3>
										<p>{card.description}</p>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className="commercial-lifecycle-section">
					<div className="commercial-page-container">
						<div className="commercial-lifecycle-grid">
							<div className="commercial-lifecycle-sidebar">
								<div className="commercial-section-heading commercial-section-heading--compact">
									<h2>The Industrial Lifecycle</h2>
									<p>Our 4-phase institutional framework ensures compliance with international organic standards while maximizing land utilization.</p>
								</div>
								<div className="commercial-phase-list" role="tablist" aria-label="Commercial cultivation phases">
									{lifecyclePhases.map((phase) => (
										<button
											type="button"
											key={phase.id}
											className={`commercial-phase-button ${activePhase.id === phase.id ? 'is-active' : ''}`}
											onClick={() => setActivePhase(phase)}
											role="tab"
											aria-selected={activePhase.id === phase.id}
										>
											<strong>{phase.id}</strong>
											<span>{phase.label}</span>
										</button>
									))}
								</div>
							</div>

							<article className="commercial-lifecycle-card">
								<div className="commercial-phase-copy">
									<div>
										<span className="commercial-phase-tag">Phase {activePhase.id}</span>
										<h3>{activePhase.title}</h3>
									</div>
									<p>{activePhase.description}</p>
									<ul>
										{activePhase.points.map((point) => (
											<li key={point}>{point}</li>
										))}
									</ul>
								</div>

								<div className="commercial-metric-card">
									<span className="commercial-metric-heading">Target Soil Composition</span>
									<div className="commercial-metric-list">
										{activePhase.metrics.map((metric) => (
											<div className="commercial-metric-item" key={metric.label}>
												<div className="commercial-metric-row">
													<span>{metric.label}</span>
													<strong>{metric.value}</strong>
												</div>
												<div className="commercial-metric-bar">
													<span style={{ width: `${metric.progress}%` }}></span>
												</div>
											</div>
										))}
									</div>
								</div>
							</article>
						</div>
					</div>
				</section>

				<section className="commercial-finance-section">
					<div className="commercial-page-container">
						<div className="commercial-finance-shell">
							<div className="commercial-finance-heading">
								<h2>Yield Financials</h2>
								<p>Projected metrics for a 10-acre organic paddy plantation (Year 01).</p>
							</div>

							<div className="commercial-finance-grid">
								<div className="commercial-finance-stat-column">
									<article className="commercial-finance-stat-card">
										<span>Initial CapEx</span>
										<strong>LKR 2,450,000.00</strong>
										<p>Includes irrigation setup, soil prep, and organic seed stock.</p>
									</article>
									<article className="commercial-finance-stat-card commercial-finance-stat-card--accent">
										<span>OpEx (Per Season)</span>
										<strong>LKR 850,000.00</strong>
										<p>Labor, bio-fertilizers, and tech maintenance.</p>
									</article>
								</div>

								<div className="commercial-finance-table-card">
									<div className="commercial-finance-table-head commercial-finance-table-row">
										<span className="commercial-finance-cell commercial-finance-cell--stream">Revenue Stream</span>
										<span className="commercial-finance-cell">Yield (kg)</span>
										<span className="commercial-finance-cell">Market Price (LKR)</span>
										<span className="commercial-finance-cell commercial-finance-cell--total">Gross Total</span>
									</div>
									{financeRows.map((row) => (
										<div className="commercial-finance-table-row" key={row.stream}>
											<div className="commercial-finance-cell commercial-finance-cell--stream" data-label="Revenue Stream">
												<span className="commercial-finance-mobile-label">Revenue Stream</span>
												<span>{row.stream}</span>
											</div>
											<div className="commercial-finance-cell" data-label="Yield (kg)">
												<span className="commercial-finance-mobile-label">Yield (kg)</span>
												<span>{row.yield}</span>
											</div>
											<div className="commercial-finance-cell" data-label="Market Price (LKR)">
												<span className="commercial-finance-mobile-label">Market Price (LKR)</span>
												<span>{row.price}</span>
											</div>
											<div className="commercial-finance-cell commercial-finance-cell--total" data-label="Gross Total">
												<span className="commercial-finance-mobile-label">Gross Total</span>
												<strong>{row.total}</strong>
											</div>
										</div>
									))}
									<div className="commercial-finance-total-row">
										<div>
											<span>Total Annual Revenue (Projection)</span>
										</div>
										<strong>LKR 6,080,500.00</strong>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="commercial-equipment-section" id="enterprise-equipment">
					<div className="commercial-page-container">
						<div className="commercial-section-heading commercial-section-heading--center">
							<h2>Enterprise Equipment</h2>
							<p>Industrial automation for high-volume organic operation. All machinery is verified for minimal soil compression and zero-emissions capability.</p>
						</div>
						<div className="commercial-equipment-grid">
							{equipmentCards.map((card) => (
								<article className="commercial-equipment-card" key={card.title}>
									<div className={`commercial-equipment-image ${card.imageClassName || ''}`}>
										<img src={card.image} alt={card.title} />
									</div>
									<div className="commercial-equipment-copy">
										<h3>{card.title}</h3>
										<p>{card.description}</p>
										<div className="commercial-equipment-divider"></div>
										<div className="commercial-equipment-footer">
											<strong>LKR {card.price}</strong>
											<Link to="/contact">Inquiry</Link>
										</div>
									</div>
								</article>
							))}
						</div>
					</div>
				</section>

				<section className="commercial-cta-section">
					<div className="commercial-page-container">
						<div className="commercial-cta-card">
							<div className="commercial-cta-copy">
								<h2>Ready to scale your organic enterprise?</h2>
								<p>Connect with our commercial consultants for a land audit and customized financial feasibility study.</p>
							</div>
							<div className="commercial-cta-actions">
								<Link to="/contact?service=Commercial%20Cultivation%20Audit" className="commercial-primary-button commercial-primary-button--cta">
									Start Consultation
								</Link>
								<Link to="/blog" className="commercial-secondary-button commercial-secondary-button--cta">
									View Case Studies
								</Link>
							</div>
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
};

export default CommericialCultivation;
