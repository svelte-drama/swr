<script lang="ts">
import { page } from '$app/state'

interface Props {
	open: boolean
}
let { open }: Props = $props()

const nav = {
	'Getting Started': '/docs/getting-started',
	API: '/docs/api',
	SSR: '/docs/ssr',
} as const
</script>

<nav id="doc-nav" class:open>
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

<style>
nav {
	align-self: start;
	position: sticky;
	top: calc(var(--header-height) + var(--header-margin));

	/* Dropdown under the header, opened by the header's menu button */
	@media (max-width: 50em) {
		background: var(--ds-background-200);
		border-bottom: 1px solid var(--ds-gray-300);
		display: none;
		inset-inline: 0;
		padding: 0.5em var(--page-gutter);
		position: fixed;
		top: var(--header-height);
		z-index: 1;

		&.open {
			display: block;
		}
	}
}
ul {
	list-style: none;
	margin: 0;
	padding: 0;
}
a {
	border-radius: 3px;
	color: inherit;
	display: block;
	padding: 0.5em 1em;
	text-decoration: none;
	transition: background-color 0.15s;

	&:hover {
		background: var(--ds-gray-200);
	}
	&.active {
		background: var(--ds-gray-300);
	}
}
</style>
