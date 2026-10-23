<script lang="ts">
import Hero from './hero.svelte'
import Feature from './feature.svelte'
import Caching from './examples/caching.md'
import Deduplicate from './examples/deduplicate.md'
import Optimistic from './examples/optimistic.md'
import PromiseBased from './examples/promise.md'
</script>

<svelte:head>
	<title>@svelte-drama/swr</title>
</svelte:head>

<Hero />

<Feature title="Automatic Caching" example={Caching}>
	Data is cached based on the key you supply.
</Feature>

<Feature title="Deduplicate Requests" example={Deduplicate}>
	Requests deduplicated across components, visits, and tabs.
</Feature>

<Feature title="Promise Based" example={PromiseBased}>
	Integrate seamlessly with top level <code>await</code>, <code>{'{#await}'}</code>, and
	<code>{'<svelte:boundary>'}</code>.
</Feature>

<Feature title="Optimistic Updates" example={Optimistic}>
	Changes are applied immediately, with automatic rollbacks on error.
</Feature>
