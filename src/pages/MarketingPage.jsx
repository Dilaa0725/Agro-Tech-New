import React, { useEffect, useState } from 'react';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';
import heroMarketImage from '../assets/img/Sri Lankan vegetable market.png';
import hubMarketImage from '../assets/img/Local Market.png';
import carrotImage from '../assets/img/Potato.png';
import onionImage from '../assets/img/Onions.png';
import greenChiliImage from '../assets/img/Green Chili.png';
import gingerImage from '../assets/img/Ginger.png';

const hubOptions = [
	{ label: 'Dambulla Hub', value: 'Dambulla', icon: 'fas fa-map-marker-alt' },
	{ label: 'Peliyagoda Hub', value: 'Peliyagoda', icon: 'fas fa-store' },
	{ label: 'All Island', value: 'All Island', icon: 'fas fa-sliders-h' },
];

const heroStats = [
	{ label: 'Vegetables', price: 425.5, unit: 'Avg kg', change: -4.2, icon: 'fas fa-leaf', accent: 'olive' },
	{ label: 'Fruits', price: 840, unit: 'Avg kg', change: 2.8, icon: 'fas fa-apple-whole', accent: 'gold' },
	{ label: 'Fish', price: 1250, unit: 'Avg kg', change: 0, icon: 'fas fa-fish', accent: 'charcoal' },
];

const livePriceRows = [
	{ commodity: 'Keeri Samba Rice', source: 'Organic Grade A', center: 'Anuradhapura', price: 245, unit: 'kg', trend: -2.4, hub: 'All Island', badge: 'RS', icon: 'fas fa-seedling' },
	{ commodity: 'Ceylon Black Tea', source: 'BOP Grade', center: 'Nuwara Eliya', price: 1850, unit: 'kg', trend: 0.8, hub: 'Peliyagoda', badge: 'CT', icon: 'fas fa-leaf' },
	{ commodity: 'Coconut (Fresh)', source: 'Medium Size', center: 'Kurunegala', price: 95, unit: 'unit', trend: 0, hub: 'All Island', badge: 'CC', icon: 'far fa-circle' },
	{ commodity: 'Organic Carrots', source: 'Upcountry Premium', center: 'Kandy', price: 420.5, unit: 'kg', trend: -12.5, hub: 'Dambulla', badge: 'OC', icon: 'fas fa-carrot' },
	{ commodity: 'Green Beans', source: 'Morning Harvest', center: 'Dambulla', price: 315, unit: 'kg', trend: 4.3, hub: 'Dambulla', badge: 'GB', icon: 'fas fa-leaf' },
	{ commodity: 'Big Onions', source: 'Imported', center: 'Peliyagoda', price: 180, unit: 'kg', trend: -5.2, hub: 'Peliyagoda', badge: 'BO', icon: 'fas fa-circle-notch' },
];

const detailedPriceRows = [
	{ commodity: 'Carrots (Up-Country)', source: 'Source: Nuwara Eliya', retail: 245, wholesale: 220, shift: 12.5, hub: 'Dambulla', image: carrotImage },
	{ commodity: 'Big Onions', source: 'Source: Imported', retail: 180, wholesale: 168, shift: -5.2, hub: 'Peliyagoda', image: onionImage },
	{ commodity: 'Green Chili', source: 'Source: Puttalam', retail: 420, wholesale: 395, shift: 0, hub: 'All Island', image: greenChiliImage },
	{ commodity: 'Local Ginger', source: 'Source: Gampaha', retail: 1200, wholesale: 1130, shift: 18.2, hub: 'Dambulla', image: gingerImage },
	{ commodity: 'Red Rice', source: 'Source: Polonnaruwa', retail: 230, wholesale: 205, shift: 3.4, hub: 'All Island', image: carrotImage },
	{ commodity: 'Bananas (Kolikuttu)', source: 'Source: Embilipitiya', retail: 160, wholesale: 140, shift: -1.7, hub: 'Peliyagoda', image: gingerImage },
];

