import React, { useEffect, useState } from 'react';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';
import toolsHeroImage from '../assets/img/Hero Section_ Digital Agronomist Toolkit.png';

const cropProfiles = {
	Cinnamon: {
		yieldPerAcre: 365,
		costPerAcre: 148000,
		bioBase: 88,
		targetNpk: { n: 1.6, p: 0.9, k: 1.8 },
		recommendation: 'Bio-humus topdressing will keep bark density stable through the next dry interval.',
	},
	Tea: {
		yieldPerAcre: 910,
		costPerAcre: 186000,
		bioBase: 122,
		targetNpk: { n: 2.2, p: 1.1, k: 2.5 },
		recommendation: 'Split nitrogen applications across two passes to improve leaf flush consistency.',
	},
	Pepper: {
		yieldPerAcre: 540,
		costPerAcre: 132000,
		bioBase: 76,
		targetNpk: { n: 1.5, p: 1.3, k: 2.1 },
		recommendation: 'Raise potassium slightly before flowering to protect berry retention.',
	},
};

const weatherProfiles = {
	'Ideal Rainfall': { yieldMultiplier: 1, label: 'Stable moisture window' },
	'Balanced Season': { yieldMultiplier: 0.94, label: 'Minor irrigation support advised' },
	'Dry Spell Risk': { yieldMultiplier: 0.84, label: 'Water stress mitigation needed' },
};

const growthStages = {
	'Standard Growth Phase': { multiplier: 1, label: 'Steady-release blend recommended' },
	'Vegetative Push': { multiplier: 1.18, label: 'Nitrogen lift supports canopy expansion' },
	'Flowering Support': { multiplier: 1.08, label: 'Balanced blend helps bloom retention' },
	'Fruit Development': { multiplier: 1.26, label: 'Potassium-rich blend supports crop finishing' },
};

const landUnits = {
	Perches: { toHectares: 0.002529285, shortLabel: 'Perches' },
	Acres: { toHectares: 0.404686, shortLabel: 'Acres' },
	Hectares: { toHectares: 1, shortLabel: 'Hectares' },
	'Square meters': { toHectares: 0.0001, shortLabel: 'm2' },
};

const formatCurrency = (value) => `LKR ${Math.max(value, 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

const formatCompactNumber = (value) => Math.max(value, 0).toLocaleString(undefined, {
	maximumFractionDigits: value >= 100 ? 0 : 1,
});

const formatSignedPercent = (value) => `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`;

const clamp = (value, minimum, maximum) => Math.min(Math.max(value, minimum), maximum);

const createSmoothCurve = (values, maxValue, width, height) => {
	const paddingY = 24;
	const step = values.length > 1 ? width / (values.length - 1) : 0;

	const points = values.map((value, index) => {
		const x = step * index;
		const y = height - paddingY - ((value / maxValue) * (height - paddingY * 2));
		return { x, y };
	});

	let path = `M ${points[0].x},${points[0].y}`;
	for (let i = 0; i < points.length - 1; i++) {
		const curr = points[i];
		const next = points[i + 1];
		const cp1x = curr.x + (next.x - curr.x) / 2;
		const cp1y = curr.y;
		const cp2x = curr.x + (next.x - curr.x) / 2;
		const cp2y = next.y;
		path += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${next.x},${next.y}`;
	}
	return { path, endY: points[points.length - 1].y };
};

