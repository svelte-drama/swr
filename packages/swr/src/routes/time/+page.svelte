<script lang="ts">
import { browser } from '$app/env'
import Title from '#components/title.svelte'
import { clearAll, swr } from '#lib'

const Time = swr({
	name: 'time',
	async fetcher() {
		if (!browser) return '0'
		const request = await fetch('/time/data')
		return request.text()
	},
})
const time = $derived(await Time.get())
</script>

<Title title="Time" />

<p class="time">{time}</p>

<ul>
	<li>
		<button type="button" onclick={() => Time.refresh()}> Refresh </button>
	</li>
	<li>
		<button type="button" onclick={() => Time.delete()}> Delete Item </button>
	</li>
	<li>
		<button type="button" onclick={() => Time.clear()}> Clear Cache </button>
	</li>
	<li>
		<button type="button" onclick={() => clearAll()}> Clear All </button>
	</li>
</ul>

<style>
ul {
	display: flex;
	gap: 1em;
	list-style: none;
	padding-left: 0;
}
</style>