const marketInsights = [
	{
		label: 'Logistics',
		title: 'New transport corridors from Jaffna reduce vegetable overhead by 12%.',
		description: 'Farmers in the northern region expect a surplus in onion production this quarter.',
	},
	{
		label: 'Export Alert',
		title: 'EU demand for Ceylon Organic Cinnamon spikes; LKR value up 15%.',
		description: 'Certifications are required for premium pricing in German markets.',
	},
];

const historicalBars = {
	Monthly: [42, 58, 36, 74, 63, 88, 79, 68],
	Weekly: [28, 44, 30, 62, 51, 84, 70, 58],
};

const velocityBars = [36, 54, 28, 69, 58, 88, 64];
const velocityLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Today', 'Sun'];

const hubFacts = {
	Dambulla: {
		title: 'Dambulla Hub',
		subtitle: 'Primary collection zone',
		volume: '42,500.00 kg',
		stability: 'High',
		temperature: '28°C',
		location: 'Dambulla, SL',
		humidity: '68%',
		weatherNote: 'Dry conditions expected by 4h',
	},
	Peliyagoda: {
		title: 'Peliyagoda Hub',
		subtitle: 'Metro redistribution point',
		volume: '38,200.00 kg',
		stability: 'Medium',
		temperature: '29°C',
		location: 'Peliyagoda, SL',
		humidity: '77%',
		weatherNote: 'Peak traffic expected at noon',
	},
	'All Island': {
		title: 'Island Overview',
		subtitle: 'Cross-market blended data',
		volume: '91,800.00 kg',
		stability: 'High',
		temperature: '28°C',
		location: 'Colombo, SL',
		humidity: '74%',
		weatherNote: 'Rain expected in 2h',
	},
};

const marketMapEmbedUrl = 'https://maps.google.com/maps?width=100%25&height=600&hl=en&q=Sri%20Lanka&t=&z=7&ie=UTF8&iwloc=B&output=embed';
const marketMapLink = 'https://www.google.com/maps/search/?api=1&query=Sri%20Lanka%20agricultural%20markets';

const formatCurrency = (value) => `LKR ${value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const formatShift = (value) => {
	if (value === 0) {
		return 'Stable';
	}

	return `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;
};

const getTrendTone = (value) => {
	if (value > 0) {
		return 'up';
	}

	if (value < 0) {
		return 'down';
	}

	return 'steady';
};

const formatHeroStatShift = (value) => {
	if (value === 0) {
		return 'Stable';
	}

	return `${Math.abs(value).toFixed(1)}% from yesterday`;
};

const matchesHub = (rowHub, activeHub) => activeHub === 'All Island' || rowHub === activeHub || rowHub === 'All Island';

