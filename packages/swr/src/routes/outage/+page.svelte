<script module lang="ts">
import { browser } from '$app/env'
import Title from '#components/title.svelte'
import { swr } from '#lib'

const Status = swr({
	name: 'status',
	async fetcher(system: string) {
		if (!browser) throw new Error(`The ${system} is down for maintenance`)
		return 'Back online'
	},
})
</script>

<script lang="ts">
// Test that the library does not return unhandled rejections
Status.get('backup')
</script>

<Title title="Outage" />

<svelte:boundary>
	<p class="status">{await Status.get('mainframe')}</p>

	{#snippet failed(_, reset)}
		<p class="status">Out of order</p>
		<button type="button" onclick={reset}>Try Again</button>
	{/snippet}
</svelte:boundary>
