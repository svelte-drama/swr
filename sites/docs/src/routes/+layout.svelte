<script lang="ts">
import favicon from '#lib/assets/favicon.svg'
import './global.css'

let { children } = $props()
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="page">
	{@render children()}
</div>

<style>
.page {
	margin: 0 auto 4em;
	max-width: 120ch;
	padding: 0 var(--page-gutter);
}
</style>
