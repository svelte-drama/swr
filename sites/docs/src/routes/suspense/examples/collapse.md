---
layout: false
---

```svelte
<SuspenseList collapse>
  {#each items as item}
    <Suspense>
      {await item}
    </Suspense>
  {/each}
</SuspenseList>
```
