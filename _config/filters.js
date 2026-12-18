import { DateTime } from "luxon";

// « 1er septembre », « 6 septembre »
const frenchDayMonth = (date) => `${date.day === 1 ? "1er" : date.day} ${date.toFormat("LLLL")}`;

export default function(eleventyConfig) {
	// Sans format : « 6 septembre 2026 ». Avec format : tokens Luxon, en français.
	eleventyConfig.addFilter("readableDate", (dateObj, format, zone) => {
		// Formatting tokens for Luxon: https://moment.github.io/luxon/#/formatting?id=table-of-tokens
		const date = DateTime.fromJSDate(dateObj, { zone: zone || "utc" }).setLocale("fr");

		return format ? date.toFormat(format) : `${frenchDayMonth(date)} ${date.year}`;
	});

	// « 6 septembre », pour la liste des articles déjà rangée par année
	eleventyConfig.addFilter("readableDayMonth", (dateObj) => {
		return frenchDayMonth(DateTime.fromJSDate(dateObj, { zone: "utc" }).setLocale("fr"));
	});

	// Articles du plus récent au plus ancien, regroupés par année : [{ year, posts }]
	eleventyConfig.addFilter("postsByYear", (posts) => {
		const years = new Map();

		for (const post of [...(posts || [])].reverse()) {
			const year = post.date.getUTCFullYear();

			if (!years.has(year)) {
				years.set(year, []);
			}

			years.get(year).push(post);
		}

		return [...years].map(([year, posts]) => ({ year, posts }));
	});

	// Prepends the schema.org JSON-LD context, keeping it as the first key
	eleventyConfig.addFilter("schemaOrg", (data) => ({ "@context": "https://schema.org", ...data }));

	eleventyConfig.addFilter("htmlDateString", (dateObj) => {
		// dateObj input: https://html.spec.whatwg.org/multipage/common-microsyntaxes.html#valid-date-string
		return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat('yyyy-LL-dd');
	});

	// Get the first `n` elements of a collection.
	eleventyConfig.addFilter("head", (array, n) => {
		if(!Array.isArray(array) || array.length === 0) {
			return [];
		}
		if( n < 0 ) {
			return array.slice(n);
		}

		return array.slice(0, n);
	});

	// Return the smallest number argument
	eleventyConfig.addFilter("min", (...numbers) => {
		return Math.min.apply(null, numbers);
	});

	// Return the keys used in an object
	eleventyConfig.addFilter("getKeys", target => {
		return Object.keys(target);
	});

	eleventyConfig.addFilter("filterTagList", function filterTagList(tags) {
		return (tags || []).filter(tag => ["all", "posts"].indexOf(tag) === -1);
	});

};