const ToolsPage = () => {
	const [cropType, setCropType] = useState('Cinnamon');
	const [acreage, setAcreage] = useState('5.5');
	const [pricePerKg, setPricePerKg] = useState('980');
	const [nitrogen, setNitrogen] = useState('1.8');
	const [phosphorus, setPhosphorus] = useState('1.1');
	const [potassium, setPotassium] = useState('2.0');
	const [targetPhase, setTargetPhase] = useState('Standard Growth Phase');
	const [plantDensity, setPlantDensity] = useState('12');
	const [weatherFactor, setWeatherFactor] = useState('Ideal Rainfall');
	const [landValue, setLandValue] = useState('0');
	const [landUnit, setLandUnit] = useState('Perches');

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const selectedCrop = cropProfiles[cropType];
	const weatherProfile = weatherProfiles[weatherFactor];
	const stageProfile = growthStages[targetPhase];

	const acreageValue = Math.max(Number(acreage) || 0, 0);
	const marketPrice = Math.max(Number(pricePerKg) || 0, 0);
	const nitrogenValue = Math.max(Number(nitrogen) || 0, 0);
	const phosphorusValue = Math.max(Number(phosphorus) || 0, 0);
	const potassiumValue = Math.max(Number(potassium) || 0, 0);
	const densityValue = Math.max(Number(plantDensity) || 0, 0);
	const landInputValue = Math.max(Number(landValue) || 0, 0);

	const densityFactor = densityValue > 0 ? clamp(densityValue / 12, 0.72, 1.28) : 1;
	const projectedYieldKg = acreageValue * selectedCrop.yieldPerAcre * densityFactor * weatherProfile.yieldMultiplier;
	const grossRevenue = projectedYieldKg * marketPrice;
	const nutrientLoad = nitrogenValue + phosphorusValue + potassiumValue;
	const recommendedBioFertilizer = acreageValue * stageProfile.multiplier * Math.max(42, selectedCrop.bioBase + nutrientLoad * 16);
	const inputCost = acreageValue * selectedCrop.costPerAcre + recommendedBioFertilizer * 58;
	const projectedProfit = grossRevenue - inputCost;
	const roiPercent = inputCost > 0 ? (projectedProfit / inputCost) * 100 : 0;
	const soilHealthIndex = clamp(
		9.2 -
			(Math.abs(nitrogenValue - selectedCrop.targetNpk.n) * 1.1) -
			(Math.abs(phosphorusValue - selectedCrop.targetNpk.p) * 1.3) -
			(Math.abs(potassiumValue - selectedCrop.targetNpk.k) * 1.05) +
			(weatherProfile.yieldMultiplier - 0.84) * 4,
		4.6,
		9.4,
	);
	const predictedYieldGain = ((densityFactor * weatherProfile.yieldMultiplier) - 1) * 100;
	const hectares = landInputValue * landUnits[landUnit].toHectares;
	const acresEquivalent = hectares / landUnits.Acres.toHectares;

	const revenueSeries = [0.1, 0.28, 0.52, 0.8, 1].map((step) => grossRevenue * step);
	const costSeries = [0.16, 0.34, 0.56, 0.76, 0.88].map((step) => inputCost * step);
	
	const maxDataValue = Math.max(...revenueSeries, ...costSeries, 1);
	const revenueCurve = createSmoothCurve(revenueSeries, maxDataValue, 420, 210);
	const costCurve = createSmoothCurve(costSeries, maxDataValue, 420, 210);

	const summaryCards = [
		{
			label: 'Projected Gross Revenue',
			value: formatCurrency(grossRevenue),
			detail: formatSignedPercent(roiPercent),
			tone: 'success',
		},
		{
			label: 'Soil Health Index',
			value: `${soilHealthIndex.toFixed(1)}/10`,
			detail: soilHealthIndex >= 8 ? 'Optimal' : 'Needs balancing',
			tone: 'warning',
		},
		{
			label: 'Recommended Bio-Fertilizer',
			value: `${formatCompactNumber(recommendedBioFertilizer)} kg`,
			detail: '/ season',
			tone: 'neutral',
		},
	];

	const advisoryMessage = `Based on your current soil profile and the target crop (${cropType}), we recommend increasing Bio-Humus application by 15% in the next pre-monsoon cycle. This is projected to increase yield stability by 8.2% during potential drought conditions.`;

	const handleJumpToResults = () => {
		const resultsSection = document.getElementById('tools-results');
		if (resultsSection) {
			resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	};

	return (
		<>
			<HeaderTwo />
			<main className="tools-page">
				<section className="tools-hero-shell">
					<div className="tools-page-container">
						<div className="tools-redesign-hero">
							<img className="tools-redesign-hero-image" src={toolsHeroImage} alt="Calculator and grains representing digital agronomy tools" />
							<div className="tools-redesign-hero-overlay"></div>

							<div className="tools-redesign-hero-copy">
								<span className="tools-redesign-kicker">Precision Farming</span>
								<h1>
									<span className="tools-redesign-title-line tools-redesign-title-line-dark">Digital</span>
									<span className="tools-redesign-title-line">Agronomist</span>
									<span className="tools-redesign-title-line tools-redesign-title-line-dark">Toolkit</span>
								</h1>
								<p>
									Data-driven insights for the modern cultivator. Optimize your yields, manage soil nutrition, and calculate market returns with our suite of interactive agricultural calculators.
								</p>
								<button type="button" className="tools-redesign-primary" onClick={handleJumpToResults}>
									Get Started <i className="far fa-arrow-right"></i>
								</button>
							</div>

							<div className="tools-redesign-hero-widget" aria-hidden="true">
								<div className="tools-redesign-widget-frame">
									<div className="tools-redesign-widget-screen">
										<span className="tools-redesign-widget-minus"></span>
										<span className="tools-redesign-widget-multiply"></span>
									</div>
									<div className="tools-redesign-widget-pill">
										<div className="tools-redesign-widget-trend">
											<i className="fas fa-arrow-up"></i>
										</div>
										<div className="tools-redesign-widget-copy">
											<span>Projected Yield</span>
											<strong>{formatSignedPercent(predictedYieldGain)}</strong>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="tools-lab-shell">
					<div className="tools-page-container">
						<div className="tools-lab-grid">
							<article className="tools-lab-card tools-lab-card-custom">
								<div className="tools-lab-header">
									<div className="tools-lab-icon">
										<i className="fas fa-wallet"></i>
									</div>
									<h2>Crop Profit Calculator</h2>
								</div>
								<div className="tools-lab-body">
									<div className="tools-lab-form">
										<label>
											<span>Select Crop Type</span>
											<select value={cropType} onChange={(event) => setCropType(event.target.value)}>
												{Object.keys(cropProfiles).map((crop) => (
													<option key={crop} value={crop}>{crop}</option>
												))}
											</select>
										</label>
										<label>
											<span>Acreage (Acres)</span>
											<input type="number" min="0" step="0.1" value={acreage} onChange={(event) => setAcreage(event.target.value)} placeholder="e.g. 5.5" />
										</label>
										<label>
											<span>Est. Price (LKR/kg)</span>
											<input type="number" min="0" step="1" value={pricePerKg} onChange={(event) => setPricePerKg(event.target.value)} placeholder="Market rate" />
										</label>
										<button type="button" className="tools-lab-button" onClick={handleJumpToResults}>Calculate ROI</button>
									</div>
									<div className="tools-lab-visual tools-lab-visual--soft">
										<i className="fas fa-chart-line"></i>
										<p>Input your land data to see projected profit margins based on current market trends.</p>
									</div>
								</div>
							</article>

							<article className="tools-lab-card tools-lab-card-custom">
								<div className="tools-lab-header">
									<div className="tools-lab-icon">
										<i className="fas fa-seedling"></i>
									</div>
									<h2>Fertilizer Requirement</h2>
								</div>
								<div className="tools-lab-body">
									<div className="tools-lab-form">
										<div className="tools-inline-fields">
											<label>
												<span>N (%)</span>
												<input type="number" min="0" step="0.1" value={nitrogen} onChange={(event) => setNitrogen(event.target.value)} />
											</label>
											<label>
												<span>P (%)</span>
												<input type="number" min="0" step="0.1" value={phosphorus} onChange={(event) => setPhosphorus(event.target.value)} />
											</label>
											<label>
												<span>K (%)</span>
												<input type="number" min="0" step="0.1" value={potassium} onChange={(event) => setPotassium(event.target.value)} />
											</label>
										</div>
										<label>
											<span>Target Crop Requirement</span>
											<select value={targetPhase} onChange={(event) => setTargetPhase(event.target.value)}>
												{Object.keys(growthStages).map((stage) => (
													<option key={stage} value={stage}>{stage}</option>
												))}
											</select>
										</label>
										<button type="button" className="tools-lab-button" onClick={handleJumpToResults}>Get Bio-Mix Ratio</button>
									</div>
									<div className="tools-lab-visual">
										<div className="tools-bar-visual" aria-hidden="true">
											<span style={{ height: `${clamp(nitrogenValue * 18, 26, 92)}px` }}></span>
											<span style={{ height: `${clamp(phosphorusValue * 20, 20, 84)}px` }}></span>
											<span style={{ height: `${clamp(potassiumValue * 16, 24, 108)}px` }}></span>
										</div>
										<p>Optimal balance calculated from your live nutrient profile.</p>
									</div>
								</div>
							</article>

							<article className="tools-lab-card tools-lab-card-custom">
								<div className="tools-lab-header">
									<div className="tools-lab-icon">
										<i className="fas fa-spa"></i>
									</div>
									<h2>Yield Estimator</h2>
								</div>
								<div className="tools-lab-body">
									<div className="tools-lab-form">
										<label>
											<span>Plant Density (per m2)</span>
											<input type="number" min="0" step="1" value={plantDensity} onChange={(event) => setPlantDensity(event.target.value)} placeholder="e.g. 12" />
										</label>
										<label>
											<span>Historical Weather Factor</span>
											<select value={weatherFactor} onChange={(event) => setWeatherFactor(event.target.value)}>
												{Object.keys(weatherProfiles).map((weather) => (
													<option key={weather} value={weather}>{weather}</option>
												))}
											</select>
										</label>
										<button type="button" className="tools-lab-button" onClick={handleJumpToResults}>Estimate Harvest</button>
									</div>
									<div className="tools-lab-visual tools-lab-visual--soft">
										<i className="fas fa-tractor"></i>
										<p>Yield projections include ±5% margin of error.</p>
									</div>
								</div>
							</article>

							<article className="tools-lab-card tools-lab-card-custom">
								<div className="tools-lab-header">
									<div className="tools-lab-icon">
										<i className="fas fa-ruler-combined"></i>
									</div>
									<h2>Land Area Converter</h2>
								</div>
								<div className="tools-lab-body">
									<div className="tools-lab-form">
										<div className="tools-inline-fields tools-inline-fields--wide">
											<label>
												<span>Value</span>
												<input type="number" min="0" step="0.1" value={landValue} onChange={(event) => setLandValue(event.target.value)} />
											</label>
											<label>
												<span>Unit</span>
												<select value={landUnit} onChange={(event) => setLandUnit(event.target.value)}>
													{Object.keys(landUnits).map((unit) => (
														<option key={unit} value={unit}>{unit}</option>
													))}
												</select>
											</label>
										</div>
										<div className="tools-converter-result">
											<span>Metric (Hectares)</span>
											<strong>{hectares.toFixed(3)}</strong>
										</div>
										<button type="button" className="tools-lab-button" onClick={handleJumpToResults}>Convert Units</button>
									</div>
									<div className="tools-lab-visual tools-lab-visual--soft">
										<i className="fas fa-exchange-alt"></i>
										<p>Supports traditional Sri Lankan and metric land standards.</p>
									</div>
								</div>
							</article>
						</div>
					</div>
				</section>

				<section className="tools-results-shell" id="tools-results">
					<div className="tools-page-container">
						<div className="tools-results-card">
							<div className="tools-results-header">
								<div>
									<h2>Results Dashboard</h2>
									<p>Live projections based on your active toolkit inputs. These figures update automatically as you refine your agricultural parameters.</p>
								</div>
								<div className="tools-results-actions">
									<button type="button" className="tools-results-secondary">Export PDF</button>
									<button type="button" className="tools-results-primary">Save Report</button>
								</div>
							</div>

							<div className="tools-summary-grid">
								{summaryCards.map((card) => (
									<div className={`tools-summary-item tools-summary-item--${card.tone}`} key={card.label}>
										<span>{card.label}</span>
										<strong>{card.value}</strong>
										<small>{card.detail}</small>
										<div className="tools-summary-line"></div>
									</div>
								))}
							</div>

							<div className="tools-results-grid">
								<div className="tools-chart-card">
									<h3>
										<svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="tools-chart-custom-icon" style={{ display: 'inline-block', marginRight: '10px', verticalAlign: 'text-bottom' }}>
											<rect x="0" y="8" width="4" height="10" rx="1" fill="#6a8c38"/>
											<rect x="7" y="2" width="4" height="16" rx="1" fill="#6a8c38"/>
											<rect x="14" y="12" width="4" height="6" rx="1" fill="#b9c94f"/>
										</svg>
										Revenue vs. Input Cost Projection
									</h3>
									<div className="tools-chart-wrap">
										<svg viewBox="0 0 420 210" role="img" aria-label="Revenue versus cost projection chart" style={{ overflow: 'visible' }}>
											<g className="tools-chart-grid" stroke="#eaede4" strokeWidth="1">
												<line x1="0" y1="42" x2="420" y2="42" />
												<line x1="0" y1="90" x2="420" y2="90" />
												<line x1="0" y1="138" x2="420" y2="138" />
												<line x1="0" y1="186" x2="420" y2="186" />
											</g>
											<path d={revenueCurve.path} className="tools-chart-line tools-chart-line--revenue" />
											<path d={costCurve.path} className="tools-chart-line tools-chart-line--cost" />
											
											{/* End point dot markers attached slightly beyond right edge to match design */}
											<path d={`M 420,${revenueCurve.endY - 6} A 6 6 0 0 1 420,${revenueCurve.endY + 6} Z`} fill="#6a8c38" />
											<path d={`M 420,${costCurve.endY - 6} A 6 6 0 0 1 420,${costCurve.endY + 6} Z`} fill="#E8DD5B" />
										</svg>
									</div>
									<div className="tools-chart-legend">
										<span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
											<span style={{ display: 'block', width: '12px', height: '12px', borderRadius: '50%', background: '#6a8c38' }}></span> Revenue
										</span>
										<span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
											<span style={{ display: 'block', width: '12px', height: '12px', borderRadius: '50%', background: '#E8DD5B' }}></span> Costs
										</span>
									</div>
								</div>

								<aside className="tools-advisory-card">
									<div>
										<h3>Agronomist Recommendation</h3>
										<p>{advisoryMessage}</p>
									</div>
									<div className="tools-advisory-meta tools-advisory-meta--hidden" aria-hidden="true" style={{ display: 'none' }}>
										<div>
											<span>Harvest forecast</span>
											<strong>{formatCompactNumber(projectedYieldKg)} kg</strong>
										</div>
										<div>
											<span>Land converted</span>
											<strong>{acresEquivalent.toFixed(2)} acres</strong>
										</div>
									</div>
									<div className="tools-advisory-service">
										<i className="fas fa-badge-check"></i>
										<div>
											<strong>AI Advisory Service</strong>
											<span>Verified by Agron Technical Board</span>
										</div>
									</div>
								</aside>
							</div>
						</div>
					</div>
				</section>
			</main>
			<Footer />
		</>
	);
};

export default ToolsPage;
