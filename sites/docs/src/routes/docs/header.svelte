<script lang="ts">
interface Props {
	menu_open: boolean
}
let { menu_open = $bindable() }: Props = $props()
</script>

<header>
	<a class="home" href="/"> @svelte-drama/swr </a>

	<a href="https://github.com/svelte-drama/swr" aria-label="View on GitHub" class="github">
		<svg height="24" viewBox="0 0 16 16" width="24">
			<g>
				<path
					clip-rule="evenodd"
					d="M8 .13c-4.42 0-8 3.6-8 8.07 0 3.57 2.3 6.58 5.47 7.65.4.08.55-.17.55-.39L6 13.96c-2.23.49-2.7-.95-2.7-.95-.35-.94-.88-1.18-.88-1.18-.73-.5.05-.5.05-.5.8.06 1.23.84 1.23.84.72 1.22 1.87.88 2.33.66.07-.52.28-.88.5-1.08-1.77-.19-3.64-.88-3.64-3.98 0-.88.32-1.6.82-2.16-.07-.2-.35-1.03.08-2.14 0 0 .68-.21 2.2.83a7.7 7.7 0 0 1 4 0c1.53-1.04 2.2-.83 2.2-.83.45 1.11.17 1.94.09 2.14.52.56.82 1.28.82 2.16 0 3.1-1.87 3.78-3.66 3.98.3.26.54.74.54 1.5v2.21c0 .22.14.47.54.4A8.1 8.1 0 0 0 16 8.2 8 8 0 0 0 8 .13"
					fill="currentColor"
					fill-rule="evenodd"
				/>
			</g>
		</svg>
	</a>

	<button
		class="menu"
		aria-label="Menu"
		aria-controls="doc-nav"
		aria-expanded={menu_open}
		onclick={() => (menu_open = !menu_open)}
	>
		<svg height="24" viewBox="0 0 24 24" width="24">
			<path
				d="M3 6h18M3 12h18M3 18h18"
				stroke="currentColor"
				stroke-linecap="round"
				stroke-width="2"
			/>
		</svg>
	</button>
</header>

<style>
header {
	align-items: center;
	background: var(--ds-background-200);
	border-bottom: 1px solid var(--ds-gray-300);
	box-sizing: border-box;
	display: flex;
	height: var(--header-height);
	justify-content: space-between;
	/* Full bleed, cancelling the page gutter */
	margin: 0 calc(-1 * var(--page-gutter)) var(--header-margin);
	padding-inline: var(--page-gutter);
	position: sticky;
	top: 0;
	z-index: 1;
}
.home {
	color: inherit;
	font-size: 120%;
	font-weight: bold;
	padding: 0.5em 0;
	text-decoration: none;
}
.github {
	border-radius: 100%;
	color: inherit;
	padding: 0.5em;
	transition: background-color 0.15s;

	&:hover {
		background: var(--ds-gray-200);
	}
	@media (max-width: 50em) {
		display: none;
	}
}
.menu {
	background: none;
	border: 0;
	color: inherit;
	cursor: pointer;
	display: none;
	padding: 0.5em 0;

	@media (max-width: 50em) {
		display: block;
	}
}
svg {
	display: block;
}
</style>
