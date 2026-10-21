<script lang="ts">
import { Suspense, SuspenseList } from '#lib'

function sleep(timer: number) {
	return new Promise((resolve) => setTimeout(resolve, timer * 800))
}
</script>

<main>
	<h2>Without SuspenseList</h2>
	<div data-id="independent">
		{@render items()}
	</div>

	<h2>With SuspsenseList</h2>
	<div data-id="list">
		<SuspenseList>
			{@render items()}
		</SuspenseList>
	</div>

	<h2>SuspenseList /w Collapse</h2>
	<div data-id="collapse">
		<SuspenseList collapse>
			{@render items()}
		</SuspenseList>
	</div>
</main>

{#snippet items()}
	{@render item(2)}
	{@render item(3)}
	{@render item(1)}
	{@render item(5)}
	{@render item(4)}
	{@render item(6)}
{/snippet}

{#snippet item(timer: number)}
	<Suspense>
		{await sleep(timer)}
		<span class="apple"> 🍎 </span>

		{#snippet pending()}
			⌛
		{/snippet}
	</Suspense>
{/snippet}

<style>
h2 {
	font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
	font-weight: inherit;
	margin-bottom: 0.5rem;
}
.apple {
	margin: 0 0.5em;
}
</style>
