import type { Action } from 'svelte/action';

/** Svelte action that fades the element up once it scrolls into view. */
export const reveal: Action = (node) => {
	node.classList.add('fade-up');
	const observer = new IntersectionObserver(
		([entry]) => {
			if (entry.isIntersecting) {
				node.classList.add('visible');
				observer.disconnect();
			}
		},
		{ threshold: 0.15 }
	);
	observer.observe(node);
	return { destroy: () => observer.disconnect() };
};
