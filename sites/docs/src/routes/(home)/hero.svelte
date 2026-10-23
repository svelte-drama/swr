<section class="hero">
	<h1>@svelte-drama/swr</h1>
	<p>Promise based data caching built just for Svelte</p>
	<ul class="links">
		<li>
			<a href="/docs/getting-started"> Get Started </a>
		</li>
		<li>
			<a href="https://github.com/svelte-drama/swr/tree/main/packages/swr"> View on GitHub </a>
		</li>
	</ul>
</section>

<style>
.hero {
	font-size: 1.25rem;
	padding: 3rem 0;
}
h1 {
	font-size: min(3.815rem, 10vw);
}
p {
	margin: 0;
}
.links {
	display: flex;
	list-style: none;
	gap: 1em;
	margin-top: 2rem;
	padding: 0;

	a {
		border-radius: 2em;
		font-family: var(--font-button);
		padding: 0.5em 1em;
		text-decoration: none;
	}
	li:first-child a {
		background: var(--ds-gray-1000);
		color: var(--ds-gray-100);
	}
	li:last-child a {
		background: var(--ds-background-200);
		border: 1px solid var(--ds-gray-500);
		color: inherit;
	}
}
</style>
