<script module lang="ts">
import Title from '#components/title.svelte'
import { swr } from '#lib'

const Random = swr({
	name: 'random',
	async fetcher() {
		await Promise.resolve()
		const ticket = Math.floor(Math.random() * 100_000_000)
		return ticket.toString().padStart(8, '0')
	},
})
</script>

<Title title="Raffle Ticket" />

<p>Everyone draws their own ticket. Keep the stub: it always matches.</p>

<div class="ticket">
	<div>
		<small>Admit One</small>
		<output>{await Random.get()}</output>
	</div>
	<div class="stub">
		<small>Stub</small>
		<output>{await Random.get()}</output>
	</div>
</div>

<button type="button" onclick={() => Random.refresh()}>Draw Again</button>

<style>
.ticket {
	background: #ffe9a8;
	border-radius: 0.5em;
	color: #4a3200;
	display: inline-flex;
	margin-bottom: 1em;
	max-width: 100%;
}
.ticket > div {
	padding: 1em 1.5em;
}
.stub {
	border-left: 2px dashed currentColor;
}
small {
	display: block;
	font-variant: small-caps;
}
output {
	display: block;
	font-size: 1.5em;
	font-variant-numeric: tabular-nums;
}
button {
	display: block;
}
</style>
