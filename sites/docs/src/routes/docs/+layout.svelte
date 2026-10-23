<script lang="ts">
import { page } from '$app/state'
import Header from './header.svelte'
import Nav from './nav.svelte'

let { children } = $props()

// Mobile menu; closes on navigation
let menu_open = $state(false)
$effect(() => {
	page.url.pathname
	menu_open = false
})
</script>

<Header bind:menu_open />

<div id="doc">
	<Nav open={menu_open} />

	<main>
		{@render children()}
	</main>
</div>

<style>
#doc {
	display: grid;
	gap: 2em;
	grid-template-columns: 15em minmax(0, 1fr);

	@media (max-width: 50em) {
		grid-template-columns: minmax(0, 1fr);
	}
}
</style>
