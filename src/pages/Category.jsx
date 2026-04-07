import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';
import heroImage from '../assets/img/Section - Category Header.png';
import teaPlantationImage from '../assets/img/Organic Tea Plantation.png';
import soilAnalysisImage from '../assets/img/Soil Analysis.png';
import greenhouseImage from '../assets/img/Greenhouse.png';
import dragonFruitImage from '../assets/img/Dragon Fruit.png';
import agriTechImage from '../assets/img/Modern agricultural tech.png';
import waterManagementImage from '../assets/img/Water management.png';
import vegetableMarketImage from '../assets/img/Sri Lankan vegetable market.png';
import fertilizerImage from '../assets/img/Organic Bio-Fertilizer.png';
import localMarketImage from '../assets/img/Local Market.png';
import harvestingToolImage from '../assets/img/Harvesting Tool.png';
import authorImage from '../assets/img/Dr. Ruwan Perera.png';
import '../Category.css';

const topicFilters = ['All Topics', 'Organic Methods', 'Business & Finance', 'Crops & Yield'];

const sortOptions = [
	{ value: 'popular', label: 'Most Popular' },
	{ value: 'latest', label: 'Latest' },
	{ value: 'roi', label: 'Highest ROI' },
];

const storyCatalog = [
	{
		id: 'tea-export',
		topic: 'Business & Finance',
		image: teaPlantationImage,
		label: 'Business & Finance',
		title: 'Optimizing Export Portfolios for Organic Ceylon Tea',
		description: 'Navigating the complex international certifications and financial subsidies available for small-to-mid scale organic estates in the Central Province.',
		statLabel: 'Budget',
		statValue: 'LKR 4.2M',
		author: 'Dr. Ruwan Perera',
		authorRole: 'Agricultural Economist',
		readTime: '8 min read',
		popularity: 98,
		publishedOn: '2026-03-24',
		roi: 4.2,
		link: '/blog-details',
	},
	{
		id: 'turmeric-ph',
		topic: 'Organic Methods',
		image: soilAnalysisImage,
		label: 'Technical Insight',
		title: 'The 2024 Soil pH Standard for Commercial Turmeric',
		description: 'Benchmark root-zone acidity, irrigation rhythm, and micronutrient balance before export planting decisions are locked in.',
		statLabel: 'pH 6.5 - 7.0',
		statValue: 'Standard',
		popularity: 93,
		publishedOn: '2026-03-21',
		roi: 3.6,
		link: '/blog-details',
	},
	{
		id: 'hydroponic-vanilla',
		topic: 'Business & Finance',
		image: greenhouseImage,
		label: 'Market Alert',
		title: 'Investment Trends: Hydroponic Vanilla',
		description: 'Current ROI analysis for protected agriculture ventures in Kurunegala district.',
		statLabel: 'LKR 12,500',
		statValue: '/kg',
		popularity: 90,
		publishedOn: '2026-03-14',
		roi: 3.1,
		link: '/blog-details',
	},
	{
		id: 'pitaya-profile',
		topic: 'Crops & Yield',
		image: dragonFruitImage,
		label: 'Crop Profile',
		title: 'Crop Profile: Organic Pitaya',
		description: 'Expert-grade scaling techniques for the 15.0 acre mid-sized farmers.',
		statLabel: '450.75',
		statValue: 'kg/week',
		popularity: 88,
		publishedOn: '2026-03-19',
		roi: 2.8,
		link: '/blog-details',
	},
	{
		id: 'agri-tech-credit',
		topic: 'Business & Finance',
		image: agriTechImage,
		label: 'Capital Access',
		title: 'Micro-Finance for Agri-Tech',
		description: 'Unlocking credit lines for precision irrigation and solar processing units.',
		statLabel: '7.5%',
		statValue: 'interest',
		popularity: 86,
		publishedOn: '2026-03-17',
		roi: 2.5,
		link: '/blog-details',
	},
	{
		id: 'water-efficiency',
		topic: 'Organic Methods',
		image: waterManagementImage,
		label: 'Field Strategy',
		title: 'Water Management for Chemical-Free Row Crops',
		description: 'Using furrow spacing and low-pressure irrigation to maintain moisture consistency during heat spikes.',
		statLabel: '18%',
		statValue: 'water saved',
		popularity: 84,
		publishedOn: '2026-03-11',
		roi: 2.2,
		link: '/blog-details',
	},
	{
		id: 'retail-pricing',
		topic: 'Business & Finance',
		image: vegetableMarketImage,
		label: 'Retail Watch',
		title: 'Regional Price Signals from Sri Lankan Vegetable Markets',
		description: 'A rolling snapshot of demand shifts across Dambulla, Colombo, and Kandy wholesale networks.',
		statLabel: 'LKR 185',
		statValue: 'avg spread',
		popularity: 82,
		publishedOn: '2026-03-08',
		roi: 2.1,
		link: '/blog-details',
	},
	{
		id: 'bio-fertilizer',
		topic: 'Organic Methods',
		image: fertilizerImage,
		label: 'Input Guide',
		title: 'Organic Bio-Fertilizer Programs for High-Value Spices',
		description: 'Layering compost tea, microbe boosters, and residue cycling for stronger post-rain recovery.',
		statLabel: '3-step',
		statValue: 'program',
		popularity: 80,
		publishedOn: '2026-03-05',
		roi: 1.9,
		link: '/blog-details',
	},
	{
		id: 'local-demand',
		topic: 'Business & Finance',
		image: localMarketImage,
		label: 'Demand Map',
		title: 'How Local Market Clusters Shift Seasonal Buying Power',
		description: 'Use weekly basket movement to time harvest dispatch and negotiate better distributor margins.',
		statLabel: '12',
		statValue: 'market nodes',
		popularity: 78,
		publishedOn: '2026-02-27',
		roi: 1.7,
		link: '/blog-details',
	},
	{
		id: 'yield-tools',
		topic: 'Crops & Yield',
		image: harvestingToolImage,
		label: 'Yield Toolkit',
		title: 'Harvest Scheduling Tools for Consistent Grade-A Output',
		description: 'Plan labor bursts and cold-chain dispatch around ripeness windows to reduce grading losses.',
		statLabel: '9%',
		statValue: 'waste cut',
		popularity: 76,
		publishedOn: '2026-02-18',
		roi: 1.5,
		link: '/blog-details',
	},
];