const MarketingPage = () => {
	const [activeHub, setActiveHub] = useState('Dambulla');
	const [searchQuery, setSearchQuery] = useState('');
	const [trendMode, setTrendMode] = useState('Weekly');
	const [priceSegment, setPriceSegment] = useState('Retail');
	const [visibleDetailedRows, setVisibleDetailedRows] = useState(4);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const normalizedQuery = searchQuery.trim().toLowerCase();
	const activeHubFacts = hubFacts[activeHub];
	const chartBars = historicalBars[trendMode];

	const filteredLiveRows = livePriceRows.filter((row) => {
		const matchesQuery = !normalizedQuery || row.commodity.toLowerCase().includes(normalizedQuery) || row.center.toLowerCase().includes(normalizedQuery);
		return matchesQuery && matchesHub(row.hub, activeHub);
	});

	const filteredDetailedRows = detailedPriceRows.filter((row) => {
		const matchesQuery = !normalizedQuery || row.commodity.toLowerCase().includes(normalizedQuery) || row.source.toLowerCase().includes(normalizedQuery);
		return matchesQuery && matchesHub(row.hub, activeHub);
	});

	const visibleRows = filteredDetailedRows.slice(0, visibleDetailedRows);
	const selectedPriceKey = priceSegment.toLowerCase();

	const handleHubChange = (hubValue) => {
		setActiveHub(hubValue);
		setVisibleDetailedRows(4);
	};

	const handleSearchChange = (event) => {
		setSearchQuery(event.target.value);
		setVisibleDetailedRows(4);
	};

	const handlePriceSegmentChange = (segment) => {
		setPriceSegment(segment);
		setVisibleDetailedRows(4);
	};

	return (
		<>
			<HeaderTwo showSearch={false} />
			<main className="marketing-page">
				<div className="marketing-container">
					<section className="marketing-hero-shell">
						<div className="marketing-hero-card">
							<div className="marketing-hero-copy">
								<div className="marketing-hero-meta">
									<span className="marketing-kicker">Live Updates</span>
									<span>Wednesday, May 22, 2024</span>
								</div>
								<h1>
									Daily Market <span>Intelligence</span>
								</h1>
								<p>
									Real-time agricultural price indices from Sri Lanka&apos;s leading economic hubs. Optimized for daily commercial cultivation decisions.
								</p>
								<div className="marketing-hub-switcher">
									{hubOptions.map((hub) => (
										<button
											type="button"
											key={hub.value}
											className={`marketing-hub-pill ${activeHub === hub.value ? 'is-active' : ''}`}
											onClick={() => handleHubChange(hub.value)}
										>
											<i className={hub.icon} aria-hidden="true"></i>
											{hub.label}
										</button>
									))}
								</div>
							</div>
							<div className="marketing-hero-media">
								<img src={heroMarketImage} alt="Sri Lankan vegetable market" />
							</div>
						</div>

						<div className="marketing-stat-grid">
							{heroStats.map((card) => (
								<article className={`marketing-stat-card marketing-stat-card--${card.accent}`} key={card.label}>
									<div className="marketing-stat-head">
										<div className="marketing-stat-icon">
											<i className={card.icon} aria-hidden="true"></i>
										</div>
										<div className="marketing-stat-topline">
											<span>{card.label}</span>
										</div>
									</div>
									<div className="marketing-stat-copy">
										<div className="marketing-stat-price-row">
											<h2>{formatCurrency(card.price)}</h2>
											<p>/ {card.unit}</p>
										</div>
										<small className={`marketing-trend marketing-trend--${getTrendTone(card.change)}`}>
											{card.change < 0 ? '↘ ' : card.change > 0 ? '↗ ' : '− '}
											{formatHeroStatShift(card.change)}
										</small>
									</div>
								</article>
							))}
						</div>
					</section>

					<section className="marketing-dashboard-shell">
						<div className="marketing-section-head">
							<div>
								<h2>Market Prices</h2>
								<p>Real-time commodity indices across Sri Lanka&apos;s organic agricultural hubs. Precision data for modern growers.</p>
							</div>
							<label className="marketing-searchbox">
								<i className="far fa-search"></i>
								<input
									type="search"
									placeholder="Search crops or regions..."
									value={searchQuery}
									onChange={handleSearchChange}
									aria-label="Search crops or regions"
								/>
							</label>
						</div>

						<div className="marketing-dashboard-grid marketing-dashboard-grid--upper">
							<div className="marketing-main-column marketing-main-column--upper">
								<article className="marketing-card marketing-live-card">
									<div className="marketing-card-head">
										<h3>Live Price Index</h3>
										<span className="marketing-timestamp">Update 14:30 GMT+5:30</span>
									</div>
									<div className="marketing-table-wrap">
										<div className="marketing-table marketing-table--live">
											<div className="marketing-table-row marketing-table-row--head">
												<span>Commodity</span>
												<span>Market Center</span>
												<span>Price (LKR)</span>
												<span>24H Trend</span>
											</div>
											{filteredLiveRows.length > 0 ? (
												filteredLiveRows.map((row) => (
													<div className="marketing-table-row" key={`${row.commodity}-${row.center}`}>
														<div className="marketing-commodity-cell">
															<span className="marketing-badge"><i className={row.icon} aria-hidden="true"></i></span>
															<div>
																<strong>{row.commodity}</strong>
																<small>{row.source}</small>
															</div>
														</div>
														<div className="marketing-table-summary marketing-table-summary--live">
															<div className="marketing-info-block">
																<span className="marketing-info-label">Market Center</span>
																<span className="marketing-muted-text marketing-info-value">{row.center}</span>
															</div>
															<div className="marketing-info-block">
																<span className="marketing-info-label">Price (LKR)</span>
																<div className="marketing-price-cell marketing-info-value">
																	<strong>{row.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
																	<small>/{row.unit}</small>
																</div>
															</div>
															<div className="marketing-info-block marketing-info-block--wide">
																<span className="marketing-info-label">24H Trend</span>
																<span className={`marketing-trend marketing-info-value marketing-trend--${getTrendTone(row.trend)}`}>{formatShift(row.trend)}</span>
															</div>
														</div>
													</div>
												))
											) : (
												<div className="marketing-empty-state">No commodities match this search.</div>
											)}
										</div>
									</div>
								</article>

								<article className="marketing-card marketing-history-card">
									<div className="marketing-card-head marketing-card-head--stacked">
										<div>
											<h3>Historical Price Trends</h3>
											<p>6-month export value analysis</p>
										</div>
										<div className="marketing-toggle-group">
											{['Monthly', 'Weekly'].map((item) => (
												<button
													type="button"
													key={item}
													className={`marketing-toggle ${trendMode === item ? 'is-active' : ''}`}
													onClick={() => setTrendMode(item)}
												>
													{item}
												</button>
											))}
										</div>
									</div>
									<div className="marketing-historical-bars" aria-hidden="true">
										{chartBars.map((height, index) => (
											<span
												key={`${trendMode}-${index}`}
												className={`marketing-historical-bar ${index === 5 ? 'is-active' : ''}`}
												style={{ height: `${height}%` }}
											></span>
										))}
									</div>
								</article>
							</div>

							<aside className="marketing-sidebar marketing-sidebar--upper">
								<article className="marketing-card marketing-insights-card">
									<div className="marketing-insights-head">
										<i className="fas fa-arrow-trend-up" aria-hidden="true"></i>
										<h3>Market Insights</h3>
									</div>
									<div className="marketing-insight-list">
										{marketInsights.map((item) => (
											<div className="marketing-insight-item" key={item.title}>
												<span>{item.label}</span>
												<h4>{item.title}</h4>
												<p>{item.description}</p>
											</div>
										))}
									</div>
								</article>

								<article className="marketing-card marketing-hub-card">
									<div className="marketing-hub-card-image">
										<img src={hubMarketImage} alt={activeHubFacts.title} />
										<div className="marketing-hub-card-overlay">
											<h3>{activeHubFacts.title}</h3>
											<p>{activeHubFacts.subtitle}</p>
										</div>
									</div>
									<div className="marketing-hub-card-copy">
										<div className="marketing-hub-metrics">
											<div>
												<span>Today&apos;s Volume</span>
												<strong>{activeHubFacts.volume}</strong>
											</div>
											<div>
												<span>Price Stability</span>
												<strong>{activeHubFacts.stability}</strong>
											</div>
										</div>
										<button type="button" className="marketing-secondary-cta">View Hub Details</button>
									</div>
								</article>

								<article className="marketing-card marketing-weather-card">
									<i className="far fa-sun marketing-weather-icon" aria-hidden="true"></i>
									<div>
										<span className="marketing-card-label">Agri-Weather</span>
										<h3>{activeHubFacts.temperature}</h3>
										<p>{activeHubFacts.location}</p>
									</div>
									<div className="marketing-weather-meta">
										<strong>Humidity: {activeHubFacts.humidity}</strong>
										<span>{activeHubFacts.weatherNote}</span>
									</div>
								</article>
							</aside>
						</div>

						<div className="marketing-dashboard-grid marketing-dashboard-grid--lower">
							<div className="marketing-main-column marketing-main-column--lower">
								<article className="marketing-card marketing-detailed-card">
									<div className="marketing-card-head marketing-card-head--stacked">
										<div>
											<h3>Detailed Price Index</h3>
											<p>Sorted by highest volume commodities today.</p>
										</div>
										<div className="marketing-toggle-group">
											{['Retail', 'Wholesale'].map((item) => (
												<button
													type="button"
													key={item}
													className={`marketing-toggle ${priceSegment === item ? 'is-active' : ''}`}
													onClick={() => handlePriceSegmentChange(item)}
												>
													{item}
												</button>
											))}
										</div>
									</div>

									<div className="marketing-table-wrap">
										<div className="marketing-table marketing-table--detail">
											<div className="marketing-table-row marketing-table-row--head">
												<span>Commodity</span>
												<span>Price (LKR)</span>
												<span>Shift</span>
											</div>
											{visibleRows.length > 0 ? (
												visibleRows.map((row) => (
													<div className="marketing-table-row marketing-table-row--detail-item" key={`${row.commodity}-${row.source}`}>
														<div className="marketing-commodity-cell">
															<span className="marketing-detail-thumb">
																<img src={row.image} alt={row.commodity} />
															</span>
															<div>
																<strong>{row.commodity}</strong>
																<small>{row.source}</small>
															</div>
														</div>
														<div className="marketing-table-summary marketing-table-summary--detail">
															<div className="marketing-info-block">
																<span className="marketing-info-label">Price (LKR)</span>
																<div className="marketing-price-cell marketing-price-cell--detail marketing-info-value">
																	<small>LKR</small>
																	<strong>{detailedPriceRows && row[selectedPriceKey].toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
																</div>
															</div>
															<div className="marketing-info-block">
																<span className="marketing-info-label">Shift</span>
																<span className={`marketing-trend marketing-info-value marketing-trend--${getTrendTone(row.shift)}`}>{formatShift(row.shift)}</span>
															</div>
														</div>
													</div>
												))
											) : (
												<div className="marketing-empty-state">No detail rows available for this filter.</div>
											)}
										</div>
									</div>

									<button
										type="button"
										className="marketing-load-button"
										onClick={() => setVisibleDetailedRows((current) => Math.min(current + 2, filteredDetailedRows.length))}
										disabled={visibleDetailedRows >= filteredDetailedRows.length}
									>
										Load More Commodities
									</button>
								</article>
							</div>

							<aside className="marketing-sidebar marketing-sidebar--lower">
								<article className="marketing-card marketing-velocity-card">
									<span className="marketing-card-label">Price Velocity</span>
									<h3>7-Day Commodity Index</h3>
									<div className="marketing-velocity-bars" aria-hidden="true">
										{velocityBars.map((height, index) => (
											<div className="marketing-velocity-bar-wrap" key={velocityLabels[index]}>
												<span className={`marketing-velocity-bar ${index === 5 ? 'is-active' : ''}`} style={{ height: `${height}%` }}></span>
												<small>{velocityLabels[index]}</small>
											</div>
										))}
									</div>
								</article>

								<article className="marketing-card marketing-analyst-card">
									<span className="marketing-card-label">Analyst Insight</span>
									<p>
										&quot;Expect fuel surcharges to impact transport-heavy commodities like Carrot and Leek from the up-country belt by Friday.&quot;
									</p>
									<div className="marketing-analyst-author">
										<span>DA</span>
										<div>
											<strong>Digital Agronomist AI</strong>
										</div>
									</div>
								</article>

								<button type="button" className="marketing-export-card">
									<div>
										<span className="marketing-card-label">Quick Export</span>
										<strong>Daily Price CSV</strong>
									</div>
									<i className="fas fa-download"></i>
								</button>

								<article className="marketing-card marketing-map-card">
									<div className="marketing-map-surface">
										<iframe
											title="Sri Lanka agricultural hubs map"
											className="marketing-map-frame"
											src={marketMapEmbedUrl}
											loading="lazy"
											referrerPolicy="no-referrer-when-downgrade"
										></iframe>
										<span className="marketing-map-label marketing-map-label--colombo">Colombo</span>
										<span className="marketing-map-label marketing-map-label--dambulla">Dambulla</span>
										<span className="marketing-map-label marketing-map-label--north">Jaffna</span>
										<a href={marketMapLink} target="_blank" rel="noreferrer" className="marketing-map-button">
											<i className="fas fa-map-marker-alt" aria-hidden="true"></i>
											View Active Hubs
										</a>
									</div>
								</article>
							</aside>
						</div>
					</section>
				</div>
			</main>
			<Footer />
		</>
	);
};

export default MarketingPage;
