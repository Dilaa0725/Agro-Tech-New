import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeaderTwo from '../components/layout/HeaderTwo';
import Footer from '../components/layout/Footer';
import '../PrivacyPolicy.css';

const legalSections = [
	{
		id: 'privacy-policy',
		label: 'Privacy Policy',
		badge: 'Effective: January 2024',
		title: 'Privacy Policy',
		summary:
			'At Agron Organic, we are committed to maintaining the trust and confidence of every visitor, grower, and commercial partner who uses our platform across Sri Lanka.',
		clauses: [
			{
				title: 'Information We Collect',
				body:
					'We collect information to improve your experience across product discovery, market insights, and support services. This may include your name, company name, email address, phone number, delivery information, and technical usage data such as browser type, device details, and interaction analytics.',
			},
			{
				title: 'How We Use Data',
				body:
					'Your information is used to process inquiries, personalize recommendations, improve product availability forecasting, and deliver a more relevant experience across the Agron Organic platform.',
				list: [
					'Coordinate order processing and customer support.',
					'Send important service notices and transactional updates.',
					'Analyze user behavior to improve crop tools, research content, and navigation.',
				],
			},
			{
				title: 'Personal Data Protection',
				body:
					'We do not sell or trade your personal data. Access is restricted to authorized internal teams and approved service providers that help us operate the platform securely and responsibly.',
			},
		],
		highlight: {
			title: 'GDPR Statement',
			body:
				'For users within the European Union, we comply with the General Data Protection Regulation. You may request access, correction, export, or deletion of your personal data by contacting our data protection team.',
		},
	},
	{
		id: 'cookie-policy',
		label: 'Cookie Policy',
		badge: 'Usage & Tracking',
		title: 'Cookie Policy',
		summary:
			'Cookies help us understand how visitors use the site, personalize content, and maintain secure session behavior across account and inquiry flows.',
		clauses: [
			{
				title: 'Essential Cookies',
				body:
					'These cookies keep the website functional and support core journeys such as remembering session preferences, language settings, and form progress.',
			},
			{
				title: 'Analytics & Advertising',
				body:
					'We may use analytics and advertising technologies, including Google services, to understand traffic patterns, campaign performance, and content effectiveness.',
				list: [
					'Track page performance and visitor flows.',
					'Measure campaign effectiveness for research and product content.',
					'Support relevant advertising based on your previous visits to our website.',
				],
			},
			{
				title: 'Managing Cookies',
				body:
					'You can control or disable cookies through your browser settings. Restricting cookies may affect how some interactive tools and personalized features operate.',
			},
		],
		highlight: {
			title: 'Ad Settings',
			body:
				'Users may opt out of personalized advertising by reviewing the settings provided by their browser, ad platform, or Google Ads preferences dashboard.',
		},
	},
	{
		id: 'terms-of-service',
		label: 'Terms of Service',
		badge: 'Commercial Terms',
		title: 'Terms of Service',
		summary:
			'By accessing the Agron Organic website and related services, you agree to comply with all applicable laws and use the platform in a lawful, commercially responsible manner.',
		clauses: [
			{
				title: 'Platform Usage',
				body:
					'The platform is intended for lawful browsing, product inquiry, market research, and commercial communication. Users must not misuse the service, interfere with access, or attempt to extract protected data without authorization.',
			},
			{
				title: 'Pricing & Availability',
				body:
					'All prices listed on the platform are in LKR unless stated otherwise. Availability, pricing, and lead times may change based on seasonal supply, logistics, and market fluctuations.',
			},
			{
				title: 'Intellectual Property & Liability',
				body:
					'All content on this site, including text, visual systems, research frameworks, and methodology references, remains the property of Agron Organic unless explicitly stated otherwise.',
				list: [
					'Content may not be copied, republished, or distributed without permission.',
					'We are not liable for indirect losses arising from service interruptions or external third-party links.',
					'Commercial decisions made using site information remain the responsibility of the user.',
				],
			},
		],
		highlight: {
			title: 'Service Availability',
			body:
				'We may update, suspend, or improve parts of the platform at any time to maintain reliability, compliance, and accuracy for agricultural stakeholders.',
		},
	},
	{
		id: 'gdpr-compliance',
		label: 'GDPR Compliance',
		badge: 'Data Rights',
		title: 'GDPR Compliance',
		summary:
			'We support clear data rights management for international visitors and commercial partners that require documented privacy controls.',
		clauses: [
			{
				title: 'Your Rights',
				body:
					'Eligible users may request access to their stored personal data, correct inaccuracies, object to certain processing activities, or ask for deletion where legally permitted.',
			},
			{
				title: 'Retention & Processing',
				body:
					'We only retain data for as long as necessary to provide services, meet contractual obligations, and satisfy tax, compliance, or operational record-keeping requirements.',
			},
			{
				title: 'Contacting Our Team',
				body:
					'Requests related to data protection can be directed to our support and compliance team. We review requests promptly and respond within the timeframes required by applicable law.',
			},
		],
		highlight: {
			title: 'Need a Formal Request?',
			body:
				'Email support@agron.lk with the subject line Data Request and include the details needed to verify your identity and the scope of your request.',
		},
	},
];