const Category = () => {
	const [activeTopic, setActiveTopic] = useState(topicFilters[0]);
	const [sortBy, setSortBy] = useState(sortOptions[0].value);
	const [activePage, setActivePage] = useState(1);
	const pageSize = 5;

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const filteredStories = storyCatalog.filter((story) => activeTopic === 'All Topics' || story.topic === activeTopic);

	const sortedStories = [...filteredStories].sort((left, right) => {
		if (sortBy === 'latest') {
			return new Date(right.publishedOn) - new Date(left.publishedOn);
		}

		if (sortBy === 'roi') {
			return right.roi - left.roi;
		}

		return right.popularity - left.popularity;
	});

	const totalPages = Math.max(1, Math.ceil(sortedStories.length / pageSize));
	const safePage = Math.min(activePage, totalPages);
	const pageStories = sortedStories.slice((safePage - 1) * pageSize, safePage * pageSize);
	const featuredStory = pageStories[0] || null;
	const insightStory = pageStories[1] || null;
	const supportingStories = pageStories.slice(2);
	const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);

	const handleTopicChange = (topic) => {
		setActiveTopic(topic);
		setActivePage(1);
	};

	const handleSortChange = (event) => {
		setSortBy(event.target.value);
		setActivePage(1);
	};

	return (
		<>
			<HeaderTwo showSearch={false} />
			<main className="category-page-shell">
				<section className="category-page-section">
					<div className="category-page-container">
						<div className="category-hero-card" style={{ backgroundImage: `url(${heroImage})` }}>
							<div className="category-hero-copy">
								<span className="category-hero-kicker">Knowledge Hub</span>
								<h1 className="category-hero-title">
									<span className="category-hero-line">Commercial</span>
									<span className="category-hero-line category-hero-highlight">Cultivation &amp;</span>
									<span className="category-hero-line">Finance</span>
								</h1>
								<p>
									Bridge the gap between organic farming practices and profitable business models. From soil health monitoring to LKR market trends, discover how to scale your sustainable agri-business in Sri Lanka.
								</p>
							</div>
						</div>

						<div className="category-toolbar">
							<div className="category-filter-row" role="tablist" aria-label="Category filters">
								{topicFilters.map((topic) => (
									<button
										key={topic}
										type="button"
										className={`category-filter-pill ${activeTopic === topic ? 'is-active' : ''}`}
										onClick={() => handleTopicChange(topic)}
									>
										{topic}
									</button>
								))}
							</div>

							<label className="category-sort-box">
								<span>Sort By:</span>
								<select value={sortBy} onChange={handleSortChange} aria-label="Sort category stories">
									{sortOptions.map((option) => (
										<option key={option.value} value={option.value}>
											{option.label}
										</option>
									))}
								</select>
							</label>
						</div>

						{featuredStory ? (
							<>
								<div className="category-story-grid">
									<Link to={featuredStory.link} className="category-feature-card">
										<div className="category-feature-image-wrap">
											<img src={featuredStory.image} alt={featuredStory.title} />
										</div>
										<div className="category-feature-content">
											<div className="category-story-meta-row">
												<span className="category-story-tag">{featuredStory.label}</span>
												<span className="category-story-stat">
													<small>{featuredStory.statLabel}</small>
													<strong>{featuredStory.statValue}</strong>
												</span>
											</div>
											<h2>{featuredStory.title}</h2>
											<p>{featuredStory.description}</p>
											<div className="category-author-row">
												<img src={authorImage} alt={featuredStory.author} />
												<div>
													<strong>{featuredStory.author}</strong>
													<span>
														{featuredStory.authorRole} • {featuredStory.readTime}
													</span>
												</div>
											</div>
										</div>
									</Link>

									{insightStory ? (
										<Link to={insightStory.link} className="category-insight-card">
											<div className="category-insight-image-wrap">
												<img src={insightStory.image} alt={insightStory.title} />
											</div>
											<div className="category-insight-content">
												<span className="category-story-tag category-story-tag--muted">{insightStory.label}</span>
												<h3>{insightStory.title}</h3>
												<p>{insightStory.description}</p>
												<div className="category-insight-footer">
													<div>
														<small>{insightStory.statLabel}</small>
														<strong>{insightStory.statValue}</strong>
													</div>
													<span className="category-insight-arrow" aria-hidden="true">
														<i className="fas fa-arrow-right"></i>
													</span>
												</div>
											</div>
										</Link>
									) : null}
								</div>

								{supportingStories.length > 0 ? (
									<div className="category-support-grid">
										{supportingStories.map((story) => (
											<Link to={story.link} className="category-mini-card" key={story.id}>
												<div className="category-mini-image-wrap">
													<img src={story.image} alt={story.title} />
												</div>
												<div className="category-mini-content">
													<span className="category-story-tag category-story-tag--small">{story.label}</span>
													<h3>{story.title}</h3>
													<p>{story.description}</p>
													<div className="category-mini-footer">
														<div className="category-mini-stat">
															<strong>{story.statLabel}</strong>
															<small>{story.statValue}</small>
														</div>
														<span className="category-readmore">
															Read More <i className="fas fa-arrow-right"></i>
														</span>
													</div>
												</div>
											</Link>
										))}
									</div>
								) : null}

								{totalPages > 1 ? (
									<div className="category-pagination" aria-label="Pagination">
										<button
											type="button"
											className="category-pagination-arrow"
											onClick={() => setActivePage((page) => Math.max(1, page - 1))}
											disabled={safePage === 1}
											aria-label="Previous page"
										>
											<i className="fas fa-chevron-left"></i>
										</button>

										{pageNumbers.map((pageNumber) => (
											<button
												key={pageNumber}
												type="button"
												className={`category-pagination-number ${safePage === pageNumber ? 'is-active' : ''}`}
												onClick={() => setActivePage(pageNumber)}
											>
												{pageNumber}
											</button>
										))}

										<button
											type="button"
											className="category-pagination-arrow"
											onClick={() => setActivePage((page) => Math.min(totalPages, page + 1))}
											disabled={safePage === totalPages}
											aria-label="Next page"
										>
											<i className="fas fa-chevron-right"></i>
										</button>
									</div>
								) : null}
							</>
						) : (
							<div className="category-empty-state">
								<h2>No stories available for this topic.</h2>
								<p>Try another filter to explore commercial cultivation insights.</p>
							</div>
						)}
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
};

export default Category;
