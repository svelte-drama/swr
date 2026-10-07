<script lang="ts">
import { Suspense } from '$lib'
import Delayed from './delayed.svelte'
</script>

<Suspense onload={() => console.log('Loaded Empty')}>
  <h1>Empty</h1>
  <p>Nothing here.</p>
</Suspense>

<Suspense onload={() => console.log('Loaded Delayed')}>
  <Delayed />

  {#snippet pending()}
    <p>Loading...</p>
  {/snippet}
</Suspense>
