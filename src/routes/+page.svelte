<script lang="ts">
	import { resolve } from '$app/paths';
	import PostCard from '#lib/PostCard.svelte';
	import { posts } from '#lib/posts.ts';
	import { reveal } from '#lib/reveal.ts';
	import { profile, experience, education, featured, projects, ftc, achievements } from '#lib/resume.ts';

	let scrollY = $state(0);
</script>

<svelte:window bind:scrollY />

<svelte:head>
	<title>{profile.name}</title>
	<meta name="description" content={profile.tagline} />
</svelte:head>

<!-- Scroll offset drives the background zoom; capped since the hero is off screen by then -->
<section class="hero" style="--scroll: {Math.min(scrollY, 1000)}">
	<div class="hero-grid">
		<div class="cell"></div>
		<div class="cell hero-main">
			<h1 class="gradient-text">{profile.tagline}</h1>
			<p class="handle">@lgthevinh</p>
			<a class="button" href="#projects">View projects</a>
		</div>
		<div class="cell"></div>
		<div class="cell hero-socials">
			<div class="socials">
				<a href={profile.github} aria-label="GitHub"><i class="bi bi-github"></i></a>
				<a href={profile.linkedin} aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
				<a href="mailto:{profile.email}" aria-label="Email"><i class="bi bi-envelope-fill"></i></a>
			</div>
		</div>
		<a class="cell featured" href={featured.url}>
			<span class="label">Featured</span>
			<h3>{featured.name} <i class="bi bi-arrow-right featured-arrow" aria-hidden="true"></i></h3>
			<p>{featured.description}</p>
		</a>
		<div class="cell"></div>
	</div>
</section>

<section id="experience">
	<div class="container split" use:reveal>
		<div>
			<h2 class="section-title">Experience</h2>
			<ul class="rows">
				{#each experience as item}
					<li class="row">
						<span class="period">{item.period}</span>
						<div>
							<h3>{item.title}</h3>
							<p class="org">{item.org}</p>
							<p>{item.summary}</p>
						</div>
					</li>
				{/each}
			</ul>
		</div>
		<div>
			<h2 class="section-title">Education</h2>
			<ul class="rows">
				{#each education as item}
					<li class="row stacked">
						<span class="period">{item.period}</span>
						<h3>{item.title}</h3>
						<p class="org">{item.org}</p>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</section>

<section id="projects">
	<div class="container" use:reveal>
		<h2 class="section-title">Projects</h2>
		<div class="bento">
			{#each projects as project}
				<a class="tile" href={project.url}>
					<i class="bi {project.icon} tile-bg" aria-hidden="true"></i>
					<h3>{project.name}</h3>
					<p>{project.description}</p>
					<i class="bi {project.url.includes('github.com') ? 'bi-github' : 'bi-globe'} tile-link"></i>
				</a>
			{/each}
		</div>
	</div>
</section>

<section class="achievements">
	<div class="container" use:reveal>
		<h2 class="section-title">Achievements</h2>
		<div class="highlight">
			<span class="period">{ftc.period}</span>
			<h3>{ftc.title}</h3>
			<p>{ftc.summary}</p>
			<div class="highlight-links">
				{#each ftc.links as link}
					<a href={link.url}><i class="bi {link.icon}"></i> {link.label}</a>
				{/each}
			</div>
		</div>
		<ul class="rows">
			{#each achievements as item}
				<li class="row">
					<h3>{item.title}</h3>
					<p>{item.detail}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

{#if posts.length}
	<section id="blog">
		<div class="container" use:reveal>
			<div class="section-head">
				<h2 class="section-title">Blog</h2>
				<a class="see-all" href={resolve('/blog')}>See all posts <i class="bi bi-arrow-right"></i></a>
			</div>
			<div class="post-grid">
				{#each posts.slice(0, 3) as post}
					<PostCard {post} />
				{/each}
			</div>
		</div>
	</section>
{/if}
