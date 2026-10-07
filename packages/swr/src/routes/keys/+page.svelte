<script lang="ts">
import Title from "$components/title.svelte"
import { swr } from "$lib"

const Key = swr({
  name: "key",
  fetcher(id: any) {
    return id
  }
})

Key.get(['a', 10]).current
Key.get({ a: 1, b: 2 }).current
Key.get({ b: 2, a: 1 }).current

let keys: any[] = $state([])

async function populateKeys() {
  keys = await Key.keys()
}
</script>

<Title title="Keys" />

<p>
  Length: {keys.length}
</p>

{#each keys as key}
  <p><code>
    {JSON.stringify(key)}
  </code></p>
{/each}

<button type="button" onclick={populateKeys}>
  Populate
</button>
