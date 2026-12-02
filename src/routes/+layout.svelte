<script lang="ts">
	import '../app.css';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { profile } from '#lib/resume.ts';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let scrollY = $state(0);
	let menuOpen = $state(false);
</script>

<svelte:window bind:scrollY />

<!-- Transparent over the home hero, solid once scrolled, on other pages, or with the mobile menu open -->
<nav class:solid={menuOpen || scrollY > 20 || page.route.id !== '/'}>
	<div class="container nav-inner">
		<button
			class="nav-toggle"
			aria-label="Toggle navigation"
			aria-expanded={menuOpen}
			onclick={() => (menuOpen = !menuOpen)}
		>
			<i class="bi {menuOpen ? 'bi-x-lg' : 'bi-list'}"></i>
		</button>
		<!-- Clicking any link closes the mobile menu -->
		<div class="nav-links" class:open={menuOpen} onclick={() => (menuOpen = false)} role="presentation">
			<a href={resolve('/')}>Home</a>
			<a href="{resolve('/')}#experience">Experience</a>
			<a href="{resolve('/')}#projects">Projects</a>
			<a href={resolve('/blog')}>Blog</a>
		</div>
	</div>
</nav>

{@render children()}

<footer>
	<div class="container footer-inner">
		<span>© {new Date().getFullYear()} {profile.name}</span>
		<div class="socials">
			<a href={profile.github} aria-label="GitHub"><i class="bi bi-github"></i></a>
			<a href={profile.linkedin} aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
			<a href="mailto:{profile.email}" aria-label="Email"><i class="bi bi-envelope-fill"></i></a>
		</div>
	</div>
</footer>
