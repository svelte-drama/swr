<script lang="ts">
import Feature from '#lib/feature.svelte'
import Hero from '#lib/hero.svelte'
import Caching from './examples/caching.md'
import Deduplicate from './examples/deduplicate.md'
import Optimistic from './examples/optimistic.md'
import PromiseBased from './examples/promise.md'
</script>

<svelte:head>
	<title>@svelte-drama/swr</title>
	<meta
		name="description"
		content="Promise based data fetching and caching for Svelte, with first-class support for top level await"
	/>
</svelte:head>

<Hero
	title="@svelte-drama/swr"
	tagline="Promise based data caching"
	links={[
		{ label: 'Get Started', href: '/docs/getting-started', primary: true },
		{ label: 'View on GitHub', href: 'https://github.com/svelte-drama/swr/tree/main/packages/swr' },
	]}
/>

<Feature title="Automatic Caching" example={Caching}>
	<p>Data is cached based on the key you supply.</p>
</Feature>

<Feature title="Deduplicate Requests" example={Deduplicate}>
	<p>Requests are deduplicated across components, visits, and tabs.</p>
</Feature>

<Feature title="Promise Based" example={PromiseBased}>
	<p>
		Integrate seamlessly with top level <code>await</code>, <code>{'{#await}'}</code>, and
		<code>{'<svelte:boundary>'}</code>.
	</p>
</Feature>

<Feature title="Optimistic Updates" example={Optimistic}>
	<p>Changes are applied immediately, with automatic rollbacks on error.</p>
</Feature>
