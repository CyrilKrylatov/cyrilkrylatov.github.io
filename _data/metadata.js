const url = "https://cyrilou.me/";

const author = {
	name: "Cyril Krylatov",
	email: "blog@cyrilou.me",
	url: "/cv/"
};

export default {
	title: "Cyrilou, en toute intimité",
	url,
	language: "fr",
	description: "Mon p'tit blog.",
	author,
	// Open Graph defaults, overridable per page with the `og` front matter object
	social: {
		siteName: "cyrilou.me",
		locale: "fr_FR",
		profile: {
			firstName: "Cyril",
			lastName: "Krylatov"
		},
		image: {
			path: "/og-image.png",
			type: "image/png",
			width: 1200,
			height: 630,
			alt: "Logo c. de Cyril Krylatov, développeur front-end senior, référent HTML/CSS/JS, a11y et Web Vitals. cyrilou.me"
		}
	},
	// schema.org Person, single source for the JSON-LD of every page type
	person: {
		"@type": "Person",
		name: author.name,
		jobTitle: "Développeur front-end senior",
		description: "Développeur front-end senior, référent HTML/CSS/JS. 15 ans d’expérience, dont 12 à piloter le front d’une marketplace e-commerce : design system, performance, accessibilité.",
		url: new URL(author.url, url).href,
		email: "cv@cyrilou.me",
		sameAs: [
			url,
			"https://github.com/CyrilKrylatov"
		],
		worksFor: {
			"@type": "Organization",
			name: "ComeUp",
			url: "https://comeup.com/"
		},
		knowsAbout: [
			"HTML",
			"CSS",
			"Sass",
			"JavaScript",
			"Stimulus",
			"Bootstrap 5",
			"Design Systems",
			"Web Performance",
			"Accessibility",
			"Symfony",
			"Twig"
		]
	}
}
