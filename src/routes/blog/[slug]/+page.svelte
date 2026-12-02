<script lang="ts">
	import { resolve } from '$app/paths';
	import PostCard from '#lib/PostCard.svelte';
	import { coverArt, formatDate } from '#lib/posts.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.meta.title} - Luong The Vinh</title>
	{#if data.meta.description}<meta name="description" content={data.meta.description} />{/if}
</svelte:head>

<main class="page">
	<article class="container">
		<div class="cover post-cover" style:background={coverArt(data.slug)}></div>
		<div class="post-layout">
			<div>
				<a class="back" href={resolve('/blog')}><i class="bi bi-arrow-left"></i> Blog</a>
				<header class="post-header">
					<div class="post-meta">
						<time>{formatDate(data.meta.date)}</time>
						<span>{data.minutes} min read</span>
					</div>
					<h1>{data.meta.title}</h1>
					{#if data.meta.description}<p class="lead">{data.meta.description}</p>{/if}
				</header>
				<div class="prose">
					<data.content />
				</div>
			</div>
			<!-- Only worth showing when the post has some structure to jump around -->
			{#if data.headings.length > 1}
				<aside class="toc">
					<p class="toc-title">On this page</p>
					<ul>
						{#each data.headings as heading}
							<li class:sub={heading.depth === 3}><a href="#{heading.id}">{heading.heading}</a></li>
						{/each}
					</ul>
				</aside>
			{/if}
		</div>
	</article>

	{#if data.more.length}
		<section class="more-posts">
			<div class="container">
				<h2 class="section-title">More posts</h2>
				<div class="post-grid">
					{#each data.more as post}
						<PostCard {post} />
					{/each}
				</div>
			</div>
		</section>
	{/if}
</main>
