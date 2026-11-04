<script lang="ts">
import type { TocEntry } from './remark-toc'
import TableOfContents from './table-of-contents.svelte'

interface Props {
	children: import('svelte').Snippet
	title: string
	toc?: TocEntry[]
}
let { children, title, toc = [] }: Props = $props()
</script>

<svelte:head>
	<title>{title} · @svelte-drama/swr</title>
</svelte:head>

<div class="layout">
	<article>
		<h1>{title}</h1>
		{@render children()}
	</article>

	{#if toc.length}
		<TableOfContents {toc} />
	{/if}
</div>

<style>
.layout {
	display: grid;
	gap: 2em;
	grid-template-columns: minmax(0, 1fr) 14em;
}
article {
	min-width: 0;
}

@media (max-width: 70em) {
	.layout {
		grid-template-columns: minmax(0, 1fr);
	}
}
</style>
