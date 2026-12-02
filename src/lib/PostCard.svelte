<script lang="ts">
	import { resolve } from '$app/paths';
	import { coverArt, formatDate, type Post } from '#lib/posts.ts';

	let { post }: { post: Post } = $props();
</script>

<a class="post-card" href={resolve('/blog/[slug]', { slug: post.slug })}>
	<div class="cover" style:background={coverArt(post.slug)}>
		<time class="badge">{formatDate(post.date)}</time>
	</div>
	<div class="post-card-head">
		<h3>{post.title}</h3>
		<span class="read">Read post</span>
	</div>
	{#if post.description}<p>{post.description}</p>{/if}
</a>
