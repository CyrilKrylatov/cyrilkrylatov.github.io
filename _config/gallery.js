// Galerie à défilement horizontal.
//
// Dans un article (.prose), toute suite d’au moins deux photos qui se suivent
// (<img>, <picture> ou <div class="grid-photos">, séparés seulement par des
// espaces) est regroupée dans un seul <div class="gallery">. Une photo isolée
// entre deux paragraphes reste telle quelle.
//
// Ce plugin passe avant celui d’eleventy-img (priorité -1) : il voit les <img>
// d’origine, que eleventy-img enveloppe ensuite dans des <picture>.

const isElement = (node) => typeof node === "object" && node !== null && Boolean(node.tag);
const isBlank = (node) => typeof node === "string" && node.trim() === "";
const isPhoto = (node) => isElement(node) && (node.tag === "img" || node.tag === "picture");
const hasClass = (node, name) => String(node.attrs?.class || "").split(/\s+/).includes(name);

// Photos portées par un nœud, ou null s’il ne s’agit pas d’un bloc de photos
function photosOf(node) {
	if (isPhoto(node)) {
		return [node];
	}

	if (isElement(node) && node.tag === "div" && hasClass(node, "grid-photos")) {
		const children = (node.content || []).filter((child) => !isBlank(child));

		if (children.length > 0 && children.every(isPhoto)) {
			return children;
		}
	}

	return null;
}

function firstImg(node) {
	if (node.tag === "img") {
		return node;
	}

	return (node.content || []).find((child) => isElement(child) && child.tag === "img");
}

function buildGalleries(content) {
	const result = [];
	const galleries = [];
	let runNodes = [];  // nœuds d’origine de la suite en cours
	let runPhotos = []; // photos de la suite en cours
	let trailing = [];  // espaces après la dernière photo de la suite

	const flush = () => {
		if (runPhotos.length >= 2) {
			const gallery = {
				tag: "div",
				attrs: { class: "gallery", tabindex: "0", role: "region" },
				content: [...runPhotos.flatMap((photo) => ["\n", photo]), "\n"],
			};

			galleries.push(gallery);
			result.push(gallery);
		} else {
			result.push(...runNodes);
		}

		result.push(...trailing);
		runNodes = [];
		runPhotos = [];
		trailing = [];
	};

	for (const node of content) {
		const photos = photosOf(node);

		if (photos) {
			runNodes.push(...trailing, node);
			runPhotos.push(...photos);
			trailing = [];
		} else if (isBlank(node) && runPhotos.length > 0) {
			trailing.push(node);
		} else {
			flush();
			result.push(node);
		}
	}

	flush();

	// Un nom unique par galerie pour les lecteurs d’écran
	galleries.forEach((gallery, index) => {
		const part = galleries.length > 1 ? `, série ${index + 1} sur ${galleries.length}` : "";
		gallery.attrs["aria-label"] = `Photos de l’article${part}, à faire défiler horizontalement`;
	});

	// Galerie en tête d’article : sa première photo est l’image principale (LCP)
	const first = result.find((node) => !isBlank(node));

	if (first && galleries.includes(first)) {
		const img = firstImg(first.content.find(isPhoto));

		if (img) {
			img.attrs = { ...img.attrs, loading: "eager", fetchpriority: "high" };
		}
	}

	return result;
}

export default function (eleventyConfig) {
	eleventyConfig.htmlTransformer.addPosthtmlPlugin("html", () => (tree) => {
		tree.match({ tag: "div", attrs: { class: "prose" } }, (node) => {
			node.content = buildGalleries(node.content || []);

			return node;
		});

		return tree;
	}, { name: "gallery" });
}
