<script lang="ts">
interface Props {
  children: import('svelte').Snippet
  title: string
}
let { children, title } = $props()
</script>

<svelte:head>
  <title>{title}</title>
</svelte:head>

<h1>{title}</h1>
{@render children()}
