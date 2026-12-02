import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		mdsvex({ extensions: ['.md'], heading_ids: true }),
		sveltekit({
			// 404.html lets GitHub Pages render SvelteKit's error page for unknown URLs
			adapter: adapter({ fallback: '404.html' }),
			// GitHub Pages serves the site under /my-portfolio; the deploy workflow sets BASE_PATH
			paths: { base: (process.env.BASE_PATH ?? '') as '' | `/${string}` }
		})
	]
});
