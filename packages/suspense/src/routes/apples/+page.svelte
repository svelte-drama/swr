<script>
import { SuspenseList } from '#lib'
import Grid from './grid.svelte'
import Selector from './selector.svelte'

let mode = $state('without')
</script>

<h1>{'<SuspenseList> Demo'}</h1>

<Selector bind:mode />

{#if mode === 'without'}
  <Grid />
{/if}
{#if mode === 'with'}
  <SuspenseList>
    <Grid />
  </SuspenseList>
{/if}
{#if mode === 'collapse'}
  <SuspenseList collapse>
    <Grid />
  </SuspenseList>
{/if}

<style>
h1 {
  text-align: center;
}
</style>
