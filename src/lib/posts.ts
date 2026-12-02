export interface Post {
	slug: string;
	title: string;
	date: string;
	description?: string;
}

const modules = import.meta.glob<{ metadata: Omit<Post, 'slug'> }>('/src/posts/*.md', {
	query: '?metadata',
	eager: true
});

/** All blog posts' frontmatter plus slug, newest first. */
export const posts: Post[] = Object.entries(modules)
	.map(([path, mod]) => ({ slug: path.slice('/src/posts/'.length, -'.md'.length), ...mod.metadata }))
	.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export function formatDate(date: string): string {
	return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

/** CSS background for a post's generated cover: soft blue and yellow light on navy, unique and stable per slug. */
export function coverArt(slug: string): string {
	// Seed a small PRNG from the slug so the same post always gets the same art
	let seed = [...slug].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);
	const rand = () => {
		seed = Math.imul(seed ^ (seed >>> 15), 2246822507) + 0x6d2b79f5;
		return ((seed ^ (seed >>> 13)) >>> 0) / 4294967296;
	};
	const pos = () => `${Math.round(10 + rand() * 80)}% ${Math.round(10 + rand() * 80)}%`;
	const angle = Math.round(100 + rand() * 60);
	const edge = Math.round(20 + rand() * 25);

	return [
		// Two glass panes: hard leading edge, fading trailing side
		`linear-gradient(${angle}deg, transparent ${edge}%, hsl(200 100% 88% / 0.4) ${edge}%, transparent ${edge + 22}%)`,
		`linear-gradient(${angle}deg, transparent ${edge + 18}%, hsl(46 100% 72% / 0.45) ${edge + 18}%, transparent ${edge + 42}%)`,
		// Sun behind the panes: a large disc, bright center to deep amber rim
		`radial-gradient(circle at ${pos()}, hsl(48 100% 80%) 0, hsl(40 100% 62%) 20%, hsl(30 90% 55% / 0.9) 30%, transparent 30.5%)`,
		// Soft glows behind the shapes
		`radial-gradient(circle at ${pos()}, hsl(46 100% 68% / 0.6), transparent 40%)`,
		`radial-gradient(circle at ${pos()}, hsl(205 95% 65% / 0.8), transparent 50%)`,
		`linear-gradient(${angle - 90}deg, hsl(218 75% 16%), hsl(215 85% 42%))`
	].join(', ');
}
