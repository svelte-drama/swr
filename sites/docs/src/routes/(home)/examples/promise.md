---
layout: false
---

```svelte
<script>
import { User } from '#lib'
let { id } = $props()
const data = $derived(await User.get(id))
</script>

Welcome, {data.name}!
```
