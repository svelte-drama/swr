<script lang="ts">
import { page } from '$app/state'

let { children } = $props()

const nav = {
	'Getting Started': '/docs/getting-started',
	API: '/docs/api',
	SSR: '/docs/ssr',
} as const
</script>

<header>
	<a class="home" href="/"> @svelte-drama/swr </a>

	<a href="https://github.com/svelte-drama/swr" aria-label="View on GitHub" class="github">
		<svg height="24" viewBox="0 0 16 16" width="24"
			><g
				><path
					clip-rule="evenodd"
					d="M8 .13c-4.42 0-8 3.6-8 8.07 0 3.57 2.3 6.58 5.47 7.65.4.08.55-.17.55-.39L6 13.96c-2.23.49-2.7-.95-2.7-.95-.35-.94-.88-1.18-.88-1.18-.73-.5.05-.5.05-.5.8.06 1.23.84 1.23.84.72 1.22 1.87.88 2.33.66.07-.52.28-.88.5-1.08-1.77-.19-3.64-.88-3.64-3.98 0-.88.32-1.6.82-2.16-.07-.2-.35-1.03.08-2.14 0 0 .68-.21 2.2.83a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.83 2.2-.83.45 1.11.17 1.94.09 2.14.52.56.82 1.28.82 2.16 0 3.1-1.87 3.78-3.66 3.98.3.26.54.74.54 1.5v2.21c0 .22.14.47.54.4A8.1 8.1 0 0 0 16 8.2 8 8 0 0 0 8 .13"
					fill="currentColor"
					fill-rule="evenodd"
				></path></g
			></svg
		>
	</a>
</header>

<div id="doc">
	<nav>
		<ul>
			{#each Object.entries(nav) as [label, href]}
				<li>
					<a {href} class:active={href === page.url.pathname}>
						{label}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<main>
		{@render children()}
	</main>
</div>

<style>
header {
	align-items: center;
	background: var(--ds-background-200);
	border-bottom: 1px solid var(--ds-gray-300);
	box-sizing: border-box;
	display: flex;
	height: var(--header-height);
	justify-content: space-between;
	margin-bottom: var(--header-margin);
	position: sticky;
	top: 0;
	z-index: 1;
}
#doc {
	display: grid;
	gap: 2em;
	grid-template-columns: 15em 1fr;
}
.home {
	color: inherit;
	font-size: 120%;
	font-weight: bold;
	text-decoration: none;
}
.github {
	border-radius: 100%;
	color: inherit;
	padding: 0.5em;
}
a {
	border-radius: 3px;
	display: block;
	color: inherit;
	padding: 0.5em 1em;
	transition: background-color 0.15s;

	&:hover {
		background: var(--ds-gray-200);
	}
	&.active {
		background: var(--ds-gray-300);
	}
}
nav {
	align-self: start;
	position: sticky;
	top: calc(var(--header-height) + var(--header-margin));
}
svg {
	display: block;
}
ul {
	list-style: none;
	margin: 0;
	padding: 0;

	a {
		color: inherit;
		display: block;
		text-decoration: none;
	}
}

main :global(a) {
	color: inherit;
	text-decoration: underline;
	text-decoration-thickness: 1.5px;
	text-underline-offset: 1.5px;
}
main :global(:not(pre) > code) {
	background: var(--ds-gray-300);
	border-radius: 3px;
	padding: 1px 0.25em;
}
main :global(blockquote) {
	background: white;
	border-radius: 1em;
	display: flow-root;
	margin: 1em 0;
	padding: 0 1em;
}
</style>
