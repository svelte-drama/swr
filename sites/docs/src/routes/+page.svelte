<svelte:head>
	<title>@svelte-drama/swr</title>
</svelte:head>

<div class="hero">
	<h1>@svelte-drama/swr</h1>
	<p>Promise based data caching built just for Svelte</p>
	<ul class="links">
		<li>
			<a href="/docs/getting-started"> Get Started </a>
		</li>
		<li>
			<a href="https://github.com/svelte-drama/swr"> View on GitHub </a>
		</li>
	</ul>
</div>

<section class="features">
	<h2>Features</h2>
	<ul>
		<li>Works with <code>$derived(await promise)</code></li>
		<li>Deduplicate requests</li>
		<li>Shared state across tabs</li>
		<li>Revalidate stale data</li>
		<li>IndexedDB Cache</li>
		<li>Optimistic Updates</li>
		<li>SSR</li>
		<li>Fully Typed</li>
	</ul>
</section>

<style>
.hero {
	text-align: center;

	a {
		border-radius: 2em;
		font-family:
			ui-rounded, 'Hiragino Maru Gothic ProN', Quicksand, Comfortaa, Manjari, 'Arial Rounded MT',
			'Arial Rounded MT Bold', Calibri, source-sans-pro, sans-serif;
		padding: 0.5em 1em;
		text-decoration: none;
	}
	li:first-child a {
		background: var(--ds-gray-1000);
		color: var(--ds-gray-100);
	}
	li:last-child a {
		background: hsla(0, 0%, 98%, 1);
		border: 1px solid var(--ds-gray-500);
	}
}
.links {
	display: flex;
	justify-content: center;
	list-style: none;
	gap: 1em;
	padding: 0;
}
.features {
	margin-top: 4em;
	padding: 0 1em;

	h2 {
		margin: 0 0 1em;
		text-align: center;
	}
	ul {
		display: grid;
		gap: 1em;
		grid-template-columns: repeat(4, 1fr);
		list-style: none;
		margin: 0;
		padding: 0;
	}
	li {
		background: white;
		border: 1px solid var(--ds-gray-300);
		border-radius: 1em;
		padding: 1.25em 1.5em;
	}
	code {
		background: var(--ds-gray-200);
		border-radius: 3px;
		padding: 1px 0.25em;
	}
}
@media (max-width: 60em) {
	.features ul {
		grid-template-columns: repeat(2, 1fr);
	}
}
@media (max-width: 30em) {
	.features ul {
		grid-template-columns: 1fr;
	}
}
</style>
