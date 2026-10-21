<script lang="ts">
import { getSuspenseListContext } from "../_suspense-list/context.js"
import { onMount, tick } from "svelte"
import type { SvelteHTMLElements } from "svelte/elements";

let {
  children,
  failed,
  onerror,
  pending: pendingSnippet,
}: SvelteHTMLElements['svelte:boundary'] & {
  children?: import('svelte').Snippet
} = $props()

const { siblings, resolve, showLoading } = getSuspenseListContext()

let pending = false
function monitorPending() {
  pending = true
  $effect(() => {
    return resolve
  })
}

onMount(() => {
  tick().then(() => {
    if (!pending) {
      resolve()
    }
  })
})
</script>

<svelte:boundary {failed} {onerror}>
  {@render children?.()}
  {await siblings}

  {#snippet pending()}
    {#if showLoading()}
      {@render pendingSnippet?.()}
    {/if}
    {monitorPending()}
  {/snippet}
</svelte:boundary>
