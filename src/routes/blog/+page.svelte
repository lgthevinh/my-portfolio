<script lang="ts">
	import PostCard from '#lib/PostCard.svelte';
	import { posts } from '#lib/posts.ts';
</script>

<svelte:head>
	<title>Blog - Luong The Vinh</title>
</svelte:head>

<main class="page">
	<div class="container">
		<h1 class="section-title">Blog</h1>
		<div class="post-grid">
			{#each posts as post}
				<PostCard {post} />
			{:else}
				<p>No posts yet.</p>
			{/each}
		</div>
	</div>
</main>
