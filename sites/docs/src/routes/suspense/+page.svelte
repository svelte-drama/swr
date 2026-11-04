<script lang="ts">
import Feature from '#lib/feature.svelte'
import Hero from '#lib/hero.svelte'
import Demo from './demo.svelte'
import Collapse from './examples/collapse.md'
import Install from './examples/install.md'
import Normal from './examples/normal.md'
import SuspenseListExample from './examples/suspense-list.md'
import { onMount } from 'svelte'

const TILE_COUNT = 15
const MAX_DELAY = 7_000
const RESTART_DELAY = 1_000

let promises = $state.raw<Promise<void>[]>([])

function sleep(ms: number) {
	return new Promise<void>((resolve) => setTimeout(resolve, ms))
}

function restart() {
	promises = Array.from({ length: TILE_COUNT }, (_, i) =>
		sleep(Math.random() * MAX_DELAY * (i / TILE_COUNT)),
	)
}

onMount(() => {
	restart()
	const interval = setInterval(restart, MAX_DELAY + RESTART_DELAY)
	return () => clearInterval(interval)
})
</script>

<svelte:head>
	<title>@svelte-drama/suspense</title>
	<meta name="description" content="Control load order and layout shifts in Svelte" />
</svelte:head>

<Hero
	title="@svelte-drama/suspense"
	tagline="Control load order and layout shifts"
	links={[
		{
			label: 'View on GitHub',
			href: 'https://github.com/svelte-drama/swr/tree/main/packages/suspense',
			primary: true,
		},
	]}
/>

<section class="install">
	<h2>Installation</h2>
	<Install />
</section>

<Feature title="<svelte:boundary>" example={Normal}>
	<p>Data is shown as soon as it arrives, regardless of ordering or layout shifts.</p>
	<Demo mode="normal" {promises} />
</Feature>

<Feature title="SuspenseList" example={SuspenseListExample}>
	<p>
		Children are shown in order, avoiding layout shifts. <code>{`<Suspense>`}</code> supports all
		properties of <code>{`<svelte:boundary>`}</code>.
	</p>
	<Demo mode="list" {promises} />
</Feature>

<Feature title="SuspenseList with Collapse" example={Collapse}>
	<p>Only a single loading state is shown.</p>
	<Demo mode="collapse" {promises} />
</Feature>

<style>
.install {
	padding-bottom: 2rem;

	h2 {
		margin-top: 0;
	}
}
</style>
