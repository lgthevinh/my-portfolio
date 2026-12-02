import { error } from '@sveltejs/kit';
import type { DocumentText } from 'mdsvex';
import type { Component } from 'svelte';
import { posts, type Post } from '#lib/posts.ts';
import type { PageLoad } from './$types';

const modules = import.meta.glob<{ default: Component; metadata: Omit<Post, 'slug'> }>(
	'/src/posts/*.md'
);
// Plain text by section, for the reading time and the table of contents
const texts = import.meta.glob<DocumentText>('/src/posts/*.md', { query: '?text', import: 'default' });

export const load: PageLoad = async ({ params }) => {
	const path = `/src/posts/${params.slug}.md`;
	if (!modules[path]) error(404, 'Post not found');

	const [post, text] = await Promise.all([modules[path](), texts[path]()]);
	const words = text.text.split(/\s+/).filter(Boolean).length;

	return {
		slug: params.slug,
		content: post.default,
		meta: post.metadata,
		minutes: Math.max(1, Math.round(words / 200)),
		headings: text.sections.flatMap(({ id, heading, depth }) =>
			id && (depth === 2 || depth === 3) ? [{ id, heading, depth }] : []
		),
		more: posts.filter((p) => p.slug !== params.slug).slice(0, 3)
	};
};
