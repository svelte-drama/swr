<script lang="ts">
import { Suspense, SuspenseList } from '@svelte-drama/suspense'

interface Props {
	mode: 'normal' | 'list' | 'collapse'
	promises: Promise<unknown>[]
}
let { mode, promises }: Props = $props()
</script>

<div class="row">
	<!-- A new set of promises restarts the demo -->
	{#key promises}
		{#if mode === 'normal'}
			{#each promises as promise}
				<div>
					<svelte:boundary>
						{await promise}
						<div class="tile loaded"></div>
						{#snippet pending()}<div class="tile pending"></div>{/snippet}
					</svelte:boundary>
				</div>
			{/each}
		{:else}
			<SuspenseList collapse={mode === 'collapse'}>
				{#each promises as promise}
					<div>
						<Suspense>
							{await promise}
							<div class="tile loaded"></div>
							{#snippet pending()}<div class="tile pending"></div>{/snippet}
						</Suspense>
					</div>
				{/each}
			</SuspenseList>
		{/if}
	{/key}
</div>

<style>
.row {
	/* Fixed height, so the row keeps its size before the first promises arrive */
	--tile-size: 1.75rem;
	display: grid;
	gap: 0.25rem;
	grid-auto-columns: minmax(0, 1fr);
	grid-auto-flow: column;
	height: var(--tile-size);
	margin-top: 1rem;

	> div {
		display: grid;
		place-items: center;
	}
}
.tile {
	aspect-ratio: 1;
	border-radius: 3px;
	width: min(100%, var(--tile-size));
}
.pending {
	animation: pulse 0.8s ease-in-out infinite alternate;
	background: var(--ds-gray-500);
}
.loaded {
	animation: appear 0.25s ease-out;
	background: var(--ds-gray-900);
}

@keyframes pulse {
	from {
		opacity: 0.4;
	}
}
@keyframes appear {
	from {
		opacity: 0;
		scale: 0.6;
	}
}
</style>
