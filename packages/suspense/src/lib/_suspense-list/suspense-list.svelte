<script lang="ts">
import { onDestroy } from 'svelte'
import { setSuspenseListContext } from './context.js'

interface Props {
	collapse?: boolean
	children?: import('svelte').Snippet
}
let { collapse = false, children }: Props = $props()

let previous: Promise<void> | null = null

function register() {
	const siblings = previous

	// The first item has no siblings to wait on, so it shows loading immediately (including during SSR)
	let show_loading = $state(!collapse || !previous)
	if (collapse && previous) {
		previous.then(() => {
			show_loading = true
		})
	}

	const { promise, resolve } = Promise.withResolvers<void>()
	onDestroy(() => {
		Promise.resolve(siblings).then(() => resolve())
	})
	previous = promise

	return {
		siblings,
		resolve,
		showLoading() {
			return show_loading
		},
	}
}
setSuspenseListContext(register)
</script>

{@render children?.()}