const PrivacyPolicy = () => {
	const [activeSection, setActiveSection] = useState(legalSections[0].id);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	useEffect(() => {
		const syncHashSection = () => {
			const currentHash = window.location.hash.replace('#', '');

			if (legalSections.some((section) => section.id === currentHash)) {
				setActiveSection(currentHash);
			}
		};

		syncHashSection();
		window.addEventListener('hashchange', syncHashSection);

		return () => window.removeEventListener('hashchange', syncHashSection);
	}, []);

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				const visibleEntries = entries
					.filter((entry) => entry.isIntersecting)
					.sort((firstEntry, secondEntry) => secondEntry.intersectionRatio - firstEntry.intersectionRatio);

				if (visibleEntries[0]) {
					setActiveSection(visibleEntries[0].target.id);
				}
			},
			{
				rootMargin: '-20% 0px -55% 0px',
				threshold: [0.2, 0.35, 0.55],
			}
		);

		const sectionElements = legalSections
			.map((section) => document.getElementById(section.id))
			.filter(Boolean);

		sectionElements.forEach((sectionElement) => observer.observe(sectionElement));

		return () => observer.disconnect();
	}, []);

	return (
		<>
			<HeaderTwo showSearch={false} />

			<main className="legal-page-shell">
				<section className="legal-hero-section">
					<div className="legal-page-container">
						<div className="legal-hero-panel">
							<div className="legal-hero-copy">
								<span className="legal-hero-kicker">
									<i className="fas fa-scale-balanced" aria-hidden="true"></i>
									Legal Center
								</span>

								<h1>
									Transparency &amp;
									<br />
									<span>Legal Framework.</span>
								</h1>

								<p>
									Protecting your data and ensuring a fair commercial landscape for Sri Lanka&apos;s organic ecosystem.
								</p>
							</div>
						</div>
					</div>
				</section>

				<section className="legal-body-section">
					<div className="legal-page-container">
						<div className="legal-layout-grid">
							<aside className="legal-sidebar">
								<div className="legal-sidebar-card">
									<span>On this page</span>
									<nav className="legal-sidebar-nav" aria-label="Legal page sections">
										{legalSections.map((section) => (
											<a
												key={section.id}
												href={`#${section.id}`}
												className={`legal-sidebar-link ${activeSection === section.id ? 'is-active' : ''}`}
												onClick={() => setActiveSection(section.id)}
											>
												<i className="far fa-angle-right" aria-hidden="true"></i>
												<span>{section.label}</span>
											</a>
										))}
									</nav>
								</div>

								<div className="legal-support-card">
									<h3>Need Clarification?</h3>
									<p>Our legal team is available to explain our terms in detail and support compliance requests.</p>
									<a href="mailto:support@agron.lk">
										Contact support@agron.lk <i className="far fa-arrow-right" aria-hidden="true"></i>
									</a>
								</div>
							</aside>

							<div className="legal-content-stack">
								{legalSections.map((section) => (
									<article key={section.id} id={section.id} className="legal-content-card legal-content-section">
										<div className="legal-card-head">
											<span>{section.badge}</span>
											<h2>{section.title}</h2>
											<p>{section.summary}</p>
										</div>

										<div className="legal-meta-row">
											<strong>Reviewed by Agron Organic</strong>
											<span>Compliance &amp; Platform Governance</span>
										</div>

										<div className="legal-clauses">
											{section.clauses.map((clause, clauseIndex) => (
												<div key={clause.title} className="legal-clause">
													<span className="legal-clause-number">{String(clauseIndex + 1).padStart(2, '0')}</span>

													<div className="legal-clause-copy">
														<h3>{clause.title}</h3>
														<p>{clause.body}</p>

														{clause.list ? (
															<ul>
																{clause.list.map((listItem) => (
																	<li key={listItem}>{listItem}</li>
																))}
															</ul>
														) : null}
													</div>
												</div>
											))}
										</div>

										<div className="legal-highlight">
											<strong>{section.highlight.title}</strong>
											<p>{section.highlight.body}</p>
										</div>
									</article>
								))}

								<div className="legal-contact-banner">
									<div className="legal-contact-copy">
										<h3>Need help understanding how these terms apply to your account?</h3>
										<p>
											Reach out to our team for privacy requests, compliance clarifications, or commercial account support.
										</p>
									</div>

									<div className="legal-contact-actions">
										<a className="legal-contact-button legal-contact-button--primary" href="mailto:support@agron.lk">
											Email Support
										</a>
										<Link className="legal-contact-button legal-contact-button--secondary" to="/contact">
											Contact Page
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>
			</main>

			<Footer />
		</>
	);
};

export default PrivacyPolicy;
