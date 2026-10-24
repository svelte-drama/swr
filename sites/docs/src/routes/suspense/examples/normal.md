---
layout: false
---

```svelte
{#each items as item}
  <svelte:boundary>
    {await item}
  </svelte:boundary>
{/each}
```
