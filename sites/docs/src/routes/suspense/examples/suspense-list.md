---
layout: false
---

```svelte
<SuspenseList>
  {#each items as item}
    <Suspense>
      {await item}
    </Suspense>
  {/each}
</SuspenseList>
```
