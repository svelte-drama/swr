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

<footer>
	<a class="organization" href="https://github.com/svelte-drama">@svelte-drama</a>
	<nav aria-label="Projects">
		<ul>
			<li><a href="/">swr</a></li>
			<li><a href="/suspense">suspense</a></li>
		</ul>
	</nav>
	<p class="copyright">0BSD license</p>
</footer>

<style>
.page {
	margin: 0 auto 4em;
	max-width: 120ch;
	padding: 0 var(--page-gutter);
}

footer {
	color: var(--ds-gray-900);
	margin-bottom: 2em;
	padding-top: 2em;
	text-align: center;

	.copyright {
		font-size: 80%;
		font-variant-numeric: lining-nums;
		margin-top: 0.5em;
	}
	.organization {
		font-weight: bold;
		text-decoration: none;
	}
	p {
		margin: 0;
	}
	ul {
		display: flex;
		gap: 1em;
		justify-content: center;
		list-style: none;
		margin: 0;
		padding: 0;
	}
}
</style>
