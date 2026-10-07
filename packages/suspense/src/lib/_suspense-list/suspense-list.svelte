<script lang="ts">
import { onDestroy } from 'svelte'
import { setSuspenseListContext } from './context'

interface Props {
  collapse?: boolean
  children?: import('svelte').Snippet
}
let { collapse = false, children }: Props = $props()

let previous: Promise<void> = Promise.resolve()

function register() {
  const siblings = previous

  let show_loading = $state(!collapse)
  if (collapse) {
    previous.then(() => {
      show_loading = true
    })
  }

  const { promise, resolve } = Promise.withResolvers<void>()
  onDestroy(() => {
    previous.then(() => resolve)
  })
  previous = promise
  
  return {
    siblings,
    resolve,
    showLoading() {
      return show_loading
    }
  }
}
setSuspenseListContext(register)
</script>

{@render children?.()}
