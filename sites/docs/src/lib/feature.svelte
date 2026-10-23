<script lang="ts">
import type { Component, Snippet } from 'svelte'

interface Props {
	children: Snippet
	example: Component
	title: string
}
let { children, example: Example, title }: Props = $props()
</script>

<section class="feature">
	<div class="description">
		<h2>{title}</h2>
		{@render children()}
	</div>
	<div class="example">
		<Example />
	</div>
</section>

<style>
.feature {
	align-items: center;
	border-top: 1px solid var(--ds-gray-500);
	display: grid;
	gap: 3rem;
	grid-template-columns: 40% minmax(0, 1fr);
	padding: 2rem 0;

	@media (max-width: 50em) {
		display: block;
	}
}
h2 {
	margin-top: 0;
}
.description :global(p) {
	font-size: 1.25rem;
	margin: 0;
}
</style>
